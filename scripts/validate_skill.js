#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-contract-reviewer",
  "title": "AI Contract Reviewer - Audit contracts for risky clauses, missing protections, obligations, and redline suggestions | Rà soát rủi ro điều khoản hợp đồng, nghĩa vụ pháp lý và gợi ý phương án đàm phán sửa đổi",
  "description": "Audit contracts for risky clauses, missing protections, obligations, and redline suggestions. Rà soát rủi ro điều khoản hợp đồng, nghĩa vụ pháp lý và gợi ý phương án đàm phán sửa đổi. Target: Founders, Ops, Procurement / Chủ doanh nghiệp, Mua hàng, Vận hành.",
  "prompts": [
    "Review a draft or counterparty contract before signing (NDA, MSA, SOW, SaaS, Vendor, Agency, Lease, Employment)",
    "Identify High, Medium, and Low risk clauses with plain-language business impact",
    "Generate ready-to-paste redline replacement wording and fallback negotiation positions"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
