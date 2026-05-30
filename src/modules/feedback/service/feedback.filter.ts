import { ArgumentsHost, Catch, ExceptionFilter, HttpStatus } from "@nestjs/common";
import { Response } from "express";
import { createApiError } from "../../../shared/infrastructure/http/api.helper";
import { FeedbackDomainException } from "./feedback.errors";

@Catch(FeedbackDomainException)
export class FeedbackExceptionFilter implements ExceptionFilter {
    catch(exception: FeedbackDomainException, host: ArgumentsHost): void {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const statusCode = exception.statusCode || HttpStatus.BAD_REQUEST;

        response.status(statusCode).json(createApiError(exception.code, exception.message, statusCode));
    }
}