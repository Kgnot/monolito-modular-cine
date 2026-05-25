import { Injectable, Logger } from '@nestjs/common';
import { Subscriber } from '../../../../shared/domain/Subscriber';
import { DomainEvent } from '../../../../shared/domain/domain.event';
import { PointsEarnedPayload } from '../events/pointsEarned.event';

/**
 * Subscriber que se ejecuta cuando se ganan puntos.
 * Ejemplos de acciones: logging, notificaciones, auditoría, sincronización con sistemas externos.
 */
@Injectable()
export class PointsEarnedSubscriber implements Subscriber<PointsEarnedPayload> {
  private readonly logger = new Logger(PointsEarnedSubscriber.name);

  async handle(event: DomainEvent<PointsEarnedPayload>): Promise<void> {
    const payload = event.payload;

    if (!payload) {
      this.logger.warn(`Received ${event.eventType} without payload`);
      return;
    }

    this.logger.log(
      `Points earned: customerId=${payload.customerId}, points=${payload.points}, origin=${payload.origin}`,
    );

    // TODO: Aquí se pueden agregar acciones como:
    // - Enviar notificación por email/SMS al cliente
    // - Registrar en auditoría
    // - Sincronizar con sistemas de analytics
    // - Validar reglas de promoción
    // - Actualizar tier de cliente (si corresponde)

    try {
      // Ejemplo: logging adicional / analytics
      await this.logToAnalytics(payload);
    } catch (err) {
      // No fallar la operación si falla el analytics
      this.logger.error(`Error logging to analytics: ${(err as Error).message}`);
    }
  }

  private async logToAnalytics(payload: PointsEarnedPayload): Promise<void> {
    // Stub: en producción esto enviaría a un servicio de analytics
    this.logger.debug(`Logged to analytics: customer=${payload.customerId}`);
  }
}
