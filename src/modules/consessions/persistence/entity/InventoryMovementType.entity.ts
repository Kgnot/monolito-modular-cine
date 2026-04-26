import { Column, Entity, PrimaryColumn } from "typeorm";

@Entity({ schema: 'concessions', name: 'inventory_movement_type' })
export class InventoryMovementTypeEntity {
    @PrimaryColumn({ type: 'smallint' })
    id!: number;

    @Column({ type: 'varchar', length: 20, unique: true })
    code!: string;
}