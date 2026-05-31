import { Module } from '@nestjs/common';

import { USER_REPOSITORY_TOKEN } from './persistence/repository/interfaces/user.repository';
import { EMAIL_REPOSITORY_TOKEN } from './persistence/repository/interfaces/email.repository';
import { PHONE_REPOSITORY_TOKEN } from './persistence/repository/interfaces/phone.repository';
import { IDENTIFICATION_REPOSITORY_TOKEN } from './persistence/repository/interfaces/identification.repository';
import { IDENTIFICATION_TYPE_REPOSITORY_TOKEN } from './persistence/repository/interfaces/identification-type.repository';
import { UserRepositoryImpl } from './persistence/repository/impl/user.repository.impl';
import { EmailRepositoryImpl } from './persistence/repository/impl/email.repository.impl';
import { PhoneRepositoryImpl } from './persistence/repository/impl/phone.repository.impl';
import { IdentificationRepositoryImpl } from './persistence/repository/impl/identification.repository.impl';
import { IdentificationTypeRepositoryImpl } from './persistence/repository/impl/identification-type.repository.impl';

import { UserService } from './service/user.service';
import { EmailService } from './service/email.service';
import { PhoneService } from './service/phone.service';
import { IdentificationTypeService } from './service/identification-type.service';

import { UserController } from './controller/user.controller';
import { EmailController } from './controller/email.controller';
import { PhoneController } from './controller/phone.controller';
import { IdentificationTypeController } from './controller/identification-type.controller';

import { IDENTITY_API_TOKEN } from './api/identity.api';
import { IdentityApiImpl } from './api/impl/identity.api.impl';
import { DatabaseModule } from '@database/database.module';
import {
  EmailEntity,
  IdentificationEntity,
  IdentificationTypeEntity,
  PhoneEntity,
  UserEntity,
} from '@modules/identity/persistence/entity';
import { CustomerController } from '@modules/identity/controller/customer.controller';
import { CustomerService } from '@modules/identity/service/customer.service';
import { CUSTOMER_REPOSITORY_TOKEN } from '@modules/identity/persistence/repository/interfaces/customer.repository';
import { CustomerRepositoryImpl } from '@modules/identity/persistence/repository/impl/customer.repository.impl';

@Module({
  imports: [
    DatabaseModule.forFeature([
      EmailEntity,
      IdentificationEntity,
      IdentificationTypeEntity,
      PhoneEntity,
      UserEntity,
    ]),
  ],
  controllers: [
    UserController,
    EmailController,
    PhoneController,
    IdentificationTypeController,
    CustomerController
  ],
  providers: [
    // Repositories
    { provide: USER_REPOSITORY_TOKEN, useClass: UserRepositoryImpl },
    { provide: EMAIL_REPOSITORY_TOKEN, useClass: EmailRepositoryImpl },
    { provide: PHONE_REPOSITORY_TOKEN, useClass: PhoneRepositoryImpl },
    {provide: CUSTOMER_REPOSITORY_TOKEN, useClass: CustomerRepositoryImpl},
    {
      provide: IDENTIFICATION_REPOSITORY_TOKEN,
      useClass: IdentificationRepositoryImpl,
    },
    {
      provide: IDENTIFICATION_TYPE_REPOSITORY_TOKEN,
      useClass: IdentificationTypeRepositoryImpl,
    },

    // Services
    UserService,
    EmailService,
    PhoneService,
    IdentificationTypeService,
    CustomerService,

    // API
    { provide: IDENTITY_API_TOKEN, useClass: IdentityApiImpl },
  ],
  exports: [IDENTITY_API_TOKEN],
})
export class IdentityModule {}
