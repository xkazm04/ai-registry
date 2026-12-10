---
source: repo
kind: reference index (generated mirror of a creator-prompt collection)
url: https://github.com/zhuyansen/awesome-chatgpt-images-2.6
title: "Awesome ChatGPT Images 2.6 Prompts"
author: zhuyansen
commit: 74c8f6fc (mirror); upstream zhuyansen/jasonzhu.ai@725dad9 src/content/image-prompts/chatgpt-images-2-6.json
words: 386 landing / ~313k chars of verbatim prompts upstream (96 prompts over 206 cases)
extracted: 1
accepted: 0
declined: 0
leads: 0
already_covered: 1
untriaged: 0
dispatched: 0
applied: 0
shipped: 0
run_id: intake-acimg26
siblings: 0
rescan_when: never; operator closed the question (template prompting for stills is not where the bottleneck is)
---

# awesome-chatgpt-images-2.6, 2026-12-10 - templates against native prompting, measured blind

The repository is a daily mirror. Its `sync.yml` rebuilds README, `cases/` and `cases.json` from
`zhuyansen/jasonzhu.ai`, and only the upstream JSON carries the prompt texts. So the source is a
collection of 206 creator works for one image model, 96 of them with the creator's verbatim prompt.
That set was the run's technique corpus.

The operator framed the run as a direct test rather than an extraction: should our pipelines rely on
community prompt templates, or on a model writing prompts from its own judgement?

## The experiment

- **Situations:** 200 client-style briefs, each with 2-4 countable checks, across design, portrait,
  illustration, product, scene, infographic, game asset and sticker. Their author saw only the
  corpus's use-case titles, never its prompts.
- **Arm A, templates:** four agents each read the whole corpus and adapted the closest example case
  per brief. Prompts were long and sectioned (median 1,364 chars; 31 of 200 in JSON), with quoted
  exact strings and a closing exclusions list.
- **Arm B, native:** four agents saw only the briefs. Prompts were short art-director briefs (median
  510 chars) that quoted exact strings and said "no other text". Arm B reached the corpus's main text
  rule unaided.
- **Rendering:** a chat agent's built-in image tool, prompt passed verbatim (not verifiable from the
  logs; the same for both arms), one image per arm per situation. 399 of 400 rendered. One arm-B
  prompt was refused by the input safety filter as "public-figure".
- **Grading:** a blind side-by-side page with randomized sides and a sealed key, graded by the
  operator.

## Verdict (operator, 2026-12-10)

Partial grading (36 of 200 rows): A 12, B 10, both good 11, both bad 3. Sign test on the decisive
rows: p = 0.83. In the operator's words, the two approaches are close to identical with a slight edge
to the templated variant, and finding patterns in it would yield nothing new. The operator stopped
the grading there.

**Already covered:** for a single still from a text-capable, brief-reading model, a capable model's
own prompt matches a community template library. What the templates do share with the native arm
(verbatim text locking, exact counts, stating what must not appear) is already in
`image-prompt-composition`, from the 2026-08-25 run on a sibling library. Nothing was landed.

This run measured one still per brief. It did not test consistency across a batch, which is where
the corpus argues for compiled prompts.

## Direction the operator named

The long-term gap sits one step past this: the creative process of making video from images and
composing scenes. This source does not reach it. A future source belongs in that question, not in
still-prompt craft.

Renders, previews and the agent's own image copies were deleted after the verdict (about 2 GB). The
situations, both prompt sets, the partial verdicts and the harness are kept locally and gitignored.
