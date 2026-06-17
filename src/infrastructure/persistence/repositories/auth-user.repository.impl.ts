import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuthUserRepository } from '../../../domain/repositories/auth-user.repository.interface';
import { AuthUser } from '../../../domain/entities/auth-user.entity';
import {
  AuthRole,
  AuthProvider,
} from '../../../domain/value-objects/auth-role.enum';
import { AuthUserTypeOrmEntity } from '../mysql/entities/auth-user.typeorm.entity';

@Injectable()
export class AuthUserRepositoryImpl implements AuthUserRepository {
  constructor(
    @InjectRepository(AuthUserTypeOrmEntity)
    private readonly typeOrmRepository: Repository<AuthUserTypeOrmEntity>,
  ) {}

  async findById(id: string): Promise<AuthUser | null> {
    const entity = await this.typeOrmRepository.findOne({ where: { id } });
    return entity ? this.toDomain(entity) : null;
  }

  async findAll(): Promise<AuthUser[]> {
    const entities = await this.typeOrmRepository.find();
    return entities.map((entity) => this.toDomain(entity));
  }

  async save(entity: AuthUser): Promise<AuthUser> {
    const typeOrmEntity = this.toTypeOrm(entity);
    const saved = await this.typeOrmRepository.save(typeOrmEntity);
    return this.toDomain(saved);
  }

  async delete(id: string): Promise<void> {
    await this.typeOrmRepository.delete(id);
  }

  async exists(id: string): Promise<boolean> {
    const count = await this.typeOrmRepository.count({ where: { id } });
    return count > 0;
  }

  async findByEmail(email: string): Promise<AuthUser | null> {
    const entity = await this.typeOrmRepository.findOne({ where: { email } });
    return entity ? this.toDomain(entity) : null;
  }

  async findByProviderUserId(
    providerUserId: string,
    provider: AuthProvider,
  ): Promise<AuthUser | null> {
    const entity = await this.typeOrmRepository.findOne({
      where: { provider_user_id: providerUserId, auth_provider: provider },
    });
    return entity ? this.toDomain(entity) : null;
  }

  async findByProfileId(profileId: string): Promise<AuthUser | null> {
    const entity = await this.typeOrmRepository.findOne({
      where: { profile_id: profileId },
    });
    return entity ? this.toDomain(entity) : null;
  }

  async findByRole(role: AuthRole): Promise<AuthUser[]> {
    const entities = await this.typeOrmRepository.find({
      where: { role: role },
    });
    return entities.map((entity) => this.toDomain(entity));
  }

  async findByUsername(username: string): Promise<AuthUser | null> {
    const entity = await this.typeOrmRepository.findOne({
      where: { provider_user_id: username, auth_provider: AuthProvider.LOCAL },
    });
    return entity ? this.toDomain(entity) : null;
  }

  async updateLastLogin(id: string): Promise<void> {
    await this.typeOrmRepository.update(id, {
      last_login_at: new Date(),
    });
  }

  private toDomain(entity: AuthUserTypeOrmEntity): AuthUser {
    return new AuthUser(
      entity.id,
      entity.profile_id,
      entity.auth_provider as AuthProvider,
      entity.provider_user_id,
      entity.email,
      entity.role as AuthRole,
      entity.password_hash || undefined,
      entity.is_active,
      entity.created_at,
      entity.last_login_at || undefined,
    );
  }

  private toTypeOrm(domain: AuthUser): AuthUserTypeOrmEntity {
    const entity = new AuthUserTypeOrmEntity();
    entity.id = domain.id;
    entity.profile_id = domain.profileId;
    entity.auth_provider = domain.authProvider;
    entity.provider_user_id = domain.providerUserId;
    entity.email = domain.email;
    entity.password_hash = domain.passwordHash || null;
    entity.role = domain.role;
    entity.is_active = domain.isActive;
    entity.created_at = domain.createdAt;
    entity.last_login_at = domain.lastLoginAt || null;
    return entity;
  }
}
