import { IdentificationEntity } from '../../entity/identification.entity';

export interface IdentificationRepository {
  save(identification: IdentificationEntity): Promise<IdentificationEntity>;
  findById(id: string): Promise<IdentificationEntity | null>;
  findByUserId(userId: string): Promise<IdentificationEntity[]>;
  findPrimaryByUserId(userId: string): Promise<IdentificationEntity | null>;
  findByTypeAndNumber(typeId: number, number: string): Promise<IdentificationEntity | null>;
  delete(id: string): Promise<void>;
}

export const IDENTIFICATION_REPOSITORY_TOKEN = Symbol('IdentificationRepository');
