import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RegistrationRepository } from '../../../domain/repositories/registration.repository.interface';
import { Registration } from '../../../domain/entities/registration.entity';
import { RegistrationStatus } from '../../../domain/value-objects/registration-status.enum';
import { RegistrationTypeOrmEntity } from '../mysql/entities/registration.typeorm.entity';

@Injectable()
export class RegistrationRepositoryImpl implements RegistrationRepository {
  constructor(
    @InjectRepository(RegistrationTypeOrmEntity)
    private readonly typeOrmRepository: Repository<RegistrationTypeOrmEntity>,
  ) {}

  async findById(id: string): Promise<Registration | null> {
    const entity = await this.typeOrmRepository.findOne({ where: { id } });
    return entity ? this.toDomain(entity) : null;
  }

  async findAll(): Promise<Registration[]> {
    const entities = await this.typeOrmRepository.find();
    return entities.map((entity) => this.toDomain(entity));
  }

  async save(entity: Registration): Promise<Registration> {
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

  async findByUserId(userId: string): Promise<Registration[]> {
    const entities = await this.typeOrmRepository.find({
      where: { user_id: userId },
    });
    return entities.map((entity) => this.toDomain(entity));
  }

  async findByEventId(eventId: string): Promise<Registration[]> {
    const entities = await this.typeOrmRepository.find({
      where: { event_id: eventId },
    });
    return entities.map((entity) => this.toDomain(entity));
  }

  async findByUserIdAndEventId(
    userId: string,
    eventId: string,
  ): Promise<Registration | null> {
    const entity = await this.typeOrmRepository.findOne({
      where: { user_id: userId, event_id: eventId },
    });
    return entity ? this.toDomain(entity) : null;
  }

  async findByStatus(status: RegistrationStatus): Promise<Registration[]> {
    const entities = await this.typeOrmRepository.find({
      where: { status: status },
    });
    return entities.map((entity) => this.toDomain(entity));
  }

  async findConfirmedByEventId(eventId: string): Promise<Registration[]> {
    const entities = await this.typeOrmRepository.find({
      where: { event_id: eventId, status: RegistrationStatus.CONFIRMED },
    });
    return entities.map((entity) => this.toDomain(entity));
  }

  async findAllPaginated(
    page: number,
    limit: number,
    sortBy: string = 'requested_at',
    sortOrder: 'ASC' | 'DESC' = 'DESC',
  ): Promise<{ data: Registration[]; total: number }> {
    const skip = (page - 1) * limit;
    
    const [entities, total] = await this.typeOrmRepository.findAndCount({
      skip,
      take: limit,
      order: { [sortBy]: sortOrder },
    });

    return {
      data: entities.map((entity) => this.toDomain(entity)),
      total,
    };
  }

  private toDomain(entity: RegistrationTypeOrmEntity): Registration {
    return new Registration(
      entity.id,
      entity.user_id,
      entity.event_id,
      entity.status as RegistrationStatus,
      entity.notes || undefined,
      entity.requested_at,
      entity.confirmed_at || undefined,
      undefined,
      undefined,
    );
  }

  private toTypeOrm(domain: Registration): RegistrationTypeOrmEntity {
    const entity = new RegistrationTypeOrmEntity();
    entity.id = domain.id;
    entity.user_id = domain.userId;
    entity.event_id = domain.eventId;
    entity.status = domain.status;
    entity.notes = domain.notes || null;
    entity.requested_at = domain.requestedAt;
    entity.confirmed_at = domain.confirmedAt || null;
    return entity;
  }
}
