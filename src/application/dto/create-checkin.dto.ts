import { ApiProperty } from '@nestjs/swagger';

export class CreateCheckinDto {
  @ApiProperty({ description: 'User ID' })
  userId: string;

  @ApiProperty({ description: 'Event ID' })
  eventId: string;

  @ApiProperty({ example: -23.5614, required: false, description: 'Latitude' })
  latitude?: number;

  @ApiProperty({ example: -46.6558, required: false, description: 'Longitude' })
  longitude?: number;

  @ApiProperty({ example: 'qr', required: false, description: 'Check-in method' })
  method?: string;
}
