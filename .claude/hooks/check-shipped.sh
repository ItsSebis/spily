#!/bin/bash
# PreToolUse hook: deny Edit/Write under games/<name>/ when games/<name>/SHIPPED exists.
INPUT=$(cat)
FILE_PATH=$(echo "$INPUT" | jq -r '.tool_input.file_path // empty')

if [ -z "$FILE_PATH" ]; then
  exit 0
fi

case "$FILE_PATH" in
  */games/*) ;;
  *) exit 0 ;;
esac

GAME_DIR=$(echo "$FILE_PATH" | sed -E 's#(.*/games/[^/]+)(/.*)?$#\1#')

if [ -f "$GAME_DIR/SHIPPED" ]; then
  jq -n --arg reason "Blocked: $GAME_DIR is shipped (SHIPPED marker present). If you really mean to unfreeze this game, ask the human to delete the marker first." '{
    hookSpecificOutput: {
      hookEventName: "PreToolUse",
      permissionDecision: "deny",
      permissionDecisionReason: $reason
    }
  }'
fi

exit 0
