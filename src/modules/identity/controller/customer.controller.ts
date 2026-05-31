import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CustomerService } from '../service/customer.service';
import { CustomerControllerMapper } from '@modules/identity/controller/mapper/customer.mapper';
import { CreateCustomerRequest } from '@modules/identity/controller/dto/customer.request';
import { CustomerResponse } from '@modules/identity/controller/dto/customer.response';
import { CreateCustomerUseCase } from '@modules/identity/service/usecase/create-customer.use-case';

@ApiTags('Identity - Customers')
@Controller('identity/customers')
export class CustomerController {
  constructor(
    private readonly customerService: CustomerService,
    private readonly createCustomerUseCase: CreateCustomerUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Register a new user and loyalty customer in one step' })
  @ApiCreatedResponse({ type: CustomerResponse })
  async create(@Body() body: CreateCustomerRequest): Promise<CustomerResponse> {
    const dto = await this.createCustomerUseCase.execute({
      firstName: body.firstName,
      lastName: body.lastName,
      birthDate: body.birthDate,
      email: body.email,
      phone: body.phone,
      identificationTypeId: body.identificationTypeId,
      identificationNumber: body.identificationNumber,
      cityId: body.cityId,
    });
    return CustomerControllerMapper.toResponse(dto);
  }

  @Get()
  @ApiOperation({ summary: 'List all customers' })
  @ApiOkResponse({ type: CustomerResponse, isArray: true })
  async findAll(): Promise<CustomerResponse[]> {
    const dtos = await this.customerService.findAll();
    return dtos.map(CustomerControllerMapper.toResponse);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get customer by ID' })
  @ApiOkResponse({ type: CustomerResponse })
  async findById(@Param('id') id: string): Promise<CustomerResponse> {
    const dto = await this.customerService.findById(id);
    return CustomerControllerMapper.toResponse(dto);
  }

  @Get('by-user/:userId')
  @ApiOperation({ summary: 'Get customerId by userId' })
  @ApiOkResponse({
    schema: {
      example: { customerId: '550e8400-e29b-41d4-a716-446655440000' },
    },
  })
  async findIdByUser(@Param('userId') userId: string): Promise<{ customerId: string }> {
    const dto = await this.customerService.findByUserId(userId);
    return { customerId: dto.id };
  }

  @Patch(':id/deactivate')
  @ApiOperation({ summary: 'Deactivate a customer' })
  @ApiOkResponse({ type: CustomerResponse })
  async deactivate(@Param('id') id: string): Promise<CustomerResponse> {
    const dto = await this.customerService.deactivate(id);
    return CustomerControllerMapper.toResponse(dto);
  }
}