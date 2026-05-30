import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { EmployeeService } from '@modules/hr/service/employee.service';
import { EmployeeRequestDto, EmployeeResponseDto } from '@modules/hr/controller/dto/hr.controller.dto';
import { EmployeeServiceDto } from '@modules/hr/service/dto/hr.service.dto';
import { ApiResponse } from '@shared/infrastructure/http/api/response/ApiResponse';
import { createApiResponse } from '@shared/infrastructure/http/api.helper';

@ApiTags('hr-employees')
@Controller('hr/employees')
export class EmployeeController {
  constructor(private readonly service: EmployeeService) {}

  @ApiOperation({ summary: 'Create or update an employee' })
  @ApiBody({ type: EmployeeRequestDto })
  @Post()
  async save(@Body() employee: EmployeeRequestDto): Promise<ApiResponse<EmployeeResponseDto>> {
    const saved = await this.service.save(this.toServiceDto(employee));
    return createApiResponse(this.toResponseDto(saved));
  }

  @ApiOperation({ summary: 'Delete an employee by id' })
  @ApiParam({ name: 'id', description: 'Employee identifier' })
  @Delete(':id')
  async delete(@Param('id') id: string): Promise<ApiResponse<void>> {
    await this.service.delete(id);
    return createApiResponse(undefined);
  }

  @ApiOperation({ summary: 'Get an employee by id' })
  @ApiParam({ name: 'id', description: 'Employee identifier' })
  @Get(':id')
  async findById(@Param('id') id: string): Promise<ApiResponse<EmployeeResponseDto | null>> {
    const result = await this.service.findById(id);
    return createApiResponse(result ? this.toResponseDto(result) : null);
  }

  @ApiOperation({ summary: 'List all employees' })
  @Get()
  async findAll(): Promise<ApiResponse<EmployeeResponseDto[]>> {
    const results = await this.service.findAll();
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  @ApiOperation({ summary: 'List active employees' })
  @Get('active')
  async findActive(): Promise<ApiResponse<EmployeeResponseDto[]>> {
    const results = await this.service.findActive();
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  @ApiOperation({ summary: 'Get an employee by user id' })
  @ApiParam({ name: 'userId', description: 'User identifier' })
  @Get('by-user/:userId')
  async findByUserId(@Param('userId') userId: string): Promise<ApiResponse<EmployeeResponseDto | null>> {
    const result = await this.service.findByUserId(userId);
    return createApiResponse(result ? this.toResponseDto(result) : null);
  }

  @ApiOperation({ summary: 'Get an employee by employee code' })
  @ApiParam({ name: 'employeeCode', description: 'Employee code' })
  @Get('by-code/:employeeCode')
  async findByEmployeeCode(
    @Param('employeeCode') employeeCode: string,
  ): Promise<ApiResponse<EmployeeResponseDto | null>> {
    const result = await this.service.findByEmployeeCode(employeeCode);
    return createApiResponse(result ? this.toResponseDto(result) : null);
  }

  @ApiOperation({ summary: 'List employees by city id' })
  @ApiParam({ name: 'cityId', description: 'City identifier' })
  @Get('by-city/:cityId')
  async findByCityId(@Param('cityId') cityId: string): Promise<ApiResponse<EmployeeResponseDto[]>> {
    const results = await this.service.findByCityId(Number(cityId));
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  private toServiceDto(dto: EmployeeRequestDto): EmployeeServiceDto {
    return {
      id: dto.id,
      userId: dto.userId,
      employeeCode: dto.employeeCode,
      contractStartDate: new Date(dto.contractStartDate),
      currentSalary: dto.currentSalary,
      cityId: dto.cityId,
      externalMultiplexId: dto.externalMultiplexId,
      isActive: dto.isActive,
    };
  }

  private toResponseDto(dto: EmployeeServiceDto): EmployeeResponseDto {
    return {
      id: dto.id,
      userId: dto.userId,
      employeeCode: dto.employeeCode,
      contractStartDate: dto.contractStartDate?.toISOString(),
      currentSalary: dto.currentSalary,
      cityId: dto.cityId,
      externalMultiplexId: dto.externalMultiplexId,
      isActive: dto.isActive,
    };
  }
}
