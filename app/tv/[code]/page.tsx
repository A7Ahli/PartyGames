'use client';
import { useEffect } from 'react';
import { useSocketStore } from '@/lib/socket-store';

export default function TV({ params }: { params: { code: string } }) {
  const socket = useSocketStore((s) => s.connect());
  const state = useSocketStore((s) => s.state);

  useEffect(() => {
    socket.emit('tv:pair', { tvCode: params.code });
  }, [params.code, socket]);

  return (
    <main className='min-h-screen p-8'>
      <h1 className='font-mono text-[18vw] leading-none text-lime'>{params.code}</h1>
      <p className='mt-2 text-white/70'>Join with 4-digit code: {params.code.replace('TV-', '')}</p>
      <div className='mt-8 grid grid-cols-2 md:grid-cols-4 gap-4'>
        {state?.players?.map((p) => (
          <div key={p.id} className='arcade-card text-center'>
            <p className='text-4xl'>{p.avatar}</p>
            <p className='font-bold'>{p.name}</p>
            <p className='text-xs text-white/70'>{p.connected ? 'online' : 'offline'}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
