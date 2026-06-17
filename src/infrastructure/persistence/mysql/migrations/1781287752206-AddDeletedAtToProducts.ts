import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddDeletedAtToProducts1781287752206 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE products 
      ADD COLUMN deleted_at TIMESTAMP NULL DEFAULT NULL
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE products 
      DROP COLUMN deleted_at
    `);
  }
}
