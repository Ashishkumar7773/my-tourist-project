import express from 'express';
import sequelize from './config/db.js';
import userRoutes from './routes/user.routes.js';
import authRoutes from './routes/auth.routes.js';
import swaggerUi from 'swagger-ui-express';
import fs from 'fs';

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api', userRoutes);

const swaggerFile = JSON.parse(
  fs.readFileSync("src/config/swagger-output.json")
);

app.use("/api-swagger-ui", swaggerUi.serve, swaggerUi.setup(swaggerFile));



// Database connection
sequelize
  .authenticate()
  .then(() => console.log('Database connected'))
  .catch((err) => console.error('Unable to connect to the database:', err));


export default app;