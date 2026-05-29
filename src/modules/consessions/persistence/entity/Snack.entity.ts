import { Column, Entity, PrimaryColumn } from 'typeorm';

// Entity representing a snack item available for purchase in the concessions stand
@Entity({ schema: 'concessions', name: 'snack' })
export class SnackEntity {
  @PrimaryColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 150 })
  name!: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  base_price!: string;

  @Column({ type: 'varchar', length: 80 })
  category!: string;

  @Column({ type: 'varchar', length: 255, name: 'img_url', nullable: true })
  img_url?: string | null;
}
