import express from 'express';
import { env } from './config/env.config';
import session, { Store } from 'express-session';
import passport from 'passport';
import { configurePassport } from './config/passport.config';
import { PrismaSessionStore } from '@quixo3/prisma-session-store';
import { prisma } from './db/prisma';
import path from 'node:path';
import routes from './routes/index.router';

const app = express();

const __dirname: string = import.meta.dirname;

//app configurantions
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

//session configuration
const prismaStore: Store = new PrismaSessionStore(prisma, {
  checkPeriod: 2 * 60 * 1000,
  dbRecordIdIsSessionId: true
});

app.use(
  session({
    secret: env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: prismaStore,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24,
      httpOnly: true,
      secure: env.NODE_ENV === 'production',
      sameSite: 'lax'
    }
  })
);

//passport configuration
configurePassport();

passport.initialize();
passport.use(passport.session());

//routes
app.use(routes);

export { app };
