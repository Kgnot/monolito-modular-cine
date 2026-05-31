import { IdentificationTypeEntity } from '../../entity/identification-type.entity';

export interface IdentificationTypeRepository {
  findAll(): Promise<IdentificationTypeEntity[]>;
  findById(id: number): Promise<IdentificationTypeEntity | null>;
  findByCode(code: string): Promise<IdentificationTypeEntity | null>;
}

export const IDENTIFICATION_TYPE_REPOSITORY_TOKEN = Symbol('IdentificationTypeRepository');
