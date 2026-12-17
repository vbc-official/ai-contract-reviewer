#!/usr/bin/env bash
set -euo pipefail

SKILL_SLUG="ai-contract-reviewer"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

case "${1:---info}" in
  --info)
    printf 'Skill: %s\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Review a draft or counterparty contract before signing (NDA, MSA, SOW, SaaS, Vendor, Agency, Lease, Employment)"
  printf '%s\n' "2. Identify High, Medium, and Low risk clauses with plain-language business impact"
  printf '%s\n' "3. Generate ready-to-paste redline replacement wording and fallback negotiation positions"
    ;;
  --template)
    python "${SCRIPT_DIR}/run_skill.py" --template "${2:-input-template.json}"
    ;;
  --validate)
    python "${SCRIPT_DIR}/run_skill.py" --validate "${2:?Missing JSON file}"
    ;;
  *)
    echo "Usage: bash scripts/quickstart.sh [--info | --template FILE | --validate FILE]"
    exit 1
    ;;
esac
