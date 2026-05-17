import { Controller, Get } from '@nestjs/common';

@Controller('api')
export class DashboardController {
  @Get()
  getDashboardInfo() {
    return { message: 'Dashboard API endpoint' };
  }

  @Get('health')
  healthCheck() {
    return { status: 'ok', service: 'dashboard-api' };
  }
}
