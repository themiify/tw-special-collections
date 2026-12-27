// @vitest-environment jsdom
import {beforeAll,beforeEach,it,expect,vi} from 'vitest';
import manifest from '../twilight-bundle.json';
import {LitElement} from 'lit';
type Data=Record<string,any>;
type Section=LitElement & {config:Data};
const components:Data[]=manifest.components.slice(1);
beforeAll(()=>{Object.assign(HTMLElement,{registerSallaComponent(this:CustomElementConstructor,tag:string){if(!customElements.get(tag))customElements.define(tag,this)}});
 vi.stubGlobal('matchMedia',()=>({matches:false,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){}}));
 vi.spyOn(HTMLMediaElement.prototype,'play').mockResolvedValue(undefined);
 vi.spyOn(HTMLMediaElement.prototype,'pause').mockImplementation(()=>{});
});
beforeEach(()=>{document.body.replaceChildren();document.documentElement.lang='en'});
function alternative(f:Data){if(f.format==='dropdown-list')return f.source==='Manual'?f.options[1].value:[{value:42}];switch(f.type){case 'collection':return [];case 'boolean':return !f.value;case 'number':return f.id==='initial'?2:Number(f.value??1)+1;default:return f.format==='color'?'#664422':f.format==='url'||f.format==='image'?'/custom.jpg':'Edited text'}}
function prepare(name:string,fields:Data[],id:string,nested:boolean):Data{
 const cfg:Data=Object.fromEntries(fields.map(f=>[f.id,structuredClone(f.value??f.selected?.[0]?.value)]));
 cfg.link='/destination';cfg.cta='Read';cfg.product=[{value:7}];
 if(cfg.items?.length){Object.assign(cfg.items[0],{link:'/destination',cta:'Read',product:[{value:7}]})}
 if(name==='fit-and-measure'&&id==='initial')cfg.layout='selector';
 if(name==='material-notes'&&['initial','detail','caption'].includes(id))cfg.layout='chapters';
 if(name==='in-motion'&&['desktop','gap','pagination','arrows'].includes(id))cfg.layout='gallery';
 if(name==='occasion-edit'&&nested){if(id==='category')cfg.items[0].source='categories';if(id==='product')cfg.items[0].source='selected'}
 return cfg;
}
async function snapshot(el:Section,config:Data,id:string){
 el.setAttribute('config',JSON.stringify(config));await el.updateComplete;
 if(['clip','muted','captions'].includes(id)){el.shadowRoot!.querySelector<HTMLButtonElement>('.frame button')!.click();await el.updateComplete}
 const swiper=(el.shadowRoot!.querySelector('.swiper') as any)?.swiper;
 const dom=el.shadowRoot!.innerHTML.replace(/swiper-wrapper-[a-f0-9]+/gi,'wrapper');
 return JSON.stringify([dom,el.innerHTML,el.shadowRoot!.querySelector('video')?.muted,swiper?.params.spaceBetween,swiper?.params.breakpoints?.[1025]?.slidesPerView]);
}
for(const component of components){
 const top:Data[]=component.fields;
 for(const [nested,fields] of [[false,top],[true,top.find(f=>f.id==='items')?.fields??[]]] as [boolean,Data[]][]){
 for(const f of fields){it(component.name+' '+(nested?'items.':'')+f.id+' reaches the rendered component',async()=>{
  await import('../src/components/'+component.name+'/index.ts');const el=document.createElement('salla-'+component.name) as Section;const baseline=prepare(component.name,top,f.id,nested);const changed=structuredClone(baseline);const obj=nested?changed.items[0]:changed;obj[f.id]=alternative(f);
  // Source pickers are exercised with actual serialized selector shapes.
  if(f.id==='show_product'||f.id==='products'){baseline.product=[{value:7}];if(baseline.items)baseline.items[0].product=[{value:7}]}
  document.body.append(el);const before=await snapshot(el,baseline,f.id);const after=await snapshot(el,changed,f.id);expect(after).not.toBe(before);
 })}}
}
