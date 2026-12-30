import { describe,it,expect } from 'vitest';
import { apply, canContain, findNode, initialDocument, makeNode, validateDocument } from '../src/domain/document';
import { exportHtml, safeHref, styleOf } from '../src/domain/markup';
describe('Documento y capas',()=>{
  it('crea un documento válido e independiente',()=>{
    const d=initialDocument();expect(validateDocument(d)).toBe(true);
    const next=apply(d,{kind:'name',name:'Otro'});expect(d.name).not.toBe(next.name);
  });
  it('inserta y elimina capas sin modificar el original',()=>{
    const d=initialDocument(),n=makeNode('text');
    const next=apply(d,{kind:'insert',parent:d.root.id,node:n});
    expect(findNode(next.root,n.id)).toBeDefined();expect(findNode(d.root,n.id)).toBeUndefined();
    expect(findNode(apply(next,{kind:'remove',id:n.id}).root,n.id)).toBeUndefined();
  });
  it('rechaza ciclos, raíz y padres incompatibles',()=>{
    const d=initialDocument(),s=d.root.children[1];
    expect(()=>apply(d,{kind:'move',id:s.id,parent:s.id,index:0})).toThrow();
    expect(()=>apply(d,{kind:'remove',id:d.root.id})).toThrow();
    expect(canContain('text','section')).toBe(false);
    expect(canContain('form','form')).toBe(false);
  });
  it('bloquea eliminación y modificación de capas bloqueadas',()=>{
    const d=initialDocument(),n=d.root.children[1];
    const locked=apply(d,{kind:'update',id:n.id,patch:{locked:true}});
    expect(()=>apply(locked,{kind:'remove',id:n.id})).toThrow();
    expect(()=>apply(locked,{kind:'update',id:n.id,patch:{label:'Otro'}})).toThrow();
  });
  it('rechaza IDs duplicados y estructuras inválidas',()=>{
    const d=initialDocument();d.root.children.push(d.root.children[0]);expect(validateDocument(d)).toBe(false);
    expect(validateDocument({schemaVersion:1})).toBe(false);
  });
});
describe('Exportación',()=>{
  it('escapa contenido y evita enlaces ejecutables',()=>{
    const d=initialDocument();d.name='<script>alert(1)</script>';
    expect(exportHtml(d)).not.toContain('<script>');expect(exportHtml(d)).toContain('&lt;script&gt;');
    expect(safeHref('javascript:alert(1)')).toBe('#');expect(safeHref('#servicios')).toBe('#servicios');
  });
  it('genera estilos acotados y HTML semántico',()=>{
    expect(styleOf({display:'grid',columns:3}).gridTemplateColumns).toContain('3');
    expect(styleOf({color:'url(javascript:bad)'}).color).toBeUndefined();
    const d=initialDocument();expect(exportHtml(d)).toContain('<main');
    const n=makeNode('table');d.root.children.push(n);expect(exportHtml(d)).toContain('<th');
  });
});
