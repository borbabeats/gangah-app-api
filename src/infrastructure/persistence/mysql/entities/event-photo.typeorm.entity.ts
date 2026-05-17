import { Entity, Column, PrimaryColumn, CreateDateColumn } from 'typeorm';

@Entity('event_photos')
export class EventPhotoTypeOrmEntity {
  @PrimaryColumn({ type: 'char', length: 36 })
  id: string;

  @Column({ type: 'char', length: 36, name: 'event_id' })
  event_id: string;

  @Column({ type: 'text', name: 'photo_url' })
  photo_url: string;

  @Column({ type: 'text', nullable: true })
  caption: string | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  created_at: Date;
}
