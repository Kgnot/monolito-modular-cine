import { Entity, PrimaryColumn, Column } from "typeorm";

@Entity("auditorium_status", { schema: "branches" })
export class AuditoriumStatusEntity {
  @PrimaryColumn({ type: "smallint" })
  id!: number;

  @Column({ type: "varchar", length: 20, unique: true })
  code!: string;
}