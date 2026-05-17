import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../infrastructure/auth/jwt-auth.guard';

@ApiTags('app')
@Controller('app/ambassador')
export class AmbassadorController {
  @Get('profile')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get ambassador profile' })
  @ApiResponse({ status: 200, description: 'Ambassador profile retrieved successfully' })
  @ApiResponse({ status: 403, description: 'User is not an ambassador' })
  async getProfile() {
    // TODO: Implement get ambassador profile use case
    return { message: 'Get ambassador profile' };
  }
}
