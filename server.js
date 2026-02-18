const http=require("http");
const server=http.createServer((req,res)=>{
    res.writeHead(200,{"content-type":"text/plain"});
    res.end("Hello World from node.js server");
});
server.listen(3000,()=>{
    console.log("server running at host 3000");
});