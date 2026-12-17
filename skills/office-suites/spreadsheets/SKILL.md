---
name: spreadsheets
description: "Tổ chức và phân tích bảng tính, thiết kế công thức, kiểm tra đối chiếu và trình bày kết quả với giả định rõ ràng."
metadata:
  type: specialist
  category: office
  edition: independent-public
  related-skills:
    - financial-budget
    - flow-data-contract-specialist
    - visualize
---

# Spreadsheets

## Overview

Tổ chức và phân tích bảng tính, thiết kế công thức, kiểm tra đối chiếu và trình bày kết quả với giả định rõ ràng.

Đây là bản public được viết độc lập cho dự án này, không phải bản sao của skill plugin.

## When to Activate

- Cần tạo hoặc chỉnh XLSX, CSV hoặc bảng dữ liệu.
- Cần làm sạch dữ liệu, xây công thức hoặc phân tích chênh lệch.
- Cần kiểm tra logic và độ nhất quán của một mô hình bảng tính.

## Inputs

- File nguồn và ý nghĩa từng trường.
- Kết quả cần tính, kỳ dữ liệu, đơn vị và quy tắc nghiệp vụ.
- Định dạng đầu ra và khả năng tính lại công thức của môi trường.

Nếu thiếu thông tin không chặn công việc, tiếp tục và ghi rõ giả định.
Chỉ hỏi các thông tin có thể thay đổi kết quả hoặc phạm vi.

## Workflow

### 1. Khảo sát dữ liệu

1. Đọc sheet, vùng dữ liệu, công thức và các liên kết ngoài.
2. Xác định khóa bản ghi, kỳ dữ liệu, đơn vị và quy mô.
3. Phân biệt 0, ô trống, lỗi và dữ liệu không áp dụng.

### 2. Thiết kế cấu trúc

1. Tách đầu vào, giả định, xử lý và kết quả.
2. Giữ dấu vết từ kết quả về dữ liệu nguồn.
3. Ưu tiên bảng có cột rõ nghĩa và tránh trộn đơn vị trong cùng cột.

### 3. Xử lý và tính toán

1. Kiểm tra bản ghi trùng và giá trị thiếu trước khi tổng hợp.
2. Dùng công thức có thể truy vết; không ghi đè công thức bằng số tĩnh ngoài yêu cầu.
3. Nếu thêm giả định, đánh dấu và nêu ảnh hưởng.

### 4. Kiểm tra

1. Đối chiếu tổng trước/sau biến đổi và thử một số dòng đại diện.
2. Kiểm tra mẫu số bằng 0, dấu âm, kỳ giao nhau và ngoại lệ.
3. Nếu công cụ không tính lại công thức, ghi rõ trạng thái chưa xác minh.

### 5. Trình bày

1. Hiển thị ngày, tiền tệ, phần trăm và đơn vị nhất quán.
2. Thêm ghi chú sử dụng và cách cập nhật.
3. Giao file cùng các phát hiện chính và giới hạn dữ liệu.

## Outputs

- Bảng tính hoặc bảng kết quả có cấu trúc.
- Từ điển trường và bảng giả định nếu cần.
- Kết quả đối chiếu và lỗi chưa xử lý.

## Working Outline

1. Inputs
2. Assumptions
3. Calculations
4. Summary
5. Checks

## Example Request

> Tổng hợp chi phí theo tháng và bộ phận, so sánh với ngân sách và chỉ ra các khoản có chênh lệch lớn.

## Quality Checklist

- [ ] Có khóa và ý nghĩa dữ liệu rõ.
- [ ] Công thức cùng logic giữa các dòng tương ứng.
- [ ] Không lẫn phần trăm với số thập phân.
- [ ] Kết quả đối chiếu được ghi nhận.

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

- `financial-budget`
- `flow-data-contract-specialist`
- `visualize`

## License

Bản hướng dẫn độc lập này dùng MIT; xem [LICENSE](LICENSE).
