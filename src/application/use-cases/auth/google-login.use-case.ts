import { UseCase } from '../base.use-case';
import { AuthUserRepository } from '../../../domain/repositories/auth-user.repository.interface';
import { ProfileRepository } from '../../../domain/repositories/profile.repository.interface';
import { AuthUser } from '../../../domain/entities/auth-user.entity';
import { Profile } from '../../../domain/entities/profile.entity';
import {
  AuthRole,
  AuthProvider,
} from '../../../domain/value-objects/auth-role.enum';
import { GoogleLoginDto } from '../../dto/login.dto';
import { AuthResponseDto } from '../../dto/auth-response.dto';
import { JwtAuthService } from '../../../infrastructure/auth/jwt.service';

export class GoogleLoginUseCase implements UseCase<
  GoogleLoginDto,
  AuthResponseDto
> {
  constructor(
    private readonly authUserRepository: AuthUserRepository,
    private readonly profileRepository: ProfileRepository,
    private readonly jwtAuthService: JwtAuthService,
  ) {}

  async execute(_input: GoogleLoginDto): Promise<AuthResponseDto> {
    // TODO: Verify Google ID token with Google OAuth API
    // For now, we'll create a stub implementation

    // Extract user info from Google token (stub)
    const googleUserId = 'google-user-id';
    const email = 'google-user@example.com';
    const name = 'Google User';

    // Check if user exists by email
    let authUser = await this.authUserRepository.findByEmail(email);

    if (!authUser) {
      // Create new profile
      const profile = new Profile(
        crypto.randomUUID(),
        name,
        undefined,
        undefined,
      );
      await this.profileRepository.save(profile);

      // Create new auth user
      authUser = new AuthUser(
        crypto.randomUUID(),
        profile.id,
        AuthProvider.GOOGLE,
        googleUserId,
        email,
        AuthRole.STUDENT,
        undefined, // No password for Google users
        true,
      );
      await this.authUserRepository.save(authUser);
    } else if (authUser.authProvider !== AuthProvider.GOOGLE) {
      throw new Error('Email already registered with different provider');
    }

    // Update last login
    await this.authUserRepository.updateLastLogin(authUser.id);

    // Generate JWT tokens
    const tokens = this.jwtAuthService.generateTokens(
      authUser.id,
      authUser.email,
      authUser.role,
    );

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

  private async verifyGoogleToken(idToken: string): Promise<any> {
    // TODO: Implement Google token verification
    // For now, return mock data
    return {
      sub: 'google-user-id',
      email: 'user@example.com',
      name: 'User Name',
      picture: 'https://example.com/avatar.jpg',
    };
  }
}
