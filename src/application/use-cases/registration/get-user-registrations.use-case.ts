import { UseCase } from '../base.use-case';
import { RegistrationRepository } from '../../../domain/repositories/registration.repository.interface';
import { Registration } from '../../../domain/entities/registration.entity';

export class GetUserRegistrationsUseCase implements UseCase<
  string,
  Registration[]
> {
  constructor(
    private readonly registrationRepository: RegistrationRepository,
  ) {}

  async execute(userId: string): Promise<Registration[]> {
    return await this.registrationRepository.findByUserId(userId);
  }
}
