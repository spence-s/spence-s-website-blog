# Spencer Snyder's Blog

A server-rendered Kosmic blog with Tailwind CSS and file-backed Markdown posts.

## Development

```sh
npm install
npm run dev
```

## Writing a post

Add a Markdown file to `content/posts`. Its filename becomes its URL slug.

```md
---
title: Post title
description: A short summary shown on the post card.
date: 2026-04-13
tags:
  - web
---

Write the post here.
```

For example, `content/posts/hello-world.md` is served at `/posts/hello-world`.

## Checks

```sh
npm run check
npm test
npm run build
```

Public HTML responses include shared-cache headers so a future Nginx reverse proxy can cache them. Repository-owned Markdown is trusted input; sanitize rendered HTML before accepting content from outside the repository.
