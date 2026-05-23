import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ schema: 'scheduling', name: 'language' })
export class Language {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100, nullable: false })
  name: string;

  @Column({ type: 'varchar', length: 10, nullable: true })
  code: string | null;
}
