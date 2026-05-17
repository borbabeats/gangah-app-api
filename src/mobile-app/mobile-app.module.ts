import { Module } from '@nestjs/common';
import { MobileAppController } from './mobile-app.controller';

@Module({
  controllers: [MobileAppController],
})
export class MobileAppModule {}
