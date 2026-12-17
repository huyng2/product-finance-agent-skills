---
name: ba-luong-tuong-tac
description: "Tạo góc nhìn quy trình có thể bấm vào từng bước hoặc vai trò để xem giải thích, dữ liệu và quy tắc liên quan."
metadata:
  type: specialist
  category: product
  edition: independent-public
  related-skills:
    - business-analyst
    - ba-phac-luong
    - ba-ve-luong
    - ba-trinh-bay-luong
---

# BA: Luồng tương tác

## Overview

Tạo góc nhìn quy trình có thể bấm vào từng bước hoặc vai trò để xem giải thích, dữ liệu và quy tắc liên quan.

Đây là bản public được viết độc lập cho dự án này, không phải bản sao của skill plugin.

## When to Activate

- Cần khám phá một luồng nhiều bước bằng tương tác.
- Cần bấm vai trò hoặc nút để xem thông tin chi tiết.

## Inputs

- Mô tả quy trình hoặc sơ đồ hiện có.
- Vai trò, điều kiện, ngoại lệ và định dạng mong muốn.

Nếu thiếu thông tin không chặn công việc, tiếp tục và ghi rõ giả định.
Chỉ hỏi các thông tin có thể thay đổi kết quả hoặc phạm vi.

## Workflow

### 1. Chuẩn hóa dữ liệu luồng

1. Mỗi nút có ID, nhãn, vai trò và mô tả.
2. Mỗi cạnh có nguồn, đích và điều kiện nếu là nhánh.

### 2. Thiết kế tương tác

1. Chọn thao tác chọn nút, xem chi tiết, lọc vai trò và reset.
2. Cho phép đọc được thông tin mà không chỉ dựa vào màu sắc.

### 3. Xây dựng

1. Ưu tiên công cụ có sẵn; có thể dùng React Flow nếu dự án đã hỗ trợ.
2. Với file độc lập, dùng HTML/SVG và không nhúng dữ liệu riêng.

### 4. Kiểm tra

1. Thử mọi loại nút, nhánh và trường hợp không có dữ liệu.
2. Kiểm tra chọn nút, reset và nội dung chi tiết khớp mô hình.

### 5. Bàn giao

1. Giao mã nguồn hoặc file chạy được cùng cách mở.
2. Ghi rõ phụ thuộc và môi trường đã kiểm thử.

## Outputs

- Sơ đồ hoặc nội dung theo định dạng đã chọn.
- Mô tả vai trò, nhánh và giả định.
- Hướng dẫn sử dụng hoặc chỉnh sửa nếu có file.

## Working Outline

1. Node ID
2. Vai trò
3. Nội dung chi tiết
4. Dữ liệu vào / ra
5. Quy tắc / nhánh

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
- `ba-ve-luong`
- `ba-trinh-bay-luong`

## License

Bản hướng dẫn độc lập này dùng MIT; xem [LICENSE](LICENSE).
