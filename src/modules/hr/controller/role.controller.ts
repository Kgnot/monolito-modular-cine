import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { RoleService } from '@modules/hr/service/role.service';
import { RoleRequestDto, RoleResponseDto } from '@modules/hr/controller/dto/hr.controller.dto';
import { RoleServiceDto } from '@modules/hr/service/dto/hr.service.dto';
import { ApiResponse } from '@shared/infrastructure/http/api/response/ApiResponse';
import { createApiResponse } from '@shared/infrastructure/http/api.helper';

@ApiTags('hr-roles')
@Controller('hr/roles')
export class RoleController {
  constructor(private readonly service: RoleService) {}

  @ApiOperation({ summary: 'Create or update a role' })
  @ApiBody({ type: RoleRequestDto })
  @Post()
  async save(@Body() role: RoleRequestDto): Promise<ApiResponse<RoleResponseDto>> {
    const saved = await this.service.save(this.toServiceDto(role));
    return createApiResponse(this.toResponseDto(saved));
  }

  @ApiOperation({ summary: 'Delete a role by id' })
  @ApiParam({ name: 'id', description: 'Role identifier' })
  @Delete(':id')
  async delete(@Param('id') id: string): Promise<ApiResponse<void>> {
    await this.service.delete(Number(id));
    return createApiResponse(undefined);
  }

  @ApiOperation({ summary: 'Get a role by id' })
  @ApiParam({ name: 'id', description: 'Role identifier' })
  @Get(':id')
  async findById(@Param('id') id: string): Promise<ApiResponse<RoleResponseDto | null>> {
    const result = await this.service.findById(Number(id));
    return createApiResponse(result ? this.toResponseDto(result) : null);
  }

  @ApiOperation({ summary: 'List all roles' })
  @Get()
  async findAll(): Promise<ApiResponse<RoleResponseDto[]>> {
    const results = await this.service.findAll();
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  @ApiOperation({ summary: 'Get a role by name' })
  @ApiParam({ name: 'name', description: 'Role name' })
  @Get('by-name/:name')
  async findByName(@Param('name') name: string): Promise<ApiResponse<RoleResponseDto | null>> {
    const result = await this.service.findByName(name);
    return createApiResponse(result ? this.toResponseDto(result) : null);
  }

  private toServiceDto(dto: RoleRequestDto): RoleServiceDto {
    return {
      id: dto.id,
      name: dto.name,
    };
  }

  private toResponseDto(dto: RoleServiceDto): RoleResponseDto {
    return {
      id: dto.id,
      name: dto.name,
    };
  }
}
