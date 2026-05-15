'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSocketStore } from '@/lib/socket-store';

export default function CreatePage() {
  const socket = useSocketStore((s) => s.connect());
  const router = useRouter();
  const [name, setName] = useState('Host');
  const [avatar, setAvatar] = useState('🎮');
  const [game, setGame] = useState<'draw-and-guess' | 'mafia'>('draw-and-guess');

  const onCreate = () => {
    socket.emit('room:create', { name, avatar, game }, (res: { code: string; tvCode: string; playerId: string }) => {
      localStorage.setItem(`pp:player:${res.code}`, res.playerId);
      localStorage.setItem(`pp:tvCode:${res.code}`, res.tvCode);
      router.push(`/play/${res.code}`);
    });
  };

  return <main className='p-6'><h1 className='text-4xl font-bold'>Create Match</h1><div className='mt-5 space-y-3 max-w-md'><input className='w-full rounded bg-white/10 p-3' value={name} onChange={(e)=>setName(e.target.value)} /><input className='w-full rounded bg-white/10 p-3' value={avatar} onChange={(e)=>setAvatar(e.target.value)} /><select className='w-full rounded bg-white/10 p-3' value={game} onChange={(e)=>setGame(e.target.value as any)}><option value='draw-and-guess'>Draw & Guess</option><option value='mafia'>Mafia</option></select><button className='arcade-card' onClick={onCreate}>Create</button></div></main>;
}
