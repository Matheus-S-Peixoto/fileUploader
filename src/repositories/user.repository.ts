import type { User } from '../../generated/prisma/client';
import { prisma } from '../db/prisma';
import type { SessionUser } from '../types/user.types';

class UserRepository {
  async findByEmail(email: string): Promise<User | null> {
    return await prisma.user.findUnique({
      where: {
        email: email
      }
    });
  }

  async findSessionUserById(id: number): Promise<SessionUser | null> {
    return await prisma.user.findUnique({
      where: {
        id: id
      },
      select: {
        id: true,
        name: true,
        email: true
      }
    });
  }
}

export const userRepository = new UserRepository();
