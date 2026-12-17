---
name: ba-ve-luong
description: "Chuyển quy trình thành sơ đồ chỉnh sửa được, có nhãn bước, vai trò, điều kiện rẽ nhánh và chú giải rõ ràng."
metadata:
  type: specialist
  category: product
  edition: independent-public
  related-skills:
    - business-analyst
    - ba-phac-luong
    - ba-trinh-bay-luong
    - ba-luong-tuong-tac
---

# BA: Vẽ luồng nghiệp vụ

## Overview

Chuyển quy trình thành sơ đồ chỉnh sửa được, có nhãn bước, vai trò, điều kiện rẽ nhánh và chú giải rõ ràng.

Đây là bản public được viết độc lập cho dự án này, không phải bản sao của skill plugin.

## When to Activate

- Cần file sơ đồ để sửa tiếp.
- Cần chuyển đặc tả nghiệp vụ thành flowchart hoặc user flow.

## Inputs

- Mô tả quy trình hoặc sơ đồ hiện có.
- Vai trò, điều kiện, ngoại lệ và định dạng mong muốn.

Nếu thiếu thông tin không chặn công việc, tiếp tục và ghi rõ giả định.
Chỉ hỏi các thông tin có thể thay đổi kết quả hoặc phạm vi.

## Workflow

### 1. Lập mô hình

1. Chốt bước, vai trò, trạng thái và các nhánh.
2. Ghi ID ổn định để truy vết về đặc tả.

### 2. Chọn định dạng

1. Chọn Excalidraw nếu có công cụ tạo và kiểm tra hợp lệ.
2. Nếu không có, dùng Mermaid hoặc định dạng người dùng chấp nhận; nói rõ khác biệt.

### 3. Dàn sơ đồ

1. Dùng một hướng đọc chính và chia lane khi vai trò cần phân biệt.
2. Đặt quyết định thành nút có các cạnh được gắn điều kiện.

### 4. Kiểm tra

1. Rà đường kết nối, nhánh kết thúc và nhãn bị thiếu.
2. Kiểm tra file mở được khi có công cụ; không khẳng định đã mở nếu chưa kiểm tra.

### 5. Bàn giao

1. Giao file nguồn chỉnh sửa được và preview nếu tạo được.
2. Giữ danh sách giả định và bước cần người dùng xác nhận.

## Outputs

- Sơ đồ hoặc nội dung theo định dạng đã chọn.
- Mô tả vai trò, nhánh và giả định.
- Hướng dẫn sử dụng hoặc chỉnh sửa nếu có file.

## Working Outline

1. ID bước
2. Vai trò
3. Hành động
4. Điều kiện
5. Bước kế tiếp

## Example Request

> Mô hình hóa một yêu cầu cần tạo, kiểm tra, phê duyệt hoặc trả lại; giữ rõ vai trò người tạo và người duyệt.

## Quality Checklist

- [ ] Mọi nhánh có ý nghĩa và điểm kết thúc rõ.
- [ ] Không tự bổ sung quy tắc chưa xác nhận.
- [ ] File và các thao tác thực tế được kiểm tra trong khả năng công cụ.
- [ ] Phân biệt bản tổng quan với bản đầy đủ.

## Rules

- Dùng ngôn ngữ và mức chi tiết phù hợp với người dùng.
- Tách dữ kiện, giả định và ví dụ; không tự điền số liệu như thông tin thật.
- Chỉ dùng nguồn và tài sản có quyền sử dụng.
- Kiểm tra công cụ và thư viện có sẵn trước khi cam kết tạo file.
- Nếu không thể tạo file, giao cấu trúc nội dung và nói rõ giới hạn.
- Không tự gửi, xuất bản hoặc chia sẻ tài liệu nếu chưa được yêu cầu.
- Không khẳng định đã kiểm tra thứ chưa thực sự kiểm tra.

## Dependencies and Limits

Skill là hướng dẫn thao tác cho AI agent, không phải chương trình tự chạy.
Cần môi trường hỗ trợ đọc/ghi file và công cụ tương ứng nếu yêu cầu xuất tài liệu.
Không phụ thuộc API nội bộ, tài sản mẫu hoặc runtime riêng của một nhà cung cấp.
Mỗi công cụ hoặc thư viện bổ sung vẫn có điều kiện sử dụng riêng.

## Skill Links

- `business-analyst`
- `ba-phac-luong`
- `ba-trinh-bay-luong`
- `ba-luong-tuong-tac`

## License

Bản hướng dẫn độc lập này dùng MIT; xem [LICENSE](LICENSE).
