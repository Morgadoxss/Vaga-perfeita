# Vaga Perfeita

Site de demonstração em português para quem procura emprego: analisar o
currículo, adaptar para cada vaga e acompanhar as candidaturas num só lugar.

Inspirado no fluxo de um site de vagas de referência, com nome, textos e
layout próprios. Não copia a marca nem os textos longos do site de referência.

## Arquivos

- `index.html` — página única: entrada, cadastro por e-mail, código e painel
- `style.css` — visual claro/escuro, duas colunas na entrada, responsivo
- `app.js` — fluxo de login, código, painel, analisador e adaptação (só no navegador)

## Como funciona

1. **Entrar:** tela inicial com “Entrar com LinkedIn” (placeholder nesta
   demonstração) e “Entrar com e-mail”.
2. **Criar conta:** informe nome e e-mail. Não há campo de senha.
3. **Código de 6 dígitos:** nesta versão de demonstração, **não há servidor**,
   então nenhum e-mail é enviado de verdade. O código gerado aparece na
   própria tela, para teste. Código errado mostra erro; código certo entra
   no painel.
4. **Painel:** saudação com o nome, nota do currículo (exemplo: 89 de 100,
   +25 após adaptar, antes 64), vaga em destaque, lista de 5 vagas de
   exemplo, analisador de currículo (cole o texto e receba nota e dicas) e
   adaptação para a vaga escolhida. Os dados ficam em `localStorage`, só no
   navegador de quem usa.

## Publicar no GitHub Pages (de graça)

O GitHub Pages só serve site estático — HTML, CSS e JavaScript — sem
servidor e sem banco de dados. Por isso este site funciona lá, e o login
por código é só uma demonstração.

1. Crie um repositório público no GitHub chamado **`vaga-perfeita`**.
2. Envie estes arquivos (`index.html`, `style.css`, `app.js`, `README.md`)
   para a branch `main`, na raiz do repositório.
3. No repositório, vá em **Settings → Pages**.
4. Em **Build and deployment → Source**, escolha **Deploy from a branch**,
   branch **`main`** e pasta **`/ (root)`**. Clique em **Save**.
5. Aguarde alguns minutos. O site fica em:

   `https://SEU-USUARIO.github.io/vaga-perfeita/`

   Troque `SEU-USUARIO` pelo seu nome de usuário no GitHub. Cada novo
   `push` para a `main` atualiza o site automaticamente.

## Para o login por e-mail de verdade

Para o código chegar por e-mail de verdade, é preciso ligar o site a um
serviço com servidor/autenticação, por exemplo **Supabase Auth** ou
**Firebase Authentication** (ambos têm plano gratuito). O GitHub Pages
sozinho não envia e-mail. Nesse caso, o código de 6 dígitos passaria a ser
enviado pelo serviço escolhido, e o trecho de demonstração em `app.js`
que mostra o código na tela seria substituído pela chamada a esse serviço.

## Testar localmente

Abra o arquivo `index.html` no navegador, ou sirva a pasta com um
servidor local, por exemplo:

```bash
cd vaga-perfeita
python3 -m http.server 8000
```

Depois abra `http://localhost:8000/` no navegador.
