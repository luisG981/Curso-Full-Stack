import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import productsRouter from './routes/products.js';
import authRouter from './routes/auth.js';
import { startGraphQL } from './graphql/server.js';

const app = express();

// Middleware base
app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

// Rutas básicas REST
app.get('/health', (_, res) => res.json({ ok: true }));
app.use('/auth', authRouter);
app.use('/products', productsRouter);

// Puerto por entorno o por defecto
const port = process.env.PORT || 3000;

// 🔹 Inicialización segura con manejo de errores
(async () => {
  try {
    await startGraphQL(app);
    console.log('[API] GraphQL montado en /graphql');
  } catch (error) {
    console.error('[API] Error iniciando GraphQL:', error?.message || error);
  }

  app.listen(port, () =>
    console.log(`[API] corriendo en el puerto ${port}`)
  );
})();

export default app;
