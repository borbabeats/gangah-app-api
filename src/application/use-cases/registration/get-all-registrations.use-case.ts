import { UseCase } from '../base.use-case';
import { RegistrationRepository } from '../../../domain/repositories/registration.repository.interface';
import { Registration } from '../../../domain/entities/registration.entity';
import { PaginationDto } from '../../dto/pagination.dto';
import { PaginatedResponseDto } from '../../dto/pagination.dto';

export class GetAllRegistrationsUseCase implements UseCase<
  PaginationDto,
  PaginatedResponseDto<Registration>
> {
  constructor(
    private readonly registrationRepository: RegistrationRepository,
  ) {}

  async execute(
    input: PaginationDto,
  ): Promise<PaginatedResponseDto<Registration>> {
    const {
      page = 1,
      limit = 10,
      sortBy = 'requested_at',
      sortOrder = 'DESC',
    } = input;

    const { data, total } = await this.registrationRepository.findAllPaginated(
      page,
      limit,
      sortBy,
      sortOrder,
    );

    return new PaginatedResponseDto<Registration>(data, page, limit, total);
  }
}
