import { BaseRepository } from './base.repository.interface';
import { Checkin } from '../entities/checkin.entity';

export interface CheckinRepository extends BaseRepository<Checkin> {
  findByUserId(userId: string): Promise<Checkin[]>;
  findByEventId(eventId: string): Promise<Checkin[]>;
  findByUserIdAndEventId(
    userId: string,
    eventId: string,
  ): Promise<Checkin | null>;
  findByDateRange(startDate: Date, endDate: Date): Promise<Checkin[]>;
}
