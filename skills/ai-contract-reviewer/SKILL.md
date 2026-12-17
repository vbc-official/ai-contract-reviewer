---
name: ai-contract-reviewer
description: Audit contracts for risky clauses, missing protections, obligations, and redline suggestions. / Rà soát rủi ro điều khoản hợp đồng, nghĩa vụ pháp lý và gợi ý phương án đàm phán sửa đổi.
metadata:
  title: AI Contract Reviewer
  group: Global Bilingual
  target_users: Founders, Ops, Procurement / Chủ doanh nghiệp, Mua hàng, Vận hành
  menu_categories:
    - Business
    - Documents
  version: "1.0.0"
---

# AI Contract Reviewer

Audit commercial contracts, MSAs, SaaS agreements, NDAs, vendor contracts, and employment/service agreements to surface hidden risks, missing protections, key obligations, and practical redline wording. / Rà soát hợp đồng thương mại, MSA, SaaS, NDA, hợp đồng nhà cung cấp và hợp đồng dịch vụ nhằm phát hiện rủi ro tiềm ẩn, điều khoản thiếu hụt, nghĩa vụ chính và đề xuất câu chữ sửa đổi thực tế.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

Activate this skill when the user needs to:
- Review a draft or counterparty contract before signing (NDA, MSA, SOW, SaaS, Vendor, Agency, Lease, Employment).
- Identify High, Medium, and Low risk clauses with plain-language business impact.
- Generate ready-to-paste redline replacement wording and fallback negotiation positions.
- Extract key dates, payment terms, renewal windows, SLAs, and termination obligations into a summary table.
- Compare a vendor's paper against company procurement standards or mutual fairness benchmarks.

Kích hoạt kỹ năng này khi người dùng cần:
- Rà soát hợp đồng nháp hoặc hợp đồng từ đối tác trước khi ký (NDA, MSA, SOW, SaaS, Nhà cung cấp, Agency, Thuê mặt bằng, Lao động).
- Phân loại rủi ro Mức Cao, Trung bình, Thấp kèm tác động kinh doanh dễ hiểu.
- Tạo nội dung sửa đổi (redline) sẵn sàng dán vào hợp đồng và phương án dự phòng khi đàm phán.
- Trích xuất mốc thời gian, điều khoản thanh toán, gia hạn tự động, SLA và nghĩa vụ chấm dứt hợp đồng.
- Đối chiếu hợp đồng đối tác với tiêu chuẩn mua hàng nội bộ hoặc thông lệ thương mại công bằng.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Collect or infer from the user's prompt:
1. **Contract Text / File**: Full text, pasted clauses, or uploaded contract document.
2. **User's Side & Role**: Buyer/Client, Vendor/Service Provider, Employer, or Landlord/Tenant. (Default: assume the user is the reviewing party receiving the counterparty's paper).
3. **Jurisdiction & Governing Law**: Country/state law if stated (e.g., Vietnam Civil Code / Commercial Law, Delaware, Singapore, English law).
4. **Deal Context & Leverage**: Contract value, urgency, strategic importance, and risk appetite (Conservative / Balanced / Growth).
5. **Focus Areas**: Specific concerns such as IP ownership, liability cap, auto-renewal, exclusivity, or payment delays.

Nếu thiếu thông tin, áp dụng mặc định thông minh:
- Nếu chưa rõ vai trò, ưu tiên bảo vệ bên nhận hợp đồng (reviewing party) và ghi chú rõ giả định.
- Nếu chưa có giá trị hợp đồng, đánh dấu mức trần trách nhiệm (liability cap) cần gắn với tổng giá trị thanh toán 12 tháng gần nhất.
- Nếu thiếu thông tin luật điều chỉnh, rà soát theo nguyên tắc thương mại quốc tế phổ biến và nhắc người dùng kiểm tra luật địa phương.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Contract Triage & Metadata Extraction**:
   - Identify contract type, parties, effective date, initial term, renewal mechanism, governing law, dispute venue, and currency.
2. **Core Risk Audit (6 Mandatory Pillars)**:
   - **IP & Deliverables**: Background IP vs. foreground IP ownership, license scope, work-for-hire traps, open-source/third-party IP warranties.
   - **Confidentiality & Data**: Mutual vs. one-way NDA, survival period (3-5 years typical), personal data/GDPR/PDPD compliance, breach notification SLA (e.g., 24-72 hours).
   - **Liability & Indemnification**: Uncapped liability, consequential damages waiver, symmetry of indemnity, liability cap multiple (e.g., 1x annual fees, 2x super-cap for data/IP).
   - **Termination & Lock-in**: Termination for convenience, cure periods (e.g., 15-30 days), auto-renewal opt-out windows, transition/exit assistance.
   - **Payment & Commercials**: Net payment days (Net 15/30/45), late fee fairness, disputed invoice holdback rights, price escalation caps (e.g., max 3-5%/yr).
   - **Scope, SLA & Non-Compete**: Ambiguous deliverables, unilateral scope change, overly broad exclusivity, or unenforceable non-solicitation.
3. **Risk-Level Scoring**:
   - Assign **High** (deal-breaker / severe financial, IP, or operational exposure), **Medium** (unbalanced / needs negotiation), or **Low** (minor cleanup / market-standard variance).
4. **Redline & Negotiation Playbook**:
   - For every High and Medium issue, write exact replacement wording ("Proposed Redline") plus a "Fallback Position" if the counterparty pushes back.
   - Distinguish must-have protections from nice-to-have trade-offs so the user can negotiate efficiently.
5. **Missing Protections & Obligation Matrix**:
   - List standard clauses missing from the draft (e.g., Force Majeure, Data Return/Deletion, Limitation on Publicity, Dispute Resolution).
   - Summarize ongoing obligations with owner, trigger, and deadline.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Deliver the review in this structured format:
1. **Non-Legal-Advice Disclaimer / Lưu ý miễn trừ trách nhiệm**: Clear statement that this is a commercial/operational risk review, not formal legal representation; recommend licensed counsel for high-stakes execution.
2. **Executive Snapshot**: Contract type, Party role assumed, Overall Risk Rating (High/Medium/Low), Top 3 Deal-Breakers, and Sign/Negotiate/Reject recommendation.
3. **Risk & Redline Table**: Columns for `Clause / Điều khoản`, `Risk Level`, `Issue & Business Impact`, `Proposed Redline (Copy-Paste)`, and `Fallback Position`.
4. **Missing Protections Checklist**: Bullet list of absent safeguards with recommended additions.
5. **Key Obligations & Dates Tracker**: Table of Payment, Renewal/Notice, SLA, and Termination deadlines.
6. **Negotiation Email / Message Script**: Short, polite, firm cover note ready to send to the counterparty.

### Bilingual Redline Style Guide / Nguyên tắc viết câu chữ sửa đổi
- Keep redlines concise, commercially balanced, and free of ambiguous adjectives ("reasonable", "promptly" without a day count).
- Always anchor timelines to exact calendar or business days (e.g., `15 business days`, `30 calendar days`).
- Pair every High-risk deletion with a constructive replacement so negotiations stay solution-oriented.
- Khi viết tiếng Việt, sử dụng thuật ngữ pháp lý thương mại chuẩn (ví dụ: `vi phạm nghĩa vụ trọng yếu`, `bất khả kháng`, `bồi thường thiệt hại trực tiếp`, `thời gian khắc phục`).
- Highlight any clause that conflicts with local mandatory law (such as statutory notice periods or unenforceable penalty caps).

### Common Trap Clauses to Watch / Các bẫy điều khoản thường gặp
- **Unilateral Amendment**: Vendor can update terms or pricing anytime on a website URL without written notice.
- **Broad Indemnity**: Client indemnifies Vendor even for Vendor's own negligence or third-party IP infringement.
- **Silent Auto-Renewal**: Short 15-day opt-out window buried 90 days before expiration.
- **Bồi thường không giới hạn**: Điều khoản bắt bên mua chịu mọi thiệt hại gián tiếp hoặc mất lợi nhuận không có trần giới hạn.
- **Chuyển nhượng tự do một chiều**: Đối tác được chuyển giao hợp đồng cho bên thứ ba mà không cần sự đồng ý bằng văn bản.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Before finalizing the response, verify every item:
- [ ] Non-legal-advice disclaimer is prominently included in the user's language.
- [ ] All 6 core pillars (IP, Confidentiality/Data, Liability/Indemnity, Termination, Payment, Scope/Exclusivity) are checked or marked N/A with reason.
- [ ] Every High and Medium risk includes concrete, copy-pasteable redline wording and a fallback option.
- [ ] Quoted clause numbers and terms match the user's provided text without fabrication.
- [ ] No em-dash or en-dash characters are used; formatting follows [references/templates.md](./references/templates.md).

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
