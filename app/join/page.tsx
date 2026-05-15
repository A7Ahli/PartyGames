'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSocketStore } from '@/lib/socket-store';

export default function JoinPage() {
  const socket = useSocketStore((s) => s.connect());
  const router = useRouter();
  const [code, setCode] = useState('');
  const [name, setName] = useState('Player');
  const [avatar, setAvatar] = useState('😎');
  const [error, setError] = useState('');

  const onJoin = () => socket.emit('room:join', { code, name, avatar }, (res: any) => {
    if (!res?.ok) return setError('Room not found or full.');
    localStorage.setItem(`pp:player:${code}`, res.playerId);
    router.push(`/play/${code}`);
  });

  return <main className='p-6'><h1 className='text-4xl font-bold'>Join Match</h1><div className='mt-5 space-y-3 max-w-md'><input className='w-full rounded bg-white/10 p-3 font-mono' placeholder='4821' maxLength={4} value={code} onChange={(e)=>setCode(e.target.value.replace(/\D/g,''))} /><input className='w-full rounded bg-white/10 p-3' value={name} onChange={(e)=>setName(e.target.value)} /><input className='w-full rounded bg-white/10 p-3' value={avatar} onChange={(e)=>setAvatar(e.target.value)} /><button className='arcade-card' onClick={onJoin}>Join</button>{error && <p className='text-red-400'>{error}</p>}</div></main>;
}
