import { UseCase } from '../base.use-case';
import { RegistrationRepository } from '../../../domain/repositories/registration.repository.interface';
import { Registration } from '../../../domain/entities/registration.entity';
import { RegistrationStatus } from '../../../domain/value-objects/registration-status.enum';
import { CreateRegistrationDto } from '../../dto/create-registration.dto';

export class CreateRegistrationUseCase implements UseCase<
  CreateRegistrationDto,
  Registration
> {
  constructor(
    private readonly registrationRepository: RegistrationRepository,
  ) {}

  async execute(input: CreateRegistrationDto): Promise<Registration> {
    const existing = await this.registrationRepository.findByUserIdAndEventId(
      input.userId,
      input.eventId,
    );

    if (existing) {
      throw new Error('Registration already exists');
    }

    const registration = new Registration(
      crypto.randomUUID(),
      input.userId,
      input.eventId,
      RegistrationStatus.PENDING,
      input.notes,
    );

    return await this.registrationRepository.save(registration);
  }
}
