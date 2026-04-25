import { Inject, Injectable } from "@nestjs/common";
import { GEOCODER_SERVICE, type GeocoderService } from "../../domain/service/GeocoderService";
import { CreateBranchCommand } from "./command/CreateBranch.command";
import { Branch } from "../../domain/Branch";
import { Result } from "@shared/utils/Result";
import type { EventBus } from "@shared/domain/EventBus";
import { Location } from "../../domain/vo/Location";
import { GEO_REPOSITORY_FACTORY_TOKEN, type GeoRepositoryFactory } from "../port/out/GeoRepositoryFactory";

@Injectable()
export class CreateBranchUseCase {
    constructor(
        @Inject(GEO_REPOSITORY_FACTORY_TOKEN) private readonly geoFactory: GeoRepositoryFactory,
        @Inject(GEOCODER_SERVICE) private readonly geocoderService: GeocoderService,
        @Inject("EVENT_BUS") private eventBus: EventBus
    ) { }

    async execute(cmd: CreateBranchCommand): Promise<Result<void>> {
        //create factory - sheap
        const factory = this.geoFactory.forCity(cmd.city);
        const errors: Error[] = [];
        //evaluate
        const { name, lat, lon } = cmd;
        const location = Location.create(lat, lon);
        let address = "";
        if (location.isError()) {
            return Result.error(location.getError());
        }
        // resolve the address using the geocoder service - no problem if it fails
        const addressResult = await this.geocoderService.resolveAddress(location.getValue());
        if (addressResult.isSuccess()) {
            address = addressResult.getValue();
        } else {
            errors.push(addressResult.getError());
        }


        // create the branch entity
        const branchResult = Branch.create(name, location.getValue(), address);
        if (branchResult.isError()) {
            return Result.error(branchResult.getError());
        }
        const branch = branchResult.getValue();
        // create repository: 
        const branchRepository = factory.createBranchRepository();
        // save the branch to the repository
        // need recreate dto
        const repoResult = await branchRepository.save({
            id: branch.id.value,
            name: branch.name,
            city_id: cmd.city_id,
            city_name: cmd.city,
            address: branch.address,
            is_active: true,
            location: [branch.location.lon, branch.location.lat]
        });

        if (repoResult.isError()) {
            branch.pullDomainEvents(); // clear the events since the branch was not saved
            return Result.error(repoResult.getError());
        }
        // publish the events
        const events = branchResult.getValue().pullDomainEvents();
        await this.eventBus.publish(events);

        return Result.ok(undefined, errors); // Ok, but maybe have some errors
    }
}