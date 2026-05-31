import { CustomerDto } from '../../service/dto/customer.dto';
import { CustomerResponse } from '../dto/customer.response';

export class CustomerControllerMapper {
  static toResponse(dto: CustomerDto): CustomerResponse {
    return {
      id: dto.id,
      userId: dto.userId,
      isActive: dto.isActive,
      createdAt: dto.createdAt,
      totalPointsAvailable: dto.totalPointsAvailable,
    };
  }
}
