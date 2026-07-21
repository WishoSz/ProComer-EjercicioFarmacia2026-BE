require('dotenv').config();
const express = require('express');
const cors = require('cors');

const { sequelize } = require('./src/models');
const apiRoutes = require('./src/routes');
const { notFound, errorHandler } = require('./src/middlewares/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json({ message: 'API Sistema de Farmacia - Programa Comercial 2026' });
});

app.use('/api', apiRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexión a MySQL establecida correctamente.');

    // sync({ alter: false }) porque el esquema ya se crea con el script SQL
    // (database.sql). Si prefieres que Sequelize cree las tablas, cambia a
    // sequelize.sync({ alter: true }).
    await sequelize.sync();
    console.log('✅ Modelos sincronizados con la base de datos.');

    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ No fue posible conectar a la base de datos:', error.message);
    process.exit(1);
  }
}

start();
