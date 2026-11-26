# Portfólio · Jader Moura

Site pessoal de Jader Moura Lattarulo, desenvolvedor full stack. Publicado em
[jader.orbiteksolutions.com.br](https://jader.orbiteksolutions.com.br).

## Stack

- Next.js 16 (App Router) com export estático (`output: "export"`)
- React 19 e TypeScript
- CSS próprio, sem framework
- `contato.php` para o formulário (o servidor de produção roda PHP)

## Estrutura

```
app/[lang]/        página única em /pt/ e /en/
app/globals.css    tema e layout
components/        bastidor da foto, projetos com filtro e vídeo, formulário
lib/content.ts     todo o conteúdo em português e inglês
public/            vídeos, foto, currículo, contato.php, .htaccess e redirecionamento da raiz
```

Para mudar textos, projetos, experiência ou stack, edite `lib/content.ts`.

## Rodar localmente

```bash
npm install
npm run dev          # http://localhost:3000/pt/
```

O formulário depende de PHP. Para testar o site completo:

```bash
npm run build
npm run preview      # http://localhost:8090/
```

`preview` usa `scripts/servidor-local.php`, que serve os vídeos em partes (Range),
como o Apache faz em produção. Sem ele o servidor embutido do PHP trava os vídeos.
Pare o `preview` antes de rodar outro build, senão o Windows bloqueia a pasta `out/`.


## Publicar

1. `npm run build`
2. Enviar o conteúdo de `out/` (incluindo `.htaccess`) para a pasta do subdomínio no cPanel.

A raiz (`/`) manda para `/pt/` ou `/en/` conforme o idioma do navegador.

## Créditos

Músicas dos vídeos de demonstração: ver `public/videos/CREDITOS.txt` (todas CC0).
