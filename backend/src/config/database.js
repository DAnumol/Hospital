const config = {
  development: {
    host: 'localhost',
    port: 3306,
    database: 'hms_db',
    username: 'root',
    password: 'Anu@123',
    dialect: 'mysql'
  },
  production: {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    dialect: 'mysql'
  }
};

module.exports = config;