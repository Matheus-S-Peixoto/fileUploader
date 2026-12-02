import type { Application } from 'express';
import express from 'express';
import path from 'node:path';
import routes from './routes/index.router';

const app: Application = express();

//app configurantions
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true }));

//routes
app.use(routes);

export { app };
