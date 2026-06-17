import {
  Entity,
  Column,
  PrimaryColumn,
  CreateDateColumn,
  DeleteDateColumn,
} from 'typeorm';

@Entity('products')
export class ProductTypeOrmEntity {
  @PrimaryColumn({ type: 'char', length: 36 })
  id: string;

  @Column({ type: 'text' })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({
    type: 'enum',
    enum: ['apparel', 'accessories', 'drinkware'],
  })
  category: string;

  @Column({ type: 'int', name: 'price_cents' })
  price_cents: number;

  @Column({ type: 'text', name: 'image_url' })
  image_url: string | null;

  @Column({ type: 'boolean', name: 'in_stock', default: true })
  in_stock: boolean;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  created_at: Date;

  @DeleteDateColumn({ name: 'deleted_at', type: 'timestamp', nullable: true })
  deleted_at: Date | null;
}
