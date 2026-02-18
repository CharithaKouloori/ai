//JSON.stringify()=converts js object into json string
const student={name:"charitha",age:21,course:"cse"};
const data=JSON.stringify(student);
console.log(data);
//JSON.parse()=converts json string into js object
const string='{"name":"charitha","age":21,"course":"cse"}';
const object=JSON.parse(string);
console.log(object);
//Buffer.from()=creates a buffer from string
const buff=Buffer.from("hello");
console.log(buff);
//buffer.toString()=converts a buffer into a string

console.log(buff.toString());
//Buffer.alloc()=allocates memory to a buffer
console.log(Buffer.alloc(10));
//streams
//readable stream
const fs=require("fs");
const rs=fs.createReadStream("data.txt");
rs.on("data",chunk=>{
    console.log(chunk.toString());
});
//writable stream
const ws=fs.createWriteStream("data.txt");
ws.write("hello i am charitha");
ws.end()
console.log("data written");
//FILE SYSTEM
//fs.writeFile()
fs.writeFile("file.txt","welcome",()=>{
    console.log("data written");
});
//fs.readFile()
fs.readFile("file.txt","utf8",(err,data)=>{
    console.log(data);
});
//fs.appendFile()
fs.appendFile("file.txt","node.js",()=>{
    console.log("data appended");
});
//http request and response
const http=require("http");
http.createServer((req,res)=>{
    console.log(req.method);
    res.writeHead(200,{"content-type":"text/plain"});
    res.end("Hello");
}).listen(3000);
//url and query
const url = require("url");
const address = "http://localhost:3000/?id=10&name=ram";
const parsed = url.parse(address,true);
console.log(parsed.query.name);
//http client
http.get("http://example.com",res=>{
    res.on("data",data=>{
        console.log(data.toString());

    });
});
//os module
const os=require("os");
console.log(os.platform);
//dns module
const dns=require("dns");
dns.lookup("google.com",(err,address)=>{
    console.log(address);
});
//crypto module
const crypto=require("crypto");
const hash=crypto.createHash("sha256").update("password").digest("hex");
console.log(hash);
//util module
const util=require("util");
const text=util.format("hello%s","Node");
console.log(text);