import {
    Entity,
    PrimaryColumn,
    Column,
} from 'typeorm';

@Entity({ schema: 'concessions', name: 'snack_order_status' })
export class SnackOrderStatusEntity {
    @PrimaryColumn({ type: 'smallint' })
    id!: number;

    @Column({ type: 'varchar', length: 20, unique: true })
    code!: string;
}