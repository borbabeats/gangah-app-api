import { BaseEntity } from './base.entity';
import { AuthRole, AuthProvider } from '../value-objects/auth-role.enum';

export class AuthUser extends BaseEntity {
  private _profileId: string;
  private _authProvider: AuthProvider;
  private _providerUserId: string;
  private _email: string;
  private _passwordHash?: string;
  private _role: AuthRole;
  private _isActive: boolean;
  private _lastLoginAt?: Date;

  constructor(
    id: string,
    profileId: string,
    authProvider: AuthProvider,
    providerUserId: string,
    email: string,
    role: AuthRole,
    passwordHash?: string,
    isActive: boolean = true,
    createdAt?: Date,
    lastLoginAt?: Date,
  ) {
    super(id, createdAt);
    this._profileId = profileId;
    this._authProvider = authProvider;
    this._providerUserId = providerUserId;
    this._email = email;
    this._passwordHash = passwordHash;
    this._role = role;
    this._isActive = isActive;
    this._lastLoginAt = lastLoginAt;
  }

  get profileId(): string {
    return this._profileId;
  }

  get authProvider(): AuthProvider {
    return this._authProvider;
  }

  get providerUserId(): string {
    return this._providerUserId;
  }

  get email(): string {
    return this._email;
  }

  get passwordHash(): string | undefined {
    return this._passwordHash;
  }

  get role(): AuthRole {
    return this._role;
  }

  get isActive(): boolean {
    return this._isActive;
  }

  get lastLoginAt(): Date | undefined {
    return this._lastLoginAt;
  }

  updateLastLogin(): void {
    this._lastLoginAt = new Date();
  }

  updateRole(role: AuthRole): void {
    this._role = role;
  }

  deactivate(): void {
    this._isActive = false;
  }

  activate(): void {
    this._isActive = true;
  }

  isAdmin(): boolean {
    return this._role === AuthRole.ADMIN;
  }

  isStudent(): boolean {
    return this._role === AuthRole.STUDENT;
  }

  isAmbassador(): boolean {
    return this._role === AuthRole.AMBASSADOR;
  }

  canAccessDashboard(): boolean {
    return this._role === AuthRole.ADMIN;
  }

  canAccessApp(): boolean {
    return (
      this._role === AuthRole.STUDENT || this._role === AuthRole.AMBASSADOR
    );
  }

  canTeach(): boolean {
    return this._role === AuthRole.AMBASSADOR;
  }
}
