import {
    Column,
    CreateDateColumn,
    Entity,
    PrimaryGeneratedColumn,
} from "typeorm";

@Entity({ schema: "feedback", name: "movie_feedback" })
export class MovieFeedback {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column({ name: "ticket_id", type: "uuid", nullable: false })
    ticketId: string;

    @Column({ name: "customer_id", type: "uuid", nullable: false })
    customerId: string;

    @Column({ name: "movie_id", type: "uuid", nullable: false })
    movieId: string;

    @Column({ name: "show_id", type: "uuid", nullable: false })
    showId: string;

    @Column({ type: "integer", nullable: false })
    rating: number;

    @Column({ type: "text", nullable: true })
    comment: string | null;

    @CreateDateColumn({ name: "created_at", type: "timestamp without time zone" })
    createdAt: Date;
}