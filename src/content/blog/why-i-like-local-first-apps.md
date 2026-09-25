---
title: Why I Like Local-First Apps
date: 2024-02-28
description: Local-first apps put your data in your hands. They work offline, feel faster, and give you more control. In this post I'll share why I'm excited about this approach, some of the tools I like, and a few lessons I've learned while building with it.
tags: [Web Dev, Data]
art: mountain cabin scene
sticker: "LOCAL DATA\nHAPPIER USERS :)"
readTime: 6 min read
---

<section class="split">
<div>

## What are local-first apps?

Local-first apps store data on your device first, and sync to the cloud when it makes sense. Instead of the server being the <mark>source of truth</mark>, your local data is. This enables offline usage, faster interactions, and more resilient apps.

</div>
<aside class="callout blue" data-label="Aside">

#### Quick thought

“Local-first” isn't anti-cloud. It's about giving users a great experience, with or without a connection.

</aside>
</section>

<section class="split">
<div>

## Why it matters

The modern web is amazing, but we've become too dependent on always being online. Local-first changes that, and it unlocks a few key benefits:

- Works offline (airplanes, bad connections, or just peace of mind)
- Feels faster (no loading spinners for basic actions)
- More control over your data
- Better privacy by default
- Resilient and reliable apps

</div>
<aside class="callout yellow pinned" data-label="Note">

#### Not for everything

If you need strong real-time collaboration or complex server-side logic, a traditional approach might still be better.

</aside>
</section>

<section>

## A simple example

Here's a tiny example using a local-first database like <code class="pink">Dexie</code> (with IndexedDB) to save a note locally:

<div class="code-split">
<div class="code-col">
<div class="scribble">STORE DATA LOCALLY ↓</div>

```ts
import Dexie, { type EntityTable } from 'dexie';

const db = new Dexie('notes');
db.version(1).stores({
  notes: 'id, title, content, updatedAt'
});

await db.notes.add({
  title: 'My first local note',
  content: 'Works offline!',
  updatedAt: new Date()
});
```

</div>
<div class="side-col">

This stores a note directly in your browser. No server needed. You can build a surprisingly rich experience with just this, and `sync later` if you want.

> The web becomes more powerful when it works for people, not just when it's connected.
>
> <cite>— Someone on the internet</cite>

</div>
</div>

</section>

<section>

## Takeaways

Local-first is a mindset that leads to calmer, faster, and more resilient apps. It's not about rejecting the cloud, but about giving users a better default experience. I'm excited to keep exploring this space and build more things that just work, everywhere.

</section>
