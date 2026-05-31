import {
  UserRequestDto,
  UserResponseDto,
} from '@modules/hr/controller/dto/hr.controller.dto';
import { UserServiceDto } from '@modules/hr/service/dto/hr.service.dto';

export function toServiceDto(dto: UserRequestDto): UserServiceDto {
  return {
    id: dto.id,
    email: dto.email,
    firstName: dto.firstName,
    lastName: dto.lastName,
    birthDate: dto.birthDate ? new Date(dto.birthDate) : undefined,
  };
}

export function toResponseDto(dto: UserServiceDto): UserResponseDto {
  return {
    id: dto.id,
    email: dto.email,
    firstName: dto.firstName,
    lastName: dto.lastName,
    birthDate: formatDate(dto.birthDate),
    createdAt: formatDate(dto.createdAt),
    updatedAt: formatDate(dto.updatedAt),
  };
}

function formatDate(value?: Date | string): string | undefined {
  if (value === undefined || value === null) {
    return undefined;
  }

  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}
