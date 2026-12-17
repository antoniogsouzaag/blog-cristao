// Rodar na raiz do repositório compilado. Usa apenas a interface local, sem credenciais nem banco.
const fs=require('node:fs'),net=require('node:net'),path=require('node:path'),{spawn}=require('node:child_process'),strict=require('node:assert/strict');
const raiz=process.cwd(),dir=path.resolve(raiz,'artifacts/christian-blog/dist/public');
const start=async()=>{const tmp=net.createServer();await new Promise(r=>tmp.listen(0,'127.0.0.1',r)); const port=tmp.address().port;await new Promise(r=>tmp.close(r));
const child=spawn(process.execPath,['--input-type=module','-e',`
import net from 'node:net';
const f=net.Server.prototype.listen;
net.Server.prototype.listen=function(port,cb){return f.call(this,port,'127.0.0.1',cb)};
await import('./artifacts/api-server/dist/index.mjs');`],{cwd:raiz,env:{PATH:process.env.PATH,STATIC_DIR:dir,PORT:String(port),NODE_ENV:'production',DATABASE_URL:'postgresql://127.0.0.1:1/offline'},stdio:['ignore','pipe','pipe']});
let log='';child.stdout.on('data',x=>{if(process.argv.includes('--exemplo'))process.stdout.write(x)});child.stderr.on('data',x=>{log+=x.toString().slice(-460)});
const url='http://127.0.0.1:'+port;
try{
let ok=false;for(let i=0;i<60;i++){if(child.exitCode!==null)throw Error('Falha na inicialização local. '+log.slice(-350));try{const a=await fetch(url+'/');if(a.ok){await a.text();ok=true;break}}catch{}await new Promise(r=>setTimeout(r,120))}
strict.ok(ok,'Servidor não iniciou localmente');
const test=[['/api/healthz/db',503,null],['/lucas/',200,'text/html','lucas/index.html'],['/lucas/pelo-caminho/',200,'text/html','lucas/pelo-caminho/index.html'],['/lucas/Sete-dias-em-Lucas.pdf',200,'application/pdf','lucas/Sete-dias-em-Lucas.pdf'],['/lucas/caminho.webp',200,'image/webp','lucas/caminho.webp'],['/sitemap.xml',200,'application/xml','sitemap.xml'],['/robots.txt',200,'text/plain','robots.txt'],['/artigos/5',200,'text/html','index.html']];
for(const [u,status,type,file] of test){
const r=await fetch(url+u,{signal:AbortSignal.timeout(5500)});strict.equal(r.status,status,u);if(type)strict.ok(r.headers.get('content-type').includes(type),u+' '+r.headers.get('content-type'));const buf=Buffer.from(await r.arrayBuffer());if(file)strict.ok(buf.equals(fs.readFileSync(path.join(dir,file))),u);console.log(u,status,type??'banco de teste inativo');}
const invalido=await fetch(url+'/api/posts/0/comments');
strict.equal(invalido.status,400);
strict.equal(invalido.headers.get("cache-control"),"private, no-store");
for(const [rota,dados] of [['/api/posts/1/comments',{authorName:'Teste',content:'Simulação local.'}],['/api/leads',{name:'Teste',email:'exemplo@example.invalid'}]]){
  const r=await fetch(url+rota,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(dados),signal:AbortSignal.timeout(5500)});
  strict.equal(r.status,500);
  strict.equal(r.headers.get("cache-control"),"private, no-store");
  strict.deepEqual(await r.json(),{error:"Não foi possível concluir a solicitação."});
}
console.log("Erros de formulários locais sem dados pessoais e marcados como não armazenáveis.");
console.log('Respostas locais e arquivos conferidos com o banco intencionalmente desconectado.');
}finally{child.kill('SIGTERM')}
};start().catch(e=>{console.error(e.message);process.exitCode=1});
