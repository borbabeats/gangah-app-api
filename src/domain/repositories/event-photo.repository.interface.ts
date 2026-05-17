import { BaseRepository } from './base.repository.interface';
import { EventPhoto } from '../entities/event-photo.entity';

export interface EventPhotoRepository extends BaseRepository<EventPhoto> {
  findByEventId(eventId: string): Promise<EventPhoto[]>;
}
