import { Injectable, Inject, BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';
import { GENRE_REPOSITORY, type GenreRepository } from '../persistence/repository/interface';
import { CreateGenreDto } from '../api';
import { GenreResponseDto } from '../api/dto/responses/genre.response';
import { Genre } from '../persistence/entity';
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

  async createGenre(dto: CreateGenreDto): Promise<GenreResponseDto> {
    const name = this.requireText(dto.name, 'genre name');
    const existingByName = await this.genreRepository.findByName(name);
    if (existingByName) {
      throw new ConflictException(`Genre '${name}' already exists`);
    }

    const entity = new Genre();
    entity.name = name;
    const saved = await this.genreRepository.save(entity);
    return {
      id: saved.id,
      name: saved.name,
      createdAt: saved.createdAt ?? new Date(0),
      updatedAt: saved.updatedAt ?? new Date(0),
    };
  }

  async listGenres(): Promise<GenreResponseDto[]> {
    const list = await this.genreRepository.findAll();
    return list.map(g => ({
      id: g.id,
      name: g.name,
      createdAt: g.createdAt ?? new Date(0),
      updatedAt: g.updatedAt ?? new Date(0),
    }));
  }

  async getGenre(id: string): Promise<GenreResponseDto> {
    const genre = await this.genreRepository.findById(id);
    if (!genre) throw new NotFoundException(`Genre with id ${id} not found`);
    return {
      id: genre.id,
      name: genre.name,
      createdAt: genre.createdAt ?? new Date(0),
      updatedAt: genre.updatedAt ?? new Date(0),
    };
  }

  async updateGenre(id: string, dto: CreateGenreDto): Promise<GenreResponseDto> {
    const existing = await this.genreRepository.findById(id);
    if (!existing) throw new NotFoundException(`Genre with id ${id} not found`);

    const name = this.requireText(dto.name, 'genre name');
    const existingByName = await this.genreRepository.findByName(name);
    if (existingByName && existingByName.id !== id) {
      throw new ConflictException(`Genre '${name}' already exists`);
    }

    existing.name = name;
    const saved = await this.genreRepository.save(existing);
    return {
      id: saved.id,
      name: saved.name,
      createdAt: saved.createdAt ?? new Date(0),
      updatedAt: saved.updatedAt ?? new Date(0),
    };
  }

  async deleteGenre(id: string): Promise<void> {
    const existing = await this.genreRepository.findById(id);
    if (!existing) throw new NotFoundException(`Genre with id ${id} not found`);
    await this.genreRepository.delete(id);
  }
}
