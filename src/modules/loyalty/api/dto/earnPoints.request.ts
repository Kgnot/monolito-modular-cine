import { IsString, IsNotEmpty, IsInt, IsOptional, IsISO8601, IsEnum } from 'class-validator';
import { PointsOrigin } from '../../domain/enums';

export class EarnPointsRequest {
  @IsString()
  @IsNotEmpty()
  customerId!: string;

  @IsInt()
  @IsNotEmpty()
  points!: number;

  @IsISO8601()
  @IsOptional()
  expiresAt?: string;

  @IsEnum(PointsOrigin)
  @IsOptional()
  origin?: PointsOrigin;
}
