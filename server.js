const { createServer } = require('http');
const next = require('next');
const { Server } = require('socket.io');
const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();
const rooms = new Map();
app.prepare().then(()=>{const httpServer=createServer((req,res)=>handle(req,res));const io=new Server(httpServer);
io.on('connection',socket=>{
socket.on('room:create',({name,avatar,game},cb)=>{const code=String(Math.floor(1000+Math.random()*9000));const tvCode=`TV-${code}`;const playerId=crypto.randomUUID();rooms.set(code,{code,tvCode,game,players:[{id:playerId,name,avatar,score:0}],phase:'lobby'});socket.join(code);cb?.({code,tvCode,playerId});io.to(code).emit('room:state',rooms.get(code));});
socket.on('room:join',({code,name,avatar},cb)=>{const room=rooms.get(code);if(!room)return cb?.({ok:false});const playerId=crypto.randomUUID();room.players.push({id:playerId,name,avatar,score:0});socket.join(code);cb?.({ok:true,playerId});io.to(code).emit('room:state',room);});
socket.on('room:rejoin',({code,playerId},cb)=>{const room=rooms.get(code);cb?.({ok:!!room&&room.players.some(p=>p.id===playerId)});if(room)socket.join(code);});
socket.on('tv:pair',({tvCode})=>{const room=[...rooms.values()].find(r=>r.tvCode===tvCode);if(room){socket.join(room.code);socket.emit('room:state',room);}});
});httpServer.listen(3000,()=>console.log('> Ready on http://localhost:3000'));});
