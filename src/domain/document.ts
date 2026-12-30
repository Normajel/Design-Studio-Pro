// Modelo portable y comandos puros del editor. El documento es la fuente de verdad.
export type NodeType = 'section'|'header'|'nav'|'main'|'article'|'aside'|'footer'|'container'|'heading'|'text'|'link'|'button'|'image'|'form'|'field'|'table'|'row'|'cell';
export type Style = {
  color?: string; background?: string; fontFamily?: string; fontSize?: number;
  padding?: number; gap?: number; display?: 'block'|'flex'|'grid'; direction?: 'row'|'column';
  align?: 'start'|'center'|'end'; columns?: number; radius?: number; width?: number;
};
export type Node = {
  id:string; type:NodeType; label:string; text?:string; level?:number; href?:string;
  assetId?:string; alt?:string; fieldType?:'text'|'email'|'tel'|'date'|'number'; required?:boolean;
  headerCell?:boolean; hidden?:boolean; locked?:boolean; style:Style; children:Node[];
};
export type Asset = {id:string; name:string; data:string};
export type Document = {schemaVersion:1; id:string; name:string; root:Node; assets:Asset[]; tokens:{primary:string; font:string}};
export const id = () => crypto.randomUUID();
export const containers: NodeType[] = ['section','header','nav','main','article','aside','footer','container','form','table','row'];
export const canContain = (parent:NodeType, child:NodeType) => {
  if (!containers.includes(parent)) return false;
  if (parent==='table') return child==='row';
  if (parent==='row') return child==='cell';
  if (child==='row'||child==='cell') return false;
  if (child==='main') return false;
  if (parent==='form') return child==='field'||child==='button'||child==='text'||child==='heading';
  return child!=='field';
};
export function makeNode(type:NodeType):Node {
  const labels:Record<NodeType,string>={section:'Sección',header:'Encabezado',nav:'Navegación',main:'Contenido principal',article:'Artículo',aside:'Complemento',footer:'Pie de página',container:'Contenedor',heading:'Título',text:'Texto',link:'Enlace',button:'Botón',image:'Imagen',form:'Formulario',field:'Campo',table:'Tabla',row:'Fila',cell:'Celda'};
  const n:Node={id:id(),type,label:labels[type],style:{},children:[]};
  if (['heading','text','link','button','field','cell'].includes(type)) n.text=labels[type];
  if(type==='heading') n.level=2;
  if(type==='field') n.fieldType='text';
  if(type==='link') n.href='#';
  if(type==='section'||type==='container') n.style={padding:24,gap:12,display:'flex',direction:'column'};
  if(type==='table') n.children=[true,false].map(header=>({...makeNode('row'),children:[1,2].map(i=>({...makeNode('cell'),text:header?'Columna '+i:'Dato '+i,headerCell:header}))}));
  if(type==='form') n.children=[makeNode('field'),{...makeNode('button'),text:'Enviar'}];
  return n;
}
export function initialDocument():Document {
  const logo={...makeNode('text'),label:'Marca',text:'Mi empresa',style:{fontSize:20,color:'#2458b8'}};
  const header={...makeNode('header'),style:{padding:20},children:[logo]};
  const hero={...makeNode('section'),label:'Presentación',style:{padding:32,gap:16,display:'flex' as const,direction:'column' as const,background:'#eef3ff'},children:[
    {...makeNode('heading'),text:'Bienvenidos',level:1,style:{fontSize:36}},
    {...makeNode('text'),text:'Construye tu página seleccionando y editando cada elemento.'},
    {...makeNode('link'),text:'Nuestros servicios',href:'#servicios',style:{color:'#2458b8'}}
  ]};
  const services={...makeNode('section'),id:'servicios',label:'Servicios',children:[{...makeNode('heading'),text:'Nuestros servicios'},{...makeNode('text'),text:'Agrega aquí tus servicios.'}]};
  return {schemaVersion:1,id:id(),name:'Mi sitio web',root:{...makeNode('main'),label:'Página',children:[header,hero,services]},assets:[],tokens:{primary:'#2458b8',font:'Arial'}};
}
export function findNode(root:Node, target:string):Node|undefined {
  if(root.id===target) return root;
  for(const c of root.children){const found=findNode(c,target); if(found)return found;}
}
export function parentOf(root:Node,target:string):Node|undefined {
  if(root.children.some(c=>c.id===target))return root;
  for(const c of root.children){const p=parentOf(c,target);if(p)return p;}
}
export type Command =
 | {kind:'update'; id:string; patch:Partial<Omit<Node,'id'|'type'|'children'>>}
 | {kind:'insert'; parent:string; node:Node; index?:number}
 | {kind:'remove'; id:string}
 | {kind:'move'; id:string; parent:string; index:number}
 | {kind:'asset'; asset:Asset; nodeId:string}
 | {kind:'tableColumn'; id:string}
 | {kind:'name'; name:string}
 | {kind:'tokens'; tokens:Document['tokens']};
export function apply(doc:Document, cmd:Command):Document {
  const next=structuredClone(doc);
  if(cmd.kind==='name'){next.name=cmd.name.trim().slice(0,100)||'Sin nombre';return next;}
  if(cmd.kind==='tokens'){next.tokens=cmd.tokens;return next;}
  if(cmd.kind==='tableColumn'){
    const table=findNode(next.root,cmd.id);
    if(!table||table.type!=='table'||table.locked||table.children.some(r=>r.locked||r.type!=='row'))throw Error('Tabla no editable.');
    table.children.forEach((r,i)=>r.children.push({...makeNode('cell'),text:i===0?'Nueva columna':'Dato',headerCell:i===0}));
  } else if(cmd.kind==='insert'){
    const p=findNode(next.root,cmd.parent);
    if(!p||p.locked||!canContain(p.type,cmd.node.type)||findNode(next.root,cmd.node.id))throw Error('Destino incompatible.');
    p.children.splice(cmd.index??p.children.length,0,structuredClone(cmd.node));
  } else if(cmd.kind==='remove'){
    const n=findNode(next.root,cmd.id),p=parentOf(next.root,cmd.id);
    if(!n||!p||n.locked||p.locked)throw Error('No se puede eliminar esta capa.');
    p.children=p.children.filter(c=>c.id!==cmd.id);
  } else if(cmd.kind==='move'){
    const n=findNode(next.root,cmd.id),p=parentOf(next.root,cmd.id),dest=findNode(next.root,cmd.parent);
    if(!n||!p||!dest||n.locked||p.locked||dest.locked||findNode(n,dest.id)||!canContain(dest.type,n.type))throw Error('Movimiento no permitido.');
    p.children=p.children.filter(c=>c.id!==n.id);dest.children.splice(Math.max(0,cmd.index),0,n);
  } else if(cmd.kind==='asset'){
    const n=findNode(next.root,cmd.nodeId);
    if(!n||n.type!=='image'||n.locked||!validAsset(cmd.asset))throw Error('Imagen no válida.');
    next.assets.push(cmd.asset);n.assetId=cmd.asset.id;
  } else {
    const n=findNode(next.root,cmd.id);
    if(!n||n.locked&&Object.keys(cmd.patch).some(k=>k!=='locked'))throw Error('Capa bloqueada.');
    Object.assign(n,cmd.patch);
  }
  return next;
}
export function validAsset(a:Asset):boolean {
  return /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(a.data)&&a.data.length<7_000_000;
}
export function validateDocument(value:unknown):value is Document {
  if(!value||typeof value!=='object')return false;
  const d=value as Document;
  if(d.schemaVersion!==1||typeof d.id!=='string'||typeof d.name!=='string'||!Array.isArray(d.assets)||!d.assets.every(a=>a&&typeof a.id==='string'&&typeof a.name==='string'&&typeof a.data==='string'&&validAsset(a))||!d.tokens||typeof d.tokens.primary!=='string'||typeof d.tokens.font!=='string')return false;
  const ids=new Set<string>();let count=0;
  const types:NodeType[]=['section','header','nav','main','article','aside','footer','container','heading','text','link','button','image','form','field','table','row','cell'];
  function check(n:Node,depth:number):boolean{
    if(!n||typeof n.id!=='string'||ids.has(n.id)||!types.includes(n.type)||typeof n.label!=='string'||!Array.isArray(n.children)||!n.style||typeof n.style!=='object'||depth>30||++count>3000)return false;
    ids.add(n.id);
    if(n.text!==undefined&&typeof n.text!=='string')return false;
    return n.children.every(c=>canContain(n.type,c.type)&&check(c,depth+1));
  }
  try{return check(d.root,0);}catch{return false;}
}
