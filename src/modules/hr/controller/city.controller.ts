import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CityService } from '@modules/hr/service/city.service';
import { CityRequestDto, CityResponseDto } from '@modules/hr/controller/dto/hr.controller.dto';
import { CityServiceDto } from '@modules/hr/service/dto/hr.service.dto';
import { ApiResponse } from '@shared/infrastructure/http/api/response/ApiResponse';
import { createApiResponse } from '@shared/infrastructure/http/api.helper';

@ApiTags('hr-cities')
@Controller('hr/cities')
export class CityController {
  constructor(private readonly service: CityService) {}

  @Post()
  async save(@Body() city: CityRequestDto): Promise<ApiResponse<CityResponseDto>> {
    const saved = await this.service.save(this.toServiceDto(city));
    return createApiResponse(this.toResponseDto(saved));
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<ApiResponse<void>> {
    await this.service.delete(Number(id));
    return createApiResponse(undefined);
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<ApiResponse<CityResponseDto | null>> {
    const result = await this.service.findById(Number(id));
    return createApiResponse(result ? this.toResponseDto(result) : null);
  }

  @Get()
  async findAll(): Promise<ApiResponse<CityResponseDto[]>> {
    const results = await this.service.findAll();
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  @Get('by-country/:country')
  async findByCountry(@Param('country') country: string): Promise<ApiResponse<CityResponseDto[]>> {
    const results = await this.service.findByCountry(country);
    return createApiResponse(results.map((item) => this.toResponseDto(item)));
  }

  @Get('by-name/:name/country/:country')
  async findByNameAndCountry(
    @Param('name') name: string,
    @Param('country') country: string,
  ): Promise<ApiResponse<CityResponseDto | null>> {
    const result = await this.service.findByNameAndCountry(name, country);
    return createApiResponse(result ? this.toResponseDto(result) : null);
  }

  private toServiceDto(dto: CityRequestDto): CityServiceDto {
    return {
      id: dto.id,
      name: dto.name,
      country: dto.country,
    };
  }

  private toResponseDto(dto: CityServiceDto): CityResponseDto {
    return {
      id: dto.id,
      name: dto.name,
      country: dto.country,
    };
  }
}
