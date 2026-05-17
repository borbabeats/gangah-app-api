import { Controller, Get, Post, Patch, Param, Body, Request, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CreateRegistrationUseCase } from '../../../application/use-cases/registration/create-registration.use-case';
import { GetUserRegistrationsUseCase } from '../../../application/use-cases/registration/get-user-registrations.use-case';
import { CreateRegistrationDto } from '../../../application/dto/create-registration.dto';
import { JwtAuthGuard } from '../../../infrastructure/auth/jwt-auth.guard';

@ApiTags('app')
@Controller('app/registrations')
export class AppRegistrationsController {
  constructor(
    private readonly createRegistrationUseCase: CreateRegistrationUseCase,
    private readonly getUserRegistrationsUseCase: GetUserRegistrationsUseCase,
  ) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get user registrations' })
  @ApiResponse({ status: 200, description: 'User registrations retrieved successfully' })
  async findAll(@Request() req: any) {
    const userId = req.user?.userId || 'default-user-id';
    return await this.getUserRegistrationsUseCase.execute(userId);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Create new registration' })
  @ApiResponse({ status: 201, description: 'Registration created successfully' })
  async create(@Body() createRegistrationDto: CreateRegistrationDto) {
    return await this.createRegistrationUseCase.execute(createRegistrationDto);
  }

  @Patch(':id/cancel')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Cancel registration' })
  @ApiResponse({ status: 200, description: 'Registration cancelled successfully' })
  async cancel(@Param('id') id: string) {
    // TODO: Implement cancel registration use case
    return { message: 'Cancel registration', id };
  }
}
