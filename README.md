# yoink-skills

I'm Josh Fabian. When you ask an agent to recreate something you admire, it usually imitates the surface and misses the decisions that actually made the original work. A screenshot looks close, or a summary reads fine, while the timing, feel, or edge-case behavior falls apart.

**Yoink is my answer.** It is a set of 12 portable agent skills for studying a reference (software, UI, motion, sound, design, a physical object, writing, film craft, a team's workflow, or a practitioner's judgment) and reproducing what makes it work. Everything starts from one question: what would give the copy away to someone who knows the original by heart?

**This repository is the public distribution.** It ships the portable skills, the offline installer, the release ZIP, the [proof studies](proof/), the [lab](lab/), and the [project site](https://cruecialcode.github.io/yoink-skills/). Full development, workbench tooling, and test suites live in [CruecialCode/yoink](https://github.com/CruecialCode/yoink).

**Both repositories are being continuously maintained.** Changes are built, tested, and pruned in `yoink` first, then published here.

## install

Install the main skill alone:

```sh
npx skills add CruecialCode/yoink-skills --skill yoink
```

Install all 12 skills (including UI, motion, sound, design, code, and distillation):

```sh
npx skills add CruecialCode/yoink-skills --skill '*'
```

To install offline, download the [latest release ZIP](https://github.com/CruecialCode/yoink-skills/releases/latest/download/yoink-skills.zip), extract it, and run `install.mjs` (the first command previews the copy; `--apply` writes the files):

```sh
node install.mjs codex "/path/to/project"
node install.mjs codex "/path/to/project" --apply
```

Replace `codex` with `claude-code` for Claude Code. The scripts require Node 22 or newer. Full install, offline, and upgrade instructions are in [skills/yoink-setup/references/install.md](skills/yoink-setup/references/install.md).

## get started

Two steps:

1. Install `yoink` (or all 12 skills) into your project using `npx skills add` or the offline installer.
2. Invoke `$yoink` in Codex or `/yoink` in Claude Code on a reference you want to study or rebuild.

The main skill works on its own. Install all 12 when you want the domain specialists alongside it. If you need help checking access for a reference, repairing host discovery, or walking through a first run, use [`yoink-setup`](skills/yoink-setup/SKILL.md).

## usage

Start a task with `$yoink` in Codex or `/yoink` in Claude Code, point it at the reference, and say how far you want to go.

A run only goes as deep as you ask. It can end with a direct answer, a study of how a reference works, a builder's brief, a faithful working copy, or a reusable skill (`yoink-distill` turns a practitioner's judgment into a portable skill).

When all 12 skills are installed, the main skill routes to the companion skills when a domain calls for them. You can also invoke any companion skill directly.

## the approach

Yoink works from evidence, not imitation by eye:

1. Experience the original directly and pin down the exact edition and conditions.
2. Follow the [source trail](skills/yoink/references/sources.md) (credits, interviews, help articles, release notes, and community discussions) back to the people and decisions behind it.
3. Set up an [instrument](skills/yoink/references/instruments.md) that can see or hear the difference instead of guessing.
4. Find two explanations that both fit what you observed, then test the case where they diverge.
5. Tie every important "because" to evidence, or mark it clearly as a hunch.
6. Build a complete slice early, compare it against the original under matching conditions, and fix the first consequential difference.
7. For full replicas, track coverage across quiet states, interruptions, and exceptions.
8. Report clearly what remains different, substituted, or unknown.

## skills

The main skill lives at [skills/yoink/SKILL.md](skills/yoink/SKILL.md) and works alone. Eleven companion skills cover specific domains, testing, setup, and turning tacit judgment into reusable skills.

| skill | what it does |
| --- | --- |
| [`yoink`](skills/yoink/SKILL.md) | Study a reference or compare a field and reproduce what makes it work. |
| [`yoink-code`](skills/yoink-code/SKILL.md) | Reproduce authorized software behavior, a data format, a transformation, or a local component contract. |
| [`yoink-design`](skills/yoink-design/SKILL.md) | Reconstruct the visual logic of a layout, brand, graphic, illustration, presentation, photograph, or color grade. |
| [`yoink-distill`](skills/yoink-distill/SKILL.md) | Turn a practitioner's demonstrations, drafts, edits, transcripts, or repeated decisions into a portable agent skill. |
| [`yoink-motion`](skills/yoink-motion/SKILL.md) | Recreate timing, movement, interruptions, or cuts from recordings, measured positions, or live interactions. |
| [`yoink-object`](skills/yoink-object/SKILL.md) | Reconstruct the proportions, geometry, construction, and tactile choices of a physical object. |
| [`yoink-setup`](skills/yoink-setup/SKILL.md) | Install or configure Yoink, check access for a reference, repair agent discovery, or guide a first run. |
| [`yoink-sound`](skills/yoink-sound/SKILL.md) | Rebuild a sound, chime, instrument, production choice, or mix from a reference. |
| [`yoink-test`](skills/yoink-test/SKILL.md) | Test a replica, extracted rule, or learned skill for fidelity and transfer using blind checks and fresh builder trials. |
| [`yoink-ui`](skills/yoink-ui/SKILL.md) | Recreate an app, website, control, or interaction across states, input devices, interruptions, persistence, and layout. |
| [`yoink-workflow`](skills/yoink-workflow/SKILL.md) | Recover a team's working process from real cases, handoffs, traces, notes, or corrections. |
| [`yoink-writing`](skills/yoink-writing/SKILL.md) | Reconstruct how a piece of writing earns a response across audience, evidence, order, and voice. |

## how yoink and yoink-skills fit together

I maintain two repositories so you can install the skills without pulling down the workbench:

- `CruecialCode/yoink-skills` (this repository) is the public package people install. It ships the 12 portable skills, `install.mjs`, versioned release ZIPs, the [proof studies](proof/), the [lab](lab/), and the [project site](https://cruecialcode.github.io/yoink-skills/).
- [CruecialCode/yoink](https://github.com/CruecialCode/yoink) is the development home and workbench. It holds the skill sources, instrumented product-study tooling, internal references, documentation, and test suites.

Changes are built and proven in `yoink`, then shipped here.

## dream

Yoink stops at a faithful baseline so you know what actually made the original work before you change it.

When you want to preserve that faithful copy and take a separate version in a new direction on purpose, pair it with [Dream](https://github.com/CruecialCode/dream).

## maintenance

Both `yoink-skills` and `yoink` are being continuously maintained.

I maintain the skills through evidence rather than guesswork. The [lab](lab/) runs blind comparisons of builder answers with and without the skill, and you can judge pairs yourself on the [lab page](https://cruecialcode.github.io/yoink-skills/lab/). Before adding advice to a skill, I try deleting some first. Replayable studies live in [proof/](proof/) so claims stay inspectable.

## license

[MIT](LICENSE)
