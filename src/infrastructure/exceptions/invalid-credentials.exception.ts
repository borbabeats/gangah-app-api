import { HttpException, HttpStatus } from '@nestjs/common';

export class InvalidCredentialsException extends HttpException {
  constructor(message: string = 'Credenciais inválidas') {
    super(
      {
        statusCode: HttpStatus.UNAUTHORIZED,
        message,
        error: 'InvalidCredentials',
      },
      HttpStatus.UNAUTHORIZED,
    );
  }
}
