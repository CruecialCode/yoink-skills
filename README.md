[![Yoink. Give your agent a reference. Get a skill.](assets/cover.png)](https://cruecialcode.github.io/yoink-skills/)

# Yoink

**Give your agent one thing you love. Get a working version and a skill that can make the next one.**

[Play the glass keys](https://cruecialcode.github.io/yoink-skills/) · [Download the 12 skills](https://github.com/CruecialCode/yoink-skills/releases/latest/download/yoink-skills.zip) · [Check the work](proof/)

We gave Yoink a three-second recording of one glockenspiel bar. It found ten tones inside the note and measured how each one dies away. Now you can play eleven keys. Try them while the camera is still moving. Save the instrument, disconnect, and record a tune. Or hand it to a new agent. [Hear what came back from one prompt](https://cruecialcode.github.io/yoink-skills/#made).

## Give it to your agent

Paste this into Codex or Claude Code in your project.

> Install the 12 skills from https://github.com/CruecialCode/yoink-skills for this agent in this project. Check the source, preserve my edits and run yoink-setup. Show me one working example.

Or run this from your project and choose your agent.

```sh
npx skills add CruecialCode/yoink-skills --skill '*'
```

Already have a copy? The [offline installer](skills/yoink-setup/references/install.md) checks for local changes before copying anything. The bundled scripts use Node 22+. The instructions work on their own.

## What to ask

> Yoink this drawer. A short flick opens it. A longer pull can close it. Build me one that does the same, then teach my agent how it decides.

Give it [these seven releases](skills/yoink/references/releases.json), or run `node skills/yoink/scripts/demo.mjs` in a checkout.

We gave a fresh Codex agent that prompt and those seven measurements. [Try the postcard drawer it built](https://cruecialcode.github.io/yoink-skills/proof/drawer/) · [Read the skill it wrote](proof/drawer/learned.md)

Start with a drawer 100 pixels wide. Let go at 26 pixels. It closes. Now let go at the **same spot** while moving at 200 pixels a second. It opens.

The drawer looks 120 milliseconds ahead. Your hand is at 26. Your motion adds 24. That's exactly halfway. One more try at 190 pixels a second should close it. **That last prediction is the part worth stealing.**

## Pick a reference

Start with [Yoink](skills/yoink/SKILL.md) if you have the thing in front of you. Use [Setup](skills/yoink-setup/SKILL.md) if your agent needs help opening it.

| Give it | Ask for |
| --- | --- |
| [A screen recording](skills/yoink-ui/SKILL.md) | The menu that stays open across a gap and still lets you click underneath |
| [A gesture](skills/yoink-motion/SKILL.md) | The spring that turns around correctly when you interrupt it |
| [A single note](skills/yoink-sound/SKILL.md) | An instrument you can play in another key |
| [The same shot before and after grading](skills/yoink-design/SKILL.md) | A color treatment you can apply to different footage |
| [A photo with a scale](skills/yoink-object/SKILL.md) | A printable pattern with the uncertain dimensions marked |
| [An editor’s changes](skills/yoink-writing/SKILL.md) | A new notice that sends the right readers to the right place |
| [A few input and output pairs](skills/yoink-code/SKILL.md) | A function that behaves the same on the next input |
| [A shift lead’s corrections](skills/yoink-workflow/SKILL.md) | The point at which a job needs a second pair of eyes |

[Distill](skills/yoink-distill/SKILL.md) turns the deciding observation into a skill another person can use. [Test](skills/yoink-test/SKILL.md) finds the case where a convincing imitation falls apart. [Try all twelve prompts with their source files.](https://cruecialcode.github.io/yoink-skills/#skills)

## Where it breaks

A copy can nail the first note and miss the attack on a lower bar. Two explanations of your taste can agree on six covers and disagree on the seventh. [Replay those failures](proof/) before trusting a rule on new work.

Use material you have permission to study and reproduce. The [MIT license](LICENSE) covers original Yoink release files. Your references keep their own terms. [DM Sans](assets/OFL-DM-Sans.txt) and [Three.js](assets/vendor/THREE-LICENSE.txt) include their licenses. The [recordings](proof/sound/) are from VCSL under CC0.
