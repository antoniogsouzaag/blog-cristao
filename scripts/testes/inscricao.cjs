// node inscricao.cjs [pasta-do-repositorio] depois da instalação local das dependências.
const a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{createRequire}=require('node:module');
const root=path.resolve(process.argv[2]||'.');
const ts=createRequire(path.join(root,'package.json'))('typescript');
function loadTS(file,imports){
 const name=path.resolve(root,file);
 const code=ts.transpileModule(fs.readFileSync(name,'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText;
 const obj={}; const grab=n=>{a.ok(n in imports,'Dependência não simulada '+n);return imports[n]};
 Function('require','exports',code)(grab,obj);return obj;
}
const zod=createRequire(path.resolve(root,'artifacts/api-server/package.json'))('zod');
let handler,saved;
const leadsTable={id:"id",email:"email"};
const router={post:(p,h)=>{a.equal(p,"/leads");handler=h}};
const db={
 select:()=>({from:()=>({where:async()=>saved?[{id:43}]:[]})}),
 insert:()=>({values:async x=>{a.ok(!saved);saved=x;}})
};
loadTS('artifacts/api-server/src/routes/leads.ts',{express:{Router:()=>router},'drizzle-orm':{eq:()=>true},'@workspace/db':{db},'@workspace/db/schema':{leadsTable},zod});
async function simular(body){
 const r={status(v){this.code=v;return this},json(v){this.data=v}};
 await handler({body},r);
 return [r.code,r.data];
}
(async()=>{
 const ficticio={name:'Pessoa de teste',email:'teste@example.invalid'};
 const esperado=[200,{ok:true}];
 const nova=await simular({...ficticio,extra:'ignorar'});
 a.deepEqual(nova,esperado);
 a.deepEqual(saved,{...ficticio,whatsapp:null,postId:null});
 const repetida=await simular(ficticio);
 a.deepEqual(repetida,nova);
 const invalida=await simular({name:'X',email:'invalido'});
 a.equal(invalida[0],400);
 console.log('Inscrição opcional conferida com três exemplos fictícios. Sem rede ou persistência.');
})().catch(e=>{console.error(e);process.exitCode=1});
