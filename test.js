const http = require('http');

http.get('http://localhost:3000', (res) => {
    let data = '';
    res.on('data', (chunk) => {
        data += chunk;
    });
    res.on('end', () => {
        console.log('Status Code:', res.statusCode);
        console.log('Content Type:', res.headers['content-type']);
        console.log('First 200 chars:', data.substring(0, 200));
    });
}).on('error', (err) => {
    console.log('Error:', err.message);
});
