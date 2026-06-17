import { UseCase } from '../base.use-case';
import { RegistrationRepository } from '../../../domain/repositories/registration.repository.interface';
import { Registration } from '../../../domain/entities/registration.entity';

export class ConfirmRegistrationUseCase implements UseCase<
  string,
  Registration
> {
  constructor(
    private readonly registrationRepository: RegistrationRepository,
  ) {}

  async execute(registrationId: string): Promise<Registration> {
    const registration =
      await this.registrationRepository.findById(registrationId);

    if (!registration) {
      throw new Error('Registration not found');
    }

    registration.confirm();
    return await this.registrationRepository.save(registration);
  }
}
