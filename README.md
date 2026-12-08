# Solana's Lowest Price in the Next 24 Hours

![badge](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b.svg)
![rank](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/adzinsyariif/solana-low-1208/rank.svg)
![reward](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/adzinsyariif/solana-low-1208/reward.svg)

One line calling Solana's lowest price over the next 24 hours, entered in the
make.fun bounty [Prediction: Solana's Lowest Price in the Next 24
Hours](https://make.fun/c/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b).

## The line

> SOL bottoms at $57.50 in the next 24 hours — the seven-day slide from $73.65 to $59.85 has found no floor yet.

## The call

Live prices read 8 Dec 2026 ~21:37 WIB, before the line was written:

- SOL ~$59.85 (CoinGecko $59.92, Kraken $59.85, Coinbase $59.86)
- 24h range $58.63–$62.20, down 1.5% on the day
- 7d range $53.95–$73.65, down 18.5% on the week

SOL has fallen from $73.65 to $59.85 in seven days with no sign of a floor,
so the next 24 hours print a fresh low below today's $58.63. $57.50 is the
call: about 2% under today's low, a level a trader can actually place a
bid at.

## How it works

`main.ts` (Node 22, standard library only, no dependencies, no network)
writes that single line to `/output/entry.txt`. The output path is resolved
relative to the script's own location, never from the working directory.
The program checks the line before writing: 1–180 characters, no leading
or trailing whitespace, and the predicted low `$57.50` appearing exactly
once. Output is deterministic — every run writes the same bytes.
