import { SnackDtoRpc } from '@modules/catalog/rpc/dto/concessions.dto';
import { City } from '@database/region';

export interface ConcessionsRpc {
  createSnack(snack: SnackDtoRpc, city: City): Promise<void>;
  deleteSnack(snack: SnackDtoRpc, city: City): Promise<void>;
}
