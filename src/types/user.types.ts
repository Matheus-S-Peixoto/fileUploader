import type { User } from '../../generated/prisma/client';

export type SessionUser = Pick<User, 'id' | 'name' | 'email'>;
