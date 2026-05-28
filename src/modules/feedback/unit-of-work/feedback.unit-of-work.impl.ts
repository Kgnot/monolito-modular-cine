import { Injectable } from "@nestjs/common";
import { EntityManager } from "typeorm";
import { City } from "../../../database/region";
import { FeedbackDatasource } from "../persistence/datasource";
import { FeedbackUnitOfWork } from "./feedback.unit-of-work";

@Injectable()
export class FeedbackUnitOfWorkImpl implements FeedbackUnitOfWork {
    constructor(private readonly feedbackDatasource: FeedbackDatasource) {}

    async execute<T>(city: City, work: (manager: EntityManager) => Promise<T>): Promise<T> {
        const queryRunner = await this.feedbackDatasource.createQueryRunner(city);
        await queryRunner.startTransaction();

        try {
            const result = await work(queryRunner.manager);
            await queryRunner.commitTransaction();
            return result;
        } catch (error) {
            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }
    }
}