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
import { CreateCustomerUseCase } from '@modules/identity/service/usecase/create-customer.use-case';
import { IDENTITY_REPOSITORY_FACTORY_SYMBOL } from '@modules/identity/persistence/repository/factory/identity-repository.factory';
import { IdentityRepositoryFactoryImpl } from '@modules/identity/persistence/repository/factory/identity-repository-factory.impl';
import { IDENTITY_UNIT_OF_WORK, IdentityUnitOfWork } from '@modules/identity/utils/unit-of-work';
import { LoginController } from '@modules/identity/controller/login';
import { LoginService } from '@modules/identity/service/login.service';
import { Customer } from '@modules/identity/persistence/entity/customer.entity';
import { DatabaseModule } from '@database/database.module';
import { HRModule } from '@modules/hr/hr.module';
import { HR_API_TOKEN } from '@modules/hr/api/hr.api';
import { HR_RPC_TOKEN } from './rpc/hr.rpc';

@Module({
  imports: [
    DatabaseModule.forFeature([
      EmailEntity,
      IdentificationEntity,
      IdentificationTypeEntity,
      PhoneEntity,
      UserEntity,
      Customer,
    ]),
    HRModule,
  ],
  controllers: [
    UserController,
    EmailController,
    PhoneController,
    IdentificationTypeController,
    CustomerController,
    LoginController
  ],
  providers: [
    // Repositories
    { provide: USER_REPOSITORY_TOKEN, useClass: UserRepositoryImpl },
    { provide: EMAIL_REPOSITORY_TOKEN, useClass: EmailRepositoryImpl },
    { provide: PHONE_REPOSITORY_TOKEN, useClass: PhoneRepositoryImpl },
    { provide: CUSTOMER_REPOSITORY_TOKEN, useClass: CustomerRepositoryImpl },
    {
      provide: IDENTIFICATION_REPOSITORY_TOKEN,
      useClass: IdentificationRepositoryImpl,
    },
    {
      provide: IDENTIFICATION_TYPE_REPOSITORY_TOKEN,
      useClass: IdentificationTypeRepositoryImpl,
    },
    {
      provide: IDENTITY_UNIT_OF_WORK,
      useClass: IdentityUnitOfWork,
    },

    // Services
    UserService,
    EmailService,
    PhoneService,
    IdentificationTypeService,
    CustomerService,
    CreateCustomerUseCase,
    LoginService,
    // Factory
    {
      provide: IDENTITY_REPOSITORY_FACTORY_SYMBOL,
      useClass: IdentityRepositoryFactoryImpl,
    },
    {
      provide: 'IDENTITY_QUERY_RUNNER',
      useValue: undefined,
    },

    // API
    { provide: IDENTITY_API_TOKEN, useClass: IdentityApiImpl },
    // Alias HR RPC token to existing HR API provider so we can inject an RPC interface
    { provide: HR_RPC_TOKEN, useExisting: HR_API_TOKEN },
  ],
  exports: [IDENTITY_API_TOKEN],
})
export class IdentityModule {}
