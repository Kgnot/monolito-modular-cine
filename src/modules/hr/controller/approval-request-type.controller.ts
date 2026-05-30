import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { ApprovalRequestTypeService } from '@modules/hr/service/approval-request-type.service';
import {
  ApprovalRequestTypeRequestDto,
  ApprovalRequestTypeResponseDto,
} from '@modules/hr/controller/dto/hr.controller.dto';
import { ApprovalRequestTypeServiceDto } from '@modules/hr/service/dto/hr.service.dto';
import { ApiResponse } from '@shared/infrastructure/http/api/response/ApiResponse';
import { createApiResponse } from '@shared/infrastructure/http/api.helper';

@ApiTags('hr-approval-request-types')
@Controller('hr/approval-request-types')
export class ApprovalRequestTypeController {
  constructor(private readonly service: ApprovalRequestTypeService) {}

  @ApiOperation({ summary: 'Create or update an approval request type' })
  @ApiBody({ type: ApprovalRequestTypeRequestDto })
  @Post()
  async save(
    @Body() type: ApprovalRequestTypeRequestDto,
  ): Promise<ApiResponse<ApprovalRequestTypeResponseDto>> {
    const saved = await this.service.save(this.toServiceDto(type));
    return createApiResponse(this.toResponseDto(saved));
  }

  @ApiOperation({ summary: 'Delete an approval request type by id' })
  @ApiParam({ name: 'id', description: 'Approval request type identifier' })
  @Delete(':id')
  async delete(@Param('id') id: string): Promise<ApiResponse<void>> {
    await this.service.delete(Number(id));
    return createApiResponse(undefined);
  }

  @ApiOperation({ summary: 'Get an approval request type by id' })
  @ApiParam({ name: 'id', description: 'Approval request type identifier' })
  @Get(':id')
  async findById(
    @Param('id') id: string,
  ): Promise<ApiResponse<ApprovalRequestTypeResponseDto | null>> {
    const result = await this.service.findById(Number(id));
    return createApiResponse(result ? this.toResponseDto(result) : null);
  }

  @ApiOperation({ summary: 'List all approval request types' })
  @Get()
  async findAll(): Promise<ApiResponse<ApprovalRequestTypeResponseDto[]>> {
    const results = await this.service.findAll();
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  @ApiOperation({ summary: 'Get an approval request type by code' })
  @ApiParam({ name: 'code', description: 'Approval request type code' })
  @Get('by-code/:code')
  async findByCode(@Param('code') code: string): Promise<ApiResponse<ApprovalRequestTypeResponseDto | null>> {
    const result = await this.service.findByCode(code);
    return createApiResponse(result ? this.toResponseDto(result) : null);
  }

  @ApiOperation({ summary: 'Get an approval request type by name' })
  @ApiParam({ name: 'name', description: 'Approval request type name' })
  @Get('by-name/:name')
  async findByName(@Param('name') name: string): Promise<ApiResponse<ApprovalRequestTypeResponseDto | null>> {
    const result = await this.service.findByName(name);
    return createApiResponse(result ? this.toResponseDto(result) : null);
  }

  private toServiceDto(dto: ApprovalRequestTypeRequestDto): ApprovalRequestTypeServiceDto {
    return {
      id: dto.id,
      code: dto.code,
      name: dto.name,
    };
  }

  private toResponseDto(dto: ApprovalRequestTypeServiceDto): ApprovalRequestTypeResponseDto {
    return {
      id: dto.id,
      code: dto.code,
      name: dto.name,
    };
  }
}
