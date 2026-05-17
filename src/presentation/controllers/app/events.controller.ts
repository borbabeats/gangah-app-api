import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { GetEventsUseCase } from '../../../application/use-cases/event/get-events.use-case';
import { GetEventByIdUseCase } from '../../../application/use-cases/event/get-event-by-id.use-case';

@ApiTags('app')
@Controller('app/events')
export class AppEventsController {
  constructor(
    private readonly getEventsUseCase: GetEventsUseCase,
    private readonly getEventByIdUseCase: GetEventByIdUseCase,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get all events' })
  @ApiResponse({ status: 200, description: 'Events retrieved successfully' })
  async findAll() {
    return await this.getEventsUseCase.execute();
  }

  @Get('upcoming')
  @ApiOperation({ summary: 'Get upcoming events' })
  @ApiResponse({ status: 200, description: 'Upcoming events retrieved successfully' })
  async getUpcoming() {
    return await this.getEventsUseCase.execute();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get event by ID' })
  @ApiResponse({ status: 200, description: 'Event retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Event not found' })
  async findOne(@Param('id') id: string) {
    const event = await this.getEventByIdUseCase.execute(id);
    if (!event) {
      throw new Error('Event not found');
    }
    return event;
  }
}
