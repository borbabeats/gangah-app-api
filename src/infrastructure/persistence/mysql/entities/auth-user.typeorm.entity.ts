import { Entity, Column, PrimaryColumn, CreateDateColumn } from 'typeorm';

@Entity('auth_users')
export class AuthUserTypeOrmEntity {
  @PrimaryColumn({ type: 'char', length: 36 })
  id: string;

  @Column({ type: 'char', length: 36, name: 'profile_id' })
  profile_id: string;

  @Column({
    type: 'enum',
    enum: ['local', 'google'],
    default: 'local',
    name: 'auth_provider',
  })
  auth_provider: string;

  @Column({ type: 'varchar', length: 255, name: 'provider_user_id' })
  provider_user_id: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({
    type: 'varchar',
    length: 255,
    nullable: true,
    name: 'password_hash',
  })
  password_hash: string | null;

  @Column({
    type: 'enum',
    enum: ['admin', 'student', 'ambassador'],
    default: 'student',
  })
  role: string;

  @Column({ type: 'boolean', default: true, name: 'is_active' })
  is_active: boolean;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  created_at: Date;

  @Column({ type: 'timestamp', nullable: true, name: 'last_login_at' })
  last_login_at: Date | null;
}
