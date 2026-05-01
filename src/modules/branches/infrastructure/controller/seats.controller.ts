import { Body, Controller, Delete, Get, Logger, Param, Post, Put, Query, UseFilters } from "@nestjs/common";
import { CreateSeatUseCase } from "@/modules/branches/application/usecase/CreateSeat.usecase";
import { GetSeatsByAuditoriumUseCase } from "@/modules/branches/application/usecase/GetSeatsByAuditorium.usecase";
import { DeleteSeatUseCase } from "@/modules/branches/application/usecase/DeleteSeat.usecase";
import type { CreateSeatRequest } from "./dto/request/CreateSeat.request";
import type { UpdateSeatRequest } from "./dto/request/UpdateSeat.request";
import { createApiResponse, createPaginatedResponse } from "@shared/infrastructure/http/api.helper";
import { BranchesExceptionFilter } from "../http/filter/BranchesApiException.filter";
import { SeatExceptionFilter } from "../http/filter/SeatException.filter";
import { PersistenceExceptionFilter } from "../http/filter/PersistenceException.filter";
import { InfrastructureExceptionFilter } from "../http/filter/infrastructure.filter";
import { City } from "@database/region";
import { UpdateSeatTypeUseCase } from "../../application/usecase/UpdateSeatTypeUseCase.usecase";

@Controller("seats")
@UseFilters(BranchesExceptionFilter, SeatExceptionFilter, PersistenceExceptionFilter, InfrastructureExceptionFilter)
export class SeatsController {
    private readonly logger = new Logger(SeatsController.name);
    constructor(
        private readonly createSeatUseCase: CreateSeatUseCase,
        private readonly getSeatsUseCase: GetSeatsByAuditoriumUseCase,
        private readonly deleteSeatUseCase: DeleteSeatUseCase,
        private readonly updateSeatTypeUseCase: UpdateSeatTypeUseCase,
    ) { }

    @Post("")
    async create(@Body() body: CreateSeatRequest) {
        this.logger.debug(`Create seat ${body.column}${body.row} in auditorium ${body.auditoriumId}`);
        const result = await this.createSeatUseCase.execute({ auditoriumId: body.auditoriumId, column: body.column, row: body.row, type: body.type, city: body.city } as any);
        if (result.isError()) throw result.getError();
        return createApiResponse({ message: "Seat created" });
    }

    @Get("")
    async list(@Query("auditoriumId") auditoriumId: string, @Query("city") city: City, @Query("page") page = '1', @Query("pageSize") pageSize = '20') {
        const p = parseInt(page as any, 10) || 1;
        const ps = parseInt(pageSize as any, 10) || 20;
        this.logger.debug(`Listing seats for auditorium ${auditoriumId} page ${p}`);
        const result = await this.getSeatsUseCase.execute({ auditoriumId, city } as any);
        if (result.isError()) throw result.getError();
        const seats = result.getValue();
        const start = (p - 1) * ps;
        const paged = seats.slice(start, start + ps);
        return createPaginatedResponse(paged, p, ps, seats.length);
    }

    @Delete(":auditoriumId/seats/:column/:row")
    async delete(@Param("auditoriumId") auditoriumId: string, @Param("column") column: string, @Param("row") row: string, @Query("city") city: City) {
        const col = parseInt(column, 10);
        this.logger.debug(`Delete seat ${col}${row} from auditorium ${auditoriumId}`);
        const result = await this.deleteSeatUseCase.execute({ auditoriumId, column: col, row, city } as any);
        if (result.isError()) throw result.getError();
        return createApiResponse({ message: "Seat deleted" });
    }

    @Put(":auditoriumId/seats/:column/:row")
    async updateType(@Param("auditoriumId") auditoriumId: string, @Param("column") column: string, @Param("row") row: string, @Body() body: UpdateSeatRequest) {
        const col = parseInt(column, 10);
        this.logger.debug(`Update seat ${col}${row} type to ${body.type} in auditorium ${auditoriumId}`);
        const result = await this.updateSeatTypeUseCase.execute({ auditoriumId, column: col, row, type: body.type, city: body.city } as any);
        if (result.isError()) throw result.getError();
        return createApiResponse({ message: "Seat type updated" });
    }

}
