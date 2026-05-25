import {
  CustomerResponseDto,
  RedeemablePointResponseDto,
  RewardResponseDto,
  RedemptionResponseDto,
  RedemptionDetailResponseDto,
} from '../api/dto/responses.dto';
import {
  Customer,
  RedeemablePoint,
  Reward,
  Redemption,
  RedemptionDetail,
} from '../persistence/entity';

/**
 * LoyaltyMapper: Convierte entidades TypeORM a DTOs de respuesta
 * Centraliza la lógica de transformación y facilita el testing
 */
export class LoyaltyMapper {
  private static formatDate(value: Date | string | null | undefined): string {
    if (!value) {
      return '';
    }

    return value instanceof Date ? value.toISOString() : new Date(value).toISOString();
  }

  /**
   * Mapea una entidad Customer a CustomerResponseDto
   */
  static toCustomerDto(customer: Customer): CustomerResponseDto {
    return {
      id: customer.id,
      userId: customer.userId,
      isActive: customer.isActive,
      createdAt: this.formatDate(customer.createdAt),
    };
  }

  /**
   * Mapea un arreglo de Customers a array de DTOs
   */
  static toCustomerDtos(customers: Customer[]): CustomerResponseDto[] {
    return customers.map((c) => this.toCustomerDto(c));
  }

  /**
   * Mapea una entidad RedeemablePoint a RedeemablePointResponseDto
   */
  static toRedeemablePointDto(point: RedeemablePoint): RedeemablePointResponseDto {
    return {
      id: point.id,
      customerId: point.customerId,
      pointsEarned: point.pointsEarned,
      pointsAvailable: point.pointsAvailable,
      earnedAt: this.formatDate(point.earnedAt),
      expiresAt: point.expiresAt ?? '',
    };
  }

  /**
   * Mapea un arreglo de RedeemablePoints a array de DTOs
   */
  static toRedeemablePointDtos(points: RedeemablePoint[]): RedeemablePointResponseDto[] {
    return points.map((p) => this.toRedeemablePointDto(p));
  }

  /**
   * Mapea una entidad Reward a RewardResponseDto
   */
  static toRewardDto(reward: Reward): RewardResponseDto {
    return {
      id: reward.id,
      code: reward.code,
      name: reward.name,
      pointsCost: reward.pointsCost,
      isActive: reward.isActive,
    };
  }

  /**
   * Mapea un arreglo de Rewards a array de DTOs
   */
  static toRewardDtos(rewards: Reward[]): RewardResponseDto[] {
    return rewards.map((r) => this.toRewardDto(r));
  }

  /**
   * Mapea una entidad RedemptionDetail a RedemptionDetailResponseDto
   */
  static toRedemptionDetailDto(detail: RedemptionDetail): RedemptionDetailResponseDto {
    return {
      id: detail.id,
      redemptionId: detail.redemptionId,
      redeemablePointsId: detail.redeemablePointsId,
      pointsUsed: detail.pointsUsed,
    };
  }

  /**
   * Mapea un arreglo de RedemptionDetails a array de DTOs
   */
  static toRedemptionDetailDtos(details: RedemptionDetail[]): RedemptionDetailResponseDto[] {
    return details.map((d) => this.toRedemptionDetailDto(d));
  }

  /**
   * Mapea una entidad Redemption a RedemptionResponseDto
   * Incluye detalles si están disponibles
   */
  static toRedemptionDto(redemption: Redemption): RedemptionResponseDto {
    return {
      id: redemption.id,
      customerId: redemption.customerId,
      rewardId: redemption.rewardId,
      branchId: redemption.branchId,
      externalRef: redemption.externalRef,
      redeemedAt: this.formatDate(redemption.redeemedAt),
      details: redemption.details ? this.toRedemptionDetailDtos(redemption.details) : undefined,
    };
  }

  /**
   * Mapea un arreglo de Redemptions a array de DTOs
   */
  static toRedemptionDtos(redemptions: Redemption[]): RedemptionResponseDto[] {
    return redemptions.map((r) => this.toRedemptionDto(r));
  }
}
