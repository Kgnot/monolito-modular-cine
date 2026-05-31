import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import type { QueryRunner } from 'typeorm';
import { TicketEntity } from '../../entity/ticket.entity';
import {
  CreateTicketData,
  TicketRepository,
} from '../interface/ticket-repository.interface';

@Injectable()
export class TicketRepositoryImpl implements TicketRepository {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private city: City,
    private readonly queryRunner?: QueryRunner,
  ) {}

  private get repository() {
    return this.geoDataSource.getRepository(
      TicketEntity,
      this.city,
      this.queryRunner,
    );
  }

  async create(ticket: CreateTicketData): Promise<TicketEntity> {
    const entity = this.repository.create(ticket);
    return this.repository.save(entity);
  }

  async findAll(): Promise<TicketEntity[]> {
    return this.repository.find({ order: { id: 'ASC' } });
  }

  async findById(id: string): Promise<TicketEntity | null> {
    return this.repository.findOneBy({ id });
  }

  async deleteById(id: string): Promise<boolean> {
    const result = await this.repository.delete({ id });
    return (result.affected ?? 0) > 0;
  }
}
