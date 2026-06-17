import {
  Entity,
  Column,
  PrimaryColumn,
  CreateDateColumn,
  DeleteDateColumn,
} from 'typeorm';

@Entity('events')
export class EventTypeOrmEntity {
  @PrimaryColumn({ type: 'char', length: 36 })
  id: string;

  @Column({ type: 'text' })
  title: string;

  @Column({ type: 'smallint' })
  module_number: number;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({ type: 'text', nullable: true, name: 'cover_image_url' })
  cover_image_url: string | null;

  @Column({ type: 'text', name: 'location_name' })
  location_name: string;

  @Column({ type: 'text' })
  address: string;

  @Column({ type: 'decimal', precision: 10, scale: 7 })
  latitude: number;

  @Column({ type: 'decimal', precision: 10, scale: 7 })
  longitude: number;

  @Column({ type: 'timestamp', name: 'starts_at' })
  starts_at: Date;

  @Column({ type: 'timestamp', name: 'ends_at' })
  ends_at: Date;

  @Column({ type: 'int', nullable: true })
  capacity: number | null;

  @Column({ type: 'int', name: 'price_cents', default: 0 })
  price_cents: number;

  @Column({ type: 'text', name: 'qr_secret' })
  qr_secret: string;

  @Column({ type: 'int', name: 'checkin_radius_meters', default: 200 })
  checkin_radius_meters: number;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  created_at: Date;

  @DeleteDateColumn({ name: 'deleted_at', type: 'timestamp', nullable: true })
  deleted_at: Date | null;
}
