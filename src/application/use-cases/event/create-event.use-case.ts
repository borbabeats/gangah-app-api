import { UseCase } from '../base.use-case';
import { EventRepository } from '../../../domain/repositories/event.repository.interface';
import { Event } from '../../../domain/entities/event.entity';
import { Location } from '../../../domain/value-objects/location.vo';
import { Money } from '../../../domain/value-objects/money.vo';
import { CreateEventDto } from '../../dto/create-event.dto';

export class CreateEventUseCase implements UseCase<CreateEventDto, Event> {
  constructor(private readonly eventRepository: EventRepository) {}

  async execute(input: CreateEventDto): Promise<Event> {
    const location = new Location(
      input.latitude,
      input.longitude,
      input.address,
      input.locationName,
    );
    const price = new Money(input.priceCents);
    const qrSecret = this.generateQrSecret();

    const event = new Event(
      crypto.randomUUID(),
      input.title,
      input.moduleNumber,
      location,
      input.startsAt,
      input.endsAt,
      price,
      qrSecret,
      input.description,
      input.coverImageUrl,
      input.capacity,
      input.checkinRadiusMeters,
    );

    return await this.eventRepository.save(event);
  }

  private generateQrSecret(): string {
    return Array.from({ length: 32 }, () =>
      Math.floor(Math.random() * 16).toString(16),
    ).join('');
  }
}
