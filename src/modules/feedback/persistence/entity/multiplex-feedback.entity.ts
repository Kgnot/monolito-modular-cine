import {
    Column,
    CreateDateColumn,
    Entity,
    PrimaryGeneratedColumn,
} from "typeorm";

@Entity({ schema: "feedback", name: "multiplex_feedback" })
export class BranchFeedback {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column({ name: "customer_id", type: "uuid", nullable: false })
    customerId: string;

    @Column({ name: "multiplex_id", type: "uuid", nullable: false })
    multiplexId: string;

    @Column({ name: "visit_date", type: "date", nullable: false })
    visitDate: Date;

    @Column({ name: "rating_auditorium", type: "integer", nullable: true })
    ratingAuditorium: number | null;

    @Column({ name: "rating_seats", type: "integer", nullable: true })
    ratingSeats: number | null;

    @Column({ name: "rating_snacks", type: "integer", nullable: true })
    ratingSnacks: number | null;

    @Column({ name: "rating_service", type: "integer", nullable: true })
    ratingService: number | null;

    @Column({ type: "text", nullable: true })
    comment: string | null;

    @CreateDateColumn({ name: "created_at", type: "timestamp without time zone" })
    createdAt: Date;
}