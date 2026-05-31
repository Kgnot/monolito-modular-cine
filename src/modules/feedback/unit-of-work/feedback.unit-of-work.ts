import { EntityManager } from "typeorm";
import { City } from "../../../database/region";

export interface FeedbackUnitOfWork {
    execute<T>(city: City, work: (manager: EntityManager) => Promise<T>): Promise<T>;
}