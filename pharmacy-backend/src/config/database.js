const { Sequelize } = require('sequelize');
require('dotenv').config();

/**
 Creamos una instacia de sequalize conectada a MySQL. 
 Utilizamos las siguientes variables

  @param String DB_NAME se utiliza para tomar la base de datos.
  @param String DB_USER se utiliza para el usuario
  @param String DB_PASSWORD se usa pa la contra
  @returns vacio, solo conecta con la instancia de la base de datos.
**/


const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    dialect: process.env.DB_DIALECT || 'mysql',
    logging: false,
    define: {
      // Nosotros controlamos los nombres de tabla y columnas manualmente,
      // por eso desactivamos el comportamiento automático de Sequelize.
      freezeTableName: true,
      timestamps: true,
      createdAt: 'createdAt',
      updatedAt: 'updatedAt',
    },
  }
);

module.exports = sequelize;
