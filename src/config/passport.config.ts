import passport from 'passport';
import type { IStrategyOptions, VerifyFunction } from 'passport-local';
import type { SessionUser } from '../types/user.types';

import { Strategy as LocalStrategy } from 'passport-local';
import { authService } from '../services/auth.service';
import { UnauthorizedError } from '../errors/app.error';

const customFields = {
  usernameField: 'email'
} satisfies IStrategyOptions;

const verifyCallback: VerifyFunction = async (email, password, cb) => {
  try {
    const user = await authService.authenticate(email, password);

    return cb(null, user);
  } catch (error) {
    if (error instanceof UnauthorizedError) {
      return cb(null, false, { message: error.message });
    }
    return cb(error);
  }
};

const serializeCallback = (user: SessionUser, cb: (err: any, id?: unknown) => void): void => {
  cb(null, user.id);
};

const deserializeCallback = async (
  userId: number,
  cb: (err: any, user?: false | SessionUser | null | undefined) => void
): Promise<void> => {
  try {
    const user = await authService.findSessionUserById(userId);

    cb(null, user);
  } catch (error) {
    cb(error);
  }
};

export const configurePassport = (): void => {
  passport.use(new LocalStrategy(customFields, verifyCallback));
  passport.serializeUser(serializeCallback);
  passport.deserializeUser(deserializeCallback);
};
