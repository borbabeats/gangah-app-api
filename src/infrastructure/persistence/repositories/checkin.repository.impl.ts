import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CheckinRepository } from '../../../domain/repositories/checkin.repository.interface';
import { Checkin } from '../../../domain/entities/checkin.entity';
import { CheckinTypeOrmEntity } from '../mysql/entities/checkin.typeorm.entity';

@Injectable()
export class CheckinRepositoryImpl implements CheckinRepository {
  constructor(
    @InjectRepository(CheckinTypeOrmEntity)
    private readonly typeOrmRepository: Repository<CheckinTypeOrmEntity>,
  ) {}

  async findById(id: string): Promise<Checkin | null> {
    const entity = await this.typeOrmRepository.findOne({ where: { id } });
    return entity ? this.toDomain(entity) : null;
  }

  async findAll(): Promise<Checkin[]> {
    const entities = await this.typeOrmRepository.find();
    return entities.map((entity) => this.toDomain(entity));
  }

  async save(entity: Checkin): Promise<Checkin> {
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

  async findByUserId(userId: string): Promise<Checkin[]> {
    const entities = await this.typeOrmRepository.find({
      where: { user_id: userId },
    });
    return entities.map((entity) => this.toDomain(entity));
  }

  async findByEventId(eventId: string): Promise<Checkin[]> {
    const entities = await this.typeOrmRepository.find({
      where: { event_id: eventId },
    });
    return entities.map((entity) => this.toDomain(entity));
  }

  async findByUserIdAndEventId(
    userId: string,
    eventId: string,
  ): Promise<Checkin | null> {
    const entity = await this.typeOrmRepository.findOne({
      where: { user_id: userId, event_id: eventId },
    });
    return entity ? this.toDomain(entity) : null;
  }

  async findByDateRange(startDate: Date, endDate: Date): Promise<Checkin[]> {
    const entities = await this.typeOrmRepository
      .createQueryBuilder('checkin')
      .where(
        'checkin.checked_in_at >= :startDate AND checkin.checked_in_at <= :endDate',
        {
          startDate,
          endDate,
        },
      )
      .getMany();
    return entities.map((entity) => this.toDomain(entity));
  }

  private toDomain(entity: CheckinTypeOrmEntity): Checkin {
    return new Checkin(
      entity.id,
      entity.user_id,
      entity.event_id,
      entity.checked_in_at,
      entity.latitude || undefined,
      entity.longitude || undefined,
      entity.method,
      undefined,
      undefined,
    );
  }

  private toTypeOrm(domain: Checkin): CheckinTypeOrmEntity {
    const entity = new CheckinTypeOrmEntity();
    entity.id = domain.id;
    entity.user_id = domain.userId;
    entity.event_id = domain.eventId;
    entity.checked_in_at = domain.checkedInAt;
    entity.latitude = domain.latitude || null;
    entity.longitude = domain.longitude || null;
    entity.method = domain.method;
    return entity;
  }
}
