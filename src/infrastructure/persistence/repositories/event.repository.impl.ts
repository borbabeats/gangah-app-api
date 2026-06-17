import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EventRepository } from '../../../domain/repositories/event.repository.interface';
import { Event } from '../../../domain/entities/event.entity';
import { Location } from '../../../domain/value-objects/location.vo';
import { Money } from '../../../domain/value-objects/money.vo';
import { EventTypeOrmEntity } from '../mysql/entities/event.typeorm.entity';

@Injectable()
export class EventRepositoryImpl implements EventRepository {
  constructor(
    @InjectRepository(EventTypeOrmEntity)
    private readonly typeOrmRepository: Repository<EventTypeOrmEntity>,
  ) {}

  async findById(id: string): Promise<Event | null> {
    const entity = await this.typeOrmRepository.findOne({
      where: { id },
      withDeleted: false,
    });
    return entity ? this.toDomain(entity) : null;
  }

  async findAll(): Promise<Event[]> {
    const entities = await this.typeOrmRepository.find({
      withDeleted: false,
    });
    return entities.map((entity) => this.toDomain(entity));
  }

  async save(entity: Event): Promise<Event> {
    const typeOrmEntity = this.toTypeOrm(entity);
    const saved = await this.typeOrmRepository.save(typeOrmEntity);
    return this.toDomain(saved);
  }

  async delete(id: string): Promise<void> {
    await this.typeOrmRepository.delete(id);
  }

  async softDelete(id: string): Promise<void> {
    await this.typeOrmRepository.softDelete(id);
  }

  async exists(id: string): Promise<boolean> {
    const count = await this.typeOrmRepository.count({ where: { id } });
    return count > 0;
  }

  async findByModuleNumber(moduleNumber: number): Promise<Event[]> {
    const entities = await this.typeOrmRepository.find({
      where: { module_number: moduleNumber },
      withDeleted: false,
    });
    return entities.map((entity) => this.toDomain(entity));
  }

  async findUpcoming(): Promise<Event[]> {
    const entities = await this.typeOrmRepository
      .createQueryBuilder('event')
      .where('event.starts_at > :now', { now: new Date() })
      .withDeleted()
      .getMany();
    return entities.map((entity) => this.toDomain(entity));
  }

  async findPast(): Promise<Event[]> {
    const entities = await this.typeOrmRepository
      .createQueryBuilder('event')
      .where('event.ends_at < :now', { now: new Date() })
      .withDeleted()
      .getMany();
    return entities.map((entity) => this.toDomain(entity));
  }

  async findOngoing(): Promise<Event[]> {
    const entities = await this.typeOrmRepository
      .createQueryBuilder('event')
      .where('event.starts_at <= :now AND event.ends_at >= :now', {
        now: new Date(),
      })
      .withDeleted()
      .getMany();
    return entities.map((entity) => this.toDomain(entity));
  }

  async findByDateRange(startDate: Date, endDate: Date): Promise<Event[]> {
    const entities = await this.typeOrmRepository
      .createQueryBuilder('event')
      .where('event.starts_at >= :startDate AND event.ends_at <= :endDate', {
        startDate,
        endDate,
      })
      .withDeleted()
      .getMany();
    return entities.map((entity) => this.toDomain(entity));
  }

  async findAllPaginated(
    page: number,
    limit: number,
    sortBy: string = 'created_at',
    sortOrder: 'ASC' | 'DESC' = 'DESC',
  ): Promise<{ data: Event[]; total: number }> {
    const skip = (page - 1) * limit;

    const [entities, total] = await this.typeOrmRepository.findAndCount({
      skip,
      take: limit,
      order: { [sortBy]: sortOrder },
      withDeleted: false,
    });

    return {
      data: entities.map((entity) => this.toDomain(entity)),
      total,
    };
  }

  private toDomain(entity: EventTypeOrmEntity): Event {
    const location = new Location(
      entity.latitude,
      entity.longitude,
      entity.address,
      entity.location_name,
    );
    const price = new Money(entity.price_cents);

    return new Event(
      entity.id,
      entity.title,
      entity.module_number,
      location,
      entity.starts_at,
      entity.ends_at,
      price,
      entity.qr_secret,
      entity.description || undefined,
      entity.cover_image_url || undefined,
      entity.capacity || undefined,
      entity.checkin_radius_meters,
      entity.created_at,
      undefined,
      entity.deleted_at,
    );
  }

  private toTypeOrm(domain: Event): EventTypeOrmEntity {
    const entity = new EventTypeOrmEntity();
    entity.id = domain.id;
    entity.title = domain.title;
    entity.module_number = domain.moduleNumber;
    entity.description = domain.description || null;
    entity.cover_image_url = domain.coverImageUrl || null;
    entity.location_name = domain.location.locationName;
    entity.address = domain.location.address;
    entity.latitude = domain.location.latitude;
    entity.longitude = domain.location.longitude;
    entity.starts_at = domain.startsAt;
    entity.ends_at = domain.endsAt;
    entity.capacity = domain.capacity || null;
    entity.price_cents = domain.price.cents;
    entity.qr_secret = domain.qrSecret;
    entity.checkin_radius_meters = domain.checkinRadiusMeters;
    entity.created_at = domain.createdAt;
    entity.deleted_at = domain.deletedAt;
    return entity;
  }
}
