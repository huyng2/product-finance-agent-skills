---
name: financial-budget
description: "Lập ngân sách và theo dõi thực tế, dự báo và chênh lệch với giả định, kỳ dữ liệu và quy tắc dấu rõ ràng."
metadata:
  type: specialist
  category: finance
  edition: independent-public
  related-skills:
    - presentations
    - spreadsheets
    - stakeholder-management
---

# Financial Budget

## Overview

Lập ngân sách và theo dõi thực tế, dự báo và chênh lệch với giả định, kỳ dữ liệu và quy tắc dấu rõ ràng.

Đây là bản public được viết độc lập cho dự án này, không phải bản sao của skill plugin.

## When to Activate

- Cần lập hoặc rà ngân sách theo kỳ và đơn vị.
- Cần so sánh actual, budget và forecast.

## Inputs

- Danh mục thu/chi, kỳ, đơn vị tiền và nguồn dữ liệu.
- Giả định về tăng trưởng, giá, khối lượng và nhân lực.

Nếu thiếu thông tin không chặn công việc, tiếp tục và ghi rõ giả định.
Chỉ hỏi các thông tin có thể thay đổi kết quả hoặc phạm vi.

## Workflow

### 1. Chốt quy ước

1. Xác định kỳ, tiền tệ, đơn vị và quy tắc dấu.
2. Phân biệt chi phí, dòng tiền và các khoản đầu tư.

### 2. Thiết kế đầu vào

1. Tách dữ liệu thực tế, giả định và ngân sách được duyệt.
2. Ghi phiên bản và người xác nhận giả định.

### 3. Tính kế hoạch

1. Tính theo driver có cơ sở, như đơn giá nhân khối lượng.
2. Phân biệt khoản lặp lại, khoản một lần và phần chưa chắc chắn.

### 4. Phân tích chênh lệch

1. Chênh lệch tuyệt đối = actual - budget theo quy ước đã ghi.
2. Chỉ tính tỷ lệ khi mẫu số có ý nghĩa; xử lý budget bằng 0 riêng.

### 5. Đối chiếu và trình bày

1. Kiểm tra tổng theo tháng và theo đơn vị.
2. Ghi rõ chênh lệch thuận lợi/bất lợi phụ thuộc loại khoản mục.

## Outputs

- Dàn ý và nội dung báo cáo có thể chỉnh sửa.
- Bảng dữ liệu hoặc mẫu nhập phù hợp mục tiêu.
- Nguồn, giả định và danh sách quyết định hoặc câu hỏi còn mở.

## Working Outline

1. Quy ước
2. Giả định
3. Ngân sách theo driver
4. Actual / Budget / Forecast
5. Chênh lệch và nguyên nhân
6. Kiểm tra tổng

## Example Request

> Tạo financial budget bằng dữ liệu minh họa, ghi rõ thông tin chưa có và các quyết định cần người phụ trách xác nhận.

## Quality Checklist

- [ ] Nguồn và kỳ dữ liệu rõ ràng.
- [ ] Số liệu giả được gắn nhãn minh họa.
- [ ] Không tự ghi quyết định là đã duyệt.
- [ ] Nội dung gắn với hành động hoặc quyết định cần hỗ trợ.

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

- `presentations`
- `spreadsheets`
- `stakeholder-management`

## License

Bản hướng dẫn độc lập này dùng MIT; xem [LICENSE](LICENSE).
