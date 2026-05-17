import { Controller, Get } from '@nestjs/common';

@Controller('app')
export class MobileAppController {
  @Get()
  getAppInfo() {
    return { message: 'Mobile App API endpoint' };
  }

  @Get('health')
  healthCheck() {
    return { status: 'ok', service: 'mobile-app-api' };
  }
}
