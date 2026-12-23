# What's Your Coffee Personality?

A six-question quiz that matches you to a coffee. I took it from written requirements to a live web app, building with Claude Code.

**Try it:** https://quiz-project-xi-mauve.vercel.app

Built as a project in a Claude Code course for product managers.

## The goal

Give someone a quick, shareable answer to a light question, on one screen, with no sign-up.

## Product decisions

| Decision | Choice |
|---|---|
| Length | Six questions, four options each, one tap to advance |
| Outcomes | Four personalities, each tied to one coffee and a tagline |
| Result | All four ranked by answer count, so the result shows a mix and not only a label |
| Visual style | Compared four mock-ups, then combined the layout of one (card, icons, progress bar) with the light palette of another |
| Scope cuts | No images, accounts or database in the first version |

The full spec, including every question and the scoring rule, is in [REQUIREMENTS.md](REQUIREMENTS.md). The mock-ups are the `style-preview-*.html` files.

## What testing changed

Testing the first live version turned up two problems with the result screen.

| Problem | Fix |
|---|---|
| A 3-3 tie showed only one winner, whichever type came first in the list | Every top-scoring type now shows, as a blended result |
| A 4-1-1 split showed 67%, 17% and 17%, which totals 101% | Results now show answer counts ("4 of 6"), which are exact and keep tied types equal |

## What I would measure next

Nothing is instrumented yet. I would track:

- Completion rate, and the question where people drop off
- Share of results by personality, to spot questions that lean toward one type
- Retake rate

## Stack

Next.js, React, TypeScript and Tailwind CSS, deployed on Vercel.

```bash
npm install
npm run dev
```
