# nuxt-theme-blog

A cat-themed static/SSR blog theme built with **Nuxt 4**, **Nuxt Content v3**, and **Tailwind CSS v4**.

Live demo: [meowoo.com](https://meowoo.com)

## Features

- **Cat-themed responsive layout**: unified cat-ear and curved forehead shell (`CatShell`) with seamless top-to-bottom gradient, interactive `> ω <` home page aligned pixel-for-pixel with the blog list mouth, and subtle paw accents.
- **Terminal-style tag filter**: retro scanline terminal (`Face`) supporting single tags, multi-segment tags (e.g. `ci/cd` -> `/blog/tags/ci/cd`), and comma-separated query filtering (`/blog?tags=linux,pxe`).
- **Focused reading experience**: Shiki syntax highlighting (`github-light`), sticky desktop / collapsible mobile Table of Contents (`Toc`) with active section tracking, responsive tables/images, and newer/older post navigation (`Switch`).
- **Predictable content utilities**: UTC-safe loose date parsing (`YYYY-M-D HH:mm:ss`), draft filtering, canonical non-trailing-slash redirects (so relative `./image.png` links work reliably), and unit tests via `node:test`.
- **Accessibility**: semantic landmarks, keyboard focus indicators, and `prefers-reduced-motion` support.

## Tech Stack

- [Nuxt 4](https://nuxt.com/) + Vue 3 + TypeScript
- [@nuxt/content v3](https://content.nuxt.com/) (`node:sqlite` typed collections + Shiki highlighting)
- [Tailwind CSS v4](https://tailwindcss.com/) + `@tailwindcss/typography`

## Requirements

- **Node.js >= 22.22** (uses built-in `node:sqlite`)
- **Yarn**

```bash
yarn install
```

## Writing Content

Markdown posts live under `content/blog/`, and static assets (post images, `favicon.ico`) live under `public/`. Both `content/blog/*` and `public/*` are git-ignored by default so your blog content can stay in a separate private repository.

Place article images under the matching `public/blog/<category>/` folder to reference them with relative paths (e.g. `content/blog/linux/post.md` can link `./cover.jpg` stored at `public/blog/linux/cover.jpg`).

### Frontmatter

Defined in `content.config.ts`:

```markdown
---
title: Hello World
date: 2026-12-27 12:00:00
description: A short summary shown in the article list and meta tags.
tags:
  - linux
  - ci/cd
lang: en
draft: false
---

## Introduction

Write your article here.
```

- `date`: accepts ISO strings or loose formats like `2020-2-27 23:55:01`.
- `tags`: string or string array; multi-segment tags containing `/` are supported.
- `draft`: set `true` to hide a post from listings, tags, prev/next navigation, and direct routes.

## Configuration

- **Site metadata**: edit `app/app.config.ts` (`title`, `brand`, `description`, `terminalHost`, `author`, `githubUrl`, `repoUrl`, `copyright`, `siteName`, `locale`).
- **Palette & typography**: edit theme tokens in `app/assets/css/main.css`.
- **Syntax highlighting & TOC**: edit `content.build.markdown` in `nuxt.config.ts`.

## Commands

```bash
# Development server (http://localhost:3000)
yarn dev

# Run unit tests
yarn test

# Typecheck
yarn typecheck

# Generate static site (.output/public)
yarn generate

# Build Node SSR server (.output/server/index.mjs)
yarn build

# Preview production build locally
yarn preview
```

## Static Deployment (Nginx)

When serving `.output/public` with Nginx, canonicalize trailing slashes and serve `$uri/index.html` directly so relative `./image.png` paths inside articles always resolve correctly:

```nginx
location ~ /\. {
    deny all;
}

rewrite ^/(.+)/$ /$1 permanent;

location ^~ /_nuxt/ {
    add_header Cache-Control "public, max-age=31536000, immutable";
    try_files $uri =404;
}

error_page 404 /404.html;
location = /404.html {
    internal;
}

location / {
    try_files $uri $uri/index.html =404;
}
```
