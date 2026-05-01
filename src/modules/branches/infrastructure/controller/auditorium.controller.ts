import { Body, Controller, Delete, Get, Logger, Param, Patch, Query, Post, UseFilters } from "@nestjs/common";
import { GetSeatsByAuditoriumUseCase } from "@/modules/branches/application/usecase/GetSeatsByAuditorium.usecase";
import { UpdateAuditoriumStatusUseCase } from "@/modules/branches/application/usecase/UpdateAuditoriumStatus.usecase";
import type { UpdateAuditoriumStatusRequest } from "./dto/request/UpdateAuditoriumStatus.request";
import { DeleteSeatUseCase } from "@/modules/branches/application/usecase/DeleteSeat.usecase";
import { DeleteAuditoriumUseCase } from "@/modules/branches/application/usecase/DeleteAuditorium.usecase";
import { CreateSeatUseCase } from "@/modules/branches/application/usecase/CreateSeat.usecase";
import type { CreateSeatRequest } from "./dto/request/CreateSeat.request";
import { createApiResponse } from "@shared/infrastructure/http/api.helper";
import { BranchesExceptionFilter } from "../http/filter/BranchesApiException.filter";
import { InfrastructureExceptionFilter } from "../http/filter/infrastructure.filter";
import { City } from "@database/region";

@Controller("auditoriums")
@UseFilters(BranchesExceptionFilter, InfrastructureExceptionFilter)
export class AuditoriumController {
    private readonly logger = new Logger(AuditoriumController.name);
    constructor(
        private readonly getSeatsUseCase: GetSeatsByAuditoriumUseCase,
        private readonly updateStatusUseCase: UpdateAuditoriumStatusUseCase,
        private readonly deleteSeatUseCase: DeleteSeatUseCase,
        private readonly deleteAuditoriumUseCase: DeleteAuditoriumUseCase,
        private readonly createSeatUseCase: CreateSeatUseCase,
    ) { }

    @Get(":auditoriumId/seats")
    async seats(@Param("auditoriumId") auditoriumId: string, @Query("city") city: City) {
        this.logger.debug(`Listing seats for auditorium ${auditoriumId} in city ${city}`);
        const result = await this.getSeatsUseCase.execute({ auditoriumId, city } as any);
        if (result.isError()) throw result.getError();
        return createApiResponse(result.getValue());
    }

    @Patch(":auditoriumId/status")
    async updateStatus(@Param("auditoriumId") auditoriumId: string, @Body() body: UpdateAuditoriumStatusRequest) {
        this.logger.debug(`Update status ${auditoriumId} -> ${body.newState}`);
        const result = await this.updateStatusUseCase.execute({ auditoriumId, newState: body.newState, city: body.city } as any);
        if (result.isError()) throw result.getError();
        return createApiResponse({ message: "Auditorium status updated" });
    }

    @Delete(":auditoriumId/seats/:column/:row")
    async deleteSeat(@Param("auditoriumId") auditoriumId: string, @Param("column") column: string, @Param("row") row: string, @Query("city") city: City) {
        const col = parseInt(column, 10);
        this.logger.debug(`Delete seat ${col}${row} from auditorium ${auditoriumId}`);
        const result = await this.deleteSeatUseCase.execute({ auditoriumId, column: col, row, city });
        if (result.isError()) throw result.getError();
        return createApiResponse({ message: "Seat deleted" });
    }

    @Post(":auditoriumId/seats")
    async createSeat(@Param("auditoriumId") auditoriumId: string, @Body() body: CreateSeatRequest) {
        this.logger.debug(`Create seat ${body.column}${body.row} in auditorium ${auditoriumId}`);
        const result = await this.createSeatUseCase.execute({ auditoriumId, column: body.column, row: body.row, type: body.type, city: body.city } as any);
        if (result.isError()) throw result.getError();
        return createApiResponse({ message: "Seat created" });
    }

    @Delete(":auditoriumId")
    async deleteAuditorium(@Param("auditoriumId") auditoriumId: string, @Query("city") city: City) {
        this.logger.debug(`Delete auditorium ${auditoriumId}`);
        const result = await this.deleteAuditoriumUseCase.execute({ auditoriumId, city });
        if (result.isError()) throw result.getError();
        return createApiResponse({ message: "Auditorium deleted" });
    }
}
