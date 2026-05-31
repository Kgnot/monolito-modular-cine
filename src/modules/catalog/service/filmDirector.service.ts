import { Injectable, Inject, BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';
import { FILM_DIRECTOR_REPOSITORY, type FilmDirectorRepository } from '../persistence/repository/interface';
import { FilmDirector } from '../persistence/entity';
import { CreateFilmDirectorDto } from '@modules/catalog/api/dto/catalog-request.dto';
import { FilmDirectorResponseDto } from '@modules/catalog/api/dto/catalog-response.dto';
@Injectable()
export class FilmDirectorService {
  constructor(@Inject(FILM_DIRECTOR_REPOSITORY) private readonly repo: FilmDirectorRepository) {}

  private requireText(value: string | undefined, field: string): string {
    const normalized = (value ?? '').trim();
    if (!normalized) {
      throw new BadRequestException(`${field} is required`);
    }
    return normalized;
  }

  async createDirector(dto: CreateFilmDirectorDto): Promise<FilmDirectorResponseDto> {
    const name = this.requireText(dto.name, 'director name');
    const existing = await this.repo.findByName(name);
    if (existing) throw new ConflictException(`Director '${name}' already exists`);

    const entity = new FilmDirector();
    entity.name = name;
    const saved = await this.repo.save(entity);
    return {
      id: saved.id,
      name: saved.name,
      createdAt: saved.createdAt ?? new Date(0),
      updatedAt: saved.updatedAt ?? new Date(0),
    };
  }

  async listDirectors(): Promise<FilmDirectorResponseDto[]> {
    const list = await this.repo.findAll();
    return list.map(d => ({
      id: d.id,
      name: d.name,
      createdAt: d.createdAt ?? new Date(0),
      updatedAt: d.updatedAt ?? new Date(0),
    }));
  }

  async getDirector(id: string): Promise<FilmDirectorResponseDto> {
    const d = await this.repo.findById(id);
    if (!d) throw new NotFoundException(`Director ${id} not found`);
    return {
      id: d.id,
      name: d.name,
      createdAt: d.createdAt ?? new Date(0),
      updatedAt: d.updatedAt ?? new Date(0),
    };
  }

  async updateDirector(id: string, dto: CreateFilmDirectorDto): Promise<FilmDirectorResponseDto> {
    const existing = await this.repo.findById(id);
    if (!existing) throw new NotFoundException(`Director ${id} not found`);
    const name = this.requireText(dto.name, 'director name');
    const byName = await this.repo.findByName(name);
    if (byName && byName.id !== id) throw new ConflictException(`Director '${name}' already exists`);
    existing.name = name;
    const saved = await this.repo.save(existing);
    return {
      id: saved.id,
      name: saved.name,
      createdAt: saved.createdAt ?? new Date(0),
      updatedAt: saved.updatedAt ?? new Date(0),
    };
  }

  async deleteDirector(id: string): Promise<void> {
    const existing = await this.repo.findById(id);
    if (!existing) throw new NotFoundException(`Director ${id} not found`);
    await this.repo.delete(id);
  }
}
