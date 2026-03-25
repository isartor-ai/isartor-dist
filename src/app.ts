// src/server.ts

import { app } from './app';

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

const server = app.listen(PORT, () => {
  console.log(`Todo API listening on port ${PORT}`);
});

export { server };
