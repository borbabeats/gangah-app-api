import { UseCase } from '../base.use-case';
import { AuthUserRepository } from '../../../domain/repositories/auth-user.repository.interface';
import { ProfileRepository } from '../../../domain/repositories/profile.repository.interface';
import { AuthUser } from '../../../domain/entities/auth-user.entity';
import { Profile } from '../../../domain/entities/profile.entity';
import {
  AuthRole,
  AuthProvider,
} from '../../../domain/value-objects/auth-role.enum';
import { RegisterDto } from '../../dto/login.dto';
import { AuthResponseDto } from '../../dto/auth-response.dto';
import * as bcrypt from 'bcrypt';
import { JwtAuthService } from '../../../infrastructure/auth/jwt.service';

export class RegisterUseCase implements UseCase<RegisterDto, AuthResponseDto> {
  constructor(
    private readonly authUserRepository: AuthUserRepository,
    private readonly profileRepository: ProfileRepository,
    private readonly jwtAuthService: JwtAuthService,
  ) {}

  async execute(input: RegisterDto): Promise<AuthResponseDto> {
    // Check if email already exists
    const existingUser = await this.authUserRepository.findByEmail(input.email);
    if (existingUser) {
      throw new Error('Email already registered');
    }

    // Check if username already exists
    const existingUsername = await this.authUserRepository.findByUsername(
      input.username,
    );
    if (existingUsername) {
      throw new Error('Username already taken');
    }

    // Hash password
    const passwordHash = await bcrypt.hash(input.password, 10);

    // Create profile
    const profile = new Profile(
      crypto.randomUUID(),
      input.fullName || input.username,
      undefined,
      input.phone,
    );
    await this.profileRepository.save(profile);

    // Create auth user
    const authUser = new AuthUser(
      crypto.randomUUID(),
      profile.id,
      AuthProvider.LOCAL,
      input.username,
      input.email,
      AuthRole.STUDENT,
      passwordHash,
      true,
    );
    await this.authUserRepository.save(authUser);

    // Generate JWT tokens
    const tokens = this.jwtAuthService.generateTokens(
      authUser.id,
      authUser.email,
      authUser.role,
    );

    return {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user: {
        id: authUser.id,
        username: authUser.providerUserId,
        email: authUser.email,
        role: authUser.role,
        profile: {
          fullName: profile.fullName,
          avatarUrl: profile.avatarUrl,
          phone: profile.phone,
        },
      },
    };
  }
}
