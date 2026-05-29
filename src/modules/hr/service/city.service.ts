import { Inject, Injectable } from '@nestjs/common';
import type { CityRepository } from '@modules/hr/persistence/repository/interfaces/city.repository';
import { CITY_REPOSITORY_TOKEN } from '@modules/hr/persistence/repository/interfaces/city.repository';
import { City } from '@modules/hr/persistence/entity/city.entity';
import { CityServiceDto } from '@modules/hr/service/dto/hr.service.dto';

@Injectable()
export class CityService {
  constructor(
    @Inject(CITY_REPOSITORY_TOKEN)
    private readonly repository: CityRepository,
  ) {}

  async save(city: CityServiceDto): Promise<CityServiceDto> {
    const saved = await this.repository.save(this.toEntity(city));
    return this.toDto(saved);
  }

  delete(id: number): Promise<void> {
    return this.repository.delete(id);
  }

  async findById(id: number): Promise<CityServiceDto | null> {
    const result = await this.repository.findById(id);
    return result ? this.toDto(result) : null;
  }

  async findAll(): Promise<CityServiceDto[]> {
    const results = await this.repository.findAll();
    return results.map((item) => this.toDto(item));
  }

  async findByNameAndCountry(name: string, country: string): Promise<CityServiceDto | null> {
    const result = await this.repository.findByNameAndCountry(name, country);
    return result ? this.toDto(result) : null;
  }

  async findByCountry(country: string): Promise<CityServiceDto[]> {
    const results = await this.repository.findByCountry(country);
    return results.map((item) => this.toDto(item));
  }

  private toEntity(dto: CityServiceDto): City {
    const entity = new City();
    if (dto.id !== undefined) {
      entity.id = dto.id;
    }
    entity.name = dto.name;
    entity.country = dto.country;
    return entity;
  }

  private toDto(entity: City): CityServiceDto {
    return {
      id: entity.id,
      name: entity.name,
      country: entity.country,
    };
  }
}
