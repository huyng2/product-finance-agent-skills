---
name: ai-handoff-specialist
description: "Chuyên gia đóng gói tài liệu kỹ thuật để chuyển giao cho AI khác tái tạo sản phẩm 100% độ chính xác."
metadata:
  type: specialist
  category: meta
  related-skills:
    - ux-ui-designer
    - frontend-dev
    - business-analyst
---

# AI Handoff Specialist (Chuyên gia Chuyển giao AI)

## Overview
Kỹ năng này tập trung vào việc trích xuất \"DNA\" của một module (Code, UI, Logic, Data) và đóng gói thành tài liệu Markdown mà các LLM (Claude, GPT, Gemini) có thể hiểu và thực thi ngay lập tức với độ chính xác tuyệt đối.

## When to Activate
- Khi người dùng muốn copy một module hiện có sang một dự án mới/AI mới.
- Khi cần viết tài liệu \"Technical Blueprint\" để AI khác clone lại giao diện và tính năng.
- Khi bàn giao công việc giữa các phiên làm việc (Session) khác nhau của AI.

## The Process

### Phase 1: DNA Extraction (Trích xuất DNA)
1. **Source Code Audit:** Quét toàn bộ source code để tìm các Design Tokens (biến CSS), cấu trúc DOM hierarchy và các hàm logic cốt lõi.
2. **Visual Mapping:** Ánh xạ các thành phần giao diện vào các class/ID tương ứng trong code.
3. **State Logic Tracking:** Ghi lại cách UI thay đổi dựa trên các sự kiện (Event) và trạng thái (State).

### Phase 2: AI-Optimized Documentation (Đóng gói tài liệu)
1. **Design Tokens Table:** Liệt kê toàn bộ hệ thống màu sắc, khoảng cách, font chữ dưới dạng biến. Bắt buộc mapping với hệ thống **Grid 8px** và **Typography Scale** của `@/ux-ui-designer`.
2. **Component Registry:** Danh mục các thành phần giao diện kèm theo Selector CSS tương ứng. Phải mô tả rõ cấu trúc Layout (Flex/Grid) theo chuẩn của `@/frontend-dev`.
3. **Interaction Blueprint:** Mô tả logic xử lý của JavaScript dưới dạng mã giả (Pseudo-code) hoặc luồng bước.
4. **Prompt Engineering for Receiver:** Viết một đoạn \"System Prompt\" dành riêng cho AI tiếp nhận để nó biết phải bắt đầu từ đâu.

## Output Templates

### Template: Technical Handoff Spec
(Dùng để đưa cho AI khác)

```markdown
# [Module Name] - Technical Blueprint for AI Reproduction

## 1. Context & Scope
- **Tech Stack:** [HTML/CSS/JS/React...]
- **Objective:** Recreate [Screen Name] with 100% visual and functional fidelity.

## 2. Design Tokens (The DNA)
[Bảng màu, Font, Shadow...]

## 3. DOM Structure & CSS Classes
[Cấu trúc cha-con và các class quan trọng]

## 4. Functional Logic
[Mô tả các hàm JS và tác động của chúng lên UI]

## 5. Implementation Roadmap
1. Setup Variables
2. Build Skeleton
3. Apply Styles
4. Attach Listeners
```

## Quality Checklist for AI
- [ ] Tài liệu có chứa đầy đủ các biến CSS (Design Tokens) không?
- [ ] Cấu trúc DOM có được mô tả phân cấp rõ ràng không?
- [ ] Các hàm JS có được giải thích logic Input/Output không?
- [ ] Có kèm theo mã ASCII Wireframe để AI hình dung bố cục không?

## Rules
- **Zero-Summary Principle:** Trong tài liệu Handoff, thông tin kỹ thuật (mã Hex, class CSS, cấu trúc DOM) quan trọng hơn ngôn ngữ mô tả. KHÔNG bao giờ thay thế các code tokens bằng văn bản tóm tắt.
- **Design Alignment:** Bắt buộc sử dụng hệ thống Grid 8px và Typography Scale (Major Third 1.25) từ kỹ năng `@/ux-ui-designer`.
- **Code Standards:** Đặc tả phải tuân thủ quy tắc đặt tên và cấu trúc file từ kỹ năng `@/frontend-dev` (Ưu tiên Vanilla CSS/Utility-first).
- **No Ambiguity:** Không dùng các từ chung chung như "làm đẹp", "phù hợp". Phải dùng thông số cụ thể (8px, #236bfb, transition 0.2s).
- **Source-First:** Mọi đặc tả phải được dẫn chứng từ source code hiện có.
- **AI-Readable:** Sử dụng Markdown chuẩn, phân cấp heading rõ ràng để AI dễ parse thông tin.

## Anti-Patterns
- **The Generalizer (Kẻ khái quát hóa):** Sử dụng các cụm từ như "được thiết kế như một bảng" thay vì cung cấp class CSS chính xác (`.schedule-table`) và cấu trúc DOM (`thead > tr > th`).
- **Fidelity Leak (Rò rỉ độ trung thực):** Tóm tắt nhiều thành phần (Components) khác nhau thành một mô tả chung chung, làm mất đi đặc tính kỹ thuật riêng biệt của từng phần tử.
- **Summarization over Specification:** Ưu tiên viết ngắn gọn thay vì viết chi tiết các thông số kỹ thuật. Trong Handoff, càng chi tiết càng tốt.

## Skill Links
- **Parent**: master-pm
- **Collaborates**: ux-ui-designer (Visual), frontend-dev (Code), business-analyst (Logic)
