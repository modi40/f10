const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'username',
  password: 'your_password'
});

connection.connect((err) => {
  if (err) throw err;
  console.log('Connected to MySQL!');

  connection.query('CREATE DATABASE IF NOT EXISTS college_db', (err) => {
    if (err) throw err;
    console.log('Database created or already exists.');

    connection.changeUser({ database: 'college_db' }, (err) => {
      if (err) throw err;

      const sql = `CREATE TABLE IF NOT EXISTS students (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255),
        course VARCHAR(255),
        age INT
      )`;

      connection.query(sql, (err) => {
        if (err) throw err;
        console.log('Table "students" created successfully.');
        connection.end();
      });
    });
  });
});