import { Body, Controller, Logger, Post } from "@nestjs/common";
import { CreateBranchUseCase } from "../../application/usecase/CreateBranchUseCase.usecase";

type CreateBranchBody = {
    name: string;
    lat: number;
    lon: number;
};


@Controller("/branches")
export class BranchController {
    private readonly logger = new Logger(BranchController.name);

    constructor(private readonly createBranchUseCase: CreateBranchUseCase) { }


    @Post()
    async createBranch(@Body() body: CreateBranchBody) {
        this.logger.log("Creating branch...");
        const result = await this.createBranchUseCase.execute({
            name: body.name,
            lat: body.lat,
            lon: body.lon
        });
        if (result.isError()) {
            this.logger.error(`Failed to create branch: ${result.getError().message}`);
            return { message: "Failed to create branch", error: result.getError().message };
        }
        this.logger.log("Branch created");
        return { message: "Branch created" };
    }

}