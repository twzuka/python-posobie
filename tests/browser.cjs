'use strict';
// Компоненты проверяем в настоящем Chromium. Установка браузера не выполняется.
const assert = require('node:assert/strict');
const {chromium} = require('playwright-core');
const axe = require('axe-core');
const pins = require('./pins.json');
const {serve,ready,addresses} = require('./routes.cjs');
const all = process.argv.includes('--all');
const desktop = {width:1366,height:768};
const mobile = {width:390,height:844};

async function access(p) {
  const errors = await p.evaluate(async()=>{
    const result=await axe.run(document,{preload:false, resultTypes:['violations'],
      runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
    return result.violations.map(v=>[v.id,v.nodes.map(n=>n.target)]);
  });
  assert.deepEqual(errors,[],p.url()+' '+JSON.stringify(errors));
}

async function journey(ctx,url) {
  const p=await ctx.newPage();
  const open=async id=>{await p.goto(url+'#'+id);await ready(p)};
  const active=()=>p.evaluate(()=>document.querySelector('#toc [aria-current="location"]')?.hash);
  const find=async query=>{
    await p.keyboard.press('Control+k');
    await p.fill('#query',query);
    await p.keyboard.press('Enter');
    await ready(p);
  };
  await open('home');
  await p.addScriptTag({content:axe.source});
  await access(p);
  assert.equal(await p.textContent('h1'),'Содержание');
  assert.equal(await p.locator('.resume').count(),0);
  assert.equal(await p.getAttribute('.brand img','src'),await p.getAttribute('link[rel="icon"]','href'));
  assert.deepEqual(await p.locator('.map-row').evaluateAll(rows=>rows.map(a=>a.hash)),
    ['#module1','#module2','#module3','#module4','#module5','#module6','#module7']);
  assert.equal(await p.getAttribute('#home .grad-link','href'),'#graduation');
  assert.deepEqual(await p.locator('#toc .ref-link').evaluateAll(as=>as.map(a=>a.hash)),['#words','#fix']);
  assert.equal(await p.locator('#home a[href^="#keys"]').count(),0);
  assert.doesNotMatch(await p.innerText('body'),/Открыть первый урок|Обзор (модуля|курса)/);
  await p.click('.map-row[href="#module1"]');
  await ready(p);
  await p.click('.lesson-list a[href="#ch1"]');
  await ready(p);
  assert.equal(await p.locator('article').getAttribute('id'),'ch1');
  await p.click('.theme');
  await ready(p);
  assert.equal(await p.getAttribute('html','data-theme'),'dark');
  await access(p);
  // Не заменяем содержимое системного буфера во время тестов.
  await p.evaluate(()=>Object.defineProperty(navigator,'clipboard',{
    value:{writeText:async text=>{window.copied=text}}
  }));
  await p.locator('.copy-code').first().click();
  assert.equal(await p.evaluate(()=>window.copied),await p.locator('.source code').first().textContent());
  // Сравниваем первый переход для объяснения, ошибки и похожей команды.
  for (const [query, target] of [
    ['как засечь время', 'ch12-time'],
    ['как запустить таймер', 'ch12-timer'],
    ['как создать героя', 'm5u4-class'],
    ['поле героя не создано', 'm5u4-errors'],
    ['как создать спрайт', 'm5u5-sprite'],
    ['ошибка создания спрайта', 'm5u5-errors'],
    ['управление спрайтом', 'm5u5-control']
  ]) {
    await find(query);
    assert.equal(new URL(p.url()).hash, '#' + target, query);
    assert.equal(await p.evaluate(() => document.activeElement.id), target, query);
  }
  await find('как повторить 5 раз');
  assert.equal(await active(),'#ch8-range');
  await open('ch2');
  await p.evaluate(()=>document.getElementById('ch2-convert').scrollIntoView());
  await p.waitForFunction(()=>history.state?.section==='ch2-convert');
  const y=await p.evaluate(()=>scrollY);
  await p.goBack(); await ready(p);
  await p.goForward(); await ready(p);
  assert.equal(await active(),'#ch2-convert');
  await p.reload(); await ready(p);
  assert.ok(Math.abs(await p.evaluate(()=>scrollY)-y)<2);
  assert.equal(await p.getAttribute('html','data-theme'),'dark');
  for (const [id,from,to] of [['m5u1-race',desktop,mobile],['ch8-range',mobile,desktop],
                              ['ch3-errors',desktop,desktop]]) {
    await p.setViewportSize(from); await open(id);
    await find('словарь');
    await p.setViewportSize(to); await ready(p);
    await p.click('.back-reading');
    await p.waitForURL(u=>u.hash==='#'+id);
    await ready(p);
    assert.equal(await active(),'#'+id);
    const top=await p.locator('#'+id).evaluate(el=>el.getBoundingClientRect().top);
    assert.ok(top>=50 && top<to.height, id+' y='+top);
  }
  await open('m5u1-race');
  for (const size of [mobile,{width:844,height:390},desktop]) {
    await p.evaluate(()=>document.getElementById('m5u1-race').scrollIntoView());
    await ready(p);
    const {width,height}=p.viewportSize();
    await p.mouse.move(width*.68,height*.55);
    await p.mouse.wheel(0,width===1366?320:185);
    await p.waitForFunction(()=>document.getElementById('m5u1-race').getBoundingClientRect().top<-80);
    await ready(p);
    const before=await p.locator('#m5u1-race').evaluate(el=>el.getBoundingClientRect().top);
    await p.setViewportSize(size);
    await ready(p);
    await ready(p);
    const after=await p.locator('#m5u1-race').evaluate(el=>el.getBoundingClientRect().top);
    assert.ok(Math.abs(after-before)<20, 'reflow '+size.width+' — '+before+' → '+after);
    const read=()=>p.locator('#m5u1-race').evaluate(el=>{
      const box=el.closest('section').getBoundingClientRect();
      return box.top<=175&&box.bottom>175&&localStorage.getItem('python-book:place')===el.id;
    });
    assert.ok(await read(),'rotation '+size.width);
    await find('словарь'); await p.click('.back-reading');
    await p.waitForURL(u=>u.hash==='#m5u1-race'); await ready(p);
    assert.ok(await read(),'return '+size.width);
  }
  await open('city-objects');
  for(const i of [0,1]) await p.locator('#city-module .win-city-object summary').nth(i).click();
  await p.click('#toc a[href="#city-main"]'); await ready(p);
  await p.evaluate(()=>scrollBy(0,185)); await ready(p);
  const winterTop=()=>p.locator('#city-main').evaluate(el=>el.getBoundingClientRect().top);
  const original=await winterTop();
  await find('словарь'); await p.click('.back-reading');
  await p.waitForURL(u=>u.hash==='#city-main'); await ready(p);
  assert.ok(Math.abs(await winterTop()-original)<2);
  assert.equal(await p.locator('#city-module .win-city-object[open]').count(),2);
  await p.setViewportSize({width:320,height:640});
  await open('m5u1%2Frace');
  await p.click('.button-menu');
  await p.keyboard.press('Escape');
  await p.waitForFunction(()=>document.activeElement.matches('.button-menu'));
  const panel=p.locator('#example-51-race');
  const demo=panel.locator('.bd-demo');
  const start=await demo.innerText();
  await panel.locator('.bd-step').press('Enter');
  assert.notEqual(await demo.innerText(),start);
  assert.equal(await panel.locator('.code-line.live').count(),1);
  await panel.locator('.bd-reset').press('Enter');
  assert.equal(await demo.innerText(),start);
  await open('ch17');
  await p.locator('.win-city-buttons button').first().click();
  assert.match(await p.getAttribute('.win-city-example img','src'),/sky\.png$/);
  await p.locator('.win-city-buttons button').last().click();
  assert.match(await p.getAttribute('.win-city-example img','src'),/city\.png$/);
  await p.close();
}

async function outline(ctx,url) {
  const p=await ctx.newPage();
  const toggle=p.locator('button[aria-controls="toc-ch17"]');
  const parts=p.locator('#toc-ch17');
  const check=async expanded=>{
    assert.equal(await toggle.getAttribute('aria-expanded'),String(expanded));
    assert.equal(await parts.isVisible(),expanded);
  };
  const flip=async (key,expanded)=>{
    const position=()=>p.evaluate(()=>[location.hash,scrollY,localStorage.getItem('python-book:place')]);
    const before=await position();
    await toggle.press(key); await ready(p);
    await check(expanded);
    assert.ok(await toggle.evaluate(el=>el===document.activeElement));
    assert.deepEqual(await position(),before);
  };
  // У старой ссылки на содержание и боковой панели один и тот же идентификатор.
  await p.goto(url+'#toc'); await ready(p);
  assert.equal(await p.evaluate(()=>scrollY),0);
  assert.ok(await p.locator('#home h1').evaluate(el=>el===document.activeElement));
  await check(false);
  await p.click('.mod-4 .toc-toggle');
  await flip('Space',true);
  assert.ok(await p.isVisible('#toc-module4'));
  assert.equal(await parts.locator('a').count(),12);
  await flip('Enter',false);
  await p.click('#toc .special-link'); await ready(p);
  assert.equal(await p.getAttribute('article','id'),'ch17');
  await check(true);
  await parts.locator('[href="#city-review"]').click(); await ready(p);
  await flip('Space',false);
  await p.setViewportSize(mobile); await ready(p);
  await p.click('.open-search');
  await p.fill('#query','Новогодний город');
  await p.keyboard.press('Enter'); await ready(p);
  await p.click('.button-menu');
  await check(true);
  assert.equal(await parts.locator('[aria-current="location"]').getAttribute('href'),'#city-map');
  await flip('Enter',false);
  await flip('Space',true);
  await p.keyboard.press('Escape'); await ready(p);
  assert.ok(await p.locator('.button-menu').evaluate(el=>el===document.activeElement));
  await p.click('.brand'); await ready(p);
  assert.equal(await p.locator('.resume').getAttribute('href'),'#city-map');
  await p.setViewportSize({width:320,height:640});
  await p.goto(url+'#ch1'); await ready(p);
  await p.click('.button-menu');
  const next=p.locator('.mod-2 .toc-toggle');
  await next.scrollIntoViewIfNeeded();
  await next.press('Space'); await ready(p);
  assert.ok(await next.evaluate(button=>{
    const bounds=document.getElementById('toc').getBoundingClientRect();
    const rect=button.getBoundingClientRect();
    return button===document.activeElement && rect.top>=bounds.top && rect.bottom<=bounds.bottom;
  }));
  await p.close();
}

async function sectionRefresh(ctx,url) {
  const p=await ctx.newPage();
  await p.goto(url+'#ch16-err-item'); await ready(p);
  // Воспроизводим изменение высоты текста и сдвиг окна в одном кадре.
  const position=await p.evaluate(()=>{
    const h=document.getElementById('ch16-errors');
    const top=h.getBoundingClientRect().top;
    document.documentElement.style.overflowAnchor='none';
    h.closest('section').previousElementSibling.style.marginBottom='64px';
    scrollBy(0,150);
    return top;
  });
  // Перед обновлением ждём, пока ResizeObserver вернёт заголовок на место.
  await p.waitForFunction(y=>Math.abs(document.getElementById('ch16-errors').getBoundingClientRect().top-y)<2,position);
  for(const phase of ['layout','reload']) {
    if(phase==='reload')await p.reload();
    await ready(p);
    const top=await p.locator('#ch16-errors').evaluate(h=>h.getBoundingClientRect().top);
    assert.ok(Math.abs(top-position)<2,phase+' #ch16-errors y='+top);
    assert.equal(await p.evaluate(()=>localStorage.getItem('python-book:place')),'ch16-errors');
  }
  await p.close();
}

async function lastLessons(ctx,url) {
  const p=await ctx.newPage();
  await p.goto(url+'#ch5-if'); await ready(p);
  const items=await p.evaluate(()=>{
    const {modules,pages,graduation}=BookData;
    return [...modules.slice(5).flatMap(m=>m.lessons),graduation]
      .map(id=>({id,title:pages[id].title,filled:pages[id].sections.length>0}));
  });
  assert.ok(items.length>=13);
  await p.click('.brand'); await ready(p);
  await p.click('.map-row.mod-6'); await ready(p);
  const offset=await p.evaluate(()=>{
    const link=document.querySelector('.lesson-list a[href="#m6u8"]');
    link.scrollIntoView({block:'center'});
    const y=scrollY;
    link.click();
    return y;
  });
  assert.ok(offset>0);
  await p.waitForSelector('article#m6u8');
  await p.goBack(); await p.waitForSelector('article#module6'); await ready(p);
  assert.ok(Math.abs(await p.evaluate(()=>scrollY)-offset)<2);
  await p.click('.lesson-list a[href="#m6u1"]');
  let place='ch5-if';
  for(const {id,title,filled} of items) {
    await ready(p);
    assert.equal(await p.getAttribute('article','id'),id);
    assert.equal(await p.textContent('h1'),title);
    assert.equal(await p.getAttribute('#toc [aria-current="page"]','href'),'#'+id);
    if(!filled) {
      assert.deepEqual(await p.locator('article > *').evaluateAll(els=>els.map(e=>e.tagName)),['H1','NAV']);
      assert.equal(await p.evaluate(()=>localStorage.getItem('python-book:place')),place);
    } else place=id;
    await p.click('.pager a:last-child');
  }
  await ready(p);
  assert.equal(await p.getAttribute('.resume','href'),'#'+place);
  await p.setViewportSize(mobile);
  await p.click('.button-menu');
  await p.click('#toc .grad-link'); await ready(p);
  assert.equal(await p.getAttribute('article','id'),'graduation');
  await p.click('.open-search');
  for(const q of ['Python','Простой редактор','игра','списки','симулятор','тест']) {
    await p.fill('#query',q);
    const links=await p.locator('#results a').evaluateAll(rows=>rows.map(a=>a.hash.slice(1)));
    assert.ok(!items.some(x=>!x.filled && links.includes(x.id)),q);
  }
  await p.close();
}

async function inputs(ctx,url) {
  const p=await ctx.newPage();
  await p.goto(url);
  const noise='<b data-noise="1">?</b>';
  for (const q of [noise,'__proto__','%E0%A4%A','x'.repeat(9000)]) {
    await p.goto(url+'#'+encodeURIComponent(q));
    await ready(p);
    assert.equal(await p.locator('.missing').count(),1);
    assert.equal(await p.locator('[data-noise]').count(),0);
  }
  await p.evaluate(noise=>{
    localStorage.setItem('python-book:place',noise);
    localStorage.setItem('python-book:theme','blue');
    localStorage.setItem('py-place',JSON.stringify({id:'m5u1/race'}));
    localStorage.setItem('py-stars',JSON.stringify([{toString:1},noise,'ch17','winter']));
  },noise);
  await p.goto(url+'#saved'); await p.reload(); await ready(p);
  assert.equal(await p.getAttribute('.resume','href'),'#m5u1-race');
  assert.equal(await p.locator('.old-links a').count(),1);
  assert.equal(await p.getAttribute('html','data-theme'),'light');
  await p.click('.open-search');
  assert.deepEqual(await p.locator('#results a').evaluateAll(as=>as.map(a=>a.hash)),['#words','#fix']);
  for (const [q,expected] of [
    ['чтение программы','ch1-rules'],['как читать код','ch4-nested'],
    ['как запустить первый пример','ch1-print'],['висит на input','ch2-input'],
    ['как остановить программу','ch7-infinite'],['проверить код','ch11-bug'],
    ['модуль 5','module5'],['М5У1','m5u1'],['степень','ch1-math'],
    ['Основы языка','module1'],['Основы Python','module1'],
    ['Управляющие конструкции','module2'],['Условия и циклы','module2'],
    ['Вложенные управляющие конструкции','ch9-plan'],
    ['М6У8','m6u8'],['модуль 7','module7'],['М7У4','m7u4'],['урок 36','graduation'],
    ['Рисование в Turtle','module4'],['Turtle. Математика для разработчика','module4'],
    ['Объекты и классы','module5'],['Объектно-ориентированное программирование','module5'],
    ['Turtle. Условный оператор','ch16'],['ООП. События','m5u2'],['события','m5u2'],
    ['Классы','m5u4'],['Наследование. Продолжение','m5u6'],
    ['почему не работает Print','fix-print'],['как повторить 5 раз','ch8-range'],
    ['где ставить двоеточие','ch5-if'],['куда поставить двоеточие','ch5-if'],
    ['где поставить двоеточие?','ch5-if'],['куда ставить двоеточие','ch5-if'],
    ['когда нужно ставить двоеточие?','ch5-if'],['после чего ставится двоеточие','ch5-if'],
    ['где ставят двоеточие в Python','ch5-if'],['двоеточие где поставить','ch5-if'],
    ['где должно стоять двоеточие','ch5-if'],['куда ставить двоеточие после if','ch5-if'],
    ['забыл поставить двоеточие','fix-syntax'],["SyntaxError: expected ':'",'fix-syntax'],
    ['где ставить двоеточие в while','ch7-loop'],['куда поставить двоеточие в срезе','ch3-slice'],
    ['где поставить двоеточие после else','ch5-else'],['двоеточие в функции','ch10-functions'],
    ['как ставить двоеточия в цикле','ch7-loop'],['где поставить знак двоеточия','ch5-if'],
    ['где ставить двоеточие в функции','ch10-functions'],['куда поставить пробел','ch1-quotes'],
    ["print(randint(1, 6)) NameError: name 'randint' is not defined",'fix-randint'],
    ['x'.repeat(10000)+" NameError: name 'randint' is not defined",'fix-randint']
  ]) {
    await p.fill('#query',q);
    const first=await p.locator('#results a').evaluateAll(links=>links[0]?.getAttribute('href'));
    assert.equal(first,'#'+expected,q);
    assert.equal(await p.locator('#results a[href^="#keys"]').count(),0,q);
  }
  await p.fill('#query',noise);
  assert.equal(await p.locator('[data-noise]').count(),0);
  await p.evaluate(()=>localStorage.setItem('py-stars','{bad'));
  await p.reload(); await ready(p);
  assert.equal(await p.locator('.old-links a').count(),0);
  await p.addInitScript(()=>Object.defineProperty(window,'localStorage',{
    get(){throw new DOMException('Blocked','SecurityError')}
  }));
  await p.goto(url+'#ch5-if'); await p.reload(); await ready(p);
  await p.click('.theme'); await ready(p);
  assert.equal(await p.getAttribute('html','data-theme'),'dark');
  assert.equal(await p.locator('article').getAttribute('id'),'ch5');
  await p.close();
}

async function pages(ctx,url) {
  const p=await ctx.newPage();
  await p.goto(url);
  const stats=await p.evaluate(known=>{
    const {owners,aliases}=BookData;
    const ids=[...new Set(Object.values(owners))], links=new Set(), demos=new Set();
    const errors=[];
    for(const id of ids) {
      const anchor=document.createElement('a');
      anchor.href='#'+id;
      document.body.append(anchor); anchor.click(); anchor.remove();
      if(document.querySelector('article')?.id!==id || document.querySelectorAll('h1').length!==1)
        errors.push(id);
      const keys=Array.from(document.querySelectorAll('[id]'),el=>el.id);
      if(new Set(keys).size!==keys.length) errors.push(id+' duplicate');
      for(const a of document.querySelectorAll('a')) {
        const key=a.getAttribute('href');
        if(key==='#text') continue;
        if(key.startsWith('#')) {
          const value=decodeURIComponent(key.slice(1));
          if(!Object.hasOwn(owners,value) && !Object.hasOwn(aliases,value)) errors.push(key);
          links.add(key);
        } else if(id!=='ch17'||!key.startsWith('https://docs.google.com/document/')) errors.push(key);
      }
      for(const el of document.querySelectorAll('.demo-host,.limit')) {
        const name=el.closest('.example').id.slice(8);
        if(!known.includes(name)||!el.children.length) errors.push(name);
        demos.add(name);
      }
    }
    return {pages:ids.length,links:links.size,demos:demos.size,errors};
  },Object.keys(pins.examples));
  assert.deepEqual(stats.errors,[]);
  assert.ok(stats.pages>=48 && stats.demos>=14);
  console.log(url.split(':')[0], stats);
  await p.close();
}

async function check(browser,url) {
  const ctx=await browser.newContext({viewport:desktop,locale:'ru-RU',colorScheme:'light',
    reducedMotion:'reduce',serviceWorkers:'block'});
  ctx.setDefaultTimeout(7000);
  const base=new URL('.',url).href, issues=[];
  const local=s=>s.startsWith(base)||s.startsWith('data:');
  await ctx.route('**/*',r=>local(r.request().url())?r.continue():r.abort());
  ctx.on('request',r=>{if(!local(r.url()))issues.push('external '+r.url())});
  ctx.on('response',r=>{if(r.status()>=400)issues.push(r.status()+' '+r.url())});
  ctx.on('requestfailed',r=>{
    if(r.failure()?.errorText!=='net::ERR_ABORTED') issues.push('request '+r.url());
  });
  ctx.on('weberror',e=>issues.push(e.error().stack));
  ctx.on('console',m=>{if(m.type()==='error')issues.push(m.text().slice(0,240))});
  try {
    await journey(ctx,url);
    await outline(ctx,url);
    await sectionRefresh(ctx,url);
    await lastLessons(ctx,url);
    await inputs(ctx,url);
    await pages(ctx,url);
    assert.deepEqual(issues,[]);
    await addresses(ctx,url,all);
    assert.deepEqual(issues,[]);
  } finally {
    await ctx.close();
  }
}

serve(async(local,subpath)=>{
  const options=process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:
    {channel:process.env.BROWSER_CHANNEL||'chrome'};
  const browser=await chromium.launch({...options,headless:true});
  try {
    console.log('Chromium',browser.version(),'axe-core',axe.version);
    await check(browser,local);
    await check(browser,subpath);
  } finally {
    await browser.close();
  }
}).catch(e=>{console.error(e);process.exitCode=1});
