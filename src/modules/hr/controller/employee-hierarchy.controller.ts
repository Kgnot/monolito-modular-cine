import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { EmployeeHierarchyService } from '@modules/hr/service/employee-hierarchy.service';
import {
  EmployeeHierarchyRequestDto,
  EmployeeHierarchyResponseDto,
} from '@modules/hr/controller/dto/hr.controller.dto';
import { EmployeeHierarchyServiceDto } from '@modules/hr/service/dto/hr.service.dto';
import { ApiResponse } from '@shared/infrastructure/http/api/response/ApiResponse';
import { createApiResponse } from '@shared/infrastructure/http/api.helper';

@ApiTags('hr-employee-hierarchies')
@Controller('hr/employee-hierarchies')
export class EmployeeHierarchyController {
  constructor(private readonly service: EmployeeHierarchyService) {}

  @Post()
  async save(
    @Body() record: EmployeeHierarchyRequestDto,
  ): Promise<ApiResponse<EmployeeHierarchyResponseDto>> {
    const saved = await this.service.save(this.toServiceDto(record));
    return createApiResponse(this.toResponseDto(saved));
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<ApiResponse<void>> {
    await this.service.delete(id);
    return createApiResponse(undefined);
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<ApiResponse<EmployeeHierarchyResponseDto | null>> {
    const result = await this.service.findById(id);
    return createApiResponse(result ? this.toResponseDto(result) : null);
  }

  @Get()
  async findAll(): Promise<ApiResponse<EmployeeHierarchyResponseDto[]>> {
    const results = await this.service.findAll();
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  @Get('by-employee/:employeeId')
  async findByEmployeeId(
    @Param('employeeId') employeeId: string,
  ): Promise<ApiResponse<EmployeeHierarchyResponseDto[]>> {
    const results = await this.service.findByEmployeeId(employeeId);
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  @Get('by-manager/:managerId')
  async findByManagerId(
    @Param('managerId') managerId: string,
  ): Promise<ApiResponse<EmployeeHierarchyResponseDto[]>> {
    const results = await this.service.findByManagerId(managerId);
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  @Get('active-by-employee/:employeeId')
  async findActiveByEmployeeId(
    @Param('employeeId') employeeId: string,
  ): Promise<ApiResponse<EmployeeHierarchyResponseDto | null>> {
    const result = await this.service.findActiveByEmployeeId(employeeId);
    return createApiResponse(result ? this.toResponseDto(result) : null);
  }

  private toServiceDto(dto: EmployeeHierarchyRequestDto): EmployeeHierarchyServiceDto {
    return {
      id: dto.id,
      employeeId: dto.employeeId,
      managerId: dto.managerId,
      startDate: new Date(dto.startDate),
      endDate: dto.endDate ? new Date(dto.endDate) : undefined,
    };
  }

  private toResponseDto(dto: EmployeeHierarchyServiceDto): EmployeeHierarchyResponseDto {
    return {
      id: dto.id,
      employeeId: dto.employeeId,
      managerId: dto.managerId,
      startDate: dto.startDate?.toISOString(),
      endDate: dto.endDate?.toISOString(),
    };
  }
}
