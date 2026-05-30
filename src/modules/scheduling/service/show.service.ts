import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { GEO_REPOSITORY_FACTORY_TOKEN } from '../persistence/repository/tokens';
import type { GeoRepositoryFactory } from '../persistence/factory/geo-city-repository.factory';
import { City } from '@database/region';
import { ShowResponseDto } from '../controller/dto/show.dto';
import { CreateShowDto, UpdateShowDto } from '../controller/dto/create-show.dto';
import { Show } from '../persistence/entity/show.entity';
import {
  AUDITORIUM_RPC_TOKEN,
  type AuditoriumRpc,
} from '@modules/scheduling/rpc/auditorio.rpc';

@Injectable()
export class ShowService {
  constructor(
    @Inject(GEO_REPOSITORY_FACTORY_TOKEN)
    private readonly geoFactory: GeoRepositoryFactory,
    @Inject(AUDITORIUM_RPC_TOKEN)
    private readonly auditoriumRpc: AuditoriumRpc,
  ) {}

  async findAll(city: string): Promise<ShowResponseDto[]> {
    const result = await this.geoFactory
      .forCity(city as City)
      .showRepository()
      .findAll();
    if (result.isError()) return [];

    return Promise.all(
      result.getValue().map((show) => this.enrich(show, city)),
    );
  }

  async findById(id: string, city: string): Promise<ShowResponseDto | null> {
    const result = await this.geoFactory
      .forCity(city as City)
      .showRepository()
      .findById(id);
    if (result.isError()) return null;
    return this.enrich(result.getValue(), city);
  }

  async create(dto: CreateShowDto, city: string): Promise<ShowResponseDto> {
    const show = new Show();
    show.movieId = dto.movieId;
    show.formatId = dto.formatId;
    show.languageId = dto.languageId;
    show.auditoriumId = dto.auditoriumId;
    show.startTime = new Date(dto.startTime);
    show.durationMin = dto.durationMin ?? null;
    show.basePrice = dto.basePrice ?? null;

    const result = await this.geoFactory
      .forCity(city as City)
      .showRepository()
      .save(show);
    if (result.isError()) throw result.getError();

    const saved = await this.geoFactory
      .forCity(city as City)
      .showRepository()
      .findById(show.id);
    if (saved.isError()) throw saved.getError();
    return this.enrich(saved.getValue(), city);
  }

  async update(id: string, dto: UpdateShowDto, city: string): Promise<ShowResponseDto> {
    const repo = this.geoFactory.forCity(city as City).showRepository();

    const findResult = await repo.findById(id);
    if (findResult.isError() || !findResult.getValue()) {
      throw new NotFoundException(`Show with id ${id} not found`);
    }

    const show = findResult.getValue();
    if (dto.formatId !== undefined) show.formatId = dto.formatId;
    if (dto.languageId !== undefined) show.languageId = dto.languageId;
    if (dto.startTime !== undefined) show.startTime = new Date(dto.startTime);
    if (dto.durationMin !== undefined) show.durationMin = dto.durationMin;
    if (dto.basePrice !== undefined) show.basePrice = dto.basePrice;

    const saveResult = await repo.save(show);
    if (saveResult.isError()) throw saveResult.getError();
    return this.enrich(show, city);
  }

  async delete(id: string, city: string): Promise<void> {
    const repo = this.geoFactory.forCity(city as City).showRepository();

    const findResult = await repo.findById(id);
    if (findResult.isError() || !findResult.getValue()) {
      throw new NotFoundException(`Show with id ${id} not found`);
    }

    const deleteResult = await repo.delete(id);
    if (deleteResult.isError()) throw deleteResult.getError();
  }

  // -------------------------------------------------------

  private async enrich(show: Show, city: string): Promise<ShowResponseDto> {
    const factory = this.geoFactory.forCity(city as City);

    const [movieResult, formatResult, languageResult, auditorium] =
      await Promise.all([
        factory.movieRepository().findById(show.movieId),
        factory.formatRepository().findById(show.formatId),
        factory.languageRepository().findById(show.languageId),
        this.auditoriumRpc.getAuditoriumById(show.auditoriumId, city as City),
      ]);

    if (movieResult.isError()) throw movieResult.getError();
    if (formatResult.isError()) throw formatResult.getError();
    if (languageResult.isError()) throw languageResult.getError();

    const movie = movieResult.getValue();
    const format = formatResult.getValue();
    const language = languageResult.getValue();

    const seats = await Promise.all(
      (show.seats ?? []).map(async (seat) => {
        const statusResult = await factory
          .showSeatStatusRepository()
          .findById(seat.statusId);
        const status = statusResult.isError()
          ? { id: seat.statusId, code: 'UNKNOWN' }
          : { id: statusResult.getValue().id, code: statusResult.getValue().code };

        return {
          id: seat.id,
          seatId: seat.seatId,
          status,
          reservedUntil: seat.reservedUntil?.toISOString() ?? null,
          customerId: seat.customerId ?? null,
        };
      }),
    );bueno

    return {
      id: show.id,
      movie: { id: movie.id, title: movie.title || '', imgUrl: movie.imgUrl ?? null },
      format: { id: format.id, code: format.code },
      language: { id: language.id, code: language.code },
      auditorium,
      startTime: show.startTime.toISOString(),
      durationMin: show.durationMin,
      basePrice: show.basePrice,
      seats,
    };
  }
}