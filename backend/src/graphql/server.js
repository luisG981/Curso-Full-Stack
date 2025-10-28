// backend/src/graphql/server.js
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import pkg from 'pg';
import { typeDefs } from './typeDefs.js';
import { resolvers } from './resolvers.js';

const { Pool } = pkg;

export async function startGraphQL(app) {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });

  const server = new ApolloServer({
    typeDefs,
    resolvers: resolvers(pool),
  });

  await server.start();

  // CORS y JSON ya están aplicados a nivel global en index.js
  app.use('/graphql', expressMiddleware(server));
}
