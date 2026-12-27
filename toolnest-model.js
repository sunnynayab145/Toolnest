// Runs in an isolated browser worker. Only public model files are fetched.
import {CreateMLCEngine} from './ai-runtime/webllm.js';
let model;
self.onmessage=async({data})=>{
 try{
  if(data.type==='load'){
   const adapter=await navigator.gpu?.requestAdapter();
   if(!adapter){postMessage({type:'unsupported'});return}
   const id=adapter.features.has('shader-f16')?'Qwen3-1.7B-q4f16_1-MLC':'Qwen3-1.7B-q4f32_1-MLC';
   model=await CreateMLCEngine(id,{initProgressCallback:({progress})=>postMessage({type:'loading',progress})});
   postMessage({type:'ready'});return;
  }
  const r=await model.chat.completions.create({
   messages:[{role:'system',content:data.system},{role:'user',content:data.text}],
   temperature:0.3,max_tokens:data.limit,extra_body:{enable_thinking:false}
  });
  const answer=r.choices[0].message.content?.replace(/<think>[\s\S]*?<\/think>/g,'').trim();
  if(!answer||answer.includes('<think>'))throw Error();
  postMessage({type:'answer',answer});
 }catch{postMessage({type:'failed'})}
};
