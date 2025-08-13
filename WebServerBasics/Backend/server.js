//web server
import http from 'http';
import systemFile from 'fs';
import path from 'path';

const PORT = 3000

const server = http.createServer((req,res)=>{
    res.setHeader('x-author','anirudh');
    if(req.url === '/'){
        console.log("req for home page");
        
        res.writeHead(200,"Success",{'content-type':'text/html','set-cookie':'1231231123wsw'});
        res.end('<h1>Welcome to home page!!!</h1>');
        return
    }
    if(req.url === '/about'){
        console.log("req for about page");
        res.writeHead(200,"Success",{'content-type':'text/html','set-cookie':'1231231123wsw'});
        res.end('<h1>About page</h1> <br> <p>This is a simple Node.js server</p>');
        return
    }
    if(req.url == '/contact'){
        console.log("req for contact page");
        const filePath = path.resolve('index.html');
        systemFile.readFile(filePath, {encoding:'utf-8'}, (err, content)=>{
            if(err){
                res.writeHead(500, "Fail", {'content-type':'text/html'});
                res.end('Internal Server Error');
                return
            }
            else {
                res.writeHead(200, "Success", {'content-type':'text/html'});
                res.end(content);
            }
        });
        return
    }
    else {
        console.log("req for null page");
        res.writeHead(404, {'content-type':'text/html'});
        res.end('<h1>404 Not Found</h1><p>The requested resource could not be found</p>');
    }
});

server.listen(PORT,()=>{
    console.log(`Server is running on PORT ${PORT}`)
})