# WebBloom — Portfólio

Site de portfólio responsivo feito com React + Vite.

## Requisitos
- Node.js LTS instalado
- Visual Studio Code

## Como executar
1. Extraia o arquivo ZIP.
2. Abra a pasta `webbloom` no VS Code.
3. Abra o terminal integrado: **Terminal > Novo Terminal**.
4. Instale as dependências:

   ```bash
   npm install
   ```

5. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

6. Abra no navegador o endereço exibido no terminal (normalmente `http://localhost:5173`).

## Antes de publicar: personalize seus contatos
Abra `src/App.jsx` e altere estas constantes no início do arquivo:

```js
const WHATSAPP = '5511999999999'
const INSTAGRAM = 'https://instagram.com/seuinstagram'
```

- WhatsApp: coloque código do país + DDD + número, somente dígitos. Exemplo fictício: `5511988887777`.
- Instagram: coloque a URL real do perfil.

Também atualize o e-mail `oi@webbloom.com.br` no link de e-mail e revise os textos e projetos.

## Criar versão para publicação
```bash
npm run build
```
A versão pronta ficará na pasta `dist`.

## Publicar gratuitamente na Vercel
1. Crie um repositório no GitHub e envie os arquivos do projeto.
2. Entre em https://vercel.com/ e conecte sua conta GitHub.
3. Importe o repositório.
4. Framework: Vite; Build command: `npm run build`; Output directory: `dist`.
5. Clique em Deploy.

## Observações
- BrilhaKids aparece como projeto autoral de portfólio.
- Aura Beauty e Casa do Grão são conceitos demonstrativos, não clientes reais.
- O formulário abre o WhatsApp com a mensagem preenchida; ele não armazena dados em banco.
- As fontes são carregadas do Google Fonts e os ícones usam `lucide-react`.
