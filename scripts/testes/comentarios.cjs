// node comentarios.cjs [pasta-do-repositorio] depois da instalação local das dependências.
const a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{createRequire}=require('node:module');
const root=path.resolve(process.argv[2]||'.');
const ts=createRequire(path.join(root,'package.json'))('typescript');
function loadTS(file,imports){
 const name=path.resolve(root,file);
 const code=ts.transpileModule(fs.readFileSync(name,'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText;
 const obj={}; const grab=n=>{a.ok(n in imports,'Dependência não simulada '+n);return imports[n]};
 Function('require','exports',code)(grab,obj);return obj;
}
const zod=createRequire(path.resolve(root,'lib/api-zod/package.json'))('zod');
const schemas=loadTS('lib/api-zod/src/generated/api.ts',{zod});
const handlers={},router={get:(_,cb)=>handlers.get=cb,post:(_,cb)=>handlers.post=cb};
const publicNames=['id','postId','authorName','content','createdAt'].sort();
const fields=Object.fromEntries([...publicNames,'authorEmail'].map(k=>[k,k]));
const assertPublic=columns=>a.deepEqual(Object.keys(columns).sort(),publicNames);
const comment={id:42,postId:5,authorName:'Exemplo',content:'Anotação fictícia',createdAt:new Date(0),authorEmail:'fixture@example.invalid',privateNote:'apenas no teste'};
let stored,reads=0,writes=0;
const db={
 select(columns){assertPublic(columns);reads++;return this},from(){return this},where(){return this},orderBy(){return [comment]},
 insert(){writes++;return this},values(v){stored=v;return this},returning(fields){assertPublic(fields);return [comment]}
};
loadTS('artifacts/api-server/src/routes/comments.ts',{'@workspace/api-zod':schemas,'@workspace/db':{db,commentsTable:fields},'drizzle-orm':{eq:()=>1},express:{Router:()=>router}});
async function call(method,id,body={}){
 let out={code:200};await handlers[method]({params:{postId:id},body},{status(v){out.code=v;return this},json(v){out.data=v}});return out;
}
(async()=>{
 const g=await call('get','5');a.equal(g.code,200);a.equal(g.data.length,1);assertPublic(g.data[0]);a.equal(g.data[0].createdAt,comment.createdAt.toISOString());
 const p=await call('post','5',comment);a.equal(p.code,201);assertPublic(p.data);a.deepEqual(stored,{authorName:comment.authorName,content:comment.content,postId:5});
 a.equal((await call('post','5',{authorName:'Pessoa',content:'Outro comentário'})).code,201);
 a.equal((await call('get','erro')).code,400);a.equal((await call('post',-2,comment)).code,400);a.equal((await call('post',5,{authorName:'x',content:''})).code,400);
 a.equal(reads,1);a.equal(writes,2);
 console.log('6 cenários com dados fictícios. Campo privado ausente na leitura, na gravação e nas respostas. Nenhum acesso à rede ou ao banco.');
})().catch(e=>{console.error(e);process.exitCode=1});
