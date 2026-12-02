import { Router } from 'express';
import authRouter from './auth.router';

const router = Router();

router.get('/', (req, res) => {
  if (req.isAuthenticated()) {
    return res.redirect('/dashboard');
  }
  return res.redirect('/auth');
});

router.use('/auth', authRouter);

export default router;
