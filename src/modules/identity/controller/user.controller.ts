import { Controller, Get, Param, Post } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

import { UserService } from '../service/user.service';
import { UserResponse } from './dto/user.response';
import { UserControllerMapper } from './mapper/user.mapper';

@ApiTags('Identity - Users')
@Controller('identity/users')
export class UserController {
  constructor(private readonly userService: UserService) {}


  // @Get(':id')
  // @ApiOperation({ summary: 'Get user by ID' })
  // @ApiOkResponse({ type: UserResponse })
  // async findById(@Param('id') id: string): Promise<UserResponse> {
  //   const dto = await this.userService.findById(id);
  //
  //   return UserControllerMapper.toResponse(dto);
  // }
}
