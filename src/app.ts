// src/server.ts

import { app } from './app';

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

const server = app.listen(PORT, () => {
  console.log(`Todo API listening on port ${PORT}`);
});

export { server };
