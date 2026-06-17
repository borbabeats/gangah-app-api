import { BaseRepository } from './base.repository.interface';
import { AuthUser } from '../entities/auth-user.entity';
import { AuthRole, AuthProvider } from '../value-objects/auth-role.enum';

export interface AuthUserRepository extends BaseRepository<AuthUser> {
  findByEmail(email: string): Promise<AuthUser | null>;
  findByProviderUserId(
    providerUserId: string,
    provider: AuthProvider,
  ): Promise<AuthUser | null>;
  findByProfileId(profileId: string): Promise<AuthUser | null>;
  findByRole(role: AuthRole): Promise<AuthUser[]>;
  findByUsername(username: string): Promise<AuthUser | null>;
  updateLastLogin(id: string): Promise<void>;
}
