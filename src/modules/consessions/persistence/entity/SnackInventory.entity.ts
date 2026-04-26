import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { SnackEntity } from "./Snack.entity";

@Entity({ schema: 'concessions', name: 'snack_inventory' })
export class SnackInventoryEntity {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column('uuid')
    multiplex_id!: string;

    @Column('uuid')
    snack_id!: string;

    @Column({ type: 'int', nullable: true })
    stock!: number | null;

    @ManyToOne(() => SnackEntity, { eager: false })
    @JoinColumn({ name: 'snack_id' })
    snack!: SnackEntity;
}