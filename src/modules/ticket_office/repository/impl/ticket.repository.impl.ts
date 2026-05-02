import { Inject, Injectable, Optional } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import type { QueryRunner } from 'typeorm';
import { TicketEntity } from '../../entity/ticket.entity';
import { CreateTicketData, TicketRepository } from '../interface/ticket-repository.interface';
import { TICKET_QUERY_RUNNER } from '../ticket-repository.token';

@Injectable()
export class TicketRepositoryImpl implements TicketRepository {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    @Optional()
    @Inject(TICKET_QUERY_RUNNER)
    private readonly queryRunner?: QueryRunner,
  ) {}

  private get repository() {
    return this.geoDataSource.getRepository(TicketEntity, City.CENTRAL, this.queryRunner);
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
}