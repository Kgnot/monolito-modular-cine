import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { GEO_REPOSITORY_FACTORY_TOKEN } from '../persistence/repository/tokens';
import type { GeoRepositoryFactory } from '../persistence/factory/geo-city-repository.factory';
import { City } from '@database/region';
import { ShowResponseDto } from '../controller/dto/show.dto';
import { CreateShowDto, UpdateShowDto } from '../controller/dto/create-show.dto';
import { Show } from '../persistence/entity/show.entity';
import { EnrichShowUseCase } from '@modules/scheduling/service/use-cases/enrich-show.usecase';
import { AUDITORIUM_RPC_TOKEN, type AuditoriumRpc } from '@modules/scheduling/rpc/auditorio.rpc';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';
import { Logger } from '@nestjs/common';
import { ShowFilters } from '@modules/scheduling/persistence/repository/typeorm/filters/show.filters';

@Injectable()
export class ShowService {
  private readonly logger = new Logger(ShowService.name);
  private readonly CACHE_TTL = 60 * 5; // 5 minutos

  constructor(
    @Inject(CACHE_MANAGER) private readonly cache: Cache,
    @Inject(GEO_REPOSITORY_FACTORY_TOKEN)
    private readonly geoFactory: GeoRepositoryFactory,
    private readonly enrichShowUseCase: EnrichShowUseCase,
    @Inject(AUDITORIUM_RPC_TOKEN)
    private readonly auditoriumRpc: AuditoriumRpc,
  ) {}

  async findAll(
    city: string,
    filters: ShowFilters = {},
  ): Promise<Omit<ShowResponseDto, 'seats'>[]> {
    const cacheKey = `shows:${city}:${filters.date ?? ''}:${filters.dateFrom ?? ''}:${filters.dateTo ?? ''}:${filters.movieId ?? ''}:${filters.auditoriumId ?? ''}`;

    const cached = await this.cache.get<Omit<ShowResponseDto, 'seats'>[]>(cacheKey);
    if (cached) {
      this.logger.debug(`Cache hit — ${cacheKey}`);
      return cached;
    }

    const result = await this.geoFactory
      .forCity(city as City)
      .showRepository()
      .findByFilters(filters);

    if (result.isError()) return [];

    const factory = this.geoFactory.forCity(city as City);
    const enriched = await Promise.all(
      result.getValue().map(async (show) => {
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

        return {
          id: show.id,
          movie: { id: movie.id, title: movie.title || '', imgUrl: movie.imgUrl ?? null },
          format: { id: format.id, code: format.code },
          language: { id: language.id, code: language.code },
          auditorium,
          startTime: show.startTime.toISOString(),
          durationMin: show.durationMin,
          basePrice: show.basePrice,
        };
      }),
    );

    await this.cache.set(cacheKey, enriched, this.CACHE_TTL);
    return enriched;
  }

  async findById(id: string, city: string): Promise<ShowResponseDto | null> {
    const result = await this.geoFactory
      .forCity(city as City)
      .showRepository()
      .findById(id);
    if (result.isError()) return null;
    return this.enrichShowUseCase.execute(result.getValue(), city);
  }

  async create(dto: CreateShowDto, city: string): Promise<{ id: string }> {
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

    // invalidar cache de la ciudad y fecha del show creado
    await this.invalidateCacheForCity(city);
    return { id: show.id };
  }

  async update(id: string, dto: UpdateShowDto, city: string): Promise<{ id: string }> {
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

    await this.invalidateCacheForCity(city);
    return { id: show.id };
  }

  async delete(id: string, city: string): Promise<void> {
    const repo = this.geoFactory.forCity(city as City).showRepository();
    const findResult = await repo.findById(id);
    if (findResult.isError() || !findResult.getValue()) {
      throw new NotFoundException(`Show with id ${id} not found`);
    }
    const deleteResult = await repo.delete(id);
    if (deleteResult.isError()) throw deleteResult.getError();

    await this.invalidateCacheForCity(city);
  }

  // cache-manager v5 no soporta invalidación por patrón,
  // así que guardamos un set de keys por ciudad para poder borrarlas
  private async invalidateCacheForCity(city: string): Promise<void> {
    const keysKey = `cache_keys:${city}`;
    const keys = await this.cache.get<string[]>(keysKey) ?? [];
    await Promise.all(keys.map((k) => this.cache.del(k)));
    await this.cache.del(keysKey);
    this.logger.debug(`Cache invalidado para ciudad: ${city}`);
  }
}