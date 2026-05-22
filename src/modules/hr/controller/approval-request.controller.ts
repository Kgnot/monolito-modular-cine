import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ApprovalRequestService } from '@modules/hr/service/approval-request.service';
import {
  ApprovalRequestRequestDto,
  ApprovalRequestResponseDto,
} from '@modules/hr/controller/dto/hr.controller.dto';
import { ApprovalRequestServiceDto } from '@modules/hr/service/dto/hr.service.dto';
import { ApiResponse } from '@shared/infrastructure/http/api/response/ApiResponse';
import { createApiResponse } from '@shared/infrastructure/http/api.helper';

@ApiTags('hr-approval-requests')
@Controller('hr/approval-requests')
export class ApprovalRequestController {
  constructor(private readonly service: ApprovalRequestService) {}

  @Post()
  async save(@Body() request: ApprovalRequestRequestDto): Promise<ApiResponse<ApprovalRequestResponseDto>> {
    const saved = await this.service.save(this.toServiceDto(request));
    return createApiResponse(this.toResponseDto(saved));
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<ApiResponse<void>> {
    await this.service.delete(id);
    return createApiResponse(undefined);
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<ApiResponse<ApprovalRequestResponseDto | null>> {
    const result = await this.service.findById(id);
    return createApiResponse(result ? this.toResponseDto(result) : null);
  }

  @Get()
  async findAll(): Promise<ApiResponse<ApprovalRequestResponseDto[]>> {
    const results = await this.service.findAll();
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  @Get('by-requester/:requesterId')
  async findByRequesterId(
    @Param('requesterId') requesterId: string,
  ): Promise<ApiResponse<ApprovalRequestResponseDto[]>> {
    const results = await this.service.findByRequesterId(requesterId);
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  @Get('by-status/:statusId')
  async findByStatusId(@Param('statusId') statusId: string): Promise<ApiResponse<ApprovalRequestResponseDto[]>> {
    const results = await this.service.findByStatusId(Number(statusId));
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  @Get('by-type/:typeId')
  async findByTypeId(@Param('typeId') typeId: string): Promise<ApiResponse<ApprovalRequestResponseDto[]>> {
    const results = await this.service.findByTypeId(Number(typeId));
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  @Get('by-approved-by/:approvedById')
  async findByApprovedById(
    @Param('approvedById') approvedById: string,
  ): Promise<ApiResponse<ApprovalRequestResponseDto[]>> {
    const results = await this.service.findByApprovedById(approvedById);
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  private toServiceDto(dto: ApprovalRequestRequestDto): ApprovalRequestServiceDto {
    return {
      id: dto.id,
      typeId: dto.typeId,
      requesterId: dto.requesterId,
      description: dto.description,
      statusId: dto.statusId,
      approvedById: dto.approvedById,
      resolvedAt: dto.resolvedAt ? new Date(dto.resolvedAt) : undefined,
    };
  }

  private toResponseDto(dto: ApprovalRequestServiceDto): ApprovalRequestResponseDto {
    return {
      id: dto.id,
      typeId: dto.typeId,
      requesterId: dto.requesterId,
      description: dto.description,
      statusId: dto.statusId,
      approvedById: dto.approvedById,
      createdAt: dto.createdAt?.toISOString(),
      resolvedAt: dto.resolvedAt?.toISOString(),
    };
  }
}
