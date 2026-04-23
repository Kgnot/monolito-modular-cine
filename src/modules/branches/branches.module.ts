import { Module } from "@nestjs/common";
import { SharedKernelModule } from "@shared/infrastructure/shared-kernel.module";
import { MultiplexRepositoryImpl } from "./infrastructure/persistence/repository/MultiplexRepositoryImpl";
import { BranchesController } from "./infrastructure/controller/Branches.controller";
import { CreateMultiplexUseCase } from "./application/usecase/CreateMultiplex.usecase";

@Module({
    imports: [SharedKernelModule.register("inmemory")],
    controllers: [BranchesController],
    providers: [
        CreateMultiplexUseCase,
        {
            provide: "MultiplexRepository",
            useClass: MultiplexRepositoryImpl
        }
    ],
    exports: []
})
export class BranchesModule { }