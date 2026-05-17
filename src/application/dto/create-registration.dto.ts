import { ApiProperty } from '@nestjs/swagger';

export class CreateRegistrationDto {
  @ApiProperty({ description: 'User ID' })
  userId: string;

  @ApiProperty({ description: 'Event ID' })
  eventId: string;

  @ApiProperty({ example: 'Estudante entusiasmado', required: false, description: 'Registration notes' })
  notes?: string;
}
