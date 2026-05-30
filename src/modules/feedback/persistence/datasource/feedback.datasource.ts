import { Injectable } from "@nestjs/common";
import { EntityManager, EntityTarget, QueryRunner, Repository } from "typeorm";
import { GeoDatasourceService } from "../../../../database/geo-datasource.service";
import { City } from "../../../../database/region";

@Injectable()
export class FeedbackDatasource {
    constructor(private readonly geoDatasourceService: GeoDatasourceService) {}

    getRepository<T extends object>(entity: EntityTarget<T>, city: City, manager?: EntityManager): Repository<T> {
        if (manager) {
            return manager.getRepository(entity);
        }

        return this.geoDatasourceService.getRepository(entity, city);
    }

    async createQueryRunner(city: City): Promise<QueryRunner> {
        return this.geoDatasourceService.createQueryRunner(city);
    }
}