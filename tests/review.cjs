// Start Vite on port 5187 before running this review. Set TWILIGHT_PREVIEW to test the hosted demo SDK.
const {chromium}=require('playwright-core');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const manifest=JSON.parse(fs.readFileSync('twilight-bundle.json','utf8'));
(async()=>{
 const vite=await import('vite');
 const server=await vite.createServer({server:{host:'127.0.0.1',port:0}});
 await server.listen();
 const origin='http://127.0.0.1:'+server.httpServer.address().port;
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
 const dir='reviews';fs.mkdirSync(dir,{recursive:true});
 const existing=manifest.components[0].fields.find(f=>f.id==='items').value;
 for(const component of manifest.components.slice(1).filter(c=>!process.argv[2]||c.name===process.argv[2])){
 const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route(/^https:\/\/(cdn\.files\.salla\.network|skytheme-demo\.myshopify\.com)\//,async route=>{const i=existing.findIndex(x=>x.image===route.request().url());const file=path.join(os.tmpdir(),'twilight-photo-'+i+'.png');if(i>=0&&fs.existsSync(file))await route.fulfill({path:file});else await route.continue()});
 if(process.env.TWILIGHT_PREVIEW){
 await page.goto(origin+'/node_modules/.salla-temp/preview.html');
 await page.waitForFunction(()=>window.Salla?.bundles?.components?.size===7);
 await page.evaluate(name=>{document.body.replaceChildren();const main=document.createElement('main');document.body.append(main);const host=document.createElement('salla-custom-component');host.setAttribute('component-name',name);main.append(host);window.section=main.firstElementChild},component.name);
 }else await page.goto(origin+'/tests/preview.html?name='+component.name);
 await page.waitForFunction(()=>window.section?.shadowRoot);
 if(process.env.TWILIGHT_PREVIEW && component.name==='occasion-edit')await page.locator('main salla-product-card').first().waitFor();
 for(const {value:layout} of component.fields.find(f=>f.id==='layout').options){
 for(const [lang,dir] of [['en','ltr'],['ar','rtl']]){
 for(const width of [320,390,768,1024,1280,1440,1920]){
 await page.setViewportSize({width,height:900});
 await page.evaluate(async({layout,lang,dir})=>{document.documentElement.lang=lang;document.documentElement.dir=dir;window.section.config={layout};await window.section.updateComplete;await new Promise(requestAnimationFrame)}, {layout,lang,dir});
 const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
 if(overflow)throw Error(component.name+' overflow '+[layout,lang,width]);
 if((width===390&&lang==='ar')||(width===1440&&lang==='en')){
 await page.evaluate(async()=>{await Promise.all([...window.section.shadowRoot.querySelectorAll('img')].map(i=>i.decode()))});
 await page.locator('main').screenshot({path:'reviews/'+component.name+'-'+layout+'-'+lang+'-'+width+'.png'});
 }
 }}}
 if(errors.length)throw Error(errors.join('\n'));await page.close();console.log(component.name+' passed both directions at all seven widths');
 }
 }finally{await browser.close();await server.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

