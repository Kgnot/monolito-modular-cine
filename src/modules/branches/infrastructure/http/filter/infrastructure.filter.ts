import { ArgumentsHost, Catch, Logger } from "@nestjs/common";
import type { Response } from "express";
import { GeocoderException } from "../../error/Geocoder.error";
import { createApiError } from "@shared/infrastructure/http/api.helper";

@Catch()
export class InfrastructureExceptionFilter {
    private readonly logger = new Logger(InfrastructureExceptionFilter.name);
    catch(exception: unknown, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const res = ctx.getResponse<Response>();

        if (exception instanceof GeocoderException) {
            this.logger.error('Geocoder error', exception.message);
            return res.status(exception.status).json(
                createApiError('GEOCODER_ERROR', exception.message, exception.status)
            );
        }
        throw exception;
    }
}