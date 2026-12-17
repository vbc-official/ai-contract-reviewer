# AI Contract Reviewer

> **EN:** Audit contracts for risky clauses, missing protections, obligations, and redline suggestions | **VI:** Rà soát rủi ro điều khoản hợp đồng, nghĩa vụ pháp lý và gợi ý phương án đàm phán sửa đổi
> **Target Users / Đối tượng:** Founders, Ops, Procurement / Chủ doanh nghiệp, Mua hàng, Vận hành | **Group:** Global Bilingual | **Categories:** `Business, Documents`

Audit contracts for risky clauses, missing protections, obligations, and redline suggestions. Rà soát rủi ro điều khoản hợp đồng, nghĩa vụ pháp lý và gợi ý phương án đàm phán sửa đổi.

---

## When to Use / Khi nào sử dụng

- Review a draft or counterparty contract before signing (NDA, MSA, SOW, SaaS, Vendor, Agency, Lease, Employment).
- Identify High, Medium, and Low risk clauses with plain-language business impact.
- Generate ready-to-paste redline replacement wording and fallback negotiation positions.
- Extract key dates, payment terms, renewal windows, SLAs, and termination obligations into a summary table.
- Compare a vendor's paper against company procurement standards or mutual fairness benchmarks.

## Workflow / Quy trình thực hiện

1. **Contract Triage & Metadata Extraction**:
2. **Core Risk Audit (6 Mandatory Pillars)**:
3. **Risk-Level Scoring**:
4. **Redline & Negotiation Playbook**:
5. **Missing Protections & Obligation Matrix**:

## Inside This Skill / Tài liệu bên trong

- [skills/ai-contract-reviewer/SKILL.md](./skills/ai-contract-reviewer/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-contract-reviewer/references/templates.md](./skills/ai-contract-reviewer/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-contract-reviewer.git
```

### Antigravity (Plugin)
Copy `ai-contract-reviewer/` into your plugins directory / Chép thư mục `ai-contract-reviewer/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-contract-reviewer\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-contract-reviewer/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-contract-reviewer/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-contract-reviewer/SKILL.md` and bilingual templates in `skills/ai-contract-reviewer/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Review a draft or counterparty contract before signing (NDA, MSA, SOW, SaaS, Vendor, Agency, Lease, Employment)"*
- *"Identify High, Medium, and Low risk clauses with plain-language business impact"*
- *"Generate ready-to-paste redline replacement wording and fallback negotiation positions"*

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng). |

Mẫu HTML/CSS in A4 chuẩn được đính kèm tại `templates/mau-van-ban-a4-nd30.html`.

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
