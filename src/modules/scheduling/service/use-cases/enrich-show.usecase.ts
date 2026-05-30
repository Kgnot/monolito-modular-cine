// @modules/scheduling/service/use-cases/enrichShow.usecase.ts
import { Inject, Injectable, Logger } from '@nestjs/common';
import { City } from '@database/region';
import { Show } from '../../persistence/entity/show.entity';
import { ShowResponseDto } from '../../controller/dto/show.dto';
import { GEO_REPOSITORY_FACTORY_TOKEN } from '../../persistence/repository/tokens';
import type { GeoRepositoryFactory } from '../../persistence/factory/geo-city-repository.factory';
import {
  AUDITORIUM_RPC_TOKEN,
  type AuditoriumRpc,
} from '../../rpc/auditorio.rpc';
import { SEATS_RPC_TOKEN, type SeatsRpc } from '../../rpc/branches.rpc';

@Injectable()
export class EnrichShowUseCase {
  private logger = new Logger('EnrichShowUseCase');
  constructor(
    @Inject(GEO_REPOSITORY_FACTORY_TOKEN)
    private readonly geoFactory: GeoRepositoryFactory,
    @Inject(AUDITORIUM_RPC_TOKEN)
    private readonly auditoriumRpc: AuditoriumRpc,
    @Inject(SEATS_RPC_TOKEN)
    private readonly seatsRpc: SeatsRpc,
  ) {}

  async execute(show: Show, city: string): Promise<ShowResponseDto> {
    this.logger.debug('Entramos a enriquecer por batches');
    const factory = this.geoFactory.forCity(city as City);
    const seatIds = (show.seats ?? []).map((s) => s.seatId);
    const [movieResult, formatResult, languageResult, auditorium, seatInfos] =
      await Promise.all([
        factory.movieRepository().findById(show.movieId),
        factory.formatRepository().findById(show.formatId),
        factory.languageRepository().findById(show.languageId),
        this.auditoriumRpc.getAuditoriumById(show.auditoriumId, city as City),
        this.seatsRpc.getSeatsByIds(seatIds, city as City),
      ]);
    if (movieResult.isError()) throw movieResult.getError();
    if (formatResult.isError()) throw formatResult.getError();
    if (languageResult.isError()) throw languageResult.getError();

    const movie = movieResult.getValue();
    const format = formatResult.getValue();
    const language = languageResult.getValue();

    const seatInfoMap = new Map(seatInfos.map((s) => [s.seatId, s]));

    // batch de status — solo los únicos
    const statusIds = [...new Set((show.seats ?? []).map((s) => s.statusId))];
    const statusResults = await Promise.all(
      statusIds.map((id) => factory.showSeatStatusRepository().findById(id)),
    );
    const statusMap = new Map(
      statusIds.map((id, i) => [
        id,
        statusResults[i].isError()
          ? { id, code: 'UNKNOWN' }
          : {
              id: statusResults[i].getValue().id,
              code: statusResults[i].getValue().code,
            },
      ]),
    );

    const seats = (show.seats ?? []).map((seat) => {
      const info = seatInfoMap.get(seat.seatId);
      return {
        id: seat.id,
        seatId: seat.seatId,
        row: info?.row ?? null,
        number: info?.number ?? null,
        seatType: info?.seatType ?? null,
        status: statusMap.get(seat.statusId) ?? {
          id: seat.statusId,
          code: 'UNKNOWN',
        },
        reservedUntil: seat.reservedUntil?.toISOString() ?? null,
        customerId: seat.customerId ?? null,
      };
    });

    return {
      id: show.id,
      movie: {
        id: movie.id,
        title: movie.title || '',
        imgUrl: movie.imgUrl ?? null,
      },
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
