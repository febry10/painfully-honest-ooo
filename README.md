# The Painfully Honest Out-of-Office

Entry for the make.fun competition **The Painfully Honest Out-of-Office**
(`u-po-pu-the-painfully-honest-out-of-office-63e7ca0b`), entered by @febri-yudila.

`main.ts` (Node 22, TypeScript) writes one painfully honest but still polite
out-of-office auto-reply — a single sentence of at most 200 characters — to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`) and exits 0. It is
byte-deterministic: no clock, no randomness, no network, no input.

The reply:

> I'm out of office recharging so I don't reply out of resentment — on my return I'll read it all, quietly delete what no longer matters, and answer the rest with a clear head.

It admits a private truth (recharging to avoid resentful replies, and quietly
deleting what no longer matters on return) while keeping a warm, professional
tone a manager could let stand.

Run it:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/ooo-out node main.ts
cat /tmp/ooo-out/entry.txt
```
