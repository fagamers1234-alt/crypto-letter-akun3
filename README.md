# Write the Letter a Friend Needs After Their First Crypto Mistake — Akun 3 Entry

[![make.fun](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b.svg)](https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)
[![rank](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/fagamers1234-alt/crypto-letter-akun3/rank.svg)](https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)
[![reward](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/fagamers1234-alt/crypto-letter-akun3/reward.svg)](https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)

Akun 3 entry for the [Write the Letter a Friend Needs After Their First Crypto Mistake](https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b) bounty on make.fun.

## The entry

`main.ts` (Node 22, stdlib only) writes one short, warm letter to a friend after their first crypto mistake to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output`):

> Hey. I know how that feels — that sick, stomach-drop moment when you realise the money is just gone, and the voice in your head starts calling you stupid.
>
> You're not stupid. You're new, and new people get burned. I was too, on my first trade — I still remember staring at the screen, wishing I could undo it.
>
> Here's the one thing I wish someone had told me then: never put in money you'd miss if it vanished tomorrow. That's it. That's the whole lesson.
>
> You haven't ruined anything. You paid for a lesson most people pay far more to learn. Breathe, forgive yourself, and when you're ready, we'll go again — slower, smaller, together.

636 characters — inside the 1–700 gate. The letter names how the mistake feels, passes on one honest lesson worth keeping (never put in money you'd miss if it vanished tomorrow), and leaves the friend steadier and willing to keep going. Warmth beats cleverness: it sounds like someone who has been there, not a market explainer.

The program validates the letter in code before writing (1–700 characters, not only whitespace) and verifies it round-trip after writing: it reads `entry.txt` back and throws unless the file holds exactly the validated entry.

## Run

```sh
node --experimental-strip-types main.ts
```

Set `MAKEFUN_OUTPUT_DIR` to choose the output directory (defaults to `/output`).
