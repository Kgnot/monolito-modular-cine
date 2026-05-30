import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { ApiBody, ApiOperation, ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { UserService } from '@modules/hr/service/user.service';
import {
  UserRequestDto,
  UserResponseDto,
} from '@modules/hr/controller/dto/hr.controller.dto';
import { ApiResponse } from '@shared/infrastructure/http/api/response/ApiResponse';
import { createApiResponse } from '@shared/infrastructure/http/api.helper';
import {
  toResponseDto,
  toServiceDto,
} from '@modules/hr/controller/mapper/mapper';

@ApiTags('hr-users')
@Controller('hr/users')
export class UserController {
  constructor(private readonly service: UserService) {}

  @ApiOperation({ summary: 'Create or update a user' })
  @ApiBody({ type: UserRequestDto })
  @Post()
  async save(
    @Body() user: UserRequestDto,
  ): Promise<ApiResponse<UserResponseDto>> {
    const saved = await this.service.save(toServiceDto(user));
    return createApiResponse(toResponseDto(saved));
  }

  @ApiOperation({ summary: 'Delete a user by id' })
  @ApiParam({ name: 'id', description: 'User identifier' })
  @Delete(':id')
  async delete(@Param('id') id: string): Promise<ApiResponse<void>> {
    await this.service.delete(id);
    return createApiResponse(undefined);
  }

  @ApiOperation({ summary: 'List users by first and last name' })
  @ApiQuery({ name: 'firstName', required: true, description: 'First name' })
  @ApiQuery({ name: 'lastName', required: true, description: 'Last name' })
  @Get('by-name')
  async findByName(
    @Query('firstName') firstName: string,
    @Query('lastName') lastName: string,
  ): Promise<ApiResponse<UserResponseDto[]>> {
    const results = await this.service.findByName(firstName, lastName);
    return createApiResponse(results.map((item) => toResponseDto(item)));
  }

  @ApiOperation({ summary: 'List all users' })
  @Get()
  async findAll(): Promise<ApiResponse<UserResponseDto[]>> {
    const results = await this.service.findAll();
    return createApiResponse(results.map((item) => toResponseDto(item)));
  }

  @ApiOperation({ summary: 'Get a user by id' })
  @ApiParam({ name: 'id', description: 'User identifier' })
  @Get(':id')
  async findById(
    @Param('id') id: string,
  ): Promise<ApiResponse<UserResponseDto | null>> {
    const result = await this.service.findById(id);
    return createApiResponse(result ? toResponseDto(result) : null);
  }
}
