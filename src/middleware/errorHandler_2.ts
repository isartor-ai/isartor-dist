import express from 'express';
import errorHandler from './middleware/errorHandler';
import notFound from './middleware/notFound';

const app = express();

// ... your routes here

app.use(notFound);
app.use(errorHandler);

export default app;
