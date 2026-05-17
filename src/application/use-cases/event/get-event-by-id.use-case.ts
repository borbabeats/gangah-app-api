import { UseCase } from '../base.use-case';
import { EventRepository } from '../../../domain/repositories/event.repository.interface';
import { Event } from '../../../domain/entities/event.entity';

export class GetEventByIdUseCase implements UseCase<string, Event | null> {
  constructor(private readonly eventRepository: EventRepository) {}

  async execute(id: string): Promise<Event | null> {
    return await this.eventRepository.findById(id);
  }
}
