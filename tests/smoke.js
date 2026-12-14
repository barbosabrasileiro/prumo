/* Teste de fumaça do Prumo: abre o app num Chromium headless e confere os fluxos principais.
   Uso: cd tests && npm i puppeteer && node smoke.js   (CHROME_PATH opcional) */
const puppeteer=require(process.env.PUPPETEER_PATH||'puppeteer');
const path=require('path'),URL='file://'+path.resolve(__dirname,'..','index.html');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));let fails=0;
const ok=(n,c,x)=>{console.log((c?'✓ ':'✗ ')+n+(c?'':'  → '+JSON.stringify(x)));if(!c)fails++};
const iso=n=>new Date(Date.now()-n*864e5).toISOString().slice(0,10);
const base=(o={})=>JSON.stringify(Object.assign({ob:1,tu:1,hn:'Ana',p:{sex:'f',age:34,h:170,w0:90,goal:75,fa:1.2,incl:0,kcal:2300,P:130,F:60,C:290,fib:30,water:2500,freq:3,def:500},w:[{d:iso(0),w:89.8,c:0,n:''}],days:{},foods:[],plan:['','','','','','',''],done:{},bk:0},o));
(async()=>{
const b=await puppeteer.launch({headless:true,executablePath:process.env.CHROME_PATH||undefined,args:['--no-sandbox','--allow-file-access-from-files']});
const open=async(state,dark)=>{const pg=await b.newPage();await pg.setViewport({width:390,height:800});pg.errs=[];pg.on('pageerror',e=>pg.errs.push(e.message));pg.on('dialog',async d=>{pg.errs.push('NATIVE '+d.message());await d.dismiss()});
 if(state)await pg.evaluateOnNewDocument(`localStorage.setItem('eclipse_fit_v1',${JSON.stringify(state)})`);await pg.goto(URL);await sleep(400);return pg};
const clickT=(pg,t)=>pg.evaluate(t=>{const e=[...document.querySelectorAll('button')].find(b=>b.innerText.trim().split('\n')[0]===t);if(!e)throw new Error('sem botão '+t);e.click()},t);
// 1. primeiro uso
let pg=await open(null);
ok('perfil começa vazio e o assistente abre',await pg.evaluate(()=>!!document.getElementById('ow')&&S.p.age===''&&S.w.length===0));
await clickT(pg,'Começar');await clickT(pg,'Continuar');
ok('validação aparece na tela',(await pg.evaluate(()=>document.getElementById('obe').textContent)).length>5);
await pg.type('#ob_hn','Marcos');await clickT(pg,'Masculino');await pg.type('#ob_age','34');await pg.type('#ob_h','178');await pg.type('#ob_w','92');await clickT(pg,'Continuar');
await pg.evaluate(()=>document.querySelectorAll('.opt')[0].click());await pg.type('#ob_gw','80');await clickT(pg,'Continuar');
await clickT(pg,'Sentado');await clickT(pg,'3');await clickT(pg,'Ver meu plano');await clickT(pg,'Aplicar e começar');await sleep(700);
ok('tutorial inicia',await pg.evaluate(()=>!!document.getElementById('tour')));
for(let i=0;i<5;i++){await clickT(pg,'Próximo');await sleep(150)}await clickT(pg,'Concluir');
ok('nome e metas salvos',await pg.evaluate(()=>S.hn==='Marcos'&&S.p.kcal>1200&&S.ob===1&&S.tu===1));
ok('sem erros no fluxo',pg.errs.length===0,pg.errs);await pg.close();
// 2. migração
pg=await open(JSON.stringify({p:{sex:'m',age:32,h:165,w0:80,goal:70,fa:1.2,incl:0,kcal:2200,P:150,F:65,C:248,fib:30,water:2500,freq:4,def:400},w:[{d:iso(5),w:80,c:0,n:''}],days:{},foods:[],plan:['a','b','c','d','e','f','g'],done:{},bk:0}));
ok('legado sem uso passa pelo assistente',await pg.evaluate(()=>!!document.getElementById('ow')&&S.p.age===''));await pg.close();
pg=await open(JSON.stringify({p:{sex:'f',age:41,h:170,w0:90,goal:75,fa:1.2,incl:0,kcal:1800,P:130,F:60,C:180,fib:30,water:2500,freq:3,def:400},w:[{d:iso(9),w:90,c:0,n:''},{d:iso(1),w:88,c:0,n:''}],days:{[iso(1)]:{m:{'Almoço':[]},ex:[],wt:500}},foods:[],plan:['x','','','','','',''],done:{},bk:0}));
ok('legado com dados mantém tudo',await pg.evaluate(()=>!document.getElementById('ow')&&S.p.age===41&&S.plan[0]==='x'));await pg.close();
// 3. busca e porção
pg=await open(base());
await pg.evaluate(()=>{tab='food';render();addF(2)});await pg.type('#q','pure de batata');await sleep(200);
ok('busca acha purê e mostra kcal por porção',await pg.evaluate(()=>/Purê de batata/.test(document.getElementById('rs').innerText)&&/kcal · 1 /.test(document.getElementById('rs').innerText)));
await pg.evaluate(()=>document.querySelector('#rs [onclick*=pickF]').click());await sleep(150);
ok('unidade padrão é a porção (qtd 1)',await pg.evaluate(()=>document.getElementById('qt').value==='1'&&document.getElementById('un').selectedIndex===1));
ok('sem erros na busca',pg.errs.length===0,pg.errs);await pg.close();
// 4. check-in semanal, avisos e gráficos
const days={};for(let i=0;i<6;i++)days[iso(i)]={m:{'Almoço':[{n:'X',g:100,k:2200,p:120,c:250,f:60,b:5}]},ex:[],wt:300,sk:[],al:[],rd:[]};
pg=await open(base({w:[{d:iso(18),w:90,c:0,n:''},{d:iso(12),w:89.9,c:0,n:''},{d:iso(6),w:89.9,c:0,n:''},{d:iso(0),w:89.8,c:0,n:''}],days}));
ok('check-in sugere ajuste',await pg.evaluate(()=>/Check-in da semana/.test(document.body.innerText)&&/Ajustar para/.test(document.body.innerText)));
ok('avisos ficam recolhidos num único cartão',await pg.evaluate(()=>document.querySelectorAll('details.avs').length<=1));
await pg.evaluate(()=>wkApply(2100));ok('ajuste aplicado e check-in some',await pg.evaluate(()=>S.p.kcal===2100&&S.p.def===700&&!/Check-in da semana/.test(document.body.innerText)));
await pg.evaluate(()=>{hmT='anl';render()});await pg.evaluate(()=>document.querySelector('svg.ch rect[data-t]').dispatchEvent(new MouseEvent('click',{bubbles:true})));
ok('gráfico mostra valor ao tocar',await pg.evaluate(()=>/·/.test(document.querySelector('svg.ch .tip').textContent)));
// 5. calendário com motivos
await pg.evaluate(()=>{hmT='hoje';render();calOpen()});await sleep(100);
ok('calendário lista motivos do dia',await pg.evaluate(()=>/Calorias na faixa|Sem registro|Água/.test(document.getElementById('m').innerText)));
await pg.evaluate(()=>closeM());
// 6. backup completo
await pg.evaluate(async()=>{await pPut({id:'f1',d:today(),l:'Frente',u:'data:image/jpeg;base64,AAAA'})});
const js=JSON.parse(await pg.evaluate(()=>bkpJson()));ok('backup tem nome, esquema e fotos',js.hn==='Ana'&&js.__meta.esquema===3&&js.__fotos.length===1);
ok('sem erros no restante',pg.errs.length===0,pg.errs);await pg.close();
await b.close();console.log(fails?'\n'+fails+' falha(s)':'\ntudo certo');process.exit(fails?1:0)})();
