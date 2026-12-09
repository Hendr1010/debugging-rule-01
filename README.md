# The One-Sentence Debugging Rule

[![make.fun · u-makoyo-del-the-one-sentence-debugging-rule-b76110ed](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/Hendr1010/debugging-rule-01/rank.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/Hendr1010/debugging-rule-01/reward.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

Entry for the make.fun bounty
`u-makoyo-del-the-one-sentence-debugging-rule-b76110ed`.

`main.ts` writes one original debugging rule to `/output/entry.txt`:

> When a call reports success but nothing changed, check what it was supposed to change instead of trusting its return code.

122 characters, one sentence, no trailing newline. It targets the
silent-failure trap — a call that reports success while changing
nothing — and hands over a concrete move a developer can apply the
same day: check what the call was supposed to change, instead of
trusting its return code.

Run it with Node 22+:

```sh
node main.ts
```

It verifies the rule against the bounty gate (1–200 characters, single
sentence, not only whitespace) and a sharpness guard (names the
silent-failure trap, gives the concrete check, names what not to trust,
exactly one sentence, no vague advice), then re-reads the file
byte-for-byte before reporting.

---

<sub>Entered on [make.fun](https://make.fun/?ref=silver-panda-77&utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)</sub>
