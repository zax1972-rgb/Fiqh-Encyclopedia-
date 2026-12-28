# Fiqh Encyclopedia

The four Sunni schools side by side on each issue, in English, Arabic or both, with a switch for each school and one contents page.

## Sources
The passages, their English questions and their sub-chapters come from four websites compiled by "A Slave of Allah":
[Hanafi](https://hanafi-fiqh.pages.dev/), [Maliki](https://maliki-fiqh.pages.dev/), [Shafi'i](https://shafii-fiqh.pages.dev/), [Hanbali](https://hanbali-fiqh.pages.dev/). Each passage links to its page on ketabonline.com.

- 1,761 issues were matched across the schools by a computer program. No scholar has checked the matching.
- 361 issues have short rulings in English and Arabic. An AI, Claude, wrote them for two earlier compendiums, and each links to its reference there.
- Modern books under copyright, and modern editors' introductions, are listed with links only.

These are study notes, not fatwas.

## Files
- `data/toc.json`: chapters, issues and books
- `data/i/`: the compared issues; `data/x/`: the questions in each chapter; `data/t/`: the Arabic text. All are JSON compressed with zstd.
- `lex/`, `lex.js`: Edward Lane's Arabic-English Lexicon (GPL-licensed Mujamalat dictionary data)
- `offline.js`, `sw.js`, `offline-files.json`: saving the site for use without internet. After changing any file, `offline-files.json` and the version number in `index.html` must be made again.
- `lib/fzstd.js`: decompression (MIT)
