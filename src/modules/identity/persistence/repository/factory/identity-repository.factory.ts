import { CustomerRepository } from '@modules/identity/persistence/repository/interfaces/customer.repository';
import { EmailRepository } from '@modules/identity/persistence/repository/interfaces/email.repository';
import { PhoneRepository } from '@modules/identity/persistence/repository/interfaces/phone.repository';
import { IdentificationRepository } from '@modules/identity/persistence/repository/interfaces/identification.repository';
import { IdentificationTypeRepository } from '@modules/identity/persistence/repository/interfaces/identification-type.repository';
import { UserRepository } from '@modules/identity/persistence/repository/interfaces/user.repository';

export interface IdentityRepositoryFactory {
  userRepository(): UserRepository;
  customerRepository(): CustomerRepository;
  emailRepository(): EmailRepository;
  phoneRepository(): PhoneRepository;
  identificationRepository(): IdentificationRepository;
  identificationTypeRepository(): IdentificationTypeRepository;
}

export const IDENTITY_REPOSITORY_FACTORY_SYMBOL = Symbol(
  'IDENTITY_REPOSITORY_FACTORY',
);
