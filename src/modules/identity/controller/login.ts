import { Body, Controller, Post } from '@nestjs/common';
import {
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';

import { LoginService } from '../service/login.service';
import { LoginRequest } from '@modules/identity/controller/dto/user.request';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class LoginResultDto {
  @ApiProperty()
  userId: string;

  @ApiPropertyOptional()
  employeeId?: string;

  @ApiPropertyOptional()
  customerId?: string;

  @ApiProperty()
  roleId: number;

  @ApiProperty()
  role: string;
}


@ApiTags('Identity - Login')
@Controller('identity/login')
export class LoginController {
  constructor(
    private readonly loginService: LoginService,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Login by email',
  })
  @ApiOkResponse({
    type: LoginResultDto,
  })
  async login(
    @Body() body: LoginRequest,
  ): Promise<LoginResultDto> {
    return this.loginService.login(body.email);
  }
}