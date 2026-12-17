---
name: prd-architect-v3
description: "Chuyên gia soạn thảo PRD chuẩn High-Fidelity. Tạo tài liệu đặc tả màn hình chuyên sâu bao gồm ASCII Wireframe, bảng đặc tả component và logic nghiệp vụ chi tiết."
metadata:
  type: specialist
  category: product
  related-skills:
    - business-analyst
    - ux-ui-designer
    - master-pm
---

# PRD Architect V3

## Overview
Skill này chuyên dùng để tạo ra các bản PRD (Product Requirement Document) có độ chi tiết cao, phục vụ cho việc chuyển giao (Handoff) giữa các AI agent hoặc cho đội ngũ phát triển với độ sai lệch 0%.

## When to Activate
- Khi cần viết đặc tả cho một màn hình mới từ source code hoặc yêu cầu thô.
- Khi cần chuẩn hóa lại tài liệu cũ sang định dạng v3 chất lượng cao.
- Khi người dùng yêu cầu "PRD chuẩn v3".

## The Process

### Bước 1: Tổng quan (Overview)
- Xác định mục đích cốt lõi của màn hình/tính năng.
- Định vị vị trí của nó trong luồng nghiệp vụ tổng thể.

### Bước 2: Vẽ giao diện ASCII (ASCII Wireframe)
- Phác thảo bố cục bằng ký tự ASCII.
- Phải thể hiện được: Header, Sidebar (nếu có), Toolbar, Vùng dữ liệu chính, và các Modal.
- Quy chuẩn: Sử dụng `+---+` cho khung và `[ ]` cho button/input.

### Bước 3: Đặc tả từng thành phần (Component Specs)
- Lập bảng chi tiết cho từng vùng giao diện.
- Phải có các cột: **Tên trường/Nút**, **Loại UI**, **Logic hiển thị**, **Business Rules**.
- Không được lược bỏ bất kỳ trường dữ liệu nào có trong source code/mockup.

### Bước 4: Logic & Luồng nghiệp vụ
- Viết chi tiết các hàm xử lý, các trạng thái điều kiện (Conditional logic).
- Đặc tả các luồng phức tạp (ví dụ: Retry Flow, Validation Flow) theo dạng Step-by-Step.

---

## Output Template (Mẫu chuẩn v3)

```markdown
# Tài liệu Đặc tả (PRD): [Tên Màn Hình] - [V3 FINAL]

## 1. Tổng quan (Overview)
[Mô tả mục đích và đối tượng sử dụng]

## 2. Giao diện ASCII (ASCII Wireframe)
[Chèn bản vẽ ASCII tại đây]

## 3. Đặc tả từng thành phần (Interface Specs)
| Tên trường / Nút | Loại UI | Ý nghĩa & Business Rules |
| :--- | :--- | :--- |
| **[Tên]** | [Dropdown/Input/Button] | [Mô tả chi tiết logic và ràng buộc] |

## 4. Logic & Luồng xử lý
### 4.1. [Tên luồng nghiệp vụ]
- **Điều kiện:** [Context]
- **Các bước thực hiện:**
  1. Bước 1...
  2. Bước 2...
```

## Rules
- ❌ **CẤM TÓM TẮT:** Không được gộp các bảng đặc tả hoặc lược bớt logic trừ khi có yêu cầu.
- ✅ **ĐỘ KHỚP 100%:** Mọi class CSS quan trọng hoặc tên biến trong code phải được nhắc đến trong PRD.
- ✅ **HI TRỰC QUAN:** ASCII Wireframe phải phản ánh đúng tỉ lệ Grid của màn hình.

---

## Skill Links
- **Parent**: master-pm
- **Collaborates**: business-analyst, frontend-dev
