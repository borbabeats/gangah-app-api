import { Entity, Column, PrimaryColumn, CreateDateColumn } from 'typeorm';

@Entity('registrations')
export class RegistrationTypeOrmEntity {
  @PrimaryColumn({ type: 'char', length: 36 })
  id: string;

  @Column({ type: 'char', length: 36, name: 'user_id' })
  user_id: string;

  @Column({ type: 'char', length: 36, name: 'event_id' })
  event_id: string;

  @Column({
    type: 'enum',
    enum: ['pending', 'confirmed', 'rejected', 'cancelled'],
    default: 'pending',
  })
  status: string;

  @Column({ type: 'text', nullable: true })
  notes: string | null;

  @CreateDateColumn({ name: 'requested_at', type: 'timestamp' })
  requested_at: Date;

  @Column({ type: 'timestamp', nullable: true, name: 'confirmed_at' })
  confirmed_at: Date | null;
}
