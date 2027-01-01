#!/bin/bash
# Runs all browser tests against the local site. Every test runs, and one failure makes the whole run fail.
# Another browser:  BROWSER=firefox bash tests/run-browser-tests.sh   (or webkit)
cd "$(dirname "$0")/.." || exit 1
python3 -m http.server 8000 --directory docs > /dev/null 2>&1 &
server=$!
sleep 2
failed=""
for t in smoke release answer_saving question_bank figures mock navigation design accounts; do
  echo "== $t (${BROWSER:-chromium})"
  python3 tests/e2e_$t.py || failed="$failed $t"
done
kill $server
if [ -n "$failed" ]; then echo "FAILED:$failed"; exit 1; fi
echo "All browser tests passed (${BROWSER:-chromium})"
