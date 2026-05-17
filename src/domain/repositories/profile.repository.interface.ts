import { BaseRepository } from './base.repository.interface';
import { Profile } from '../entities/profile.entity';
import { AppRole } from '../value-objects/app-role.enum';

export interface ProfileRepository extends BaseRepository<Profile> {
  findByUserId(userId: string): Promise<Profile | null>;
  findByRole(role: AppRole): Promise<Profile[]>;
  findByName(name: string): Promise<Profile[]>;
}
