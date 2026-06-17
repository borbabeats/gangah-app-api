import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtAuthModule } from '../../infrastructure/auth/jwt-auth.module';
import { JwtAuthService } from '../../infrastructure/auth/jwt.service';
import { ApiEventsController } from '../controllers/api/events.controller';
import { ApiRegistrationsController } from '../controllers/api/registrations.controller';
import { ApiProductsController } from '../controllers/api/products.controller';
import { ApiAuthController } from '../controllers/api/auth.controller';
import { CreateEventUseCase } from '../../application/use-cases/event/create-event.use-case';
import { GetEventsUseCase } from '../../application/use-cases/event/get-events.use-case';
import { GetEventByIdUseCase } from '../../application/use-cases/event/get-event-by-id.use-case';
import { GetAllEventsUseCase } from '../../application/use-cases/event/get-all-events.use-case';
import { DeleteEventUseCase } from '../../application/use-cases/event/delete-event.use-case';
import { CreateRegistrationUseCase } from '../../application/use-cases/registration/create-registration.use-case';
import { ConfirmRegistrationUseCase } from '../../application/use-cases/registration/confirm-registration.use-case';
import { GetAllRegistrationsUseCase } from '../../application/use-cases/registration/get-all-registrations.use-case';
import { GetAllProductsUseCase } from '../../application/use-cases/product/get-all-products.use-case';
import { GetProductByIdUseCase } from '../../application/use-cases/product/get-product-by-id.use-case';
import { DeleteProductUseCase } from '../../application/use-cases/product/delete-product.use-case';
import { CreateProductUseCase } from '../../application/use-cases/product/create-product.use-case';
import { LoginUseCase } from '../../application/use-cases/auth/login.use-case';
import { EventRepositoryImpl } from '../../infrastructure/persistence/repositories/event.repository.impl';
import { RegistrationRepositoryImpl } from '../../infrastructure/persistence/repositories/registration.repository.impl';
import { CheckinRepositoryImpl } from '../../infrastructure/persistence/repositories/checkin.repository.impl';
import { AuthUserRepositoryImpl } from '../../infrastructure/persistence/repositories/auth-user.repository.impl';
import { ProfileRepositoryImpl } from '../../infrastructure/persistence/repositories/profile.repository.impl';
import { ProductRepositoryImpl } from '../../infrastructure/persistence/repositories/product.repository.impl';
import { EventTypeOrmEntity } from '../../infrastructure/persistence/mysql/entities/event.typeorm.entity';
import { RegistrationTypeOrmEntity } from '../../infrastructure/persistence/mysql/entities/registration.typeorm.entity';
import { CheckinTypeOrmEntity } from '../../infrastructure/persistence/mysql/entities/checkin.typeorm.entity';
import { AuthUserTypeOrmEntity } from '../../infrastructure/persistence/mysql/entities/auth-user.typeorm.entity';
import { ProfileTypeOrmEntity } from '../../infrastructure/persistence/mysql/entities/profile.typeorm.entity';
import { ProductTypeOrmEntity } from '../../infrastructure/persistence/mysql/entities/product.typeorm.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      EventTypeOrmEntity,
      RegistrationTypeOrmEntity,
      CheckinTypeOrmEntity,
      AuthUserTypeOrmEntity,
      ProfileTypeOrmEntity,
      ProductTypeOrmEntity,
    ]),
    JwtAuthModule,
  ],
  controllers: [
    ApiEventsController,
    ApiRegistrationsController,
    ApiProductsController,
    ApiAuthController,
  ],
  providers: [
    EventRepositoryImpl,
    RegistrationRepositoryImpl,
    CheckinRepositoryImpl,
    AuthUserRepositoryImpl,
    ProfileRepositoryImpl,
    ProductRepositoryImpl,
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
    {
      provide: 'ProductRepository',
      useExisting: ProductRepositoryImpl,
    },
    CreateEventUseCase,
    GetEventsUseCase,
    GetAllEventsUseCase,
    DeleteEventUseCase,
    CreateRegistrationUseCase,
    ConfirmRegistrationUseCase,
    GetAllRegistrationsUseCase,
    GetAllProductsUseCase,
    GetProductByIdUseCase,
    DeleteProductUseCase,
    CreateProductUseCase,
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
      provide: CreateEventUseCase,
      useFactory: (eventRepo: EventRepositoryImpl) =>
        new CreateEventUseCase(eventRepo),
      inject: [EventRepositoryImpl],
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
      provide: GetAllEventsUseCase,
      useFactory: (eventRepo: EventRepositoryImpl) =>
        new GetAllEventsUseCase(eventRepo),
      inject: [EventRepositoryImpl],
    },
    {
      provide: DeleteEventUseCase,
      useFactory: (eventRepo: EventRepositoryImpl) =>
        new DeleteEventUseCase(eventRepo),
      inject: [EventRepositoryImpl],
    },
    {
      provide: GetAllRegistrationsUseCase,
      useFactory: (registrationRepo: RegistrationRepositoryImpl) =>
        new GetAllRegistrationsUseCase(registrationRepo),
      inject: [RegistrationRepositoryImpl],
    },
    {
      provide: GetAllProductsUseCase,
      useFactory: (productRepo: ProductRepositoryImpl) =>
        new GetAllProductsUseCase(productRepo),
      inject: [ProductRepositoryImpl],
    },
    {
      provide: GetProductByIdUseCase,
      useFactory: (productRepo: ProductRepositoryImpl) =>
        new GetProductByIdUseCase(productRepo),
      inject: [ProductRepositoryImpl],
    },
    {
      provide: DeleteProductUseCase,
      useFactory: (productRepo: ProductRepositoryImpl) =>
        new DeleteProductUseCase(productRepo),
      inject: [ProductRepositoryImpl],
    },
    {
      provide: CreateProductUseCase,
      useFactory: (productRepo: ProductRepositoryImpl) =>
        new CreateProductUseCase(productRepo),
      inject: [ProductRepositoryImpl],
    },
    {
      provide: CreateRegistrationUseCase,
      useFactory: (regRepo: RegistrationRepositoryImpl) =>
        new CreateRegistrationUseCase(regRepo),
      inject: [RegistrationRepositoryImpl],
    },
    {
      provide: ConfirmRegistrationUseCase,
      useFactory: (regRepo: RegistrationRepositoryImpl) =>
        new ConfirmRegistrationUseCase(regRepo),
      inject: [RegistrationRepositoryImpl],
    },
  ],
  exports: [
    EventRepositoryImpl,
    RegistrationRepositoryImpl,
    CheckinRepositoryImpl,
    AuthUserRepositoryImpl,
    ProfileRepositoryImpl,
  ],
})
export class ApiModule {}
