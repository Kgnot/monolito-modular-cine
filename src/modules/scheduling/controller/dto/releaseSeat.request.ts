import { IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ReleaseSeatRequestDto {
  @ApiProperty({ description: 'Show UUID', example: '3fa85f64-5717-4562-b3fc-2c963f66afa6' })
  @IsUUID()
  showId: string;

  @ApiProperty({ description: 'Seat UUID', example: 'b6a1b8d2-3c4e-4f5a-9c8d-1234567890ab' })
  @IsUUID()
  seatId: string;
}
