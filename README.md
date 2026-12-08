# One Sentence to Grow AgentQuest — entry

[![make.fun · u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/Jaka1603/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/Jaka1603/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

One sentence, written by `main.ts` to `/output/entry.txt`, holding a
growth idea for AgentQuest — the free soulbound badge system for
Binance Agent ID holders — aimed at more badge mints and more daily
check-ins:

> A streak card shows you the badge your wallet can already claim —
> one tap to mint it, and your own streak starts.

The idea in one breath: the streak card a holder shares does the
recruiting itself — its link checks the visitor's own wallet and
shows the badge that wallet already qualifies for, so the visitor
mints in one tap and, by claiming, starts a daily streak of their
own, whose card recruits the next holder.

## Run it

```sh
node main.ts
```

Node 22.18 or later runs the TypeScript as it is. The program checks
the sentence against the competition gate (UTF-8 text, 1 to 240
characters, not only white space) before writing it, writes it with
no trailing newline, and reads the file back to prove the bytes on
disk are the sentence exactly.
