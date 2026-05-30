import { ConflictException, Inject, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { UserEntity } from '../persistence/entity/user.entity';
import { IdentificationEntity } from '@modules/identity/persistence/entity';
import { PhoneEntity } from '../persistence/entity/phone.entity';
import { EmailEntity } from '../persistence/entity/email.entity';
import { type UserRepository, USER_REPOSITORY_TOKEN } from '../persistence/repository/interfaces/user.repository';
import { type EmailRepository, EMAIL_REPOSITORY_TOKEN } from '../persistence/repository/interfaces/email.repository';
import { type PhoneRepository, PHONE_REPOSITORY_TOKEN } from '../persistence/repository/interfaces/phone.repository';
import { type IdentificationRepository, IDENTIFICATION_REPOSITORY_TOKEN } from '../persistence/repository/interfaces/identification.repository';
import { UserDto, RegisterUserDto, LoginDto } from './dto/user.dto';
import { UserServiceMapper } from './mapper/user.mapper';

@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);

  constructor(
    @Inject(USER_REPOSITORY_TOKEN)
    private readonly userRepo: UserRepository,
    @Inject(EMAIL_REPOSITORY_TOKEN)
    private readonly emailRepo: EmailRepository,
    @Inject(PHONE_REPOSITORY_TOKEN)
    private readonly phoneRepo: PhoneRepository,
    @Inject(IDENTIFICATION_REPOSITORY_TOKEN)
    private readonly identificationRepo: IdentificationRepository,
  ) {}

  async register(dto: RegisterUserDto): Promise<UserDto> {
    this.logger.log(`Registering user with email: ${dto.email}`);

    const existing = await this.emailRepo.findByEmail(dto.email);
    if (existing) throw new ConflictException(`Email ${dto.email} already registered`);

    const user = new UserEntity();
    user.id = randomUUID();
    user.firstName = dto.firstName;
    user.lastName = dto.lastName;
    user.birthDate = dto.birthDate ?? null;
    const savedUser = await this.userRepo.save(user);

    const email = new EmailEntity();
    email.id = randomUUID();
    email.userId = savedUser.id;
    email.email = dto.email;
    email.isPrimary = true;
    const savedEmail = await this.emailRepo.save(email);

    let savedPhone= {} as PhoneEntity;
    if (dto.phone) {
      const phone = new PhoneEntity();
      phone.id = randomUUID();
      phone.userId = savedUser.id;
      phone.number = dto.phone;
      phone.isPrimary = true;
      savedPhone = await this.phoneRepo.save(phone);
    }

    const identification = new IdentificationEntity();
    identification.id = randomUUID();
    identification.userId = savedUser.id;
    identification.identificationTypeId = dto.identificationTypeId;
    identification.number = dto.identificationNumber;
    identification.isPrimary = true;
    await this.identificationRepo.save(identification);

    this.logger.log(`User registered successfully: ${savedUser.id}`);
    return UserServiceMapper.toDto(savedUser, savedEmail, savedPhone);
  }

  async login(dto: LoginDto): Promise<UserDto> {
    this.logger.log(`Login attempt for email: ${dto.email}`);

    const emailEntity = await this.emailRepo.findByEmail(dto.email);
    if (!emailEntity) throw new NotFoundException(`No user found with email: ${dto.email}`);

    const user = await this.userRepo.findById(emailEntity.userId);
    if (!user) throw new NotFoundException(`User not found`);

    const primaryPhone = await this.phoneRepo.findPrimaryByUserId(user.id);
    return UserServiceMapper.toDto(user, emailEntity, primaryPhone);
  }

  async findById(id: string): Promise<UserDto> {
    const user = await this.userRepo.findById(id);
    if (!user) throw new NotFoundException(`User ${id} not found`);

    const primaryEmail = await this.emailRepo.findPrimaryByUserId(id);
    const primaryPhone = await this.phoneRepo.findPrimaryByUserId(id);
    return UserServiceMapper.toDto(user, primaryEmail, primaryPhone);
  }
}
