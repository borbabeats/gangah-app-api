import { UseCase } from '../base.use-case';
import { EventRepository } from '../../../domain/repositories/event.repository.interface';
import { Event } from '../../../domain/entities/event.entity';

export class GetEventsUseCase implements UseCase<void, Event[]> {
  constructor(private readonly eventRepository: EventRepository) {}

  async execute(): Promise<Event[]> {
    return await this.eventRepository.findUpcoming();
  }
}
