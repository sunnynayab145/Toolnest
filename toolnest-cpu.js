// Wllama's path resolver uses document.baseURI even inside a dedicated worker.
import {Wllama} from './ai-runtime/wllama.js';
self.document={baseURI:self.location.href};
const url='https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF/resolve/main/qwen2.5-0.5b-instruct-q4_k_m.gguf';
const checksum='74a4da8c9fdbcd15bd1f6d01d621410d31c6fc00986f5eb687824e7b93d7a9db';
let model;
async function weights(file){
 const cache=await self.caches?.open('tn-qwen-2.5-cpu-v1').catch(()=>null);
 const cached=!file&&await cache?.match(url);
 if(cached)return cached.blob();
 if(!file){
  const response=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer'});
  if(!response.ok||!response.body)throw Error();
  const size=Number(response.headers.get('Content-Length'))||491000000;
  let n=0,percent=0;
  const stream=response.body.pipeThrough(new TransformStream({transform(bytes,controller){
   n+=bytes.length;if(n>510000000)throw Error();
   controller.enqueue(bytes);
   const p=Math.floor(95*n/size);
   if(p!==percent){percent=p;postMessage({type:'loading',progress:p/100})}
  }}));
  file=await new Response(stream).blob();
 }
 if(file.size>510000000||file.size<480000000)throw Error();
 const digest=await crypto.subtle.digest('SHA-256',await file.arrayBuffer());
 if(Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('')!==checksum)throw Error();
 await cache?.put(url,new Response(file)).catch(()=>{});
 return file;
}
self.onmessage=async({data})=>{
 try{
  if(data.type==='load'){
   const blob=await weights(data.file);
   postMessage({type:'loading',progress:.98});
   model=new Wllama({'single-thread/wllama.wasm':'/ai-runtime/wllama.wasm'},{suppressNativeLog:true});
   await model.loadModel([blob],{n_ctx:3072,n_threads:1,n_batch:128});
   postMessage({type:'ready'});return;
  }
  const safe=s=>s.replaceAll('<|','').replaceAll('|>','');
  const prompt='<|im_start|>system\n'+safe(data.system.replace(' /no_think',''))+'<|im_end|>\n<|im_start|>user\n'+safe(data.text)+'<|im_end|>\n<|im_start|>assistant\n';
  let written=0;
  const answer=(await model.createCompletion(prompt,{
   onNewToken:(_id,_piece,current)=>{
    if(current.length>0&&(!written||current.length-written>=8)){
     written=current.length;postMessage({type:'progress',written});
    }
   },
   nPredict:Math.min(data.limit,560),sampling:{temp:0.25,top_p:0.9}})).split('<|')[0].trim();
  if(!answer)throw Error();
  postMessage({type:'answer',answer});
 }catch{postMessage({type:'failed'})}
};
