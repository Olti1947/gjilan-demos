// The demo list in index.html is encrypted with the PIN. To change it:
//   PIN=...... node list.mjs unlock   -> writes list.html (never commit it)
//   edit list.html, then
//   PIN=...... node list.mjs lock     -> puts it back into index.html
import {readFileSync as r,writeFileSync as w} from 'node:fs';
const {subtle}=crypto,pin=process.env.PIN,N=1000000;
if(!/^\d{6}$/.test(pin||''))throw Error('Set PIN to the 6 digits.');
const b=x=>Buffer.from(x).toString('base64'),u=x=>Buffer.from(x,'base64');
const key=async s=>subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:s,iterations:N},await subtle.importKey('raw',Buffer.from(pin),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
const page=r('index.html','utf8'),re=/(<script id="data" type="text\/plain">)([^<]*)/;
if(process.argv[2]==='unlock'){const[s,i,d]=page.match(re)[2].split('.').map(u);w('list.html',Buffer.from(await subtle.decrypt({name:'AES-GCM',iv:i},await key(s),d)))}
else if(process.argv[2]==='lock'){const s=crypto.getRandomValues(new Uint8Array(16)),i=crypto.getRandomValues(new Uint8Array(12)),d=await subtle.encrypt({name:'AES-GCM',iv:i},await key(s),r('list.html'));w('index.html',page.replace(re,(_,a)=>a+[s,i,d].map(b).join('.')))}
else throw Error('Use: unlock or lock');
