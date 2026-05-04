import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectionUris = {
  analytics: process.env.MONGO_URL_ANALYTICS,
  assets: process.env.MONGO_URL_ASSET,
  department: process.env.MONGO_URL_DEPARTMENT,
  identity: process.env.MONGO_URL_IDENTITY,
  institute: process.env.MONGO_URL_INSTITUTE,
  laboratory: process.env.MONGO_URL_LABORATORY,
  organisation: process.env.MONGO_URL_ORGANISATION,
  procedure: process.env.MONGO_URL_PROCEDURE,
  reports: process.env.MONGO_URL_REPORT,
  role: process.env.MONGO_URL_ROLE,
  runs: process.env.MONGO_URL_RUNZ,
  script: process.env.MONGO_URL_SCRIPT,
};

const connections = {};

export const getModuleConnection = (moduleName) => {
  const uri = connectionUris[moduleName];

  if (!uri) {
    throw new Error(`Mongo URI missing for module: ${moduleName}`);
  }

  if (!connections[moduleName]) {
    connections[moduleName] = mongoose.createConnection(uri);

    connections[moduleName].on('connected', () =>
      console.log(`[Mongo] Connected to ${moduleName} database`)
    );

    connections[moduleName].on('error', (error) =>
      console.error(`[Mongo] ${moduleName} connection error:`, error)
    );
  }

  return connections[moduleName];
};

