import {
  Inject,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { PhoneEntity } from '../persistence/entity/phone.entity';
import { AddPhoneDto, PhoneDto } from './dto/phone.dto';
import { PhoneServiceMapper } from './mapper/phone.mapper';
import {
  IDENTITY_REPOSITORY_FACTORY_SYMBOL,
  type IdentityRepositoryFactory,
} from '@modules/identity/persistence/repository/factory/identity-repository.factory';

@Injectable()
export class PhoneService {
  private readonly logger = new Logger(PhoneService.name);

  constructor(
    @Inject(IDENTITY_REPOSITORY_FACTORY_SYMBOL)
    private readonly factory: IdentityRepositoryFactory,
  ) {}

  async addPhone(dto: AddPhoneDto): Promise<PhoneDto> {
    const userRepo = this.factory.userRepository();
    const phoneRepo = this.factory.phoneRepository();

    const user = await userRepo.findById(dto.userId);

    if (!user) {
      throw new NotFoundException(`User ${dto.userId} not found`);
    }

    const entity = new PhoneEntity();

    entity.id = randomUUID();
    entity.userId = dto.userId;
    entity.number = dto.number;
    entity.type = dto.type ?? null;
    entity.isPrimary = dto.isPrimary ?? false;

    const saved = await phoneRepo.save(entity);

    return PhoneServiceMapper.toDto(saved);
  }

  async findByUserId(userId: string): Promise<PhoneDto[]> {
    const entities = await this.factory
      .phoneRepository()
      .findByUserId(userId);

    return entities.map(PhoneServiceMapper.toDto);
  }

  async delete(id: string): Promise<void> {
    const repo = this.factory.phoneRepository();

    const entity = await repo.findById(id);

    if (!entity) {
      throw new NotFoundException(`Phone ${id} not found`);
    }

    await repo.delete(id);
  }
}