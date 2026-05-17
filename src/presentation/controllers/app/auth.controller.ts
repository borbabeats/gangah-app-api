import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { LoginUseCase } from '../../../application/use-cases/auth/login.use-case';
import { RegisterUseCase } from '../../../application/use-cases/auth/register.use-case';
import { GoogleLoginUseCase } from '../../../application/use-cases/auth/google-login.use-case';
import { LoginDto, GoogleLoginDto, RegisterDto } from '../../../application/dto/login.dto';
import { AuthResponseDto } from '../../../application/dto/auth-response.dto';

@ApiTags('app')
@Controller('app/auth')
export class AppAuthController {
  constructor(
    private readonly loginUseCase: LoginUseCase,
    private readonly registerUseCase: RegisterUseCase,
    private readonly googleLoginUseCase: GoogleLoginUseCase,
  ) {}

  @Post('login')
  @ApiOperation({ summary: 'Student/Ambassador login' })
  @ApiResponse({ status: 200, description: 'Login successful', type: AuthResponseDto })
  @ApiResponse({ status: 401, description: 'Invalid credentials' })
  async login(@Body() loginDto: LoginDto): Promise<AuthResponseDto> {
    return await this.loginUseCase.execute(loginDto);
  }

  @Post('google')
  @ApiOperation({ summary: 'Google OAuth login' })
  @ApiResponse({ status: 200, description: 'Google login successful', type: AuthResponseDto })
  async googleLogin(@Body() googleLoginDto: GoogleLoginDto): Promise<AuthResponseDto> {
    return await this.googleLoginUseCase.execute(googleLoginDto);
  }

  @Post('register')
  @ApiOperation({ summary: 'Register new student' })
  @ApiResponse({ status: 201, description: 'Registration successful', type: AuthResponseDto })
  async register(@Body() registerDto: RegisterDto): Promise<AuthResponseDto> {
    return await this.registerUseCase.execute(registerDto);
  }

  @Post('refresh')
  @ApiOperation({ summary: 'Refresh access token' })
  async refresh(@Body() refreshTokenDto: any): Promise<any> {
    // TODO: Implement refresh token use case
    return { message: 'Refresh token' };
  }

  @Post('logout')
  @ApiOperation({ summary: 'Logout user' })
  async logout(): Promise<any> {
    // TODO: Implement logout use case
    return { message: 'Logout' };
  }
}
