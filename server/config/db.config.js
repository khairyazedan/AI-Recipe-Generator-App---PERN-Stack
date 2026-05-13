import dotenv from 'dotenv';
dotenv.config();
//importing postgresql client and exatraction its bool class
import pkg from 'pg';
const {Pool} = pkg;//setting postgresql connection  to manage multi databases

//enable ssl for secure connections neon require this
const pool = new Pool({
    connectionString:process.env.DATABASE_URL,
    ssl:process.env.DATABASE_URL?{rejectUnauthorized:false}:false
});

pool.on('connect', ()=>{
    console.log('Connected to Neon Postgres database');
    
});

pool.on('error', (err)=>{
    console.error("Unexpected database error: ", err);
    process.exit(-1);
    
});

export default {
    query:(text, params)=> pool.query(text, params),
    pool
}