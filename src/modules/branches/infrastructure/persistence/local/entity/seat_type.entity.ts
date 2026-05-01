import { Entity, PrimaryColumn, Column } from "typeorm";

@Entity("seat_type", { schema: "branches" })
export class SeatTypeEntity {
  @PrimaryColumn({ type: "int" })
  id!: number;

  @Column({ type: "varchar", length: 50 })
  name!: string;

  @Column({ type: "decimal", precision: 10, scale: 2 })
  price!: string;
}