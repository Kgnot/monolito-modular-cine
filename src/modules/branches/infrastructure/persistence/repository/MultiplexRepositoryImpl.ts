import { Injectable } from "@nestjs/common";
import type { MultiplexRepository } from "@/modules/branches/application/port/in/MultiplexRepository";
import { Multiplex } from "@/modules/branches/domain/Multiplex";
import { Result } from "@shared/utils/Result";

@Injectable()
export class MultiplexRepositoryImpl implements MultiplexRepository {
  // In-memory store for quick local testing
  private readonly store = new Map<string, Multiplex>();

  async save(multiplex: Multiplex): Promise<Result<void>> {
    this.store.set(multiplex.id.value, multiplex);
    return Result.ok(undefined);
  }

  async findById(multiplexId: string): Promise<Result<Multiplex>> {
    const multiplex = this.store.get(multiplexId);

    if (!multiplex) {
      return Result.error(new Error(`Multiplex with id ${multiplexId} not found`));
    }

    return Result.ok(multiplex);
  }

  async delete(multiplexId: string): Promise<Result<void>> {
    const exists = this.store.has(multiplexId);

    if (!exists) {
      return Result.error(new Error(`Multiplex with id ${multiplexId} not found`));
    }

    this.store.delete(multiplexId);
    return Result.ok(undefined);
  }
}