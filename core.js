/* Local data utilities shared by the extension pages and service worker. */
(function(root){
 const PREFIX='note:'; const SETTINGS='settings';
 const defaults={name:'Alok Note',theme:'system',accent:'#2563EB'};
 const str=(v)=>typeof v==='string'?v:'';
 const safeUrl=(v)=>{try {const u=new URL(v);return ['http:','https:'].includes(u.protocol)?u.href:'';}catch{return '';}};
 const date=(v,fallback)=>typeof v==='string'&&Number.isFinite(Date.parse(v))?new Date(v).toISOString():fallback;
 const id=()=>crypto.randomUUID();
 const validId=(v)=>typeof v==='string'&&/^[a-zA-Z0-9_-]{1,100}$/.test(v);
 function normalize(v={}){const now=new Date().toISOString();return {id:validId(v.id)?v.id:id(),title:str(v.title).trim()||'Untitled note',text:str(v.text),folder:str(v.folder).trim()||'General',tags:[...new Set((Array.isArray(v.tags)?v.tags:str(v.tags).split(',')).filter(t=>typeof t==='string').map(t=>t.trim()).filter(Boolean))],source:safeUrl(v.source),pinned:v.pinned===true,created:date(v.created,now),updated:date(v.updated,now)};}
 function settings(v={}){if(v.name==='Regent Notes')v={...v,name:defaults.name,accent:String(v.accent).toLowerCase()==='#861326'?defaults.accent:v.accent};return {name:str(v.name).trim().slice(0,80)||defaults.name,theme:['light','dark','system'].includes(v.theme)?v.theme:'system',accent:/^#[0-9a-fA-F]{6}$/.test(v.accent)?v.accent:defaults.accent};}
 async function all(){const data=await chrome.storage.local.get(null);return {notes:Object.entries(data).filter(([k,v])=>k.startsWith(PREFIX)&&v&&typeof v==='object').map(([k,v])=>normalize({...v,id:k.slice(PREFIX.length)})),settings:settings(data[SETTINGS])};}
 async function save(note){const n=normalize({...note,updated:new Date().toISOString()});await chrome.storage.local.set({[PREFIX+n.id]:n});return n;}
 async function remove(noteId){await chrome.storage.local.remove(PREFIX+noteId);}
 async function saveSettings(v){const s=settings(v);await chrome.storage.local.set({[SETTINGS]:s});return s;}
 function filter(notes,q,folder,pins,sort){const words=q.toLowerCase().trim().split(/\s+/).filter(Boolean);const result=notes.filter(n=>(!folder||n.folder===folder)&&(!pins||n.pinned)&&words.every(w=>[n.title,n.text,n.folder,n.tags.join(' '),n.source].join(' ').toLowerCase().includes(w)));return result.sort((a,b)=>Number(b.pinned)-Number(a.pinned)||(sort==='title'?a.title.localeCompare(b.title):sort==='oldest'?a.created.localeCompare(b.created):b.updated.localeCompare(a.updated)));}
 async function backup(){const d=await all();return {format:'alok-note',version:1,exportedAt:new Date().toISOString(),...d};}
 function parse(raw){const b=JSON.parse(raw);if(!b||!['regent-notes','alok-note'].includes(b.format)||b.version!==1||!Array.isArray(b.notes)||!b.notes.every(n=>n&&typeof n==='object'&&!Array.isArray(n)&&typeof n.text==='string'))throw new Error('Not a valid Alok Note backup.');const notes=b.notes.map(normalize);if(new Set(notes.map(n=>n.id)).size!==notes.length)throw new Error('Duplicate note IDs in backup.');return {notes,settings:settings(b.settings||{})};}
 async function restore(b,mode){if(!['merge','replace'].includes(mode))throw new Error('Invalid restore mode');const current=await all();const existing=new Set(current.notes.map(n=>n.id));const changes={};for(const n of b.notes){if(mode==='replace'||!existing.has(n.id))changes[PREFIX+n.id]=n;}if(mode==='replace')changes[SETTINGS]=b.settings;await chrome.storage.local.set(changes);if(mode==='replace'){const incoming=new Set(b.notes.map(n=>n.id));await chrome.storage.local.remove(current.notes.filter(n=>!incoming.has(n.id)).map(n=>PREFIX+n.id));}return Object.keys(changes).filter(k=>k.startsWith(PREFIX)).length;}
 root.Notes={normalize,settings,all,save,remove,saveSettings,filter,backup,parse,restore,safeUrl};
})(globalThis);
