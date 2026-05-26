import { Body, Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { UserService } from '@modules/hr/service/user.service';
import { UserRequestDto, UserResponseDto } from '@modules/hr/controller/dto/hr.controller.dto';
import { UserServiceDto } from '@modules/hr/service/dto/hr.service.dto';
import { ApiResponse } from '@shared/infrastructure/http/api/response/ApiResponse';
import { createApiResponse } from '@shared/infrastructure/http/api.helper';

@ApiTags('hr-users')
@Controller('hr/users')
export class UserController {
  constructor(private readonly service: UserService) {}

  @Post()
  async save(@Body() user: UserRequestDto): Promise<ApiResponse<UserResponseDto>> {
    const saved = await this.service.save(this.toServiceDto(user));
    return createApiResponse(this.toResponseDto(saved));
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<ApiResponse<void>> {
    await this.service.delete(id);
    return createApiResponse(undefined);
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<ApiResponse<UserResponseDto | null>> {
    const result = await this.service.findById(id);
    return createApiResponse(result ? this.toResponseDto(result) : null);
  }

  @Get()
  async findAll(): Promise<ApiResponse<UserResponseDto[]>> {
    const results = await this.service.findAll();
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  @Get('by-name')
  async findByName(
    @Query('firstName') firstName: string,
    @Query('lastName') lastName: string,
  ): Promise<ApiResponse<UserResponseDto[]>> {
    const results = await this.service.findByName(firstName, lastName);
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  private toServiceDto(dto: UserRequestDto): UserServiceDto {
    return {
      id: dto.id,
      firstName: dto.firstName,
      lastName: dto.lastName,
      birthDate: dto.birthDate ? new Date(dto.birthDate) : undefined,
    };
  }

  private toResponseDto(dto: UserServiceDto): UserResponseDto {
    return {
      id: dto.id,
      firstName: dto.firstName,
      lastName: dto.lastName,
      birthDate: dto.birthDate?.toISOString(),
      createdAt: dto.createdAt?.toISOString(),
      updatedAt: dto.updatedAt?.toISOString(),
    };
  }
}
