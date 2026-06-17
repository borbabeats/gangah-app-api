import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtAuthModule } from '../../infrastructure/auth/jwt-auth.module';
import { JwtAuthService } from '../../infrastructure/auth/jwt.service';
import { AppEventsController } from '../controllers/app/events.controller';
import { AppRegistrationsController } from '../controllers/app/registrations.controller';
import { AppCheckinsController } from '../controllers/app/checkins.controller';
import { AppProductsController } from '../controllers/app/products.controller';
import { AppAuthController } from '../controllers/app/auth.controller';
import { AmbassadorController } from '../controllers/app/ambassador.controller';
import { GetEventsUseCase } from '../../application/use-cases/event/get-events.use-case';
import { GetEventByIdUseCase } from '../../application/use-cases/event/get-event-by-id.use-case';
import { CreateRegistrationUseCase } from '../../application/use-cases/registration/create-registration.use-case';
import { GetUserRegistrationsUseCase } from '../../application/use-cases/registration/get-user-registrations.use-case';
import { CreateCheckinUseCase } from '../../application/use-cases/checkin/create-checkin.use-case';
import { LoginUseCase } from '../../application/use-cases/auth/login.use-case';
import { RegisterUseCase } from '../../application/use-cases/auth/register.use-case';
import { GoogleLoginUseCase } from '../../application/use-cases/auth/google-login.use-case';
import { EventRepositoryImpl } from '../../infrastructure/persistence/repositories/event.repository.impl';
import { RegistrationRepositoryImpl } from '../../infrastructure/persistence/repositories/registration.repository.impl';
import { CheckinRepositoryImpl } from '../../infrastructure/persistence/repositories/checkin.repository.impl';
import { AuthUserRepositoryImpl } from '../../infrastructure/persistence/repositories/auth-user.repository.impl';
import { ProfileRepositoryImpl } from '../../infrastructure/persistence/repositories/profile.repository.impl';
import { EventTypeOrmEntity } from '../../infrastructure/persistence/mysql/entities/event.typeorm.entity';
import { RegistrationTypeOrmEntity } from '../../infrastructure/persistence/mysql/entities/registration.typeorm.entity';
import { CheckinTypeOrmEntity } from '../../infrastructure/persistence/mysql/entities/checkin.typeorm.entity';
import { AuthUserTypeOrmEntity } from '../../infrastructure/persistence/mysql/entities/auth-user.typeorm.entity';
import { ProfileTypeOrmEntity } from '../../infrastructure/persistence/mysql/entities/profile.typeorm.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      EventTypeOrmEntity,
      RegistrationTypeOrmEntity,
      CheckinTypeOrmEntity,
      AuthUserTypeOrmEntity,
      ProfileTypeOrmEntity,
    ]),
    JwtAuthModule,
  ],
  controllers: [
    AppEventsController,
    AppRegistrationsController,
    AppCheckinsController,
    AppProductsController,
    AppAuthController,
    AmbassadorController,
  ],
  providers: [
    EventRepositoryImpl,
    RegistrationRepositoryImpl,
    CheckinRepositoryImpl,
    AuthUserRepositoryImpl,
    ProfileRepositoryImpl,
    {
      provide: 'EventRepository',
      useExisting: EventRepositoryImpl,
    },
    {
      provide: 'RegistrationRepository',
      useExisting: RegistrationRepositoryImpl,
    },
    {
      provide: 'CheckinRepository',
      useExisting: CheckinRepositoryImpl,
    },
    {
      provide: 'AuthUserRepository',
      useExisting: AuthUserRepositoryImpl,
    },
    {
      provide: 'ProfileRepository',
      useExisting: ProfileRepositoryImpl,
    },
    GetEventsUseCase,
    CreateRegistrationUseCase,
    CreateCheckinUseCase,
    {
      provide: LoginUseCase,
      useFactory: (
        authUserRepo: AuthUserRepositoryImpl,
        profileRepo: ProfileRepositoryImpl,
        jwtAuthService: JwtAuthService,
      ) => new LoginUseCase(authUserRepo, profileRepo, jwtAuthService),
      inject: [AuthUserRepositoryImpl, ProfileRepositoryImpl, JwtAuthService],
    },
    {
      provide: RegisterUseCase,
      useFactory: (
        authUserRepo: AuthUserRepositoryImpl,
        profileRepo: ProfileRepositoryImpl,
        jwtAuthService: JwtAuthService,
      ) => new RegisterUseCase(authUserRepo, profileRepo, jwtAuthService),
      inject: [AuthUserRepositoryImpl, ProfileRepositoryImpl, JwtAuthService],
    },
    {
      provide: GoogleLoginUseCase,
      useFactory: (
        authUserRepo: AuthUserRepositoryImpl,
        profileRepo: ProfileRepositoryImpl,
        jwtAuthService: JwtAuthService,
      ) => new GoogleLoginUseCase(authUserRepo, profileRepo, jwtAuthService),
      inject: [AuthUserRepositoryImpl, ProfileRepositoryImpl, JwtAuthService],
    },
    {
      provide: GetEventsUseCase,
      useFactory: (eventRepo: EventRepositoryImpl) =>
        new GetEventsUseCase(eventRepo),
      inject: [EventRepositoryImpl],
    },
    {
      provide: GetEventByIdUseCase,
      useFactory: (eventRepo: EventRepositoryImpl) =>
        new GetEventByIdUseCase(eventRepo),
      inject: [EventRepositoryImpl],
    },
    {
      provide: CreateRegistrationUseCase,
      useFactory: (regRepo: RegistrationRepositoryImpl) =>
        new CreateRegistrationUseCase(regRepo),
      inject: [RegistrationRepositoryImpl],
    },
    {
      provide: GetUserRegistrationsUseCase,
      useFactory: (regRepo: RegistrationRepositoryImpl) =>
        new GetUserRegistrationsUseCase(regRepo),
      inject: [RegistrationRepositoryImpl],
    },
    {
      provide: CreateCheckinUseCase,
      useFactory: (
        checkinRepo: CheckinRepositoryImpl,
        regRepo: RegistrationRepositoryImpl,
      ) => new CreateCheckinUseCase(checkinRepo, regRepo),
      inject: [CheckinRepositoryImpl, RegistrationRepositoryImpl],
    },
  ],
})
export class AppModule {}
