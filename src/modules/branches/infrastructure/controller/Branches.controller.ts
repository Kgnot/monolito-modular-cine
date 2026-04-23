import { Body, Controller, Logger, Post } from "@nestjs/common";
import { CreateMultiplexUseCase } from "../../application/usecase/CreateMultiplex.usecase";

type CreateMultiplexBody = {
  name: string;
};

@Controller("branches/multiplexes")
export class BranchesController {
  private readonly logger = new Logger(BranchesController.name);

  constructor(private readonly createMultiplexUseCase: CreateMultiplexUseCase) {}

  @Post()
  async createMultiplex(@Body() body: CreateMultiplexBody) {
    this.logger.log(`Creating multiplex: ${body.name}`);

    await this.createMultiplexUseCase.execute({ name: body.name });

    this.logger.log(`Multiplex created: ${body.name}`);
    return { message: "Multiplex created" };
  }
}