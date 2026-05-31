import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';
import { ApiCreatedResponse, ApiNoContentResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { EmailService } from '../service/email.service';
import { AddEmailRequest } from './dto/email.request';
import { EmailResponse } from './dto/email.response';
import { EmailControllerMapper } from './mapper/email.mapper';

@ApiTags('Identity - Emails')
@Controller('identity/emails')
export class EmailController {
  constructor(private readonly emailService: EmailService) {}

  @Post()
  @ApiOperation({ summary: 'Add email to a user' })
  @ApiCreatedResponse({ type: EmailResponse })
  async add(@Body() body: AddEmailRequest): Promise<EmailResponse> {
    const dto = await this.emailService.addEmail({
      userId: body.userId,
      email: body.email,
      isPrimary: body.isPrimary,
    });
    return EmailControllerMapper.toResponse(dto);
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Get all emails for a user' })
  @ApiOkResponse({ type: EmailResponse, isArray: true })
  async findByUser(@Param('userId') userId: string): Promise<EmailResponse[]> {
    const dtos = await this.emailService.findByUserId(userId);
    return dtos.map(EmailControllerMapper.toResponse);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete an email' })
  @ApiNoContentResponse()
  async delete(@Param('id') id: string): Promise<void> {
    await this.emailService.delete(id);
  }
}
