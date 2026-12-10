const http=require('http'),fs=require('fs'),path=require('path'),{WebSocketServer}=require('ws');
const page=()=>fs.readFileSync(path.join(__dirname,'index.html'));
const srv=http.createServer((q,s)=>{s.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});s.end(page())});
const wss=new WebSocketServer({server:srv,maxPayload:16384}),rooms=new Map();
wss.on('connection',(ws,q)=>{const n=(new URL(q.url,'http://x').searchParams.get('room')||'').slice(0,12);if(!/^amk[a-z0-9]{4}$/.test(n))return ws.close();
 const r=rooms.get(n)||new Set();if(r.size>=6)return ws.close();r.add(ws);rooms.set(n,r);
 ws.on('message',(d,bin)=>{for(const o of r)if(o!==ws&&o.readyState===1)o.send(d,{binary:false})});
 ws.on('close',()=>{r.delete(ws);if(!r.size)rooms.delete(n)})});
srv.listen(process.env.PORT||3000,()=>console.log('Amuleke Fight no ar'));
