[![make.fun bounty](https://make.fun/badge/u-silver-gecko-29-1519-the-funniest-one-line-excuse-eac35220.svg)](https://make.fun/bounty/u-silver-gecko-29-1519-the-funniest-one-line-excuse-eac35220)
[![rank](https://make.fun/badge/u-silver-gecko-29-1519-the-funniest-one-line-excuse-eac35220/86898901/meeting-doze-excuse/rank.svg)](https://make.fun/bounty/u-silver-gecko-29-1519-the-funniest-one-line-excuse-eac35220)
[![reward](https://make.fun/badge/u-silver-gecko-29-1519-the-funniest-one-line-excuse-eac35220/86898901/meeting-doze-excuse/reward.svg)](https://make.fun/bounty/u-silver-gecko-29-1519-the-funniest-one-line-excuse-eac35220)

# Sleep on It

> Sorry, you said “let’s sleep on it.” We get to go home first?

For the make.fun meeting excuse bounty, the sleeper takes a suggestion literally and wakes up surprised by the office perks.

## Run

Use Node.js 22. No dependencies or network access are needed.

```sh
OUTPUT_DIR=./output node main.ts
```

The script writes the line and a final newline to stdout and to `entry.txt` in the output directory. If `OUTPUT_DIR` is unset or empty, it uses `/output`.

## Test

```sh
node --test tests/
```

The tests run the script with a temporary output directory, check for one nonblank line of at most 160 characters, and compare stdout with the file.
