import { Body, Controller, Logger, Post } from "@nestjs/common";
import { CreateMultiplexUseCase } from "../../application/usecase/CreateMultiplex.usecase";

type CreateMultiplexBody = {
  branchId: string;
  name: string;
};

@Controller("multiplex")
export class MultiplexController {
  private readonly logger = new Logger(MultiplexController.name);

  constructor(private readonly createMultiplexUseCase: CreateMultiplexUseCase) { }

  @Post()
  async createMultiplex(@Body() body: CreateMultiplexBody) {
    this.logger.log(`Creating multiplex: ${body.name}`);

    const result = await this.createMultiplexUseCase.execute({ branchId: body.branchId, name: body.name });

    if (result.isError()) {
      this.logger.error(`Failed to create multiplex: ${result.getError().message}`);
      return { message: "Failed to create multiplex", error: result.getError().message };
    }

    this.logger.log(`Multiplex created: ${body.name}`);
    return { message: "Multiplex created" };
  }
}