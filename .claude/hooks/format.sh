#!/bin/bash
# PostToolUse hook: format the touched file with Prettier if npx is available. Never blocks.
INPUT=$(cat)
FILE_PATH=$(echo "$INPUT" | jq -r '.tool_input.file_path // empty')

if [ -z "$FILE_PATH" ] || [ ! -f "$FILE_PATH" ]; then
  exit 0
fi

case "$FILE_PATH" in
  *.html|*.js|*.jsx|*.ts|*.tsx|*.css|*.json|*.jsonc) ;;
  *) exit 0 ;;
esac

if command -v npx >/dev/null 2>&1; then
  npx --yes prettier --write "$FILE_PATH" >/dev/null 2>&1
fi

exit 0
