import { Injectable, Logger } from '@nestjs/common';
import { Subscriber } from '../../../../shared/domain/Subscriber';
import { DomainEvent } from '../../../../shared/domain/domain.event';
import { RewardRedeemedPayload } from '../events/rewardRedeemed.event';

/**
 * Subscriber que se ejecuta cuando se canjea una recompensa.
 * Ejemplos de acciones: envío de voucher, notificaciones, contabilidad, inventario.
 */
@Injectable()
export class RewardRedeemedSubscriber implements Subscriber<RewardRedeemedPayload> {
  private readonly logger = new Logger(RewardRedeemedSubscriber.name);

  async handle(event: DomainEvent<RewardRedeemedPayload>): Promise<void> {
    const payload = event.payload;

    if (!payload) {
      this.logger.warn(`Received ${event.eventType} without payload`);
      return;
    }

    this.logger.log(
      `Reward redeemed: customerId=${payload.customerId}, rewardCode=${payload.rewardCode}, pointsConsumed=${payload.pointsConsumed}`,
    );

    // TODO: Aquí se pueden agregar acciones como:
    // - Enviar voucher/código por email
    // - Notificar al cliente por SMS/push/WhatsApp
    // - Actualizar inventario de recompensas
    // - Generar movimiento contable
    // - Registrar para auditoría
    // - Enviar evento a sistemas externos (RabbitMQ, Kafka)
    // - Actualizar tier de cliente
    // - Sincronizar con CRM

    try {
      // Ejemplo: enviar notificación
      await this.notifyCustomer(payload);
      
      // Ejemplo: registrar contabilidad
      await this.recordRedemption(payload);
    } catch (err) {
      // No fallar la operación si falla la notificación
      this.logger.error(`Error in reward redeemed subscriber: ${(err as Error).message}`);
    }
  }

  private async notifyCustomer(payload: RewardRedeemedPayload): Promise<void> {
    // Stub: en producción esto enviaría notificación mediante email/SMS/push
    this.logger.debug(
      `[Stub] Sending notification to customer ${payload.customerId} for reward ${payload.rewardCode}`,
    );
  }

  private async recordRedemption(payload: RewardRedeemedPayload): Promise<void> {
    // Stub: en producción esto registraría en billing/contabilidad
    this.logger.debug(
      `[Stub] Recording redemption in accounting: redemptionId=${payload.redemptionId}`,
    );
  }
}
