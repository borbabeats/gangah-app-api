import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';
import { CreateEventUseCase } from '../../../application/use-cases/event/create-event.use-case';
import { GetEventsUseCase } from '../../../application/use-cases/event/get-events.use-case';
import { GetEventByIdUseCase } from '../../../application/use-cases/event/get-event-by-id.use-case';
import { GetAllEventsUseCase } from '../../../application/use-cases/event/get-all-events.use-case';
import { DeleteEventUseCase } from '../../../application/use-cases/event/delete-event.use-case';
import { CreateEventDto } from '../../../application/dto/create-event.dto';
import { UpdateEventDto } from '../../../application/dto/update-event.dto';
import { PaginationDto } from '../../../application/dto/pagination.dto';
import { JwtAuthGuard } from '../../../infrastructure/auth/jwt-auth.guard';

@ApiTags('dashboard')
@ApiBearerAuth()
@Controller('api/events')
export class ApiEventsController {
  constructor(
    private readonly createEventUseCase: CreateEventUseCase,
    private readonly getEventsUseCase: GetEventsUseCase,
    private readonly getEventByIdUseCase: GetEventByIdUseCase,
    private readonly getAllEventsUseCase: GetAllEventsUseCase,
    private readonly deleteEventUseCase: DeleteEventUseCase,
  ) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get all events with pagination' })
  @ApiResponse({ status: 200, description: 'Events retrieved successfully' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({
    name: 'sortBy',
    required: false,
    type: String,
    example: 'createdAt',
  })
  @ApiQuery({
    name: 'sortOrder',
    required: false,
    enum: ['ASC', 'DESC'],
    example: 'DESC',
  })
  async findAll(@Query() paginationDto: PaginationDto) {
    return await this.getAllEventsUseCase.execute(paginationDto);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Create new event' })
  @ApiResponse({ status: 201, description: 'Event created successfully' })
  async create(@Body() createEventDto: CreateEventDto) {
    return await this.createEventUseCase.execute(createEventDto);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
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

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Update event' })
  @ApiResponse({ status: 200, description: 'Event updated successfully' })
  async update(
    @Param('id') id: string,
    @Body() updateEventDto: UpdateEventDto,
  ) {
    // TODO: Implement update event use case
    return { message: 'Update event', id, data: updateEventDto };
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Delete event' })
  @ApiResponse({ status: 200, description: 'Event deleted successfully' })
  async remove(@Param('id') id: string) {
    await this.deleteEventUseCase.execute(id);
    return { message: 'Event deleted successfully', id };
  }
}
