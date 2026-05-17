import { Controller, Get, Post, Body, Param, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CreateCheckinUseCase } from '../../../application/use-cases/checkin/create-checkin.use-case';
import { CreateCheckinDto } from '../../../application/dto/create-checkin.dto';
import { JwtAuthGuard } from '../../../infrastructure/auth/jwt-auth.guard';

@ApiTags('app')
@Controller('app/checkins')
export class AppCheckinsController {
  constructor(
    private readonly createCheckinUseCase: CreateCheckinUseCase,
  ) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get user checkins' })
  @ApiResponse({ status: 200, description: 'User checkins retrieved successfully' })
  async findAll(@Request() req: any) {
    // TODO: Implement get user checkins use case
    return { message: 'Get user checkins' };
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Create new checkin' })
  @ApiResponse({ status: 201, description: 'Checkin created successfully' })
  async create(@Body() createCheckinDto: CreateCheckinDto) {
    return await this.createCheckinUseCase.execute(createCheckinDto);
  }

  @Get('event/:eventId')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get checkins by event' })
  @ApiResponse({ status: 200, description: 'Event checkins retrieved successfully' })
  async findByEvent(@Param('eventId') eventId: string) {
    // TODO: Implement get checkins by event use case
    return { message: 'Get checkins by event', eventId };
  }
}
