import { Inject, Injectable, Logger } from '@nestjs/common';
import {
  IDENTITY_REPOSITORY_FACTORY_SYMBOL,
  type IdentityRepositoryFactory,
} from '@modules/identity/persistence/repository/factory/identity-repository.factory';

export interface IdentificationTypeDto {
  id: number;
  code: string;
  name: string;
}

@Injectable()
export class IdentificationTypeService {
  private readonly logger = new Logger(
    IdentificationTypeService.name,
  );

  constructor(
    @Inject(IDENTITY_REPOSITORY_FACTORY_SYMBOL)
    private readonly factory: IdentityRepositoryFactory,
  ) {}

  async findAll(): Promise<IdentificationTypeDto[]> {
    const entities = await this.factory
      .identificationTypeRepository()
      .findAll();

    return entities.map((e) => ({
      id: e.id,
      code: e.code,
      name: e.name,
    }));
  }
}