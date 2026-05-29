import { SnackResponseDto } from '../../api/dto';

export const SNACK_SERVICE = Symbol('SNACK_SERVICE');

export interface SnackService {
  findAll(): Promise<SnackResponseDto[]>;
  findById(id: string): Promise<SnackResponseDto>;
  delete(id: string): Promise<void>;
}
