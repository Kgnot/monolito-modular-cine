import { Result } from '@shared/utils/Result';
import {
  SaveInventoryMovementTypeDto,
  InventoryMovementTypeDto,
} from '../service/dto/inventory-movement-type.dto';
import { City } from '@database/region';

export interface SaveInventoryMovementTypeRpc {
  saveInventoryMovementType(
    city: City,
    payload: SaveInventoryMovementTypeDto,
  ): Promise<Result<InventoryMovementTypeDto>>;
}
