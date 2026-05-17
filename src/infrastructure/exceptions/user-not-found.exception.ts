import { HttpException, HttpStatus } from '@nestjs/common';

export class UserNotFoundException extends HttpException {
  constructor(message: string = 'Usuário não encontrado') {
    super(
      {
        statusCode: HttpStatus.NOT_FOUND,
        message,
        error: 'UserNotFound',
      },
      HttpStatus.NOT_FOUND,
    );
  }
}
