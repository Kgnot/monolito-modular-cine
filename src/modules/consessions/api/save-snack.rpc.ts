import { Result } from '@shared/utils/Result';
import { SaveSnackDto, SnackDto } from '../service/dto/snack.dto';
import { City } from '@database/region';

export interface SaveSnackRpc {
  saveSnack(city: City, payload: SaveSnackDto): Promise<Result<SnackDto>>;
}
