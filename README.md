# Matemática Inteligente

PWA estática, responsiva e acessível para professores. Funciona em modo local e pode sincronizar materiais com Supabase.

## Configuração do Supabase

1. Crie um projeto gratuito no Supabase.
2. Execute `supabase/schema.sql` no SQL Editor.
3. No aplicativo, abra Configurações e informe a URL do projeto e a chave **publishable/anon**. Nunca use uma service-role key no navegador.
4. Ative confirmação por e-mail em Authentication se desejar esse fluxo.

## IA opcional

Publique `supabase/functions/gemini` como uma Edge Function e defina o segredo `GEMINI_API_KEY` no ambiente da função. O segredo nunca vai para o navegador.

## Cloudflare Pages

Conecte este diretório a um repositório Git e use Cloudflare Pages com build command vazio e output directory `/`. O arquivo `_headers` adiciona cabeçalhos de segurança básicos.

## Verificação local

Sirva a pasta por um servidor HTTP local; abrir `index.html` diretamente pode bloquear módulos ES e o service worker.
