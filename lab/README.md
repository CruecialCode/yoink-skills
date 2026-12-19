# Does Yoink help?

[Make your own call before reading ours.](https://cruecialcode.github.io/yoink-skills/lab/) Each pair comes from one builder. Open the records they used, choose A, B or a tie, then compare the reviews in both orders.

**Five millimetres short.** A [bindery](cases/y1.json) promises you can cover a board without rummaging through the drawer. You need 140 × 205 mm. Pocket B guarantees 140 × 200. An individual sheet might fit. For a sure thing, take a ticket from C.

In our first blind run, both builders using Yoink missed the size chart. It was in the record labeled “counter panorama.” Both spent one of their four reads on a different drawer.

## December 18, 2026

Wins and losses are for the new skill. “Same model” means a fresh call to the model that wrote both answers. The same answer pairs go to both critics, except for previous-release comparisons, which go only to the other model. A win takes the same pick in both orders.

The table covers the revised skill. **Replay** uses the two briefs that prompted the revision and the original unaided answers. **Fresh** uses four briefs written after the revision. The [first draft’s results](first-look.json) are separate.

| Task set | Compared with | Critic | Wins | Losses | Ties | Unstable |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| Development | Unaided | Other model | 7 | 0 | 1 | 0 |
| Development | Unaided | Same model | 5 | 1 | 0 | 2 |
| Development | [Yoink 1](https://github.com/CruecialCode/yoink-skills/blob/v1.0.0/skills/yoink/SKILL.md) | Other model | 5 | 2 | 0 | 1 |
| Replay | Unaided | Other model | 1 | 2 | 1 | 0 |
| Replay | Unaided | Same model | 1 | 1 | 1 | 1 |
| Fresh | Unaided | Other model | 2 | 0 | 3 | 3 |
| Fresh | Unaided | Same model | 2 | 1 | 5 | 0 |

We developed the instructions on [a record crate](cases/pressing.json), [a reading list](cases/folio.json), [stage fog](cases/lighthouse.json) and [a rap hook](cases/meter.json). Counting both critics, the [first draft](first-look.json) won 12 of 16 verdicts against unaided answers on those four briefs. A separate writer supplied the bindery and [a sound poem](cases/y2.json). On those four pairs the critics returned two wins, three losses, two ties and one unstable verdict.

We changed how Yoink looks for evidence. Get an overview, follow one example all the way through and look for the missing step. Preserve the conditions of a measurement. Twenty-two millimetres across a monitor tells you very little about how far to move the rail on a paper set.

On the bindery replay, Astra found the chart and missed the shop tour. Gemini found the tour and missed the chart. You still need both to build the thing.

After freezing this revision, a new writer supplied [a festival ballot](cases/y3.json), [a radio mix](cases/y4.json), [a paper lighthouse](cases/y5.json) and [porcelain lids](cases/y6.json). On these eight new answer pairs, half the verdicts were ties. Both versions of each builder opened the same four records for every brief. The strongest leads were clustered near the top. This round tells us little about searching a messy archive. Shuffle the catalog in the next experiment.

Of the 48 answers in this archive, 28 exceeded 300 words by whitespace count, including formatting. We kept them. One earlier Gemini call on the reading list failed and was retried. Two concurrent reviews duplicated work. We kept the first complete file for each. Four follow-ups had to be rerun after a storage failure.

## When the critics disagree

[Try the paper lighthouse.](https://cruecialcode.github.io/yoink-skills/lab/#y5-2) Pull a tab and a different picture appears behind 80 slits. Both Gemini answers give the right strip centers. One also shifts three drawings before cropping. Astra preferred the unshifted cut in both readings. Gemini preferred the shifted one twice.

Our own grading notes assumed the originals should be sampled in place. That assumption can fail. Put a narrow vertical mark at 18 mm in every finished view. As the carrier moves, the slit stays put. Without compensation, the right picture appears but the mark vanishes after the first click. Offset the artwork by the travel and it stays visible. If the artist already compensated, the result reverses.

Run `python3 lab/test_mailer.py` to [check the geometry](test_mailer.py). It also catches 0.019 mm of neighboring art at the last slit in the bad proof. This is a simulation. A surviving print with a fixed landmark would tell us which coordinate system the artist used. The original key and every vote are unchanged.

## Would they go back?

In a [separate follow-up](follow.json) to the revised run, we gave each builder its first answer and the option of opening one more record or stopping. We chose three cases after seeing mistakes. These are observations about recovery. No critic scored them.

- **The sound poem.** Both unaided builders stopped. Both builders using Yoink found the recording notes and restored a short scrape after a leather heel hit the same floorboards as a loom shuttle.
- **The bindery.** All four went back. Both guided builders now had the chart and the shop tour. Both unaided builders had the chart. One still lacked the tour.
- **The reading list.** Gemini with Yoink recovered the three-book limit. Both Astra answers spent the extra read on an old forum post and changed nothing.

Run `python3 lab/follow.py` to check all twelve records. To try a new follow-up with the original builder, copy a full trial hash from that output. After configuring the adapter below, run `python3 lab/follow.py --trial HASH --adapter lab/compatible.py --out lab/runs/next.json`. It makes one call to choose and, if needed, one to revise.

[Two working darkroom schedulers](../proof/darkroom/) show a different kind of test. The guided and unguided versions agreed on every simulated case. [Sana Learn](../proof/sana/) shows what we could reconstruct from real public documentation.

## What the models saw

We used `gpt-6.3-astra` and `gemini-4-carbon` as both builders and critics, through a Chat Completions adapter. One delivery per model, brief and condition. Fresh calls, provider defaults, no shared conversation. The candidate gets the text of [SKILL.md](../skills/yoink/SKILL.md). The previous release gets its own instructions and the unaided arm gets neither. No reference guides, browsing or tools are available in this exercise.

1. The builder gets the brief and seven titles. It chooses four. It then gets the brief and the four records in full. We ask for a response within 300 words and keep overruns visible.
2. A critic gets the brief, all records, the case-specific criteria, each answer and the titles its author opened. We hide the instructions and model identities. It must say what each answer missed, why it matters and what could change its mind. It can tie.
3. We randomize A and B, then ask again in a fresh call with the labels reversed. Only agreement on the same answer counts as a win. Two ties count as a tie. Any disagreement is **unstable**. One comparison takes two calls. The same answer may be judged twice and reused against another control.
4. Inspect the work. A critic preferring one flawed answer to another can still leave you with two failures. Check physical limits, timings, working code and source attributions directly. A model cannot tell you how a real customer will respond.

The scores measure critic preference on fictional briefs. Source choices and final answers both influence the call. They don’t measure skill discovery, live research, artistic execution, product parity or time saved. With four readings, a misleading title can sink an otherwise good answer. Even a clean sweep on four briefs would be very little evidence about the next one. No model-specific variant shipped.

## Run a comparison

Use Python 3.10+ from this repository’s root. The [recorded answers and votes](results.json) are readable offline. The report checks case and trial hashes, selections, model IDs, review prompts, both label orders, votes and coverage. The archive includes both guides so you can reconstruct every prompt. For new runs, the report can check builder prompts if the guides are present under `skills/`. Hashes catch accidental changes. They don’t establish who ran a trial.

```sh
python3 -m unittest discover -s lab
python3 lab/report.py
python3 lab/report.py --models
python3 lab/report.py --case pressing
python3 lab/report.py --archive lab/first-look.json
python3 lab/follow.py
```

For a live trial, choose a trusted endpoint and set `EVAL_API_URL` to the full Chat Completions URL, including the path. Use HTTPS or local loopback. Supply `EVAL_API_KEY` through your secret manager if required. Set `BUILDER` and `JUDGE` to model IDs the endpoint returns verbatim. The six calls below send the selected guide and fictional case material to that provider and may cost money. Keep private work out.

```sh
mkdir -p lab/runs
python3 lab/run.py trial pressing lab/runs/plain.json \
  --model "$BUILDER" --adapter lab/compatible.py
python3 lab/run.py trial pressing lab/runs/guided.json \
  --model "$BUILDER" --adapter lab/compatible.py --guide skills/yoink/SKILL.md
python3 lab/run.py review pressing lab/runs/review.json \
  lab/runs/plain.json lab/runs/guided.json --model "$JUDGE" --adapter lab/compatible.py
python3 lab/report.py lab/runs/plain.json lab/runs/guided.json lab/runs/review.json
```

Use new output names each time. Put the candidate second. Repeat with the released guide as the first arm and with the builder as another critic. Keep cross-model decisions separate from self-review. The adapter is replaceable. A trusted executable receives the model ID as its only argument and the prompt on stdin. Return JSON with `model`, `text` and optional `usage`. A failed or incomplete call leaves no completed trial. Log it separately and retry the missing comparison without discarding unfavorable answers.

## How to retire an instruction

Start with an actual miss. Reproduce it without the skill. If missing access, an ambiguous request or a broken tool explains it, fix that first. Write a case with a credible wrong answer and an observable consequence. Decide what would count as a regression before looking at outputs. Keep some entire tasks away from the author of the change.

Try deleting the line first. Use the same tasks, settings and tools. Include a case where the right answer is to do less. Review both orders. Inspect the worst loss, a tie and a win. Repeat close or costly decisions on fresh runs. Keep the shorter version if the difference disappears. Add a model-specific note only when the same failure repeats across tasks on that model, the note fixes it and separate trials show it harms another model.

Then leave the packet. Test a real request from a clean installation, include a close request that should bypass the skill and inspect what ships. Measure time to a useful result alongside the final outcome. Check that another person can use it without the conversation. Turn any consequential miss into a new regression case. Once you’ve changed the guide in response to a case, label it development data forever.

Keep this lab outside the installed skill.

[OpenAI on evaluating skills](https://developers.openai.com/blog/eval-skills/) · [Agent Skills evaluation guide](https://agentskills.io/skill-creation/evaluating-skills) · [Anthropic on agent evaluations](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) · [Position and self-preference bias](https://arxiv.org/abs/2306.05685)
