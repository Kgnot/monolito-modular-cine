import { Inject, Injectable, Logger } from '@nestjs/common';
import { type IdentificationTypeRepository, IDENTIFICATION_TYPE_REPOSITORY_TOKEN } from '../persistence/repository/interfaces/identification-type.repository';

export interface IdentificationTypeDto {
  id: number;
  code: string;
  name: string;
}

@Injectable()
export class IdentificationTypeService {
  private readonly logger = new Logger(IdentificationTypeService.name);

  constructor(
    @Inject(IDENTIFICATION_TYPE_REPOSITORY_TOKEN)
    private readonly repo: IdentificationTypeRepository,
  ) {}

  async findAll(): Promise<IdentificationTypeDto[]> {
    const entities = await this.repo.findAll();
    return entities.map((e) => ({ id: e.id, code: e.code, name: e.name }));
  }
}
