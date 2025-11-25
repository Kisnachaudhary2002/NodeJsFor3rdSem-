const http = require('http')// Example of a simple Node.js server
// Create Server
const server= http.createServer((req,res)=>{
    res.end('Hello From Node.js Server');
});

// Start Server As an port 3000
server.listen(5000,()=>{
    console.log('server is running on  ')
})