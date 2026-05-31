import { Inject, Injectable, Logger } from '@nestjs/common';
import { ConflictException } from '@nestjs/common';
import { randomUUID } from 'crypto';

import { CustomerDto } from '../dto/customer.dto';
import { Customer } from '@modules/loyalty/persistence/entity';
import { UserEntity } from '../../persistence/entity/user.entity';
import { EmailEntity } from '@modules/identity/persistence/entity';
import { PhoneEntity } from '@modules/identity/persistence/entity';
import { IdentificationEntity } from '../../persistence/entity';

import { CustomerServiceMapper } from '../mapper/customer.mapper';
import {
  IDENTITY_UNIT_OF_WORK,
  IdentityUnitOfWork,
} from '@modules/identity/utils/unit-of-work';
import { CreateCustomerCommand } from '@modules/identity/service/usecase/command/create-customer.command';

@Injectable()
export class CreateCustomerUseCase {
  private logger = new Logger('CreateCustomerUseCase');
  constructor(
    @Inject(IDENTITY_UNIT_OF_WORK)
    private readonly uow: IdentityUnitOfWork,
  ) {}

  async execute(cmd: CreateCustomerCommand): Promise<CustomerDto> {
    return this.uow.execute(async (qr) => {
      const userRepo = qr.userRepository();
      const emailRepo = qr.emailRepository();
      const phoneRepo = qr.phoneRepository();
      const identificationRepo = qr.identificationRepository();

      const customerRepo = qr.customerRepository();

      const existing = await emailRepo.findByEmail(cmd.email);
      if (existing)
        throw new ConflictException(`Email ${cmd.email} already registered`);

      const user = new UserEntity();
      user.id = randomUUID();
      user.firstName = cmd.firstName;
      user.lastName = cmd.lastName;
      user.birthDate = cmd.birthDate ?? null;
      const savedUser = await userRepo.save(user);

      const email = new EmailEntity();
      email.id = randomUUID();
      email.userId = savedUser.id;
      email.email = cmd.email;
      email.isPrimary = true;
      const savedEmail = await emailRepo.save(email);
      this.logger.debug('email registrado: ', savedEmail);
      if (cmd.phone) {
        const phone = new PhoneEntity();
        phone.id = randomUUID();
        phone.userId = savedUser.id;
        phone.number = cmd.phone;
        phone.isPrimary = true;
        await phoneRepo.save(phone);
      }

      const identification = new IdentificationEntity();
      identification.id = randomUUID();
      identification.userId = savedUser.id;
      identification.identificationTypeId = cmd.identificationTypeId;
      identification.number = cmd.identificationNumber;
      identification.isPrimary = true;
      await identificationRepo.save(identification);

      const customer = new Customer();
      customer.userId = savedUser.id;
      customer.cityId = cmd.cityId;
      customer.isActive = true;
      const savedCustomer = await customerRepo.save(customer);

      return CustomerServiceMapper.toDto(savedCustomer);
    });
  }
}
