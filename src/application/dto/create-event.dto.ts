import { ApiProperty } from '@nestjs/swagger';

export class CreateEventDto {
  @ApiProperty({ example: 'Módulo 1 — Fundamentos do Gangah', description: 'Event title' })
  title: string;

  @ApiProperty({ example: 1, description: 'Module number (1-4)', minimum: 1, maximum: 4 })
  moduleNumber: number;

  @ApiProperty({ example: 'Introdução aos ritmos base', required: false, description: 'Event description' })
  description?: string;

  @ApiProperty({ example: 'https://example.com/image.jpg', required: false, description: 'Cover image URL' })
  coverImageUrl?: string;

  @ApiProperty({ example: 'Estúdio Gangah Centro', description: 'Location name' })
  locationName: string;

  @ApiProperty({ example: 'Av. Paulista, 1000', description: 'Full address' })
  address: string;

  @ApiProperty({ example: -23.5614, description: 'Latitude' })
  latitude: number;

  @ApiProperty({ example: -46.6558, description: 'Longitude' })
  longitude: number;

  @ApiProperty({ example: '2024-06-01T09:00:00Z', description: 'Start datetime' })
  startsAt: Date;

  @ApiProperty({ example: '2024-06-01T15:00:00Z', description: 'End datetime' })
  endsAt: Date;

  @ApiProperty({ example: 40, required: false, description: 'Event capacity' })
  capacity?: number;

  @ApiProperty({ example: 35000, description: 'Price in cents' })
  priceCents: number;

  @ApiProperty({ example: 200, required: false, description: 'Check-in radius in meters' })
  checkinRadiusMeters?: number;
}
