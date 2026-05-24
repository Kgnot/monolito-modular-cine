/**
 * Enum para estados de puntos redeemables
 */
export enum PointsStatus {
  AVAILABLE = 'available',
  REDEEMED = 'redeemed',
  EXPIRED = 'expired',
  REVOKED = 'revoked',
}

/**
 * Enum para orígenes de puntos ganados
 */
export enum PointsOrigin {
  TICKET_PURCHASE = 'ticket_purchase',
  SNACK_PURCHASE = 'snack_purchase',
  PROMOTION = 'promotion',
  MANUAL_GRANT = 'manual_grant',
  REFERRAL = 'referral',
  OTHER = 'other',
}

/**
 * Enum para estados de recompensas
 */
export enum RewardStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  ARCHIVED = 'archived',
}

/**
 * Enum para estados de redenciones
 */
export enum RedemptionStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  REFUNDED = 'refunded',
}

/**
 * Enum para tipos de clientes en programa de fidelización
 */
export enum CustomerTierStatus {
  BRONZE = 'bronze',
  SILVER = 'silver',
  GOLD = 'gold',
  PLATINUM = 'platinum',
}
