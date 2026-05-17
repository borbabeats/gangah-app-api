import { Controller, Get, Post, Patch, Param, Body, UseGuards, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { CreateRegistrationUseCase } from '../../../application/use-cases/registration/create-registration.use-case';
import { ConfirmRegistrationUseCase } from '../../../application/use-cases/registration/confirm-registration.use-case';
import { GetAllRegistrationsUseCase } from '../../../application/use-cases/registration/get-all-registrations.use-case';
import { CreateRegistrationDto } from '../../../application/dto/create-registration.dto';
import { PaginationDto } from '../../../application/dto/pagination.dto';
import { JwtAuthGuard } from '../../../infrastructure/auth/jwt-auth.guard';

@ApiTags('dashboard')
@ApiBearerAuth()
@Controller('api/registrations')
export class ApiRegistrationsController {
  constructor(
    private readonly createRegistrationUseCase: CreateRegistrationUseCase,
    private readonly confirmRegistrationUseCase: ConfirmRegistrationUseCase,
    private readonly getAllRegistrationsUseCase: GetAllRegistrationsUseCase,
  ) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get all registrations with pagination' })
  @ApiResponse({ status: 200, description: 'Registrations retrieved successfully' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'sortBy', required: false, type: String, example: 'createdAt' })
  @ApiQuery({ name: 'sortOrder', required: false, enum: ['ASC', 'DESC'], example: 'DESC' })
  async findAll(@Query() paginationDto: PaginationDto) {
    return await this.getAllRegistrationsUseCase.execute(paginationDto);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Create new registration' })
  @ApiResponse({ status: 201, description: 'Registration created successfully' })
  async create(@Body() createRegistrationDto: CreateRegistrationDto) {
    return await this.createRegistrationUseCase.execute(createRegistrationDto);
  }

  @Patch(':id/confirm')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Confirm registration' })
  @ApiResponse({ status: 200, description: 'Registration confirmed successfully' })
  async confirm(@Param('id') id: string) {
    return await this.confirmRegistrationUseCase.execute(id);
  }

  @Patch(':id/reject')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Reject registration' })
  @ApiResponse({ status: 200, description: 'Registration rejected successfully' })
  async reject(@Param('id') id: string) {
    // TODO: Implement reject registration use case
    return { message: 'Reject registration', id };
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
