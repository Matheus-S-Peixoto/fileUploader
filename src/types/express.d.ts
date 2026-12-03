import type { SessionUser } from './user.types';

declare global {
  namespace Express {
    interface User extends SessionUser {}
  }
}

export {};
