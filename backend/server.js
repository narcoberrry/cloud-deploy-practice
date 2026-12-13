require("http").createServer((q,s)=>{s.writeHead(200,{"Content-Type":"application/json"});s.end("{\"status\":\"healthy\"}")}).listen(process.env.PORT||3000)
