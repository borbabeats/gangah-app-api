import { Entity, Column, PrimaryColumn, CreateDateColumn } from 'typeorm';

@Entity('checkins')
export class CheckinTypeOrmEntity {
  @PrimaryColumn({ type: 'char', length: 36 })
  id: string;

  @Column({ type: 'char', length: 36, name: 'user_id' })
  user_id: string;

  @Column({ type: 'char', length: 36, name: 'event_id' })
  event_id: string;

  @CreateDateColumn({ name: 'checked_in_at', type: 'timestamp' })
  checked_in_at: Date;

  @Column({ type: 'decimal', precision: 10, scale: 7, nullable: true })
  latitude: number | null;

  @Column({ type: 'decimal', precision: 10, scale: 7, nullable: true })
  longitude: number | null;

  @Column({ type: 'text', default: 'qr' })
  method: string;
}
