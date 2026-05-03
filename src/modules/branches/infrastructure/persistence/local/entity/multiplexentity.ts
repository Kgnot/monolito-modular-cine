import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { BranchEntity } from "./branches.entity";
import { AuditoriumEntity } from "./auditorium.entity";

@Entity("multiplex", { schema: "branches" })
export class MultiplexEntity {

    @PrimaryGeneratedColumn("uuid")
    id!: string;
    @Column({ type: "uuid" })
    branch_id!: string;

    @Column({ type: "varchar", length: 150 })
    name!: string;

    @Column({ type: "int", nullable: true })
    capacity!: number;
    @ManyToOne(() => BranchEntity, (b) => b.multiplexes)
    @JoinColumn({ name: "branch_id" })
    branch!: BranchEntity;

    @OneToMany(() => AuditoriumEntity, (a) => a.multiplex)
    auditoriums!: AuditoriumEntity[];
}