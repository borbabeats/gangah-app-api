import { BaseRepository } from './base.repository.interface';
import { Event } from '../entities/event.entity';

export interface EventRepository extends BaseRepository<Event> {
  findByModuleNumber(moduleNumber: number): Promise<Event[]>;
  findUpcoming(): Promise<Event[]>;
  findPast(): Promise<Event[]>;
  findOngoing(): Promise<Event[]>;
  findByDateRange(startDate: Date, endDate: Date): Promise<Event[]>;
  findAllPaginated(
    page: number,
    limit: number,
    sortBy?: string,
    sortOrder?: 'ASC' | 'DESC',
  ): Promise<{ data: Event[]; total: number }>;
}
