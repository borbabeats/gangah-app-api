import { UseCase } from '../base.use-case';
import { EventRepository } from '../../../domain/repositories/event.repository.interface';

export class DeleteEventUseCase implements UseCase<string, void> {
  constructor(private readonly eventRepository: EventRepository) {}

  async execute(id: string): Promise<void> {
    if (this.eventRepository.softDelete) {
      await this.eventRepository.softDelete(id);
    } else {
      // Fallback to hard delete if softDelete is not implemented
      await this.eventRepository.delete(id);
    }
  }
}
