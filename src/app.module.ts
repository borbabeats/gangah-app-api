import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { APP_FILTER } from '@nestjs/core';
import { JwtAuthModule } from './infrastructure/auth/jwt-auth.module';
import { typeOrmConfig } from './infrastructure/persistence/mysql/typeorm.config';
import { HttpExceptionFilter } from './infrastructure/exceptions/http-exception.filter';
import { ApiModule } from './presentation/modules/api.module';
import { AppModule as AppPresentationModule } from './presentation/modules/app.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot(typeOrmConfig),
    JwtAuthModule,
    ApiModule,
    AppPresentationModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
  ],
})
export class AppModule {}
