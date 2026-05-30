import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { AuditoriumEntity } from "./auditorium.entity";
import { SeatTypeEntity } from "./seat_type.entity";

@Entity("seat", { schema: "branches" })
export class SeatEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "uuid" })
  auditorium_id!: string;

  @Column({ type: "varchar", length: 5, nullable: true })
  row!: string;

  @Column({ type: "int", nullable: true }) // column
  number!: number;

  @Column({ type: "int", nullable: true })
  seat_type_id!: number;

  @ManyToOne(() => AuditoriumEntity, (a) => a.seats)
  @JoinColumn({ name: "auditorium_id" })
  auditorium!: AuditoriumEntity;

  @ManyToOne(() => SeatTypeEntity)
  @JoinColumn({ name: "seat_type_id" })
  seatType!: SeatTypeEntity;
}