import { UseCase } from '../base.use-case';
import { AuthUserRepository } from '../../../domain/repositories/auth-user.repository.interface';
import { ProfileRepository } from '../../../domain/repositories/profile.repository.interface';
import { AuthUser } from '../../../domain/entities/auth-user.entity';
import { Profile } from '../../../domain/entities/profile.entity';
import { AuthRole, AuthProvider } from '../../../domain/value-objects/auth-role.enum';
import { LoginDto } from '../../dto/login.dto';
import { AuthResponseDto } from '../../dto/auth-response.dto';
import * as bcrypt from 'bcrypt';
import { JwtAuthService } from '../../../infrastructure/auth/jwt.service';
import { UserNotFoundException } from '../../../infrastructure/exceptions/user-not-found.exception';
import { InvalidCredentialsException } from '../../../infrastructure/exceptions/invalid-credentials.exception';

export class LoginUseCase implements UseCase<LoginDto, AuthResponseDto> {
  constructor(
    private readonly authUserRepository: AuthUserRepository,
    private readonly profileRepository: ProfileRepository,
    private readonly jwtAuthService: JwtAuthService,
  ) {}

  async execute(input: LoginDto): Promise<AuthResponseDto> {
    const authUser = await this.authUserRepository.findByEmail(input.email);

    if (!authUser) {
      throw new UserNotFoundException('Invalid email or password');
    }

    if (!authUser.isActive) {
      throw new InvalidCredentialsException('Account is inactive');
    }

    if (!authUser.passwordHash) {
      throw new InvalidCredentialsException('Please use Google login');
    }

    const isPasswordValid = await bcrypt.compare(
      input.password,
      authUser.passwordHash,
    );

    if (!isPasswordValid) {
      throw new InvalidCredentialsException('Invalid email or password');
    }

    // Update last login
    await this.authUserRepository.updateLastLogin(authUser.id);

    // Generate JWT tokens
    const tokens = await this.jwtAuthService.generateTokens(authUser.id, authUser.email, authUser.role);
    
    // Get profile
    const profile = await this.profileRepository.findById(authUser.profileId);

    return {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user: {
        id: authUser.id,
        username: authUser.providerUserId,
        email: authUser.email,
        role: authUser.role,
        profile: profile
          ? {
              fullName: profile.fullName,
              avatarUrl: profile.avatarUrl,
              phone: profile.phone,
            }
          : undefined,
      },
    };
  }
}
