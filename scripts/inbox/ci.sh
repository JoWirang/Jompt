#!/usr/bin/env bash
# Git plumbing for .github/workflows/import-inbox.yml, kept in a script so it can be tried on a
# throw-away clone. Subcommands (run from the root of a checkout of main):
#   peek          fetch the `inbox` branch into $INBOX_WT and say whether it holds files (has_work=true|false)
#   import        check the inbox and write the accepted prompts into data/ (nothing is committed yet)
#   publish-main  commit the imported data and push it to main (re-imports on a fresh main if the push races)
#   tidy-inbox    delete imported files from the inbox branch, move rejects aside, add REPORT.md, push
#   fail-note     leave a short note in the inbox branch's REPORT.md (used when the build gate fails)
# Environment: INBOX_WT (folder for the worktree of the inbox branch), OUT_DIR (report and result files),
# REMOTE (default origin), BRANCH_MAIN (default main), BRANCH_INBOX (default inbox), RUN_URL (optional).
set -euo pipefail

WT="${INBOX_WT:?INBOX_WT is required}"
OUT="${OUT_DIR:?OUT_DIR is required}"
REMOTE="${REMOTE:-origin}"
MAIN="${BRANCH_MAIN:-main}"
INBOX="${BRANCH_INBOX:-inbox}"
RESULT="$OUT/import-result.json"
REPORT="$OUT/import-report.md"
MAXRUN="${MAX_PER_RUN:-1000}"

bot() {
  git config user.name "github-actions[bot]"
  git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
}
output() { echo "$1=$2" >> "${GITHUB_OUTPUT:-/dev/null}"; }
run_import() {
  node scripts/inbox/import.mjs --inbox "$WT/inbox" --apply --max "$MAXRUN" --report "$REPORT" --result "$RESULT"
}
count() { node -e "const r=require('$RESULT');console.log(r['$1'].length)"; }

peek() {
  mkdir -p "$OUT"
  if ! git fetch --quiet --depth=1 "$REMOTE" "$INBOX" 2>/dev/null; then
    echo "No $INBOX branch yet, nothing to do."
    output has_work false
    return
  fi
  rm -rf "$WT"
  git worktree add --quiet --detach "$WT" FETCH_HEAD
  local n
  n=$(find "$WT/inbox" -mindepth 2 -maxdepth 2 -type f -name '*.md' -not -path "$WT/inbox/_*" 2>/dev/null | wc -l)
  echo "Files waiting in the inbox: $n"
  if [ "$n" -gt 0 ]; then output has_work true; else output has_work false; fi
}

import_data() {
  bot
  run_import
  output accepted "$(count accepted)"
  output deferred "$(count deferred)"
  echo "Accepted: $(count accepted), duplicates: $(count duplicates), rejected: $(count rejected), deferred: $(count deferred)"
}

publish_main() {
  bot
  if [ "$(count accepted)" -eq 0 ]; then echo "Nothing new to publish."; return; fi
  local attempt=1
  while true; do
    local msg
    msg=$(node -e "
      const r=require('$RESULT');const g={};for(const a of r.accepted)g[a.gallery]=(g[a.gallery]||0)+1;
      const per=Object.entries(g).map(([k,v])=>k+' '+v).join(', ');const rp=r.replaced.length?' '+r.replaced.length+' replaced old templates.':'';
      console.log('Import '+r.accepted.length+' prompts from the inbox\n\n'+per+'. Catalog: '+r.catalogBefore+' -> '+r.catalogAfter+'.'+rp);")
    git add -A data/prompts data/site-types.json
    # a remake with a new real-site address also drops its old screenshot so it gets retaken
    for p in data/original-status.json data/original-failures.json public/originals; do [ -e "$p" ] && git add -A "$p"; done
    git commit --quiet -m "$msg"
    if git push --quiet "$REMOTE" "HEAD:$MAIN"; then echo "Pushed to $MAIN."; return; fi
    if [ "$attempt" -ge 4 ]; then echo "Could not push to $MAIN after $attempt tries." >&2; exit 1; fi
    attempt=$((attempt + 1))
    echo "Push was rejected, importing again on the newest $MAIN (try $attempt)."
    git fetch --quiet "$REMOTE" "$MAIN"
    git reset --quiet --hard "$REMOTE/$MAIN"
    run_import
    if [ "$(count accepted)" -eq 0 ]; then echo "Everything was imported by someone else in the meantime."; return; fi
  done
}

push_inbox() {
  (
    cd "$WT"
    bot
    git add -A
    if git diff --cached --quiet; then echo "Inbox branch unchanged."; return 0; fi
    git commit --quiet -m "$1"
    local attempt=1
    until git push --quiet "$REMOTE" "HEAD:$INBOX"; do
      if [ "$attempt" -ge 4 ]; then echo "Could not push to $INBOX." >&2; exit 1; fi
      attempt=$((attempt + 1))
      git fetch --quiet "$REMOTE" "$INBOX"
      git rebase --quiet "$REMOTE/$INBOX" || { git rebase --abort; echo "Rebase failed." >&2; exit 1; }
    done
  )
}

tidy_inbox() {
  node scripts/inbox/import.mjs --finish "$RESULT" --inbox "$WT/inbox" --report "$REPORT"
  mkdir -p "$WT/inbox"
  cp docs/inbox-agent-guide.md "$WT/inbox/README.md"
  # reference lists for the agents, rebuilt from the catalog that was just published
  node scripts/inbox/lists.mjs --out "$WT"
  push_inbox "Inbox: $(count accepted) imported, $(count duplicates) duplicates, $(count rejected) rejected"
}

fail_note() {
  mkdir -p "$WT/inbox"
  {
    echo "# Inbox import did not run"
    echo
    echo "The import failed before anything was published, so your files are still here and nothing was lost."
    echo "The owner has been notified through the failed run${RUN_URL:+: $RUN_URL}"
    echo
    echo "Nothing to fix on your side unless the same files keep failing; then check the files in the report of the last good run."
  } > "$WT/inbox/REPORT.md"
  push_inbox "Inbox: import failed, see REPORT.md"
}

case "${1:-}" in
  peek) peek ;;
  import) import_data ;;
  publish-main) publish_main ;;
  tidy-inbox) tidy_inbox ;;
  fail-note) fail_note ;;
  *) echo "usage: ci.sh peek|import|publish-main|tidy-inbox|fail-note" >&2; exit 2 ;;
esac
