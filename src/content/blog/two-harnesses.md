---
slug: two-harnesses
title: "AI: One Harness Builds, Another Reviews"
subtitle: "Why a fresh session is not enough to check an agent's work"
description: "My work quality went up noticeably once I stopped letting the same harness build and review its own output."
publishDate: 2026-12-17
category: AI
---

My work quality went up noticeably once I stopped letting the same harness build and review its own output.

Now I run two: a main harness does the majority of the work, and a second harness acts as the reviewer and verifier.

When one coding agent harness writes the code and then checks it, it mostly confirms its own assumptions. Even a [fresh session](/blog/elephant-goldfish-model) only drops the chat history - you are still inside the same tool, defaults and blind spots. It tends to agree with the shortcuts it already took.

## What changed in practice

- The second harness has no memory of the conversation that produced the work, only the repo, the diff and the written requirements. Whatever the main harness assumed without writing down sticks out right away.
- Two different harnesses rarely share the same blind spots. Edge cases, shortcuts and small regressions that the first one missed get flagged before anyone opens the PR.
- I stopped accepting "done" from the main harness. The second one checks the work against what was asked and runs the build and tests itself, so half-finished changes get caught early.
- My own reviews got better too. The obvious gaps disappeared, so it's much easier to focus on design and trade-offs instead of babysitting every line.

## When one harness is enough

None of this replaces deterministic gates like tests and hooks, and it doesn't take the final judgement away from the engineer. For small, obvious fixes, one harness is still more than enough. For bigger changes or anything with real decisions behind it, separating the builder from the verifier pays off fast.

Are you still doing everything inside one harness, or have you split building and verifying across two?

## Sources

- [Harness design for long-running application development](https://www.anthropic.com/research/harness-design-long-running-apps), Anthropic Engineering (agents skew positive when grading their own work, so a separate evaluator checks the running application)
- [Building effective agents](https://www.anthropic.com/research/building-effective-agents), Anthropic Engineering (the evaluator-optimizer workflow and when it is worth the extra pass)
- [Harness engineering: leveraging Codex in an agent-first world](https://openai.com/index/harness-engineering/), OpenAI (custom linters and structural tests, plus background agents that scan for deviations)
- [Maintainability sensors for coding agents](https://martinfowler.com/articles/sensors-for-coding-agents.html), Birgitta Böckeler on martinfowler.com (computational and inferential sensors, a follow-up to the article behind [Who Is the Harness?](/blog/who-is-the-harness))
- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices), Claude Code docs (a second session as an independent reviewer that hasn't watched the code being written)
- [Cross-Model LLM Code Review: Should you use Claude to review Codex or vice versa?](https://arxiv.org/abs/2607.21656), Xiang, Zhang, Zhang and Xu (Claude's review raised Codex drafts from 71.6% to 89.7%, while Codex's review dropped Claude drafts from 91.4% to 82.8%)
- [LLM Evaluators Recognize and Favor Their Own Generations](https://arxiv.org/abs/2404.13076), Panickssery, Bowman and Feng (an LLM evaluator scores its own outputs higher than others')
