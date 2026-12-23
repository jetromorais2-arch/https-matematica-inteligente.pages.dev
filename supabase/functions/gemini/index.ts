import { serve } from "https://deno.land/std@0.224.0/http/server.ts";

const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Content-Type":"application/json"};
serve(async req=>{
  if(req.method==='OPTIONS') return new Response('ok',{headers:cors});
  try {
    const auth=req.headers.get('Authorization');
    if(!auth?.startsWith('Bearer ')) return new Response(JSON.stringify({error:'Autenticação necessária'}),{status:401,headers:cors});
    const {prompt}=await req.json();
    if(typeof prompt!=='string'||prompt.length<10||prompt.length>12000) return new Response(JSON.stringify({error:'Solicitação inválida'}),{status:400,headers:cors});
    const key=Deno.env.get('GEMINI_API_KEY');
    if(!key) return new Response(JSON.stringify({error:'A função ainda não recebeu GEMINI_API_KEY'}),{status:503,headers:cors});
    const upstream=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(key)}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{temperature:.65,maxOutputTokens:2500}})});
    const data=await upstream.json();
    if(!upstream.ok) return new Response(JSON.stringify({error:'O provedor de IA recusou a solicitação'}),{status:502,headers:cors});
    const text=data?.candidates?.[0]?.content?.parts?.map((p:{text?:string})=>p.text||'').join('')||'';
    return new Response(JSON.stringify({text}),{headers:cors});
  } catch { return new Response(JSON.stringify({error:'Erro inesperado ao gerar material'}),{status:500,headers:cors}); }
});
