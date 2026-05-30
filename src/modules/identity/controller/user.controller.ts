import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UserService } from '../service/user.service';
import { RegisterUserRequest, LoginRequest } from './dto/user.request';
import { UserResponse } from './dto/user.response';
import { UserControllerMapper } from './mapper/user.mapper';

@ApiTags('Identity - Users')
@Controller('identity/users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('register')
  @ApiOperation({ summary: 'Register a new user' })
  @ApiCreatedResponse({ type: UserResponse })
  async register(@Body() body: RegisterUserRequest): Promise<UserResponse> {
    const dto = await this.userService.register({
      firstName: body.firstName,
      lastName: body.lastName,
      birthDate: body.birthDate,
      email: body.email,
      phone: body.phone,
      identificationTypeId: body.identificationTypeId,
      identificationNumber: body.identificationNumber,
    });
    return UserControllerMapper.toResponse(dto);
  }

  @Post('login')
  @ApiOperation({ summary: 'Login with email' })
  @ApiOkResponse({ type: UserResponse })
  async login(@Body() body: LoginRequest): Promise<UserResponse> {
    const dto = await this.userService.login({ email: body.email });
    return UserControllerMapper.toResponse(dto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get user by ID' })
  @ApiOkResponse({ type: UserResponse })
  async findById(@Param('id') id: string): Promise<UserResponse> {
    const dto = await this.userService.findById(id);
    return UserControllerMapper.toResponse(dto);
  }
}
