import { Inject, Injectable, Optional } from '@nestjs/common';
import type { QueryRunner } from 'typeorm';

import { GeoDatasourceService } from '@database/geo-datasource.service';

import { IdentityRepositoryFactory } from './identity-repository.factory';
import { UserRepositoryImpl } from '@modules/identity/persistence/repository/impl/user.repository.impl';
import { CustomerRepository } from '@modules/identity/persistence/repository/interfaces/customer.repository';
import { EmailRepository } from '@modules/identity/persistence/repository/interfaces/email.repository';
import { EmailRepositoryImpl } from '@modules/identity/persistence/repository/impl/email.repository.impl';
import { PhoneRepository } from '@modules/identity/persistence/repository/interfaces/phone.repository';
import { IdentificationRepository } from '@modules/identity/persistence/repository/interfaces/identification.repository';
import { IdentificationRepositoryImpl } from '@modules/identity/persistence/repository/impl/identification.repository.impl';
import { PhoneRepositoryImpl } from '@modules/identity/persistence/repository/impl/phone.repository.impl';
import { IdentificationTypeRepositoryImpl } from '@modules/identity/persistence/repository/impl/identification-type.repository.impl';
import { IdentificationTypeRepository } from '@modules/identity/persistence/repository/interfaces/identification-type.repository';
import { CustomerRepositoryImpl } from '@modules/identity/persistence/repository/impl/customer.repository.impl';
import { UserRepository } from '@modules/identity/persistence/repository/interfaces/user.repository';

@Injectable()
export class IdentityRepositoryFactoryImpl implements IdentityRepositoryFactory {
  constructor(
    private readonly geoDatasourceService: GeoDatasourceService,
    @Optional()
    @Inject('IDENTITY_QUERY_RUNNER')
    private readonly queryRunner?: QueryRunner,
  ) {}

  userRepository(): UserRepository {
    return new UserRepositoryImpl(this.geoDatasourceService, this.queryRunner);
  }

  customerRepository(): CustomerRepository {
    return new CustomerRepositoryImpl(
      this.geoDatasourceService,
      this.queryRunner,
    );
  }

  emailRepository(): EmailRepository {
    return new EmailRepositoryImpl(this.geoDatasourceService, this.queryRunner);
  }

  phoneRepository(): PhoneRepository {
    return new PhoneRepositoryImpl(this.geoDatasourceService, this.queryRunner);
  }

  identificationRepository(): IdentificationRepository {
    return new IdentificationRepositoryImpl(
      this.geoDatasourceService,
      this.queryRunner,
    );
  }

  identificationTypeRepository(): IdentificationTypeRepository {
    return new IdentificationTypeRepositoryImpl(
      this.geoDatasourceService,
      this.queryRunner,
    );
  }
}
