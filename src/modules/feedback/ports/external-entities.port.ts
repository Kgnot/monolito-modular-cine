import { Result } from "../../../shared/utils/Result";

/**
 * Port para validar existencia de entidades externas.
 * Los módulos internos deben registrar implementaciones de estos puertos
 * para permitir que feedback valide tickets, customers, shows, películas y ramas.
 */

export interface ExternalTicketPort {
    /**
     * Verifica si un ticket existe y está asociado al customer dado.
     */
    existsByIdAndCustomerId(ticketId: string, customerId: string, city: string): Promise<Result<boolean>>;
}

export interface ExternalCustomerPort {
    /**
     * Verifica si un customer existe.
     */
    existsById(customerId: string, city: string): Promise<Result<boolean>>;
}

export interface ExternalShowPort {
    /**
     * Verifica si un show existe.
     */
    existsById(showId: string, city: string): Promise<Result<boolean>>;
}

export interface ExternalMoviePort {
    /**
     * Verifica si una película existe.
     */
    existsById(movieId: string, city: string): Promise<Result<boolean>>;
}

export interface ExternalBranchPort {
    /**
     * Verifica si una rama existe.
     */
    existsById(branchId: string, city: string): Promise<Result<boolean>>;
}

export const EXTERNAL_TICKET_PORT = Symbol("EXTERNAL_TICKET_PORT");
export const EXTERNAL_CUSTOMER_PORT = Symbol("EXTERNAL_CUSTOMER_PORT");
export const EXTERNAL_SHOW_PORT = Symbol("EXTERNAL_SHOW_PORT");
export const EXTERNAL_MOVIE_PORT = Symbol("EXTERNAL_MOVIE_PORT");
export const EXTERNAL_BRANCH_PORT = Symbol("EXTERNAL_BRANCH_PORT");
