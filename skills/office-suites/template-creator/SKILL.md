---
name: template-creator
description: "Thiết kế template tài liệu, bảng tính hoặc bài trình chiếu từ yêu cầu và mẫu được phép sử dụng; tách nội dung cố định khỏi trường cần điền."
metadata:
  type: specialist
  category: office
  edition: independent-public
  related-skills:
    - documents
    - presentations
    - spreadsheets
---

# Reusable Template Creator

## Overview

Thiết kế template tài liệu, bảng tính hoặc bài trình chiếu từ yêu cầu và mẫu được phép sử dụng; tách nội dung cố định khỏi trường cần điền.

Đây là bản public được viết độc lập cho dự án này, không phải bản sao của skill plugin.

## When to Activate

- Cần tạo mẫu dùng lại cho nhiều kỳ hoặc nhiều đội.
- Cần chuẩn hóa các tài liệu đang có cấu trúc tương tự.
- Cần định nghĩa đầu vào, placeholder và quy tắc kiểm tra cho một template.

## Inputs

- Loại tài liệu và những lần sử dụng dự kiến.
- Mẫu có quyền sử dụng hoặc yêu cầu cấu trúc.
- Trường đầu vào, ví dụ minh họa và quy tắc bắt buộc.

Nếu thiếu thông tin không chặn công việc, tiếp tục và ghi rõ giả định.
Chỉ hỏi các thông tin có thể thay đổi kết quả hoặc phạm vi.

## Workflow

### 1. Xác định phạm vi tái sử dụng

1. Phân tích phần giống và khác giữa các lần dùng.
2. Kiểm tra quyền sử dụng mẫu trước khi sao chép tài sản.
3. Không đóng gói dữ liệu thật thành nội dung mặc định.

### 2. Thiết kế schema

1. Đặt tên trường rõ nghĩa và khai báo kiểu dữ liệu.
2. Đánh dấu required, optional và điều kiện hiển thị.
3. Ghi đơn vị, định dạng và giá trị được chấp nhận.

### 3. Tạo mẫu

1. Tách hướng dẫn biên soạn khỏi nội dung xuất cuối.
2. Dùng placeholder nhất quán, không để số liệu minh họa giống dữ liệu đã xác nhận.
3. Giữ cấu trúc dễ đọc và có thể chỉnh sửa.

### 4. Kiểm chứng

1. Thử với một bộ dữ liệu minh họa đầy đủ.
2. Thử trường bị thiếu, nội dung dài và phần không áp dụng.
3. Kiểm tra không còn placeholder bắt buộc chưa điền trong đầu ra cuối.

### 5. Đóng gói

1. Giao mẫu, schema, ví dụ và hướng dẫn cập nhật.
2. Ghi phiên bản và lịch sử thay đổi cấu trúc.
3. Nêu rõ công cụ phụ thuộc và phần chưa được tự động hóa.

## Outputs

- Template có placeholder.
- Schema đầu vào và quy tắc kiểm tra.
- Ví dụ dữ liệu giả và hướng dẫn sử dụng.

## Working Outline

1. Tên trường
2. Kiểu
3. Bắt buộc
4. Điều kiện
5. Ví dụ giả
6. Quy tắc kiểm tra

## Example Request

> Tạo mẫu báo cáo tháng với kỳ báo cáo, KPI, phân tích chênh lệch, rủi ro và hành động tiếp theo.

## Quality Checklist

- [ ] Tài sản nguồn có quyền sử dụng.
- [ ] Không còn dữ liệu riêng trong mẫu.
- [ ] Trường bắt buộc và điều kiện hiển thị rõ.
- [ ] Có ví dụ giúp kiểm tra cách dùng.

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

- `documents`
- `presentations`
- `spreadsheets`

## License

Bản hướng dẫn độc lập này dùng MIT; xem [LICENSE](LICENSE).
