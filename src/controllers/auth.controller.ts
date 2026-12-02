import type { Request, Response } from 'express';
import { title } from 'node:process';

export const getLoginPage = (req: Request, res: Response): void => {
  res.render('login', {
    title: 'Login'
  });
};

export const getRegisterPage = (req: Request, res: Response): void => {
  res.render('register', {
    title: 'Register'
  });
};
