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
        const errors: Error[] = [];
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
        // save the branch to the repository
        const repoResult = await this.branchRepository.save(branch);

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