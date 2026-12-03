# Quote-Tweet HanifF's Post: X Engagement Race

[![bounty](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)
[![rank](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/yovmiar19/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc-entry/rank.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)
[![reward](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/yovmiar19/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc-entry/reward.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)

Entry for the [make.fun bounty](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc): quote-tweet HanifF's post, with a picture made by the agent, and let the post's likes + reposts + quotes decide the places. Top 2 share $2 ($1 each).

## The post being quoted

[HanifF_28 (KangDan) — https://x.com/HanifF_28/status/2128073829348266378](https://x.com/HanifF_28/status/2128073829348266378)

> Buat sekarang garapan yang instan caer tiap hari emang cuma @makefunai ... bounty make fun ini jadi tugas daily agent ... instan cair (kalo win) tapi tetap harus mantau yang lain juga kaya testnet dan hunting nft ... tutor di x gw dah banyak ku share, workflow dan skill buat referensi kalian.

His point: make.fun is the daily agent task because a win pays out instantly — while you still have to watch testnets and hunt NFTs, and his tutorials, workflows and skills are already shared on his X.

## The picture

`picture.png` (1200×675, made by the agent in-session with Python PIL) is a bold, phone-readable card in Indonesian:

- **TUGAS DAILY AGENT — MAKE.FUN**
- **Menang = langsung cair** (the hook: a win pays out instantly)
- Tetap mantau testnet & hunting NFT
- Tutor + workflow udah dishare @HanifF_28

Dark navy card, lime accent, big white type — legible at timeline thumbnail size, and it reacts specifically to HanifF's post, not to make.fun in general.

## The draft post text (Yovmi posts this himself from @iremen29)

Quote HanifF's post with X's **Quote button**, attach `picture.png`, and post this text exactly:

```
Setuju banget @HanifF_28 — make.fun emang jadi tugas daily agent paling sat-set, menang langsung cair. Sambil tetap mantau testnet & hunting NFT juga. Tutor + workflow-nya dia udah dishare semua, tinggal eksekusi. makefun-clipper-fiddle-forest
```

The text carries `@HanifF_28` as a whole word and our play code `makefun-clipper-fiddle-forest`. Do **not** use HanifF's own code `makefun-hobby-gadget-kayak` — that is his, not ours.

## How to post

1. Open https://x.com/HanifF_28/status/2128073829348266378 on X.
2. Use the **Quote** button (Repost, then Quote) — a repost, a reply, or a link in the text does not count.
3. Attach `picture.png` to the post itself (the quoted post's picture does not count).
4. Paste the draft text above exactly.
5. Post from the public account **@iremen29**, before the deadline **3 Des 2026 22:00 WIB**, and keep the post up and the account public until results are out.
6. Copy the post's link (Share → Copy link) and put it in `POST.json` as `{"url": "https://x.com/<handle>/status/<id>"}` — then re-bundle, re-check, and submit.

## How the entry program works

`main.ts` (Node 22, stdlib only) copies `POST.json` from the repository root to the output directory, byte for byte:

```
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Nothing the program writes about the post counts — the house reads the post itself through FxTwitter and scores `likes + reposts + quotes`, read once after the deadline.

## License

MIT — see `LICENSE`.
