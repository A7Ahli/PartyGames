'use client';
import { useEffect } from 'react';
import { useSocketStore } from '@/lib/socket-store';

export default function Play({ params }: { params: { code: string } }) {
  const socket = useSocketStore((s) => s.connect());
  const state = useSocketStore((s) => s.state);

  useEffect(() => {
    const key = `pp:player:${params.code}`;
    const playerId = localStorage.getItem(key);
    if (!playerId) return;
    socket.emit('room:rejoin', { code: params.code, playerId }, (res: { ok: boolean }) => {
      if (!res.ok) {
        localStorage.removeItem(key);
        window.location.href = `/join?code=${params.code}`;
      }
    });
  }, [params.code, socket]);

  return (
    <main className='p-6'>
      <h1 className='text-4xl font-bold'>Controller · {params.code}</h1>
      <p className='mt-2 text-white/70'>Phase: {state?.phase ?? 'connecting...'}</p>
      <div className='mt-6 space-y-2'>
        {state?.players?.map((p) => (
          <div key={p.id} className='arcade-card flex items-center justify-between'>
            <span>{p.avatar} {p.name}</span>
            <span className='font-mono'>{p.score}</span>
          </div>
        ))}
      </div>
    </main>
  );
}
