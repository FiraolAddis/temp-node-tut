const http = require ('http');

const server = http.createServer((req,res)=>{
    
    if (req.url === "/"){
        res.end('Here is our web page')
        return;
    }
    if (req.url === '/about'){
        res.end('Welcome to about page')
        return;
    }
    res.end(
        `<h1> Oops!</h1>
        <p> We don't have the page you are loking for </p>
        <a href="/">back home</a>
        `
    )
    
})

server.listen(5000,()=>{
    console.log(`your server is listening at http://localhost:5000 `)
})