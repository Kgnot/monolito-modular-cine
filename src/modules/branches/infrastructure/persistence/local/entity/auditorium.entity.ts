import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from "typeorm";
import { MultiplexEntity } from "./multiplexentity";
import { AuditoriumStatusEntity } from "./auditorium_status.entity";
import { SeatEntity } from "./seat.entity";

@Entity("auditorium", { schema: "branches" })
export class AuditoriumEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "uuid" })
  multiplex_id!: string;

  @Column({ type: "varchar", length: 50, nullable: true })
  name!: string;

  @Column({ type: "int", nullable: true })
  capacity!: number;

  @Column({ type: "smallint" })
  status_id!: number;

  @ManyToOne(() => MultiplexEntity, (m) => m.auditoriums, { onDelete: "CASCADE" })
  @JoinColumn({ name: "multiplex_id" })
  multiplex!: MultiplexEntity;

  @ManyToOne(() => AuditoriumStatusEntity)
  @JoinColumn({ name: "status_id" })
  status!: AuditoriumStatusEntity;

  @OneToMany(() => SeatEntity, (s) => s.auditorium)
  seats!: SeatEntity[];
}