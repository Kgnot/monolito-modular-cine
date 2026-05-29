import { BranchRepository } from "@/modules/branches/application/port/out/local/BranchRepository";
import { Branch } from "@/modules/branches/domain/Branch";
import { GeoDatasourceService } from "@database/geo-datasource.service";
import { Result } from "@shared/utils/Result";
import { BranchEntity } from "../entity/branches.entity";
import { City } from "@database/region";
import { BranchApplicationDto } from "@/modules/branches/application/dto/BranchApplication.dto";
import { Location } from "@/modules/branches/domain/vo/Location";
import { BaseRepositoryImpl } from "../../BaseRepositoryImpl";
import { QueryRunner } from "typeorm";
import { BranchEntityNotFoundInfException } from "../../../error/BranchPersistence.error";

export class BranchRepositoryImpl extends BaseRepositoryImpl implements BranchRepository {

    constructor(
        private readonly geoDataSource: GeoDatasourceService,
        private readonly city: City,
        private readonly queryRunner?: QueryRunner
    ) {
        super();
    }


    async save(branch: BranchApplicationDto): Promise<Result<void>> {
        return this.tryCatch(async () => {
            const repo = this.geoDataSource.getRepository(BranchEntity, this.city, this.queryRunner);
            const entity = repo.create({
                id: branch.id,
                name: branch.name,
                city_id: branch.city_id,
                city_name: branch.city_name,
                address: branch.address,
                is_active: true, location: {
                    type: "Point",
                    coordinates: branch.location // [lon, lat]
                }
            });
            await repo.save(entity);
        });
    }

    async findById(id: string): Promise<Result<Branch>> {
        return this.tryCatch(async () => {
            const repo = this.geoDataSource.getRepository(BranchEntity, this.city, this.queryRunner);
            // find entity
            const entity = await repo.findOne({ where: { id } });
            if (!entity) throw new BranchEntityNotFoundInfException(id);
            // location mapping, if error, probably the database has invalid states
            const locationResult = Location.create(
                entity.location.coordinates[1],
                entity.location.coordinates[0]
            );
            if (locationResult.isError()) throw locationResult.getError();

            const branchResult = Branch.rehydrate({
                id: entity.id,
                name: entity.name,
                address: entity.address,
                location: locationResult.getValue(),
            });
            if (branchResult.isError()) throw branchResult.getError();

            return branchResult.getValue();
        });
    }

    async findAll(): Promise<Result<Branch[]>> {
        return this.tryCatch(async () => {
            const repo = this.geoDataSource.getRepository(BranchEntity, this.city, this.queryRunner);
            const entities = await repo.find({ where: { city_name: this.city } });
            const branches: Branch[] = [];
            for (const entity of entities) {
                const locationResult = Location.create(
                    entity.location.coordinates[1],
                    entity.location.coordinates[0]
                );
                if (locationResult.isError()) throw locationResult.getError();

                const branchResult = Branch.rehydrate({
                    id: entity.id,
                    name: entity.name,
                    address: entity.address,
                    location: locationResult.getValue(),
                });
                if (branchResult.isError()) throw branchResult.getError();
                branches.push(branchResult.getValue());
            }
            return branches;
        });
    }
}