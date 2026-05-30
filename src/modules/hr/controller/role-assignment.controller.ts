import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { RoleAssignmentService } from '@modules/hr/service/role-assignment.service';
import {
  RoleAssignmentRequestDto,
  RoleAssignmentResponseDto,
} from '@modules/hr/controller/dto/hr.controller.dto';
import { RoleAssignmentServiceDto } from '@modules/hr/service/dto/hr.service.dto';
import { ApiResponse } from '@shared/infrastructure/http/api/response/ApiResponse';
import { createApiResponse } from '@shared/infrastructure/http/api.helper';

@ApiTags('hr-role-assignments')
@Controller('hr/role-assignments')
export class RoleAssignmentController {
  constructor(private readonly service: RoleAssignmentService) {}

  @ApiOperation({ summary: 'Create or update a role assignment' })
  @ApiBody({ type: RoleAssignmentRequestDto })
  @Post()
  async save(
    @Body() assignment: RoleAssignmentRequestDto,
  ): Promise<ApiResponse<RoleAssignmentResponseDto>> {
    const saved = await this.service.save(this.toServiceDto(assignment));
    return createApiResponse(this.toResponseDto(saved));
  }

  @ApiOperation({ summary: 'Delete a role assignment by id' })
  @ApiParam({ name: 'id', description: 'Role assignment identifier' })
  @Delete(':id')
  async delete(@Param('id') id: string): Promise<ApiResponse<void>> {
    await this.service.delete(id);
    return createApiResponse(undefined);
  }

  @ApiOperation({ summary: 'Get a role assignment by id' })
  @ApiParam({ name: 'id', description: 'Role assignment identifier' })
  @Get(':id')
  async findById(@Param('id') id: string): Promise<ApiResponse<RoleAssignmentResponseDto | null>> {
    const result = await this.service.findById(id);
    return createApiResponse(result ? this.toResponseDto(result) : null);
  }

  @ApiOperation({ summary: 'List all role assignments' })
  @Get()
  async findAll(): Promise<ApiResponse<RoleAssignmentResponseDto[]>> {
    const results = await this.service.findAll();
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  @ApiOperation({ summary: 'List role assignments by employee id' })
  @ApiParam({ name: 'employeeId', description: 'Employee identifier' })
  @Get('by-employee/:employeeId')
  async findByEmployeeId(
    @Param('employeeId') employeeId: string,
  ): Promise<ApiResponse<RoleAssignmentResponseDto[]>> {
    const results = await this.service.findByEmployeeId(employeeId);
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  @ApiOperation({ summary: 'List role assignments by role id' })
  @ApiParam({ name: 'roleId', description: 'Role identifier' })
  @Get('by-role/:roleId')
  async findByRoleId(@Param('roleId') roleId: string): Promise<ApiResponse<RoleAssignmentResponseDto[]>> {
    const results = await this.service.findByRoleId(Number(roleId));
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  @ApiOperation({ summary: 'List role assignments by city id' })
  @ApiParam({ name: 'cityId', description: 'City identifier' })
  @Get('by-city/:cityId')
  async findByCityId(@Param('cityId') cityId: string): Promise<ApiResponse<RoleAssignmentResponseDto[]>> {
    const results = await this.service.findByCityId(Number(cityId));
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  @ApiOperation({ summary: 'List active role assignments by employee id' })
  @ApiParam({ name: 'employeeId', description: 'Employee identifier' })
  @Get('active-by-employee/:employeeId')
  async findActiveByEmployeeId(
    @Param('employeeId') employeeId: string,
  ): Promise<ApiResponse<RoleAssignmentResponseDto[]>> {
    const results = await this.service.findActiveByEmployeeId(employeeId);
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  private toServiceDto(dto: RoleAssignmentRequestDto): RoleAssignmentServiceDto {
    return {
      id: dto.id,
      employeeId: dto.employeeId,
      roleId: dto.roleId,
      cityId: dto.cityId,
      externalMultiplexId: dto.externalMultiplexId,
      startDate: new Date(dto.startDate),
      endDate: dto.endDate ? new Date(dto.endDate) : undefined,
      changeReason: dto.changeReason,
      approvedById: dto.approvedById,
    };
  }

  private toResponseDto(dto: RoleAssignmentServiceDto): RoleAssignmentResponseDto {
    return {
      id: dto.id,
      employeeId: dto.employeeId,
      roleId: dto.roleId,
      cityId: dto.cityId,
      externalMultiplexId: dto.externalMultiplexId,
      startDate: dto.startDate?.toISOString(),
      endDate: dto.endDate?.toISOString(),
      changeReason: dto.changeReason,
      approvedById: dto.approvedById,
    };
  }
}
