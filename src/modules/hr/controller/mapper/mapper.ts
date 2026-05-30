import {
  UserRequestDto,
  UserResponseDto,
} from '@modules/hr/controller/dto/hr.controller.dto';
import { UserServiceDto } from '@modules/hr/service/dto/hr.service.dto';

export function toServiceDto(dto: UserRequestDto): UserServiceDto {
  return {
    id: dto.id,
    firstName: dto.firstName,
    lastName: dto.lastName,
    birthDate: dto.birthDate ? new Date(dto.birthDate) : undefined,
  };
}

export function toResponseDto(dto: UserServiceDto): UserResponseDto {
  return {
    id: dto.id,
    firstName: dto.firstName,
    lastName: dto.lastName,
    birthDate: dto.birthDate?.toISOString(),
    createdAt: dto.createdAt?.toISOString(),
    updatedAt: dto.updatedAt?.toISOString(),
  };
}