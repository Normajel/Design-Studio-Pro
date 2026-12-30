import { useEffect, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { type Document, type Node } from '../domain/document';
import { safeHref, styleOf, tags } from '../domain/markup';
const frameHtml='<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>*,*::before,*::after{box-sizing:border-box}body{margin:0;font:16px Arial,sans-serif;color:#18243b;background:white}h1,h2,h3,p{margin:0}a{color:#2458b8}button,input{font:inherit}img{max-width:100%;height:auto}section,main,header,footer,div{min-width:0}table{border-collapse:collapse;width:100%}td,th{border:1px solid #d6dce5;padding:8px;text-align:left}input{display:block;padding:8px;border:1px solid #aab3c2;border-radius:4px}button{cursor:pointer} [data-selected="true"]{outline:2px solid #477bff!important;outline-offset:-2px} [data-editing="true"]:hover{outline:1px dashed #87a8fb;outline-offset:-1px} :focus-visible{outline:2px solid #2458b8}</style></head><body><div id="canvas"></div></body></html>';
export function Canvas({doc,selected,onSelect,device,preview}:{doc:Document;selected:string;onSelect:(id:string)=>void;device:string;preview:boolean}){
  const [mount,setMount]=useState<HTMLElement|null>(null);
  useEffect(()=>{
    if(!mount)return;
    const frameDoc=mount.ownerDocument;
    const click=(e:Event)=>{
      const target=e.target as Element|null;
      const element=target?.closest('[data-node]');
      if(!preview&&element){e.preventDefault();e.stopPropagation();onSelect(element.getAttribute('data-node')!);}
    };
    const submit=(e:Event)=>e.preventDefault();
    frameDoc.addEventListener('click',click,true);frameDoc.addEventListener('submit',submit,true);
    return()=>{frameDoc.removeEventListener('click',click,true);frameDoc.removeEventListener('submit',submit,true);};
  },[mount,preview,onSelect]);
  function render(n:Node):React.ReactNode{
    if(n.hidden)return null;
    const attrs={id:n.id,'data-node':n.id,'data-selected':!preview&&n.id===selected?'true':undefined,'data-editing':!preview?'true':undefined,
      style:{...(n.id===doc.root.id?{fontFamily:doc.tokens.font,color:doc.tokens.primary}:{}),...styleOf(n.style)} as CSSProperties,
      onSubmit:(e:React.FormEvent)=>{e.preventDefault();}};
    const kids=n.children.map(c=><NodeView key={c.id} node={c}/>);
    function NodeView({node}:{node:Node}){return <>{render(node)}</>;}
    if(n.type in tags){const Tag=tags[n.type as keyof typeof tags];return <Tag {...attrs}>{kids}</Tag>;}
    switch(n.type){
      case 'heading':{const Tag=('h'+Math.max(1,Math.min(6,n.level||2))) as 'h1';return <Tag {...attrs}>{n.text}</Tag>;}
      case 'text':return <p {...attrs}>{n.text}</p>;
      case 'link':return <a {...attrs} href={safeHref(n.href)}>{n.text}</a>;
      case 'button':return <button {...attrs} type="button">{n.text}</button>;
      case 'image':{const asset=doc.assets.find(a=>a.id===n.assetId);return asset?<img {...attrs} src={asset.data} alt={n.alt||''}/>:<div {...attrs} style={{...attrs.style,background:'#edf1f7',padding:24}}>Selecciona una imagen</div>;}
      case 'form':return <form {...attrs}>{kids}</form>;
      case 'field':return <div {...attrs}><label htmlFor={'input-'+n.id}>{n.text}</label><input id={'input-'+n.id} type={n.fieldType||'text'} required={n.required}/></div>;
      case 'table':return <table {...attrs}><tbody>{kids}</tbody></table>;
      case 'row':return <tr {...attrs}>{kids}</tr>;
      case 'cell':return n.headerCell?<th {...attrs} scope="col">{n.text}</th>:<td {...attrs}>{n.text}</td>;
      default:return null;
    }
  }
  return <div className="canvas-frame" style={{width:device==='mobile'?375:device==='tablet'?768:'100%'}}>
    <iframe title="Lienzo de página" sandbox="allow-same-origin" srcDoc={frameHtml} onLoad={e=>setMount(e.currentTarget.contentDocument?.getElementById('canvas')||null)}/>
    {mount&&createPortal(render(doc.root),mount)}
  </div>;
}
