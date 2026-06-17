import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddDeletedAtToEvents1781287752207 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE events 
      ADD COLUMN deleted_at TIMESTAMP NULL DEFAULT NULL
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE events 
      DROP COLUMN deleted_at
    `);
  }
}
