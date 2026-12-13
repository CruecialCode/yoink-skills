# Which example would actually teach us something?

Suppose a stacked menu closes when you leave. Is a brief pause allowed by a timer, or does an invisible part of the menu reach across the gap? Both versions pass a fast crossing. More recordings of fast crossings cannot tell you which is right.

For several rival explanations, plan the smallest safe observations that could separate them. Use labels a reviewer can apply consistently. Save the plan privately before observing the outcomes.

```json
{
  "rules": ["exit delay", "gap belongs to menu", "stays until click"],
  "cases": [
    {"ask":"cross quickly","predicts":["open","open","open"],"saw":"open"},
    {"ask":"pause in gap for 2 seconds","predicts":["closed","open","open"]},
    {"ask":"move outside both cards and wait","predicts":["closed","closed","open"],"cost":2}
  ]
}
```

Run `node scripts/probe.mjs cases.json` from the installed `yoink` folder. It will choose the pause. Make that observation, add `"saw":"open"` or `"saw":"closed"` to that row and repeat. Use `null` for a prediction you genuinely cannot make. Unknowns survive either outcome.

The tool picks the observation that leaves the fewest rival explanations in the worst case. Lower cost breaks ties, then input order. Omit actions outside permission or budget. It reads one local JSON file. It never tries the actions.

One surviving rule is a candidate for a new test. Zero means the observations and predictions conflict. Several with no useful probe means you need a different case or a sharper prediction. These are deterministic comparisons. If the same action varies, first identify the varying condition or use repeated trials and a distribution instead.
