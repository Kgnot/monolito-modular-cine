import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateSchedulingSchema1710000000000 implements MigrationInterface {
  name = 'CreateSchedulingSchema1710000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE SCHEMA IF NOT EXISTS "scheduling"`);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "scheduling"."movie" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "title" varchar(255),
        "duration_min" integer,
        "rating" varchar(50),
        "genre" varchar(255),
        "synopsis" text,
        "release_date" date,
        "directors" varchar(255),
        CONSTRAINT "PK_scheduling_movie" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`CREATE INDEX IF NOT EXISTS "idx_scheduling_movie_title" ON "scheduling"."movie" ("title")`);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "scheduling"."language" (
        "id" smallint NOT NULL,
        "code" varchar(255) NOT NULL,
        CONSTRAINT "PK_scheduling_language" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "scheduling"."format" (
        "id" smallint NOT NULL,
        "code" varchar(255) NOT NULL,
        CONSTRAINT "PK_scheduling_format" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "scheduling"."show" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "movie_id" uuid NOT NULL,
        "format_id" smallint NOT NULL,
        "language_id" smallint NOT NULL,
        "auditorium_id" uuid NOT NULL,
        "start_time" TIMESTAMP WITHOUT TIME ZONE,
        "duration_min" integer,
        "base_price" numeric,
        CONSTRAINT "PK_scheduling_show" PRIMARY KEY ("id"),
        CONSTRAINT "FK_scheduling_show_movie" FOREIGN KEY ("movie_id") REFERENCES "scheduling"."movie"("id") ON DELETE RESTRICT ON UPDATE NO ACTION,
        CONSTRAINT "FK_scheduling_show_format" FOREIGN KEY ("format_id") REFERENCES "scheduling"."format"("id") ON DELETE RESTRICT ON UPDATE NO ACTION,
        CONSTRAINT "FK_scheduling_show_language" FOREIGN KEY ("language_id") REFERENCES "scheduling"."language"("id") ON DELETE RESTRICT ON UPDATE NO ACTION
      )
    `);

    await queryRunner.query(`CREATE INDEX IF NOT EXISTS "idx_scheduling_show_start_time" ON "scheduling"."show" ("start_time")`);
    await queryRunner.query(`CREATE INDEX IF NOT EXISTS "idx_scheduling_show_auditorium" ON "scheduling"."show" ("auditorium_id")`);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "scheduling"."show_seat_status" (
        "id" smallint NOT NULL,
        "code" varchar(50) NOT NULL,
        CONSTRAINT "PK_scheduling_show_seat_status" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_scheduling_show_seat_status_code" UNIQUE ("code")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "scheduling"."show_seat" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "show_id" uuid NOT NULL,
        "seat_id" uuid NOT NULL,
        "status_id" smallint NOT NULL,
        "reserved_until" TIMESTAMP WITHOUT TIME ZONE,
        "customer_id" uuid,
        CONSTRAINT "PK_scheduling_show_seat" PRIMARY KEY ("id"),
        CONSTRAINT "FK_scheduling_show_seat_show" FOREIGN KEY ("show_id") REFERENCES "scheduling"."show"("id") ON DELETE CASCADE ON UPDATE NO ACTION,
        CONSTRAINT "FK_scheduling_show_seat_status" FOREIGN KEY ("status_id") REFERENCES "scheduling"."show_seat_status"("id") ON DELETE RESTRICT ON UPDATE NO ACTION
      )
    `);

    await queryRunner.query(`CREATE INDEX IF NOT EXISTS "idx_show_seat_show_status" ON "scheduling"."show_seat" ("show_id", "status_id")`);

    await queryRunner.query(`
      INSERT INTO "scheduling"."show_seat_status" ("id", "code")
      VALUES
        (1, 'AVAILABLE'),
        (2, 'HELD'),
        (3, 'RESERVED'),
        (4, 'SOLD'),
        (5, 'BLOCKED')
      ON CONFLICT ("id") DO NOTHING
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "scheduling"."show_seat"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "scheduling"."show_seat_status"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "scheduling"."show"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "scheduling"."format"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "scheduling"."language"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "scheduling"."movie"`);
    await queryRunner.query(`DROP SCHEMA IF EXISTS "scheduling"`);
  }
}
