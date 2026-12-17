---
name: visualize
description: "Chọn và xây hình thức trực quan phù hợp với câu hỏi: biểu đồ, sơ đồ, mô phỏng hoặc giao diện HTML tương tác bằng công cụ sẵn có."
metadata:
  type: specialist
  category: office
  edition: independent-public
  related-skills:
    - spreadsheets
    - presentations
    - ba-luong-tuong-tac
---

# Interactive Visualization

## Overview

Chọn và xây hình thức trực quan phù hợp với câu hỏi: biểu đồ, sơ đồ, mô phỏng hoặc giao diện HTML tương tác bằng công cụ sẵn có.

Đây là bản public được viết độc lập cho dự án này, không phải bản sao của skill plugin.

## When to Activate

- Cần giải thích dữ liệu hoặc quy trình bằng hình.
- Cần so sánh phương án, khám phá kịch bản hoặc tạo mô phỏng nhỏ.
- Cần làm biểu đồ hoặc sơ đồ dễ đọc trên nhiều kích thước.

## Inputs

- Câu hỏi người xem cần hiểu.
- Dữ liệu, quy tắc tính và mức chắc chắn.
- Môi trường chạy, yêu cầu xuất file và giới hạn phụ thuộc.

Nếu thiếu thông tin không chặn công việc, tiếp tục và ghi rõ giả định.
Chỉ hỏi các thông tin có thể thay đổi kết quả hoặc phạm vi.

## Workflow

### 1. Chọn cách thể hiện

1. Xác định so sánh, xu hướng, phân bố, quan hệ hay luồng.
2. Dùng bảng khi người xem cần tra giá trị chính xác.
3. Chỉ thêm tương tác nếu giúp trả lời câu hỏi.

### 2. Kiểm tra dữ liệu

1. Ghi đơn vị, kỳ dữ liệu và nguồn.
2. Tách dữ liệu thật, dữ liệu giả và kết quả mô phỏng.
3. Không biến giả định thành dữ kiện chỉ vì có biểu đồ.

### 3. Thiết kế

1. Chọn trục, tỷ lệ và màu phù hợp ý nghĩa.
2. Giữ nhãn đọc được và có cách phân biệt ngoài màu sắc.
3. Với tương tác, hiển thị lựa chọn đang áp dụng và cách reset.

### 4. Xây dựng

1. Ưu tiên HTML, CSS, SVG hoặc công cụ vẽ đã có.
2. Nếu dùng thư viện ngoài, kiểm tra nguồn, phiên bản và điều kiện sử dụng.
3. Không nhúng khóa truy cập hoặc dữ liệu riêng trong file xuất.

### 5. Kiểm tra và bàn giao

1. Đối chiếu giá trị đầu/cuối và tổng với nguồn.
2. Thử nội dung dài, màn hình hẹp và điều khiển bằng bàn phím khi có.
3. Giao file cùng chú giải và cách mở; nêu môi trường chưa kiểm thử.

## Outputs

- Hình trực quan hoặc file HTML/SVG theo yêu cầu.
- Chú giải nguồn, đơn vị và giả định.
- Hướng dẫn tương tác và giới hạn mô phỏng.

## Working Outline

1. Câu hỏi
2. Dữ liệu / giả định
3. Loại hình
4. Điều khiển
5. Kiểm tra giá trị
6. Giới hạn

## Example Request

> Tạo mô phỏng chi phí theo số người dùng với thanh điều chỉnh, ghi công thức, giả định và điểm hòa vốn minh họa.

## Quality Checklist

- [ ] Loại biểu đồ phù hợp câu hỏi.
- [ ] Trục và tỷ lệ không gây hiểu sai.
- [ ] Giá trị và bộ lọc có thể kiểm tra.
- [ ] Không có dữ liệu riêng hoặc phụ thuộc không rõ trong file.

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

- `spreadsheets`
- `presentations`
- `ba-luong-tuong-tac`

## License

Bản hướng dẫn độc lập này dùng MIT; xem [LICENSE](LICENSE).
