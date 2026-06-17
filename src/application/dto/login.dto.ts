import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ example: 'admin@gangah.com', description: 'Email for login' })
  email: string;

  @ApiProperty({ example: 'password123', description: 'User password' })
  password: string;
}

export class GoogleLoginDto {
  @ApiProperty({ description: 'Google OAuth ID token' })
  idToken: string;
}

export class RegisterDto {
  @ApiProperty({ example: 'student', description: 'Username for registration' })
  username: string;

  @ApiProperty({ example: 'student@gangah.com', description: 'User email' })
  email: string;

  @ApiProperty({ example: 'password123', description: 'User password' })
  password: string;

  @ApiProperty({
    example: 'Student Name',
    required: false,
    description: 'Full name',
  })
  fullName?: string;

  @ApiProperty({
    example: '+5511988888888',
    required: false,
    description: 'Phone number',
  })
  phone?: string;
}

export class RefreshTokenDto {
  @ApiProperty({ description: 'Refresh token' })
  refreshToken: string;
}
