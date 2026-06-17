import { BaseRepository } from './base.repository.interface';
import { Registration } from '../entities/registration.entity';
import { RegistrationStatus } from '../value-objects/registration-status.enum';

export interface RegistrationRepository extends BaseRepository<Registration> {
  findByUserId(userId: string): Promise<Registration[]>;
  findByEventId(eventId: string): Promise<Registration[]>;
  findByUserIdAndEventId(
    userId: string,
    eventId: string,
  ): Promise<Registration | null>;
  findByStatus(status: RegistrationStatus): Promise<Registration[]>;
  findConfirmedByEventId(eventId: string): Promise<Registration[]>;
  findAllPaginated(
    page: number,
    limit: number,
    sortBy?: string,
    sortOrder?: 'ASC' | 'DESC',
  ): Promise<{ data: Registration[]; total: number }>;
}
