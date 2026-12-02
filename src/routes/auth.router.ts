import { Router } from 'express';
import { getLoginPage, getRegisterPage } from '../controllers/auth.controller';

const router = Router();

router.get('/', (req, res) => res.redirect('/auth/login'));

router.get('/login', getLoginPage);

router.get('/register', getRegisterPage);

export default router;
