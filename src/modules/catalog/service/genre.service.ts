import { Injectable, Inject, BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';
import { GENRE_REPOSITORY, type GenreRepository } from '../persistence/repository/interface';
import { Genre } from '../persistence/entity';
import { GenreServiceDto } from './dto/genre-service.dto';
import { GenreServiceMapper } from '@modules/catalog/service/mapper/genre-service.mapper';
import { CreateGenreDto } from '@modules/catalog/api/dto/catalog-request.dto';

@Injectable()
export class GenreService {
  constructor(@Inject(GENRE_REPOSITORY) private readonly genreRepository: GenreRepository) {}

  private requireText(value: string | undefined, field: string): string {
    const normalized = (value ?? '').trim();
    if (!normalized) {
      throw new BadRequestException(`${field} is required`);
    }
    return normalized;
  }

  async createGenre(dto: CreateGenreDto): Promise<GenreServiceDto> {
    const name = this.requireText(dto.name, 'genre name');

    const existingByName = await this.genreRepository.findByName(name);
    if (existingByName) {
      throw new ConflictException(`Genre '${name}' already exists`);
    }

    const entity = new Genre();
    entity.name = name;
    const saved = await this.genreRepository.save(entity);

    return GenreServiceMapper.toServiceDto(saved);
  }

  async listGenres(): Promise<GenreServiceDto[]> {
    const list = await this.genreRepository.findAll();
    return GenreServiceMapper.toServiceDtoList(list);
  }

  async getGenre(id: number): Promise<GenreServiceDto> {
    const genre = await this.genreRepository.findById(id);
    if (!genre) throw new NotFoundException(`Genre with id ${id} not found`);
    return GenreServiceMapper.toServiceDto(genre);
  }

  async updateGenre(id: number, dto: CreateGenreDto): Promise<GenreServiceDto> {
    const existing = await this.genreRepository.findById(id);
    if (!existing) throw new NotFoundException(`Genre with id ${id} not found`);

    const name = this.requireText(dto.name, 'genre name');
    const existingByName = await this.genreRepository.findByName(name);
    if (existingByName && existingByName.id !== id) {
      throw new ConflictException(`Genre '${name}' already exists`);
    }

    existing.name = name;
    const saved = await this.genreRepository.save(existing);

    return GenreServiceMapper.toServiceDto(saved);
  }

  async deleteGenre(id: number): Promise<void> {
    const existing = await this.genreRepository.findById(id);
    if (!existing) throw new NotFoundException(`Genre with id ${id} not found`);
    await this.genreRepository.delete(id);
  }
}