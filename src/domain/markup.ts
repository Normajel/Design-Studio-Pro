import type { Document, Node, Style } from './document';
export function safeHref(value=''):string {
  if (/^#[a-zA-Z0-9_-]*$/.test(value)) return value;
  try {const u=new URL(value); return ['https:','mailto:','tel:'].includes(u.protocol)?value:'#';} catch{return '#';}
}
export function styleOf(s:Style):Record<string,string|number> {
  const out:Record<string,string|number>={};
  for(const k of ['color','background'] as const) if(s[k]&&/^#[0-9a-fA-F]{6}$/.test(s[k]!))out[k==='background'?'backgroundColor':k]=s[k]!;
  if(s.fontFamily&&['Arial','Georgia','Verdana','system-ui','Times New Roman'].includes(s.fontFamily))out.fontFamily=s.fontFamily;
  for(const k of ['fontSize','padding','gap','radius','width'] as const) if(typeof s[k]==='number'&&Number.isFinite(s[k]))out[k==='radius'?'borderRadius':k]=Math.max(0,Math.min(s[k]!,2000));
  if(s.display==='flex'||s.display==='grid'||s.display==='block')out.display=s.display;
  if(s.direction==='row'||s.direction==='column')out.flexDirection=s.direction;
  if(s.align&&['start','center','end'].includes(s.align))out.alignItems=s.align;
  if(s.display==='grid')out.gridTemplateColumns='repeat('+Math.max(1,Math.min(12,Math.floor(s.columns||2)))+', minmax(0, 1fr))';
  return out;
}
export const tags = {section:'section',header:'header',nav:'nav',main:'main',article:'article',aside:'aside',footer:'footer',container:'div'} as const;
const escape = (s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
export function exportHtml(d:Document):string {
  function render(n:Node):string {
    if(n.hidden)return '';
    const css=Object.entries({...styleOf(n.style),...(n.id===d.root.id&&['Arial','Georgia','Verdana','system-ui','Times New Roman'].includes(d.tokens.font)?{fontFamily:d.tokens.font}:{} )}).map(([k,v])=>k.replace(/[A-Z]/g,c=>'-'+c.toLowerCase())+':'+(typeof v==='number'?v+'px':v)).join(';');
    const attrs=' id="'+escape(n.id)+'"'+(css?' style="'+escape(css)+'"':'');
    const t=escape(n.text||'');const kids=n.children.map(render).join('');
    if(n.type in tags){const tag=tags[n.type as keyof typeof tags];return '<'+tag+attrs+'>'+kids+'</'+tag+'>';}
    switch(n.type){
      case 'heading': {const tag='h'+Math.max(1,Math.min(6,Math.floor(n.level||2)));return '<'+tag+attrs+'>'+t+'</'+tag+'>';}
      case 'text':return '<p'+attrs+'>'+t+'</p>';
      case 'link':return '<a'+attrs+' href="'+escape(safeHref(n.href))+'">'+t+'</a>';
      case 'button':return '<button'+attrs+' type="button">'+t+'</button>';
      case 'image':{const a=d.assets.find(a=>a.id===n.assetId);return a?'<img'+attrs+' src="'+escape(a.data)+'" alt="'+escape(n.alt||'')+'" style="max-width:100%" />':'';}
      case 'form':return '<form'+attrs+'>'+kids+'</form>';
      case 'field':return '<label for="'+escape(n.id)+'">'+t+'</label><input'+attrs+' name="'+escape(n.id)+'" type="'+escape(n.fieldType||'text')+'"'+(n.required?' required':'')+' />';
      case 'table':return '<table'+attrs+'><tbody>'+kids+'</tbody></table>';
      case 'row':return '<tr'+attrs+'>'+kids+'</tr>';
      case 'cell':{const tag=n.headerCell?'th':'td';return '<'+tag+attrs+(n.headerCell?' scope="col"':'')+'>'+t+'</'+tag+'>';}
      default:return '';
    }
  }
  return '<!doctype html>\n<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+escape(d.name)+'</title><style>*,*::before,*::after{box-sizing:border-box}body{margin:0;font-family:Arial,sans-serif}img{max-width:100%;height:auto}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:8px}section,main,header,footer,div{min-width:0}a:focus-visible,button:focus-visible,input:focus-visible{outline:2px solid #2458b8}</style></head><body>'+render(d.root)+'</body></html>';
}
