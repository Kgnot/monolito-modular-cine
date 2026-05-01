import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { MultiplexEntity } from "./multiplexentity";

@Entity("branch", { schema: "branches" })
export class BranchEntity {

    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({ type: "varchar", length: 150 })
    name!: string;

    @Column({ type: "int" })
    city_id!: number;
    @Column({ type: "varchar", length: 100 })
    city_name!: string;

    @Column({
        type: "geometry",
        spatialFeatureType: "Point",
        srid: 4326,
        nullable: true
    })
    location!: any; // location de postgis en postgres

    @Column({ type: "varchar", length: 255, nullable: true })
    address!: string;
    @Column({ type: "boolean", default: true })
    is_active!: boolean;

    @OneToMany(() => MultiplexEntity, (m) => m.branch)
    multiplexes!: MultiplexEntity[]
}