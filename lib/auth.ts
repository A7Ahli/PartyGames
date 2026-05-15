import bcrypt from 'bcryptjs';
import { getDb } from './db';
export async function signup(email:string,password:string){const db=await getDb();const hash=await bcrypt.hash(password,10);db.run('insert into users(email,password) values(?,?)',[email,hash]);}
