import { UseCase } from '../base.use-case';
import { CheckinRepository } from '../../../domain/repositories/checkin.repository.interface';
import { RegistrationRepository } from '../../../domain/repositories/registration.repository.interface';
import { Checkin } from '../../../domain/entities/checkin.entity';
import { CreateCheckinDto } from '../../dto/create-checkin.dto';

export class CreateCheckinUseCase implements UseCase<CreateCheckinDto, Checkin> {
  constructor(
    private readonly checkinRepository: CheckinRepository,
    private readonly registrationRepository: RegistrationRepository,
  ) {}

  async execute(input: CreateCheckinDto): Promise<Checkin> {
    const registration = await this.registrationRepository.findByUserIdAndEventId(
      input.userId,
      input.eventId,
    );

    if (!registration) {
      throw new Error('Registration not found');
    }

    if (!registration.canCheckIn()) {
      throw new Error('Registration is not confirmed');
    }

    const existingCheckin = await this.checkinRepository.findByUserIdAndEventId(
      input.userId,
      input.eventId,
    );

    if (existingCheckin) {
      throw new Error('Checkin already exists');
    }

    const checkin = new Checkin(
      crypto.randomUUID(),
      input.userId,
      input.eventId,
      undefined,
      input.latitude,
      input.longitude,
      input.method,
    );

    return await this.checkinRepository.save(checkin);
  }
}
