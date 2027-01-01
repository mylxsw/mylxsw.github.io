---
title: "Engineering notes from Gulu AI: what we publish here"
description: "Gulu AI now publishes engineering notes in English on gulu.ai — the problems we hit building local-first AI tools, how we diagnosed them, and what we changed. Chinese editions stay on aicode.cc."
date: 2027-01-01
tags: [studio, local-first, open-source]
chineseUrl: "https://aicode.cc"
---

We spend most of our time inside three problems: getting speech recognition cheap enough to run on a laptop, keeping documents and notes on the user's own machine, and making an AI agent that asks before it changes anything. Those problems rarely have interesting solutions in the marketing copy and very interesting solutions in the code. This page is where the code side goes.

## What will show up here

- **Post-mortems.** The Bluetooth voice-input bug where the first audio buffer arrived in 25 ms but the sound took 1.67 seconds is the kind of thing we would rather write down than relearn.
- **Design notes.** Why Foliarc keeps reading data on-device, why Squirrel exposes OpenAI and Anthropic compatible endpoints instead of its own, and what those choices cost us.
- **Release notes with numbers.** Measured latency, binary size, model download weight, cost per hour of dictation. If we cannot measure it, we say so instead of publishing a claim.
- **Tooling.** The parts of our build and test pipeline that work, and the parts we threw away.

## What stays in Chinese

Long-form personal writing — the essays about building products alone, book notes, and the practical guides aimed at Chinese readers — continues on [aicode.cc](https://aicode.cc), which is the same author. When a piece here has a Chinese edition, the article links to it at the bottom. The split is simple: **gulu.ai is English and about the software; aicode.cc is Chinese and about the practice.**

## Following along

Subscribe to [the RSS feed](/blog/rss.xml), follow [@mylxsw on X](https://x.com/mylxsw), or read the source on [GitHub](https://github.com/mylxsw). Everything we ship as a product is open source, and if a note here describes a bug in one of them, the fix is in the same repository.

> Written by mylxsw, who builds Gulu AI.
