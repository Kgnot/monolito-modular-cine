import { ConflictException, Inject, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { EmailEntity } from '../persistence/entity/email.entity';
import { type EmailRepository, EMAIL_REPOSITORY_TOKEN } from '../persistence/repository/interfaces/email.repository';
import { type UserRepository, USER_REPOSITORY_TOKEN } from '../persistence/repository/interfaces/user.repository';
import { AddEmailDto, EmailDto } from './dto/email.dto';
import { EmailServiceMapper } from './mapper/email.mapper';

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);

  constructor(
    @Inject(EMAIL_REPOSITORY_TOKEN)
    private readonly emailRepo: EmailRepository,
    @Inject(USER_REPOSITORY_TOKEN)
    private readonly userRepo: UserRepository,
  ) {}

  async addEmail(dto: AddEmailDto): Promise<EmailDto> {
    const user = await this.userRepo.findById(dto.userId);
    if (!user) throw new NotFoundException(`User ${dto.userId} not found`);

    const existing = await this.emailRepo.findByEmail(dto.email);
    if (existing) throw new ConflictException(`Email ${dto.email} already registered`);

    const entity = new EmailEntity();
    entity.id = randomUUID();
    entity.userId = dto.userId;
    entity.email = dto.email;
    entity.isPrimary = dto.isPrimary ?? false;
    const saved = await this.emailRepo.save(entity);
    return EmailServiceMapper.toDto(saved);
  }

  async findByUserId(userId: string): Promise<EmailDto[]> {
    const entities = await this.emailRepo.findByUserId(userId);
    return entities.map(EmailServiceMapper.toDto);
  }

  async delete(id: string): Promise<void> {
    const entity = await this.emailRepo.findById(id);
    if (!entity) throw new NotFoundException(`Email ${id} not found`);
    await this.emailRepo.delete(id);
  }
}
