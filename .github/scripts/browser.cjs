const { chromium, firefox, webkit, devices } = require('playwright')
const assert = require('node:assert/strict')
const { createHash } = require('node:crypto')
const { readFileSync, mkdirSync } = require('node:fs')

const live = 'https://denizonat-it.github.io/'
const title = 'Media Server Automation & IT Infrastructure'
const hash = data => createHash('sha256').update(data).digest('hex')
const expected = file => hash(readFileSync('_site/' + file))
const oldHTML = hash(readFileSync('site/index.html'))
const staged = process.env.GITHUB_EVENT_NAME === 'push'
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))
const nameOf = path => path.replace(/\.[0-9a-f]{20}\./, '.')
mkdirSync('screenshots', {recursive:true})

async function compare(url) {
  for (const file of ['index.html','app.js','style.css','content.js']) {
    const response = await fetch(url+file, {redirect:'error'})
    const digest = hash(Buffer.from(await response.arrayBuffer()))
    const headers = ['age','cache-control','etag','x-cache'].map(key=>key+'='+response.headers.get(key))
    console.log('ASSET', file, response.status, digest, 'sourceMatch='+ (digest===hash(readFileSync('site/'+file))), ...headers)
    assert.equal(response.status,200)
    if (digest !== expected(file)) {
      const probe = await fetch(url+file+'?check='+process.env.GITHUB_SHA,{cache:'no-store',redirect:'error'})
      console.log('CACHE',file,'fresh',hash(Buffer.from(await probe.arrayBuffer())))
    }
  }
}

async function check(browser, url, name, options) {
  const page = await browser.newPage(options)
  const errors = []
  const loaded = []
  page.on('pageerror', e=>errors.push(e.message))
  page.on('response', r=>{
    if (['stylesheet','script'].includes(r.request().resourceType())) loaded.push(r)
  })
  try {
    let result
    for (let attempt=1;attempt<=5;attempt++) {
      loaded.length=0
      result=await page.goto(url,{timeout:30000})
      if(result.status()===200 && (staged || hash(await result.body())===expected('index.html'))) break
      if(attempt<5) await sleep(15000)
    }
    assert.equal(result.status(),200)
    assert.equal(page.url(),url)
    const htmlHash=hash(await result.body())
    const previous=staged && url===live && [oldHTML,'cd73b2ccdba179ae2128c0297b1f6162d1ee9e5a71f5bd1f0cf0ea99eb602070'].includes(htmlHash)
    const previousHashes={'content.js':'01bd5959fb1cbc58ed8ce61c59e27397b5d124ada237cb3195a2038dca184f6c','app.js':'8da8bffafb27f8d8b8f0c57961f57d53c4ca61648324885d6ee780284c75ac53','style.css':'fce331aa307d4299b9c2ec097e06f271fd7164fec04fdf45d790017f179f4d9b'}
    const total=previous?7:8
    const legacy=htmlHash===oldHTML
    console.log('LIVE', name, url, 'index.html', htmlHash, legacy?'original':'versioniert')
    const mismatches=[]
    if(htmlHash!==expected('index.html') && !previous) mismatches.push('index.html')
    const names=[]
    for(const response of loaded){
      const asset = new URL(response.url()).pathname.slice(1)
      const file = nameOf(asset)
      assert(['content.js','app.js','style.css'].includes(file))
      names.push(file)
      const digest = hash(await response.body())
      console.log('ASSET',name,asset,digest,'match='+ (digest===expected(file)))
      if(digest!==(previous?previousHashes[file]:expected(file)) || (!previous && !legacy && !readFileSync('_site/index.html','utf8').includes('"'+asset+'"'))) mismatches.push(asset)
    }
    assert.deepEqual(names.sort(),['app.js','content.js','style.css'])
    const workers=await page.evaluate(async()=>navigator.serviceWorker?(await navigator.serviceWorker.getRegistrations()).length:0)
    console.log('CHECK',name,'serviceWorkers',workers)
    assert.equal(workers,0)
    await page.waitForSelector('.card',{timeout:10000})
    const cards=page.locator('.card')
    const project=cards.filter({hasText:title})
    for(const lang of ['de','en']){
      assert.equal(await page.locator('html').getAttribute('lang'),lang)
      assert.equal(await page.locator('.step').count(),previous?5:7)
      if(!previous){
        assert.equal(await page.locator('.strengths li').count(),3)
        assert.equal(await page.locator('.study').count(),3)
        const links=page.locator('.related button')
        assert.equal(await links.count(),10)
        for(const link of await links.all()){
          await link.click()
          assert.equal(await page.locator('#detail h3').first().innerText(),(await link.innerText()).replace(/ ↗$/,''))
          await page.keyboard.press('Escape')
        }
      }
      assert.equal(await cards.count(),total)
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
      assert(await page.locator('.float').evaluate(e=>e.getAnimations().length>0))
      for(const link of await page.locator('nav a').all()) await link.click()
      for(const card of await cards.all()){
        await card.click()
        await page.waitForSelector('dialog[open]')
        assert((await page.locator('#detail p').first().innerText()).length>20)
        if((await card.innerText()).includes(title)){
          assert.equal(await page.locator('#detail svg').count(),1)
          assert((await page.locator('#detail').innerText()).includes(lang==='de'?'In Entwicklung':'In development'))
          assert(await page.locator('dialog').evaluate(el=>el.scrollWidth<=el.clientWidth))
          await page.locator('#detail p').last().scrollIntoViewIfNeeded()
        }
        if(!previous && (await card.innerText()).includes('Nextcloud')){
          assert(await page.locator('#detail img').evaluate(async img=>{await img.decode();return img.naturalWidth>0}))
          assert((await page.locator('#detail').innerText()).includes('SQLite'))
          const sample=await browser.newPage(options)
          try {
            const response=await sample.goto(await page.locator('#detail a').evaluate(a=>a.href))
            assert.equal(response.status(),200)
            assert.equal(await sample.locator('html').getAttribute('lang'),lang)
            assert(await sample.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
            for(const view of ['restore','monitor']){
              const element=sample.locator('#'+view)
              assert((await element.innerText()).includes('SIMULATION'))
              await element.screenshot({path:'screenshots/'+name+'-'+lang+'-'+view+'.png'})
            }
            console.log('CHECK',name,lang,'Nextcloud + 2 Laboransichten OK')
          } finally {await sample.close()}
        }
        await page.keyboard.press('Escape')
      }
      for(const i of [1,2,3,0]){
        const button=page.locator('#filters button').nth(i)
        await button.click()
        assert.equal(await button.getAttribute('aria-pressed'),'true')
        assert.equal(await cards.count(),[total,1,total-3,2][i])
        if(!previous) assert.equal(await cards.filter({hasText:'Nextcloud'}).count(),(i===2 || i===0)?1:0)
        if(i===2 || i===0){
          const filter=i===2?'IT':lang==='de'?'Alle':'All'
          assert.equal((await button.innerText()).trim(),filter)
          assert.equal(await project.count(),1)
          await project.scrollIntoViewIfNeeded()
          assert(await project.isVisible())
          await project.click()
          assert.equal(await page.locator('#detail h3').first().innerText(),title)
          await page.keyboard.press('Escape')
          await project.screenshot({path:'screenshots/'+name+'-'+lang+'-'+filter+'.png'})
          console.log('CHECK',name,lang,filter,await cards.count(),title,'sichtbar und geöffnet')
        } else assert.equal(await project.count(),0)
      }
      await page.click('#theme')
      assert.equal(await page.evaluate(()=>document.documentElement.classList.contains('dark')),lang==='de')
      await page.click('#lang')
    }
    await page.reload()
    await page.waitForSelector('.card')
    assert.equal(await cards.count(),total)
    assert.equal(await project.count(),1)
    assert.deepEqual(errors,[])
    assert.deepEqual(mismatches,[])
    console.log('CHECK',name,'Reload OK, keine JS-Fehler')
  } finally {await page.close()}
}

async function main(){
  const failures=[]
  const urls=staged?[live, process.env.PREVIEW]:[live]
  for(const url of urls){
    try{await compare(url)}catch(e){console.error(e);failures.push(url)}
    const desktop={viewport:{width:1440,height:900}}
    for(const [engine,profiles,launch] of [
      [chromium,{Desktop:desktop,Smartphone:devices['Pixel 7']},{}],
      [chromium,{Chrome:desktop},{channel:'chrome'}],
      [firefox,{Firefox:desktop},{}],
      [webkit,{WebKit:desktop,iPhone:devices['iPhone 13'],Tablet:devices['iPad (gen 7)']},{}]
    ]){
      let browser
      try{browser=await engine.launch(launch)}
      catch(e){console.error(e);failures.push(...Object.keys(profiles));continue}
      try{
        for(const [profile,options] of Object.entries(profiles)){
          const name=(url===live?'Live-':'Preview-')+profile
          try{await check(browser,url,name,options)}
          catch(e){console.error(name,e);failures.push(name)}
        }
      } finally {await browser.close()}
    }
  }
  assert.deepEqual(failures,[])
}
main().catch(e=>{console.error(e);process.exitCode=1})
