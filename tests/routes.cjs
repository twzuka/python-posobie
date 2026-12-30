'use strict';
// Только на время теста. Раздаём ровно файлы dist по префиксу Pages.
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const {once} = require('node:events');
const {pathToFileURL} = require('node:url');
const assert = require('node:assert/strict');
const dist = path.resolve(__dirname, '../dist');
const prefix = '/python-posobie/';
const types = {html:'text/html', css:'text/css', js:'text/javascript', svg:'image/svg+xml',
  png:'image/png', woff2:'font/woff2', txt:'text/plain'};

async function serve(run) {
  const files = new Map(), unexpected = [];
  function collect(dir) {
    for (const entry of fs.readdirSync(dir,{withFileTypes:true})) {
      const file = path.join(dir,entry.name);
      if (entry.isDirectory()) collect(file);
      if (entry.isFile()) files.set(prefix + path.relative(dist,file).split(path.sep).join('/'),file);
    }
  }
  collect(dist);
  const server = http.createServer((req,res) => {
    const file = files.get(req.url===prefix ? prefix+'index.html' : req.url);
    if (req.method!=='GET' || !file) {
      unexpected.push(req.url);
      return res.writeHead(404).end();
    }
    const mime = types[path.extname(file).slice(1)] || 'application/octet-stream';
    res.writeHead(200,{'Content-Type':mime+(mime.startsWith('text/')?'; charset=utf-8':''),
      'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
    res.end(fs.readFileSync(file));
  });
  try {
    server.listen(0,'127.0.0.1');
    await once(server,'listening');
    const local = pathToFileURL(path.join(dist,'index.html')).href;
    const httpURL = 'http://127.0.0.1:'+server.address().port+prefix;
    await run(local,httpURL);
    assert.deepEqual(unexpected,[]);
  } finally {
    server.close();
    server.closeAllConnections();
  }
}

async function ready(p) {
  await p.evaluate(async()=>{
    await document.fonts.ready;
    await Promise.all(Array.from(document.images, img => {
      img.loading='eager';
      return img.decode();
    }));
    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(r,0))));
  });
}

function checkPage({id,pid}) {
  const article = document.querySelector('main article');
  const node = document.getElementById(id);
  if (!article || article.id!==pid) return 'страница '+article?.id+' вместо '+pid;
  if (!node || !article.contains(node) || !node.getClientRects().length) return 'нет цели '+id;
  const top = node.getBoundingClientRect().top;
  if (top < document.querySelector('.top').offsetHeight-1 || top >= innerHeight)
    return 'не виден заголовок '+id+' y='+top;
  if (document.documentElement.scrollWidth > innerWidth) return 'горизонтальная прокрутка';
  return '';
}

async function addresses(ctx,url,all) {
  const raw=fs.readFileSync(path.join(dist,'data/book.js'),'utf8');
  const {owners,aliases}=JSON.parse(raw.slice(raw.indexOf('=')+1).trim().slice(0,-1));
  const routes=all ? [...Object.keys(owners),...Object.keys(aliases)] :
    ['home','ch1','ch5-if','ch8-range','chproject','ch17','m5u1/race','city-review',
      'ch1-run','words-algorithm','fix-print','pairCode','toc',
      'keys','keys-group-run','keys-terminal','keys-group-commands','keys-commands',
      'module6','m6u8','module7','m7u1','graduation'];
  async function worker(jobs) {
    const p=await ctx.newPage();
    for (const key of jobs) {
      const id=aliases[key]||key;
      const target={id,pid:owners[id]};
      await p.goto('about:blank');
      await p.goto(url+'#'+key);
      for (const phase of ['open','reload']) {
        if (phase==='reload') await p.reload();
        await ready(p);
        const failure=await p.evaluate(checkPage,target);
        assert.equal(failure,'',url+'#'+key+' / '+phase+' '+failure);
      }
    }
    await p.close();
  }
  const count=all?3:1;
  await Promise.all(Array.from({length:count},(_,i)=>worker(routes.filter((_,n)=>n%count===i))));
  console.log(url.split(':')[0], 'прямые входы и обновления', routes.length, '+', routes.length);
}

module.exports = {serve,ready,addresses};
