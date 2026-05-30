import { Inject, Injectable } from '@nestjs/common';
import type { UserRepository } from '@modules/hr/persistence/repository/interfaces/user.repository';
import { USER_REPOSITORY_TOKEN } from '@modules/hr/persistence/repository/interfaces/user.repository';
import { User } from '@modules/hr/persistence/entity/user.entity';
import { UserServiceDto } from '@modules/hr/service/dto/hr.service.dto';

@Injectable()
export class UserService {
  constructor(
    @Inject(USER_REPOSITORY_TOKEN)
    private readonly repository: UserRepository,
  ) {}

  async save(user: UserServiceDto): Promise<UserServiceDto> {
    const saved = await this.repository.save(this.toEntity(user));
    return this.toDto(saved);
  }

  delete(id: string): Promise<void> {
    return this.repository.delete(id);
  }

  async findById(id: string): Promise<UserServiceDto | null> {
    const result = await this.repository.findById(id);
    return result ? this.toDto(result) : null;
  }

  async findAll(): Promise<UserServiceDto[]> {
    const results = await this.repository.findAll();
    return results.map((item) => this.toDto(item));
  }

  async findByName(firstName: string, lastName: string): Promise<UserServiceDto[]> {
    const results = await this.repository.findByName(firstName, lastName);
    return results.map((item) => this.toDto(item));
  }

  async findByEmail(email: string): Promise<UserServiceDto[]> {
    const results = await this.repository.findByEmail(email);
    return results.map((item) => this.toDto(item));
  }

  private toEntity(dto: UserServiceDto): User {
    const entity = new User();
    if (dto.id !== undefined) {
      entity.id = dto.id;
    }
    entity.email = dto.email;
    entity.firstName = dto.firstName;
    entity.lastName = dto.lastName;
    if (dto.birthDate !== undefined) {
      entity.birthDate = dto.birthDate;
    }
    if (dto.createdAt !== undefined) {
      entity.createdAt = dto.createdAt;
    }
    if (dto.updatedAt !== undefined) {
      entity.updatedAt = dto.updatedAt;
    }
    return entity;
  }

  private toDto(entity: User): UserServiceDto {
    return {
      id: entity.id,
      email: entity.email,
      firstName: entity.firstName,
      lastName: entity.lastName,
      birthDate: entity.birthDate,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }
}
