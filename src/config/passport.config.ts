import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';

const verifyCallback = async () => {};

const serializeCallback = () => {};

const deserializeCallback = () => {};

export const configPassport = () => {
  passport.use(new LocalStrategy(verifyCallback));
  passport.serializeUser(serializeCallback);
  passport.deserializeUser(deserializeCallback);
};
