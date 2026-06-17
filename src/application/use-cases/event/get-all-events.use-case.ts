import { UseCase } from '../base.use-case';
import { EventRepository } from '../../../domain/repositories/event.repository.interface';
import { Event } from '../../../domain/entities/event.entity';
import { PaginationDto } from '../../dto/pagination.dto';
import { PaginatedResponseDto } from '../../dto/pagination.dto';

export class GetAllEventsUseCase implements UseCase<
  PaginationDto,
  PaginatedResponseDto<Event>
> {
  constructor(private readonly eventRepository: EventRepository) {}

  async execute(input: PaginationDto): Promise<PaginatedResponseDto<Event>> {
    const {
      page = 1,
      limit = 10,
      sortBy = 'created_at',
      sortOrder = 'DESC',
    } = input;

    const { data, total } = await this.eventRepository.findAllPaginated(
      page,
      limit,
      sortBy,
      sortOrder,
    );

    return new PaginatedResponseDto<Event>(data, page, limit, total);
  }
}
