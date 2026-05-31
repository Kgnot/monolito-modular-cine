import { Inject, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { PhoneEntity } from '../persistence/entity/phone.entity';
import { type PhoneRepository, PHONE_REPOSITORY_TOKEN } from '../persistence/repository/interfaces/phone.repository';
import { type UserRepository, USER_REPOSITORY_TOKEN } from '../persistence/repository/interfaces/user.repository';
import { AddPhoneDto, PhoneDto } from './dto/phone.dto';
import { PhoneServiceMapper } from './mapper/phone.mapper';

@Injectable()
export class PhoneService {
  private readonly logger = new Logger(PhoneService.name);

  constructor(
    @Inject(PHONE_REPOSITORY_TOKEN)
    private readonly phoneRepo: PhoneRepository,
    @Inject(USER_REPOSITORY_TOKEN)
    private readonly userRepo: UserRepository,
  ) {}

  async addPhone(dto: AddPhoneDto): Promise<PhoneDto> {
    const user = await this.userRepo.findById(dto.userId);
    if (!user) throw new NotFoundException(`User ${dto.userId} not found`);

    const entity = new PhoneEntity();
    entity.id = randomUUID();
    entity.userId = dto.userId;
    entity.number = dto.number;
    entity.type = dto.type ?? null;
    entity.isPrimary = dto.isPrimary ?? false;
    const saved = await this.phoneRepo.save(entity);
    return PhoneServiceMapper.toDto(saved);
  }

  async findByUserId(userId: string): Promise<PhoneDto[]> {
    const entities = await this.phoneRepo.findByUserId(userId);
    return entities.map(PhoneServiceMapper.toDto);
  }

  async delete(id: string): Promise<void> {
    const entity = await this.phoneRepo.findById(id);
    if (!entity) throw new NotFoundException(`Phone ${id} not found`);
    await this.phoneRepo.delete(id);
  }
}
