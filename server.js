const { createServer } = require('http');
const { randomUUID } = require('crypto');
const next = require('next');
const { Server } = require('socket.io');

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

const rooms = new Map();

function sanitizeRoom(room) {
  return {
    code: room.code,
    tvCode: room.tvCode,
    game: room.game,
    hostId: room.hostId,
    phase: room.phase,
    createdAt: room.createdAt,
    players: room.players.map((p) => ({ ...p }))
  };
}

function getRoomByTvCode(tvCode) {
  return [...rooms.values()].find((r) => r.tvCode === tvCode);
}

app.prepare().then(() => {
  const httpServer = createServer((req, res) => handle(req, res));
  const io = new Server(httpServer, { cors: { origin: '*' } });

  io.on('connection', (socket) => {
    socket.on('room:create', ({ name, avatar, game }, cb) => {
      const code = String(Math.floor(1000 + Math.random() * 9000));
      const tvCode = `TV-${code}`;
      const playerId = randomUUID();
      const room = {
        code,
        tvCode,
        game: game === 'mafia' ? 'mafia' : 'draw-and-guess',
        hostId: playerId,
        phase: 'lobby',
        createdAt: Date.now(),
        players: [{ id: playerId, name, avatar, score: 0, connected: true }]
      };
      rooms.set(code, room);
      socket.data = { code, playerId };
      socket.join(code);
      cb?.({ code, tvCode, playerId });
      io.to(code).emit('room:state', sanitizeRoom(room));
    });

    socket.on('room:join', ({ code, name, avatar }, cb) => {
      const room = rooms.get(code);
      if (!room) return cb?.({ ok: false, reason: 'ROOM_NOT_FOUND' });
      if (room.players.length >= 20) return cb?.({ ok: false, reason: 'ROOM_FULL' });
      const playerId = randomUUID();
      room.players.push({ id: playerId, name, avatar, score: 0, connected: true });
      socket.data = { code, playerId };
      socket.join(code);
      cb?.({ ok: true, playerId });
      io.to(code).emit('room:state', sanitizeRoom(room));
    });

    socket.on('room:rejoin', ({ code, playerId }, cb) => {
      const room = rooms.get(code);
      if (!room) return cb?.({ ok: false });
      const player = room.players.find((p) => p.id === playerId);
      if (!player) return cb?.({ ok: false });
      player.connected = true;
      socket.data = { code, playerId };
      socket.join(code);
      cb?.({ ok: true });
      socket.emit('room:state', sanitizeRoom(room));
      io.to(code).emit('room:state', sanitizeRoom(room));
    });

    socket.on('tv:pair', ({ tvCode }, cb) => {
      const room = getRoomByTvCode(tvCode);
      if (!room) return cb?.({ ok: false });
      socket.join(room.code);
      socket.emit('room:state', sanitizeRoom(room));
      cb?.({ ok: true, code: room.code });
    });

    socket.on('disconnect', () => {
      const { code, playerId } = socket.data || {};
      if (!code || !playerId) return;
      const room = rooms.get(code);
      if (!room) return;
      const player = room.players.find((p) => p.id === playerId);
      if (!player) return;
      player.connected = false;
      io.to(code).emit('room:state', sanitizeRoom(room));
    });
  });

  httpServer.listen(3000, () => {
    console.log('> Ready on http://localhost:3000');
  });
});
