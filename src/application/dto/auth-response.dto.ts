import { ApiProperty } from '@nestjs/swagger';

export class UserProfileDto {
  @ApiProperty({ description: 'Full name', required: false })
  fullName?: string;

  @ApiProperty({ description: 'Avatar URL', required: false })
  avatarUrl?: string;

  @ApiProperty({ description: 'Phone number', required: false })
  phone?: string;
}

export class AuthUserDto {
  @ApiProperty({ description: 'User ID' })
  id: string;

  @ApiProperty({ description: 'Username', required: false })
  username?: string;

  @ApiProperty({ description: 'User email' })
  email: string;

  @ApiProperty({
    description: 'User role',
    enum: ['admin', 'student', 'ambassador'],
  })
  role: string;

  @ApiProperty({
    description: 'User profile',
    required: false,
    type: UserProfileDto,
  })
  profile?: UserProfileDto;
}

export class AuthResponseDto {
  @ApiProperty({ description: 'JWT access token' })
  accessToken: string;

  @ApiProperty({ description: 'JWT refresh token' })
  refreshToken: string;

  @ApiProperty({ description: 'User information', type: AuthUserDto })
  user: AuthUserDto;
}
