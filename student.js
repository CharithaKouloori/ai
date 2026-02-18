const http=require("http");
let students=[];
const server=http.createServer((req,res)=>{
    const{method,url}=req;
    if(url=="/students" && method=="GET"){
        res.writeHead(200,{"content-type":"application/json"});
        res.end(JSON.stringify(students));
    }
    else if(url=="/students" && method=="POST"){
        let body="";
        req.on("data",chunk=>body+=chunk);
        req.on("end",()=>{
            const student=JSON.parse(body);
            students.push(student);
            res.writeHead(201);
            res.end("student added");
        });
    }
    else if(url=="/students" && method=="PUT"){
        let body="";
        req.on("data",chunk=>body+=chunk);
        req.on("end",()=>{
            const updatestudent=JSON.parse(body);
            students[0]=updatestudent;
            res.writeHead(200);
            res.end("student updated");
        });
    }
    else if(url=="/students" && method=="DELETE"){
        students.pop();
        res.writeHead(200);
        res.end("student deleted");
    }
    else{
        res.writeHead(404);
        res.end("Route Not Found");
    }
});
server.listen(3000,()=>{
    console.log("sever running on localhost 3000");
});