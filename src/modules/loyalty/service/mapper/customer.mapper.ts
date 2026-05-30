import { Customer } from '../../persistence/entity/customer.entity';
import { CustomerDto } from '../dto/customer.dto';

export class CustomerServiceMapper {
  static toDto(entity: Customer): CustomerDto {
    const totalPointsAvailable = (entity.redeemablePoints ?? []).reduce(
      (sum, rp) => sum + rp.pointsAvailable,
      0,
    );
    return {
      id: entity.id,
      userId: entity.userId,
      isActive: entity.isActive,
      createdAt: entity.createdAt,
      totalPointsAvailable,
    };
  }
}
