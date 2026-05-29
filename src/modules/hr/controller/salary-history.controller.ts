import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { SalaryHistoryService } from '@modules/hr/service/salary-history.service';
import {
  SalaryHistoryRequestDto,
  SalaryHistoryResponseDto,
} from '@modules/hr/controller/dto/hr.controller.dto';
import { SalaryHistoryServiceDto } from '@modules/hr/service/dto/hr.service.dto';
import { ApiResponse } from '@shared/infrastructure/http/api/response/ApiResponse';
import { createApiResponse } from '@shared/infrastructure/http/api.helper';

@ApiTags('hr-salary-histories')
@Controller('hr/salary-histories')
export class SalaryHistoryController {
  constructor(private readonly service: SalaryHistoryService) {}

  @Post()
  async save(
    @Body() record: SalaryHistoryRequestDto,
  ): Promise<ApiResponse<SalaryHistoryResponseDto>> {
    const saved = await this.service.save(this.toServiceDto(record));
    return createApiResponse(this.toResponseDto(saved));
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<ApiResponse<void>> {
    await this.service.delete(id);
    return createApiResponse(undefined);
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<ApiResponse<SalaryHistoryResponseDto | null>> {
    const result = await this.service.findById(id);
    return createApiResponse(result ? this.toResponseDto(result) : null);
  }

  @Get()
  async findAll(): Promise<ApiResponse<SalaryHistoryResponseDto[]>> {
    const results = await this.service.findAll();
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  @Get('by-employee/:employeeId')
  async findByEmployeeId(
    @Param('employeeId') employeeId: string,
  ): Promise<ApiResponse<SalaryHistoryResponseDto[]>> {
    const results = await this.service.findByEmployeeId(employeeId);
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  @Get('current-by-employee/:employeeId')
  async findCurrentByEmployeeId(
    @Param('employeeId') employeeId: string,
  ): Promise<ApiResponse<SalaryHistoryResponseDto | null>> {
    const result = await this.service.findCurrentByEmployeeId(employeeId);
    return createApiResponse(result ? this.toResponseDto(result) : null);
  }

  private toServiceDto(dto: SalaryHistoryRequestDto): SalaryHistoryServiceDto {
    return {
      id: dto.id,
      employeeId: dto.employeeId,
      salary: dto.salary,
      startDate: new Date(dto.startDate),
      endDate: dto.endDate ? new Date(dto.endDate) : undefined,
      reason: dto.reason,
    };
  }

  private toResponseDto(dto: SalaryHistoryServiceDto): SalaryHistoryResponseDto {
    return {
      id: dto.id,
      employeeId: dto.employeeId,
      salary: dto.salary,
      startDate: dto.startDate?.toISOString(),
      endDate: dto.endDate?.toISOString(),
      reason: dto.reason,
    };
  }
}
