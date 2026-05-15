import initSqlJs from 'sql.js';
let ready: Promise<any> | null = null;
export async function getDb(){
  const g = globalThis as any;
  if (g.__ppdb) return g.__ppdb;
  if (!ready) ready = initSqlJs().then(SQL => {
    const db = new SQL.Database();
    db.run(`create table if not exists users(id integer primary key, email text unique, password text);`);
    db.run(`create table if not exists settings(key text primary key, value text);`);
    db.run(`create table if not exists words(id integer primary key, value text, language text, difficulty text, enabled integer default 1);`);
    g.__ppdb = db; return db;
  });
  return ready;
}
