import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EventPhotoRepository } from '../../../domain/repositories/event-photo.repository.interface';
import { EventPhoto } from '../../../domain/entities/event-photo.entity';
import { EventPhotoTypeOrmEntity } from '../mysql/entities/event-photo.typeorm.entity';

@Injectable()
export class EventPhotoRepositoryImpl implements EventPhotoRepository {
  constructor(
    @InjectRepository(EventPhotoTypeOrmEntity)
    private readonly typeOrmRepository: Repository<EventPhotoTypeOrmEntity>,
  ) {}

  async findById(id: string): Promise<EventPhoto | null> {
    const entity = await this.typeOrmRepository.findOne({ where: { id } });
    return entity ? this.toDomain(entity) : null;
  }

  async findAll(): Promise<EventPhoto[]> {
    const entities = await this.typeOrmRepository.find();
    return entities.map((entity) => this.toDomain(entity));
  }

  async save(entity: EventPhoto): Promise<EventPhoto> {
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

  async findByEventId(eventId: string): Promise<EventPhoto[]> {
    const entities = await this.typeOrmRepository.find({
      where: { event_id: eventId },
    });
    return entities.map((entity) => this.toDomain(entity));
  }

  private toDomain(entity: EventPhotoTypeOrmEntity): EventPhoto {
    return new EventPhoto(
      entity.id,
      entity.event_id,
      entity.photo_url,
      entity.caption || undefined,
      entity.created_at,
      undefined,
    );
  }

  private toTypeOrm(domain: EventPhoto): EventPhotoTypeOrmEntity {
    const entity = new EventPhotoTypeOrmEntity();
    entity.id = domain.id;
    entity.event_id = domain.eventId;
    entity.photo_url = domain.photoUrl;
    entity.caption = domain.caption || null;
    entity.created_at = domain.createdAt;
    return entity;
  }
}
