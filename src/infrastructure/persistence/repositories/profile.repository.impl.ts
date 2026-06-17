import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProfileRepository } from '../../../domain/repositories/profile.repository.interface';
import { Profile } from '../../../domain/entities/profile.entity';
import { AppRole } from '../../../domain/value-objects/app-role.enum';
import { ProfileTypeOrmEntity } from '../mysql/entities/profile.typeorm.entity';

@Injectable()
export class ProfileRepositoryImpl implements ProfileRepository {
  constructor(
    @InjectRepository(ProfileTypeOrmEntity)
    private readonly typeOrmRepository: Repository<ProfileTypeOrmEntity>,
  ) {}

  async findById(id: string): Promise<Profile | null> {
    const entity = await this.typeOrmRepository.findOne({ where: { id } });
    return entity ? this.toDomain(entity) : null;
  }

  async findAll(): Promise<Profile[]> {
    const entities = await this.typeOrmRepository.find();
    return entities.map((entity) => this.toDomain(entity));
  }

  async save(entity: Profile): Promise<Profile> {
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

  async findByUserId(userId: string): Promise<Profile | null> {
    const entity = await this.typeOrmRepository.findOne({
      where: { id: userId },
    });
    return entity ? this.toDomain(entity) : null;
  }

  async findByRole(role: AppRole): Promise<Profile[]> {
    const entities = await this.typeOrmRepository
      .createQueryBuilder('profile')
      .innerJoin('user_roles', 'ur', 'ur.user_id = profile.id')
      .where('ur.role = :role', { role })
      .getMany();
    return entities.map((entity) => this.toDomain(entity));
  }

  async findByName(name: string): Promise<Profile[]> {
    const entities = await this.typeOrmRepository
      .createQueryBuilder('profile')
      .where('profile.full_name LIKE :name', { name: `%${name}%` })
      .getMany();
    return entities.map((entity) => this.toDomain(entity));
  }

  private toDomain(entity: ProfileTypeOrmEntity): Profile {
    return new Profile(
      entity.id,
      entity.full_name || undefined,
      entity.avatar_url || undefined,
      entity.phone || undefined,
      undefined, // diploma_earned_at
      undefined, // bio
      undefined, // specialties
      entity.created_at,
      entity.updated_at,
    );
  }

  private toTypeOrm(domain: Profile): ProfileTypeOrmEntity {
    const entity = new ProfileTypeOrmEntity();
    entity.id = domain.id;
    entity.full_name = domain.fullName || null;
    entity.avatar_url = domain.avatarUrl || null;
    entity.phone = domain.phone || null;
    entity.created_at = domain.createdAt;
    entity.updated_at = domain.updatedAt;
    // TODO: Add diploma_earned_at, bio, specialties when TypeORM entity is updated
    return entity;
  }
}
