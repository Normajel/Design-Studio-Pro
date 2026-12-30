import { validateDocument, type Document } from '../domain/document';
const open=()=>new Promise<IDBDatabase>((resolve,reject)=>{
  const r=indexedDB.open('design-studio-pro',1);
  r.onupgradeneeded=()=>r.result.createObjectStore('projects');
  r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);
});
export async function load():Promise<Document|undefined>{
  const db=await open();
  return new Promise((resolve,reject)=>{
    const tx=db.transaction('projects','readonly'),r=tx.objectStore('projects').get('current');
    r.onsuccess=()=>resolve(validateDocument(r.result)?r.result:undefined);
    r.onerror=()=>reject(r.error);tx.oncomplete=()=>db.close();
  });
}
export async function save(doc:Document):Promise<void>{
  const db=await open();
  return new Promise((resolve,reject)=>{
    const tx=db.transaction('projects','readwrite');tx.objectStore('projects').put(doc,'current');
    tx.oncomplete=()=>{db.close();resolve();};tx.onerror=()=>{db.close();reject(tx.error);};tx.onabort=()=>reject(tx.error);
  });
}
export function download(name:string,content:string,type:string){
  const url=URL.createObjectURL(new Blob([content],{type}));const a=document.createElement('a');
  a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
