import { useEffect, useRef, useState } from 'react';
import { apply, canContain, containers, findNode, id, initialDocument, makeNode, parentOf, validAsset, validateDocument, type Command, type Document, type Node, type NodeType, type Style } from '../domain/document';
import { exportHtml } from '../domain/markup';
import { download, load, save } from '../infrastructure/storage';
import { Canvas } from './Canvas';
const catalog: [NodeType,string][]=[['section','Sección'],['container','Contenedor'],['header','Encabezado'],['article','Artículo'],['aside','Complemento'],['nav','Navegación'],['footer','Pie de página'],['heading','Título'],['text','Texto'],['link','Enlace'],['button','Botón'],['image','Imagen / logo / banner'],['form','Formulario'],['field','Campo'],['table','Tabla']];
const fonts=['Arial','Georgia','Verdana','system-ui','Times New Roman'];
export function App(){
  const [doc,setDoc]=useState<Document>(initialDocument);
  const [selected,select]=useState('');
  const [ready,setReady]=useState(false);
  const [past,setPast]=useState<Document[]>([]),[future,setFuture]=useState<Document[]>([]);
  const [device,setDevice]=useState('desktop'),[preview,setPreview]=useState(false);
  const [status,setStatus]=useState('Cargando proyecto…'),[error,setError]=useState('');
  const [tab,setTab]=useState('Contenido');
  const [addType,setAddType]=useState<NodeType>('section');
  const [placement,setPlacement]=useState('inside');
  const importRef=useRef<HTMLInputElement>(null),imageRef=useRef<HTMLInputElement>(null);
  useEffect(()=>{let live=true;load().then(d=>{if(live){if(d)setDoc(d);setReady(true);}}).catch(()=>{if(live){setError('No se pudo abrir el almacenamiento local.');setReady(true);}});return()=>{live=false;};},[]);
  useEffect(()=>{if(!ready)return;let live=true;setStatus('Guardando…');const timer=setTimeout(()=>{save(doc).then(()=>{if(live)setStatus('Guardado local');}).catch(()=>{if(live){setStatus('Sin guardar');setError('No se pudo guardar. Exporta una copia JSON.');}});},350);return()=>{live=false;clearTimeout(timer);};},[doc,ready]);
  const node=findNode(doc.root,selected)||doc.root;
  const parent=parentOf(doc.root,node.id);
  function run(cmd:Command){
    try{const next=apply(doc,cmd);if(!validateDocument(next))throw Error('La estructura resultante no es válida.');
      setPast(p=>[...p.slice(-49),doc]);setFuture([]);setDoc(next);setError('');
    }catch(e){setError(e instanceof Error?e.message:'Operación inválida.');}
  }
  function undo(){if(!past.length)return;setFuture(f=>[doc,...f]);setDoc(past[past.length-1]);setPast(p=>p.slice(0,-1));}
  function redo(){if(!future.length)return;setPast(p=>[...p,doc]);setDoc(future[0]);setFuture(f=>f.slice(1));}
  function update(patch:Partial<Node>){run({kind:'update',id:node.id,patch});}
  function style(patch:Partial<Style>){update({style:{...node.style,...patch}});}
  function insert(){
    const p=placement==='inside'?node:parent;
    if(!p||!canContain(p.type,addType)){setError('Selecciona un contenedor compatible o cambia la posición.');return;}
    const n=makeNode(addType);let index=p.children.length;
    if(placement!=='inside')index=p.children.findIndex(c=>c.id===node.id)+(placement==='after'?1:0);
    run({kind:'insert',parent:p.id,node:n,index});select(n.id);
  }
  function remove(){if(!parent)return;if(node.children.length&&!confirm('¿Eliminar esta capa y todas sus capas internas?'))return;
    run({kind:'remove',id:node.id});select(parent.id);}
  function duplicate(){
    if(!parent)return;
    function clone(n:Node):Node{return {...structuredClone(n),id:id(),locked:false,children:n.children.map(clone)};}
    const copy=clone(node);copy.label+=' copia';
    run({kind:'insert',parent:parent.id,node:copy,index:parent.children.findIndex(c=>c.id===node.id)+1});select(copy.id);
  }
  function move(delta:number){if(!parent)return;const i=parent.children.findIndex(c=>c.id===node.id)+delta;
    if(i>=0&&i<parent.children.length)run({kind:'move',id:node.id,parent:parent.id,index:i});}
  function layers(n:Node,depth=0):React.ReactNode{return <div key={n.id}>
    <button className={'layer '+(node.id===n.id?'active':'')} style={{paddingLeft:12+depth*15}} onClick={()=>{select(n.id);setPlacement(containers.includes(n.type)?'inside':'after');}}>
      <span>{containers.includes(n.type)?'▾':'·'}</span><span className="layer-name">{n.label}</span>{n.hidden&&'◌'}{n.locked&&' ▣'}
    </button>{n.children.map(c=>layers(c,depth+1))}</div>;}
  async function importFile(file?:File){
    if(!file)return;
    try{if(file.size>15_000_000)throw Error();const parsed:unknown=JSON.parse(await file.text());if(!validateDocument(parsed))throw Error();
      setPast(p=>[...p.slice(-49),doc]);setFuture([]);setDoc(parsed);select(parsed.root.id);setError('');
    }catch{setError('El archivo JSON no corresponde a un proyecto válido.');}
  }
  async function imageFile(file?:File){
    if(!file)return;
    if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>5_000_000){setError('Usa PNG, JPEG o WebP de hasta 5 MB.');return;}
    const reader=new FileReader();reader.onload=()=>{const asset={id:id(),name:file.name,data:String(reader.result)};
      if(validAsset(asset))run({kind:'asset',asset,nodeId:node.id});else setError('Imagen inválida.');};reader.readAsDataURL(file);
  }
  const field=(label:string,value:string,onChange:(s:string)=>void)=><label className="control">{label}<input value={value} onChange={e=>onChange(e.target.value)}/></label>;
  const number=(label:string,key:'fontSize'|'padding'|'gap'|'radius'|'width'|'columns',fallback:number)=><label className="control">{label}<input type="number" min={0} max={key==='columns'?12:2000} value={node.style[key]??fallback} onChange={e=>style({[key]:Math.max(0,Math.min(key==='columns'?12:2000,Number(e.target.value)))})}/></label>;
  const findings:string[]=[];
  function audit(n:Node){if(n.hidden)return;if(n.type==='image'&&!n.alt) findings.push(n.label+': falta texto alternativo o marcar como decorativa.');
    if(['button','link','field'].includes(n.type)&&!n.text?.trim())findings.push(n.label+': falta nombre accesible.');
    n.children.forEach(audit);}
  audit(doc.root);
  return <div className="app">
    <header className="top"><div className="brand"><span className="mark">D</span><div><strong>Design Studio Pro</strong><small>Editor de páginas</small></div></div>
      <div className="top-actions"><span className="status" role="status">{status}</span><button onClick={undo} disabled={!past.length}>↶ Deshacer</button><button onClick={redo} disabled={!future.length}>↷ Rehacer</button>
      <button onClick={()=>setPreview(!preview)}>{preview?'Volver a editar':'Vista previa'}</button>
      <button onClick={()=>download('proyecto.json',JSON.stringify(doc,null,2),'application/json')}>JSON</button>
      <button className="primary" onClick={()=>download('pagina.html',exportHtml(doc),'text/html')}>Exportar HTML</button></div>
    </header>
    {error&&<div className="error" role="alert">{error}<button onClick={()=>setError('')}>Cerrar</button></div>}
    <div className="workspace">
      <aside className="left"><h2>Proyecto</h2>{field('Nombre',doc.name,name=>run({kind:'name',name}))}
        <button onClick={()=>importRef.current?.click()}>Importar JSON</button><input hidden type="file" accept=".json,application/json" ref={importRef} onChange={e=>{void importFile(e.target.files?.[0]);e.target.value='';}}/>
        <details><summary>Identidad del sitio</summary>
          <label className="control">Color principal<input type="color" value={doc.tokens.primary} onChange={e=>run({kind:'tokens',tokens:{...doc.tokens,primary:e.target.value}})}/></label>
          <label className="control">Fuente general<select value={doc.tokens.font} onChange={e=>run({kind:'tokens',tokens:{...doc.tokens,font:e.target.value}})}>{fonts.map(f=><option key={f}>{f}</option>)}</select></label>
        </details>
        <hr/><h2>Capas</h2><div className="layers">{layers(doc.root)}</div>
        <hr/><h2>Añadir elemento</h2>
        <label className="control">Elemento<select value={addType} onChange={e=>setAddType(e.target.value as NodeType)}>{catalog.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>
        <label className="control">Ubicación<select value={placement} onChange={e=>setPlacement(e.target.value)}><option value="inside">Dentro de la capa</option><option value="before">Antes de la capa</option><option value="after">Después de la capa</option></select></label>
        <button className="primary full" onClick={insert}>＋ Añadir</button>
        <hr/><h2>Accesibilidad</h2><p className="muted">{findings.length?findings.join(' · '):'Sin alertas en las comprobaciones básicas.'}</p>
      </aside>
      <main className="stage"><div className="stagebar"><strong> lienzo </strong><div className="devices">{[['desktop','Escritorio'],['tablet','Tablet'],['mobile','Móvil']].map(([v,l])=><button key={v} className={device===v?'chosen':''} onClick={()=>setDevice(v)}>{l}</button>)}</div></div>
        <div className="stage-scroll"><Canvas doc={doc} selected={node.id} onSelect={select} device={device} preview={preview}/></div>
      </main>
      <aside className="right"><h2>Propiedades</h2><p className="muted">{node.label} · {node.type}</p>
        <div className="tabs">{['Contenido','Diseño','Capa'].map(t=><button className={tab===t?'chosen':''} onClick={()=>setTab(t)} key={t}>{t}</button>)}</div>
        {tab==='Contenido'&&<div className="panel">
          {field('Nombre de capa',node.label,label=>update({label}))}
          {['heading','text','link','button','field','cell'].includes(node.type)&&field('Texto visible',node.text||'',text=>update({text}))}
          {node.type==='heading'&&<label className="control">Nivel<select value={node.level||2} onChange={e=>update({level:Number(e.target.value)})}>{[1,2,3,4,5,6].map(n=><option key={n} value={n}>H{n}</option>)}</select></label>}
          {node.type==='link'&&field('Enlace (https o #id)',node.href||'',href=>update({href}))}
          {node.type==='image'&&<><button onClick={()=>imageRef.current?.click()}>Subir logo o imagen</button>
            <input hidden ref={imageRef} type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>{void imageFile(e.target.files?.[0]);e.target.value='';}}/>
            {field('Texto alternativo',node.alt||'',alt=>update({alt}))}
            <label className="check"><input type="checkbox" checked={node.alt===''&&node.alt!==undefined} onChange={e=>update({alt:e.target.checked?'':'Imagen'})}/> Imagen decorativa (alt vacío)</label>
            <select aria-label="Reutilizar imagen" value={node.assetId||''} onChange={e=>update({assetId:e.target.value})}><option value="">Biblioteca de imágenes</option>{doc.assets.map(a=><option key={a.id} value={a.id}>{a.name}</option>)}</select></>}
          {node.type==='field'&&<><label className="control">Tipo<select value={node.fieldType||'text'} onChange={e=>update({fieldType:e.target.value as Node['fieldType']})}>{['text','email','tel','date','number'].map(v=><option key={v}>{v}</option>)}</select></label>
            <label className="check"><input type="checkbox" checked={!!node.required} onChange={e=>update({required:e.target.checked})}/> Obligatorio</label></>}
          {node.type==='cell'&&<label className="check"><input type="checkbox" checked={!!node.headerCell} onChange={e=>update({headerCell:e.target.checked})}/> Encabezado</label>}
          {node.type==='table'&&<button onClick={()=>run({kind:'tableColumn',id:node.id})}>＋ Añadir columna</button>}
          {node.type==='table'&&<button onClick={()=>run({kind:'insert',parent:node.id,node:{...makeNode('row'),children:node.children[0]?.children.map(()=>makeNode('cell'))||[makeNode('cell')]}})}>＋ Añadir fila</button>}
          {node.type==='row'&&<button onClick={()=>run({kind:'insert',parent:node.id,node:makeNode('cell')})}>＋ Añadir celda</button>}
          {node.type==='form'&&<button onClick={()=>run({kind:'insert',parent:node.id,node:makeNode('field')})}>＋ Añadir campo</button>}
        </div>}
        {tab==='Diseño'&&<div className="panel">
          <label className="control">Color de texto<input type="color" value={node.style.color||'#18243b'} onChange={e=>style({color:e.target.value})}/></label>
          <label className="control">Fondo<input type="color" value={node.style.background||'#ffffff'} onChange={e=>style({background:e.target.value})}/></label>
          <label className="control">Tipografía<select value={node.style.fontFamily||'Arial'} onChange={e=>style({fontFamily:e.target.value})}>{fonts.map(f=><option key={f}>{f}</option>)}</select></label>
          {number('Tamaño de letra','fontSize',16)}{number('Espacio interior','padding',0)}{number('Separación','gap',12)}{number('Radio','radius',0)}{number('Ancho máximo en px','width',320)}
          <label className="control">Distribución<select value={node.style.display||'block'} onChange={e=>style({display:e.target.value as Style['display']})}><option value="block">Bloque</option><option value="flex">Flexbox</option><option value="grid">CSS Grid</option></select></label>
          {node.style.display==='flex'&&<label className="control">Dirección<select value={node.style.direction||'column'} onChange={e=>style({direction:e.target.value as Style['direction']})}><option value="column">Columna</option><option value="row">Fila</option></select></label>}
          {node.style.display==='grid'&&number('Columnas','columns',2)}
          <label className="control">Alineación<select value={node.style.align||'start'} onChange={e=>style({align:e.target.value as Style['align']})}><option value="start">Inicio</option><option value="center">Centro</option><option value="end">Final</option></select></label>
        </div>}
        {tab==='Capa'&&<div className="panel"><button onClick={()=>update({hidden:!node.hidden})}>{node.hidden?'Mostrar':'Ocultar'}</button>
          <button onClick={()=>update({locked:!node.locked})}>{node.locked?'Desbloquear':'Bloquear'}</button>
          <button disabled={!parent} onClick={duplicate}>Duplicar</button><button disabled={!parent} onClick={()=>move(-1)}>↑ Subir</button>
          <button disabled={!parent} onClick={()=>move(1)}>↓ Bajar</button><button className="danger" disabled={!parent||node.locked} onClick={remove}>Eliminar capa</button></div>}
      </aside>
    </div>
  </div>;
}
