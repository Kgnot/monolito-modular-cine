import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ApprovalStatusService } from '@modules/hr/service/approval-status.service';
import {
  ApprovalStatusRequestDto,
  ApprovalStatusResponseDto,
} from '@modules/hr/controller/dto/hr.controller.dto';
import { ApprovalStatusServiceDto } from '@modules/hr/service/dto/hr.service.dto';
import { ApiResponse } from '@shared/infrastructure/http/api/response/ApiResponse';
import { createApiResponse } from '@shared/infrastructure/http/api.helper';

@ApiTags('hr-approval-statuses')
@Controller('hr/approval-statuses')
export class ApprovalStatusController {
  constructor(private readonly service: ApprovalStatusService) {}

  @Post()
  async save(@Body() status: ApprovalStatusRequestDto): Promise<ApiResponse<ApprovalStatusResponseDto>> {
    const saved = await this.service.save(this.toServiceDto(status));
    return createApiResponse(this.toResponseDto(saved));
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<ApiResponse<void>> {
    await this.service.delete(Number(id));
    return createApiResponse(undefined);
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<ApiResponse<ApprovalStatusResponseDto | null>> {
    const result = await this.service.findById(Number(id));
    return createApiResponse(result ? this.toResponseDto(result) : null);
  }

  @Get()
  async findAll(): Promise<ApiResponse<ApprovalStatusResponseDto[]>> {
    const results = await this.service.findAll();
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  @Get('by-code/:code')
  async findByCode(@Param('code') code: string): Promise<ApiResponse<ApprovalStatusResponseDto | null>> {
    const result = await this.service.findByCode(code);
    return createApiResponse(result ? this.toResponseDto(result) : null);
  }

  @Get('by-name/:name')
  async findByName(@Param('name') name: string): Promise<ApiResponse<ApprovalStatusResponseDto | null>> {
    const result = await this.service.findByName(name);
    return createApiResponse(result ? this.toResponseDto(result) : null);
  }

  private toServiceDto(dto: ApprovalStatusRequestDto): ApprovalStatusServiceDto {
    return {
      id: dto.id,
      code: dto.code,
      name: dto.name,
    };
  }

  private toResponseDto(dto: ApprovalStatusServiceDto): ApprovalStatusResponseDto {
    return {
      id: dto.id,
      code: dto.code,
      name: dto.name,
    };
  }
}
