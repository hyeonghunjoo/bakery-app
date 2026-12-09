import express from 'express';
import pg from 'pg';
import { mkdir,readFile,writeFile,rename } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { initialData,createOrder,updateStock,updateStatus } from './store.js';

// Node 24는 별도 패키지 없이 .env를 읽습니다.
try{process.loadEnvFile();}catch(error){if(error.code!=='ENOENT')throw error;}
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const dataDir=path.join(root,'server/data');
const dataPath=path.join(dataDir,'store.json');
const pool=process.env.DATABASE_URL?new pg.Pool({connectionString:process.env.DATABASE_URL,ssl:process.env.DATABASE_SSL==='true'?{rejectUnauthorized:false}:undefined}):null;
let data;
if(pool){
  await pool.query('CREATE TABLE IF NOT EXISTS bakery_state (id INTEGER PRIMARY KEY CHECK (id = 1), data JSONB NOT NULL)');
  await pool.query('INSERT INTO bakery_state (id,data) VALUES (1,$1) ON CONFLICT (id) DO NOTHING',[JSON.stringify(initialData())]);
}else{
  await mkdir(dataDir,{recursive:true});
  try{data=JSON.parse(await readFile(dataPath,'utf8'));}catch(error){if(error.code!=='ENOENT')throw error;data=initialData();await writeFile(dataPath,JSON.stringify(data));}
}
let queue=Promise.resolve();
function access(fn,mutate=false){
  const task=queue.then(async()=>{
    if(pool){
      const client=await pool.connect();
      try{
        await client.query('BEGIN');
        const result=await client.query(`SELECT data FROM bakery_state WHERE id=1${mutate?' FOR UPDATE':''}`);
        const state=result.rows[0].data;const value=fn(state);
        if(mutate)await client.query('UPDATE bakery_state SET data=$1 WHERE id=1',[JSON.stringify(state)]);
        await client.query('COMMIT');return value;
      }catch(error){await client.query('ROLLBACK');throw error;}finally{client.release();}
    }
    const state=structuredClone(data);const value=fn(state);
    if(mutate){await writeFile(dataPath+'.tmp',JSON.stringify(state,null,2));await rename(dataPath+'.tmp',dataPath);data=state;}
    return value;
  });queue=task.catch(()=>{});return task;
}
await access(state=>{
  const menu=state.menus.find(menu=>menu.english==='Blueberry Muffin');
  if(menu)Object.assign(menu,{"name":"소시지빵","english":"Sausage Bread","category":"식사빵","icon":"🌭","color":"#e1bb98","description":"소시지와 치즈, 소스를 올려 구운 빵."});
},true);
const app=express();app.use(express.json({limit:'100kb'}));
app.get('/api/health',async(req,res)=>{try{if(pool)await pool.query('SELECT 1');res.json({ok:true,storage:pool?'postgresql':'local'});}catch{res.status(503).json({ok:false});}});
app.get('/api/menus',async(req,res)=>res.json(await access(d=>({menus:d.menus,options:d.options}))));
app.get('/api/orders',async(req,res)=>res.json(await access(d=>d.orders)));
app.post('/api/orders',async(req,res)=>res.status(201).json(await access(d=>createOrder(d,req.body),true)));
app.patch('/api/menus/:id/stock',async(req,res)=>res.json(await access(d=>updateStock(d,Number(req.params.id),req.body.delta),true)));
app.patch('/api/orders/:id/status',async(req,res)=>res.json(await access(d=>updateStatus(d,Number(req.params.id),req.body.status),true)));
app.use('/api',(req,res)=>res.status(404).json({message:'API 경로가 없습니다.'}));
app.use(express.static(path.join(root,'dist')));
app.get('/{*path}',(req,res)=>res.sendFile(path.join(root,'dist/index.html')));
app.use((error,req,res,next)=>{console.error(error.message);res.status(error.status||500).json({message:error.status?error.message:'서버에서 요청을 처리하지 못했습니다.'});});
app.listen(Number(process.env.PORT)||8080,()=>console.log(`Bakery API: http://localhost:${process.env.PORT||8080} (${pool?'PostgreSQL':'local file'})`));
