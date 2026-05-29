import { Body, Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { MobilityHistoryService } from '@modules/hr/service/mobility-history.service';
import {
  MobilityHistoryRequestDto,
  MobilityHistoryResponseDto,
} from '@modules/hr/controller/dto/hr.controller.dto';
import { MobilityHistoryServiceDto } from '@modules/hr/service/dto/hr.service.dto';
import { ApiResponse } from '@shared/infrastructure/http/api/response/ApiResponse';
import { createApiResponse } from '@shared/infrastructure/http/api.helper';

@ApiTags('hr-mobility-histories')
@Controller('hr/mobility-histories')
export class MobilityHistoryController {
  constructor(private readonly service: MobilityHistoryService) {}

  @Post()
  async save(@Body() record: MobilityHistoryRequestDto): Promise<ApiResponse<MobilityHistoryResponseDto>> {
    const saved = await this.service.save(this.toServiceDto(record));
    return createApiResponse(this.toResponseDto(saved));
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<ApiResponse<void>> {
    await this.service.delete(id);
    return createApiResponse(undefined);
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<ApiResponse<MobilityHistoryResponseDto | null>> {
    const result = await this.service.findById(id);
    return createApiResponse(result ? this.toResponseDto(result) : null);
  }

  @Get()
  async findAll(): Promise<ApiResponse<MobilityHistoryResponseDto[]>> {
    const results = await this.service.findAll();
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  @Get('by-employee/:employeeId')
  async findByEmployeeId(@Param('employeeId') employeeId: string): Promise<ApiResponse<MobilityHistoryResponseDto[]>> {
    const results = await this.service.findByEmployeeId(employeeId);
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  @Get('by-transfer-date-range')
  async findByTransferDateRange(
    @Query('from') from: string,
    @Query('to') to: string,
  ): Promise<ApiResponse<MobilityHistoryResponseDto[]>> {
    const results = await this.service.findByTransferDateRange(new Date(from), new Date(to));
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  @Get('by-approved-by/:approvedById')
  async findByApprovedById(
    @Param('approvedById') approvedById: string,
  ): Promise<ApiResponse<MobilityHistoryResponseDto[]>> {
    const results = await this.service.findByApprovedById(approvedById);
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  private toServiceDto(dto: MobilityHistoryRequestDto): MobilityHistoryServiceDto {
    return {
      id: dto.id,
      employeeId: dto.employeeId,
      fromCityId: dto.fromCityId,
      toCityId: dto.toCityId,
      fromExternalMultiplexId: dto.fromExternalMultiplexId,
      toExternalMultiplexId: dto.toExternalMultiplexId,
      transferDate: new Date(dto.transferDate),
      reason: dto.reason,
      approvedById: dto.approvedById,
    };
  }

  private toResponseDto(dto: MobilityHistoryServiceDto): MobilityHistoryResponseDto {
    return {
      id: dto.id,
      employeeId: dto.employeeId,
      fromCityId: dto.fromCityId,
      toCityId: dto.toCityId,
      fromExternalMultiplexId: dto.fromExternalMultiplexId,
      toExternalMultiplexId: dto.toExternalMultiplexId,
      transferDate: dto.transferDate?.toISOString(),
      reason: dto.reason,
      approvedById: dto.approvedById,
    };
  }
}
