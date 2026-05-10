const http = require('http');
const dt = require('./modules');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.write("Current date and time: " + dt.myDateTime());
    res.end();
});

server.listen(8080, () => {
    console.log('Server running at http://localhost:8080/');
});