import { Inject, Injectable } from '@nestjs/common';
import type { RoleRepository } from '@modules/hr/persistence/repository/interfaces/role.repository';
import { ROLE_REPOSITORY_TOKEN } from '@modules/hr/persistence/repository/interfaces/role.repository';
import { Role } from '@modules/hr/persistence/entity/role.entity';
import { RoleServiceDto } from '@modules/hr/service/dto/hr.service.dto';

@Injectable()
export class RoleService {
  constructor(
    @Inject(ROLE_REPOSITORY_TOKEN)
    private readonly repository: RoleRepository,
  ) {}

  async save(role: RoleServiceDto): Promise<RoleServiceDto> {
    const saved = await this.repository.save(this.toEntity(role));
    return this.toDto(saved);
  }

  delete(id: number): Promise<void> {
    return this.repository.delete(id);
  }

  async findById(id: number): Promise<RoleServiceDto | null> {
    const result = await this.repository.findById(id);
    return result ? this.toDto(result) : null;
  }

  async findAll(): Promise<RoleServiceDto[]> {
    const results = await this.repository.findAll();
    return results.map((item) => this.toDto(item));
  }

  async findByName(name: string): Promise<RoleServiceDto | null> {
    const result = await this.repository.findByName(name);
    return result ? this.toDto(result) : null;
  }

  private toEntity(dto: RoleServiceDto): Role {
    const entity = new Role();
    if (dto.id !== undefined) {
      entity.id = dto.id;
    }
    entity.name = dto.name;
    return entity;
  }

  private toDto(entity: Role): RoleServiceDto {
    return {
      id: entity.id,
      name: entity.name,
    };
  }
}
