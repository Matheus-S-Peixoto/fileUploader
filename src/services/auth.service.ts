import { userRepository } from '../repositories/user.repository';
import { NotFoundError, UnauthorizedError } from '../errors/app.error';
import { passwordService } from './password.service';

import type { User } from '../../generated/prisma/client';
import type { SessionUser } from '../types/user.types';

class AuthService {
  async authenticate(email: string, password: string): Promise<SessionUser> {
    const user: User | null = await userRepository.findByEmail(email);

    if (!user) {
      throw new UnauthorizedError('Invalid Credentials');
    }

    const match: boolean = await passwordService.verifyPassword(password, user.passwordHash);

    if (!match) {
      throw new UnauthorizedError('Invalid Credentials');
    }

    const sessionUser: SessionUser = { id: user.id, name: user.name, email: user.email };

    return sessionUser;
  }

  async findSessionUserById(id: number): Promise<SessionUser> {
    const sessionUser = await userRepository.findSessionUserById(id);

    if (!sessionUser) {
      throw new NotFoundError('Invalid User Id');
    }

    return sessionUser;
  }
}

export const authService = new AuthService();
