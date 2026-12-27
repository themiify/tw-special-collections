import {PropertyValues} from 'lit';
import {state} from 'lit/decorators.js';
import {bounded,EditorialSection} from './section';
export abstract class SelectionSection extends EditorialSection{
 @state() protected active=0;
 protected willUpdate(changes:PropertyValues){super.willUpdate(changes);if(changes.has('config')){const old=changes.get('config');if(!old||old.initial!==this.config?.initial||old.items!==this.config?.items){this.active=Math.trunc(bounded(this.settings.initial,1,Math.max(1,this.rows.length),1))-1}}}
 protected choose(index:number){this.active=index}
}
