import { Inject, Injectable } from "@nestjs/common";
import { GEOCODER_SERVICE, type GeocoderService } from "../../domain/service/GeocoderService";
import { CreateBranchCommand } from "./command/CreateBranch.command";
import { Branch } from "../../domain/Branch";
import { Result } from "@shared/utils/Result";
import type { EventBus } from "@shared/domain/EventBus";
import type { BranchRepository } from "../port/in/BranchRepository";
import { Location } from "../../domain/vo/Location";

@Injectable()
export class CreateBranchUseCase {
    constructor(
        @Inject("BranchRepository") private readonly branchRepository: BranchRepository,
        @Inject(GEOCODER_SERVICE) private readonly geocoderService: GeocoderService,
        @Inject("EVENT_BUS") private eventBus: EventBus
    ) { }

    async execute(cmd: CreateBranchCommand): Promise<Result<void>> {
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
        }


        // create the branch entity
        const branch = Branch.create(name, location.getValue(), address);
        if (branch.isError()) {
            return Result.error(branch.getError());
        }
        // save the branch to the repository
        const repoResult = await this.branchRepository.save(branch.getValue());

        if (repoResult.isError()) {
            return Result.error(repoResult.getError());
        }
        // publish the events
        const events = branch.getValue().pullDomainEvents();
        await this.eventBus.publish(events);

        return Result.ok(undefined);
    }
}