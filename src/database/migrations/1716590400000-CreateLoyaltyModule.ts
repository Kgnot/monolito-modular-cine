import { MigrationInterface, QueryRunner, Table, TableIndex, TableForeignKey } from 'typeorm';

/**
 * Migration: 1716590400000-CreateLoyaltyModule
 * 
 * Creates the core loyalty module database schema including:
 * - customer table (FK from users/identity module)
 * - redeemable_points table (point batches per customer)
 * - reward table (catalog of rewards)
 * - redemption table (transaction header)
 * - redemption_detail table (transaction line items)
 */
export class CreateLoyaltyModule1716590400000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Create customer table
    await queryRunner.createTable(
      new Table({
        name: 'customer',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            generationStrategy: 'uuid',
            default: 'gen_random_uuid()',
          },
          {
            name: 'user_id',
            type: 'uuid',
            isNullable: false,
          },
          {
            name: 'is_active',
            type: 'boolean',
            default: true,
          },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'now()',
          },
        ],
      }),
      true,
    );

    // Create index on user_id
    await queryRunner.createIndex(
      'customer',
      new TableIndex({
        name: 'idx_customer_user_id',
        columnNames: ['user_id'],
      }),
    );

    // Create redeemable_points table
    await queryRunner.createTable(
      new Table({
        name: 'redeemable_points',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            generationStrategy: 'uuid',
            default: 'gen_random_uuid()',
          },
          {
            name: 'customer_id',
            type: 'uuid',
            isNullable: false,
          },
          {
            name: 'points_earned',
            type: 'integer',
            isNullable: false,
          },
          {
            name: 'points_available',
            type: 'integer',
            isNullable: false,
          },
          {
            name: 'earned_at',
            type: 'timestamp',
            default: 'now()',
            isNullable: false,
          },
          {
            name: 'expires_at',
            type: 'date',
            isNullable: false,
          },
        ],
      }),
      true,
    );

    // Create indexes on redeemable_points
    await queryRunner.createIndex(
      'redeemable_points',
      new TableIndex({
        name: 'idx_redeemable_points_customer_id',
        columnNames: ['customer_id'],
      }),
    );

    await queryRunner.createIndex(
      'redeemable_points',
      new TableIndex({
        name: 'idx_redeemable_points_expires_at',
        columnNames: ['expires_at'],
      }),
    );

    // Add FK: redeemable_points -> customer
    await queryRunner.createForeignKey(
      'redeemable_points',
      new TableForeignKey({
        name: 'fk_redeemable_points_customer_id',
        columnNames: ['customer_id'],
        referencedTableName: 'customer',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      }),
    );

    // Create reward table
    await queryRunner.createTable(
      new Table({
        name: 'reward',
        columns: [
          {
            name: 'id',
            type: 'integer',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'code',
            type: 'varchar',
            length: '100',
            isNullable: false,
            isUnique: true,
          },
          {
            name: 'name',
            type: 'varchar',
            length: '255',
            isNullable: false,
          },
          {
            name: 'points_cost',
            type: 'integer',
            isNullable: false,
          },
          {
            name: 'is_active',
            type: 'boolean',
            default: true,
          },
        ],
      }),
      true,
    );

    // Create index on reward.code
    await queryRunner.createIndex(
      'reward',
      new TableIndex({
        name: 'idx_reward_code',
        columnNames: ['code'],
        isUnique: true,
      }),
    );

    // Create redemption table
    await queryRunner.createTable(
      new Table({
        name: 'redemption',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            generationStrategy: 'uuid',
            default: 'gen_random_uuid()',
          },
          {
            name: 'customer_id',
            type: 'uuid',
            isNullable: false,
          },
          {
            name: 'reward_id',
            type: 'integer',
            isNullable: false,
          },
          {
            name: 'branch_id',
            type: 'uuid',
            isNullable: false,
          },
          {
            name: 'external_ref',
            type: 'varchar',
            length: '255',
            isNullable: true,
          },
          {
            name: 'redeemed_at',
            type: 'timestamp',
            default: 'now()',
            isNullable: false,
          },
        ],
      }),
      true,
    );

    // Create indexes on redemption
    await queryRunner.createIndex(
      'redemption',
      new TableIndex({
        name: 'idx_redemption_customer_id',
        columnNames: ['customer_id'],
      }),
    );

    await queryRunner.createIndex(
      'redemption',
      new TableIndex({
        name: 'idx_redemption_reward_id',
        columnNames: ['reward_id'],
      }),
    );

    await queryRunner.createIndex(
      'redemption',
      new TableIndex({
        name: 'idx_redemption_redeemed_at',
        columnNames: ['redeemed_at'],
      }),
    );

    // Add FKs: redemption -> customer, reward
    await queryRunner.createForeignKey(
      'redemption',
      new TableForeignKey({
        name: 'fk_redemption_customer_id',
        columnNames: ['customer_id'],
        referencedTableName: 'customer',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      }),
    );

    await queryRunner.createForeignKey(
      'redemption',
      new TableForeignKey({
        name: 'fk_redemption_reward_id',
        columnNames: ['reward_id'],
        referencedTableName: 'reward',
        referencedColumnNames: ['id'],
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE',
      }),
    );

    // Create redemption_detail table
    await queryRunner.createTable(
      new Table({
        name: 'redemption_detail',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            generationStrategy: 'uuid',
            default: 'gen_random_uuid()',
          },
          {
            name: 'redemption_id',
            type: 'uuid',
            isNullable: false,
          },
          {
            name: 'redeemable_points_id',
            type: 'uuid',
            isNullable: false,
          },
          {
            name: 'points_used',
            type: 'integer',
            isNullable: false,
          },
        ],
      }),
      true,
    );

    // Create indexes on redemption_detail
    await queryRunner.createIndex(
      'redemption_detail',
      new TableIndex({
        name: 'idx_redemption_detail_redemption_id',
        columnNames: ['redemption_id'],
      }),
    );

    await queryRunner.createIndex(
      'redemption_detail',
      new TableIndex({
        name: 'idx_redemption_detail_redeemable_points_id',
        columnNames: ['redeemable_points_id'],
      }),
    );

    // Add FKs: redemption_detail -> redemption, redeemable_points
    await queryRunner.createForeignKey(
      'redemption_detail',
      new TableForeignKey({
        name: 'fk_redemption_detail_redemption_id',
        columnNames: ['redemption_id'],
        referencedTableName: 'redemption',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      }),
    );

    await queryRunner.createForeignKey(
      'redemption_detail',
      new TableForeignKey({
        name: 'fk_redemption_detail_redeemable_points_id',
        columnNames: ['redeemable_points_id'],
        referencedTableName: 'redeemable_points',
        referencedColumnNames: ['id'],
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Drop foreign keys
    await queryRunner.dropForeignKey('redemption_detail', 'fk_redemption_detail_redeemable_points_id');
    await queryRunner.dropForeignKey('redemption_detail', 'fk_redemption_detail_redemption_id');
    await queryRunner.dropForeignKey('redemption', 'fk_redemption_reward_id');
    await queryRunner.dropForeignKey('redemption', 'fk_redemption_customer_id');
    await queryRunner.dropForeignKey('redeemable_points', 'fk_redeemable_points_customer_id');

    // Drop indexes
    await queryRunner.dropIndex('redemption_detail', 'idx_redemption_detail_redeemable_points_id');
    await queryRunner.dropIndex('redemption_detail', 'idx_redemption_detail_redemption_id');
    await queryRunner.dropIndex('reward', 'idx_reward_code');
    await queryRunner.dropIndex('redemption', 'idx_redemption_redeemed_at');
    await queryRunner.dropIndex('redemption', 'idx_redemption_reward_id');
    await queryRunner.dropIndex('redemption', 'idx_redemption_customer_id');
    await queryRunner.dropIndex('redeemable_points', 'idx_redeemable_points_expires_at');
    await queryRunner.dropIndex('redeemable_points', 'idx_redeemable_points_customer_id');
    await queryRunner.dropIndex('customer', 'idx_customer_user_id');

    // Drop tables
    await queryRunner.dropTable('redemption_detail');
    await queryRunner.dropTable('redemption');
    await queryRunner.dropTable('reward');
    await queryRunner.dropTable('redeemable_points');
    await queryRunner.dropTable('customer');
  }
}
