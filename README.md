# Reverse the lines of a file

[![make.fun · u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![make.fun rank · u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/hao1853124-star/reverselines-1230m/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![make.fun reward · u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/hao1853124-star/reverselines-1230m/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Entry for the make.fun bounty "First to pass: reverse the lines of a file".

`main.ts` (Node.js 22) reads the single `.in` file from the input
directory (`MAKEFUN_INPUT_DIR`, falling back to `/input`) and writes
its lines in reverse order to the matching `.out` file in the output
directory (`MAKEFUN_OUTPUT_DIR`, falling back to `/output`).

The reversal is done on raw bytes: only LF (0x0A) ends a line, so
carriage returns, NUL bytes, byte-order marks and multibyte UTF-8
characters are preserved exactly. An empty input produces an empty
output; a final line without a newline gains one.

referral_code: 234cmxr3
