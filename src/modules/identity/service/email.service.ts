import {
  ConflictException, Inject,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { EmailEntity } from '../persistence/entity/email.entity';
import { AddEmailDto, EmailDto } from './dto/email.dto';
import { EmailServiceMapper } from './mapper/email.mapper';
import {
  IDENTITY_REPOSITORY_FACTORY_SYMBOL,
  type IdentityRepositoryFactory,
} from '@modules/identity/persistence/repository/factory/identity-repository.factory';

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);

  constructor(
    @Inject(IDENTITY_REPOSITORY_FACTORY_SYMBOL)
    private readonly factory: IdentityRepositoryFactory,
  ) {}

  async addEmail(dto: AddEmailDto): Promise<EmailDto> {
    const userRepo = this.factory.userRepository();
    const emailRepo = this.factory.emailRepository();

    const user = await userRepo.findById(dto.userId);

    if (!user) {
      throw new NotFoundException(`User ${dto.userId} not found`);
    }

    const existing = await emailRepo.findByEmail(dto.email);

    if (existing) {
      throw new ConflictException(`Email ${dto.email} already registered`);
    }

    const entity = new EmailEntity();

    entity.id = randomUUID();
    entity.userId = dto.userId;
    entity.email = dto.email;
    entity.isPrimary = dto.isPrimary ?? false;

    const saved = await emailRepo.save(entity);

    return EmailServiceMapper.toDto(saved);
  }

  async findByUserId(userId: string): Promise<EmailDto[]> {
    const entities = await this.factory
      .emailRepository()
      .findByUserId(userId);

    return entities.map(EmailServiceMapper.toDto);
  }

  async delete(id: string): Promise<void> {
    const repo = this.factory.emailRepository();

    const entity = await repo.findById(id);

    if (!entity) {
      throw new NotFoundException(`Email ${id} not found`);
    }

    await repo.delete(id);
  }
}