import Link from 'next/link';
export default function Home(){return <main className='min-h-screen p-8'><h1 className='text-6xl font-bold text-lime'>PartyPlay</h1><p className='mt-4'>TV-first multiplayer party games.</p><div className='mt-8 flex gap-3'>{['/create','/join','/tv','/dashboard'].map(h=><Link className='arcade-card' key={h} href={h}>{h}</Link>)}</div></main>}
