import { PhoneEntity } from '../../entity/phone.entity';

export interface PhoneRepository {
  save(phone: PhoneEntity): Promise<PhoneEntity>;
  findById(id: string): Promise<PhoneEntity | null>;
  findByUserId(userId: string): Promise<PhoneEntity[]>;
  findPrimaryByUserId(userId: string): Promise<PhoneEntity | null>;
  delete(id: string): Promise<void>;
}

export const PHONE_REPOSITORY_TOKEN = Symbol('PhoneRepository');
