---
name: pdf
description: "Đọc, trích xuất, tổng hợp và tạo PDF; giữ dấu vết theo trang và kiểm tra bố cục trong giới hạn công cụ sẵn có."
metadata:
  type: specialist
  category: office
  edition: independent-public
  related-skills:
    - documents
    - spreadsheets
---

# PDF Workflows

## Overview

Đọc, trích xuất, tổng hợp và tạo PDF; giữ dấu vết theo trang và kiểm tra bố cục trong giới hạn công cụ sẵn có.

Đây là bản public được viết độc lập cho dự án này, không phải bản sao của skill plugin.

## When to Activate

- Cần đọc hoặc tóm tắt một PDF.
- Cần trích bảng, văn bản hoặc đối chiếu nội dung giữa các trang.
- Cần xuất tài liệu sang PDF để chia sẻ.

## Inputs

- File PDF hoặc tài liệu nguồn.
- Câu hỏi cần trả lời và phạm vi trang.
- Yêu cầu OCR, bố cục hoặc định dạng dữ liệu đầu ra.

Nếu thiếu thông tin không chặn công việc, tiếp tục và ghi rõ giả định.
Chỉ hỏi các thông tin có thể thay đổi kết quả hoặc phạm vi.

## Workflow

### 1. Khảo sát file

1. Xác định số trang, văn bản chọn được hay bản scan.
2. Kiểm tra xoay trang, bảng, hình và các trang khó đọc.
3. Chỉ dùng công cụ OCR hoặc đọc PDF đang có quyền sử dụng.

### 2. Trích xuất có dấu vết

1. Giữ số trang cho mỗi nội dung quan trọng.
2. Với bảng, kiểm tra tiêu đề lặp, ô gộp và hàng qua trang.
3. Ghi độ chắc chắn của OCR ở số liệu quan trọng.

### 3. Phân tích hoặc biên tập

1. Trả lời đúng câu hỏi và phạm vi được yêu cầu.
2. Không suy đoán chữ mờ hoặc giá trị bị cắt.
3. Nếu cần tạo PDF, hoàn thiện nội dung trong định dạng chỉnh sửa được trước.

### 4. Kiểm tra đầu ra

1. Đối chiếu mẫu trích xuất với trang gốc.
2. Kiểm tra ký tự tiếng Việt, dấu âm, dấu thập phân và đơn vị.
3. Nếu đã xuất PDF, kiểm tra số trang và phần nội dung có nguy cơ bị tràn.

### 5. Bàn giao

1. Giao PDF hoặc bảng trích xuất kèm tham chiếu trang.
2. Nêu phần chưa đọc được hoặc chưa render kiểm tra.
3. Giữ file nguồn để người dùng có thể sửa tiếp nếu được yêu cầu.

## Outputs

- Bản tóm tắt hoặc dữ liệu trích xuất có tham chiếu trang.
- PDF đầu ra khi có yêu cầu tạo file.
- Danh sách lỗi OCR hoặc vùng không đủ rõ.

## Working Outline

1. Trang nguồn
2. Nội dung / trường
3. Giá trị
4. Độ chắc chắn
5. Ghi chú

## Example Request

> Trích bảng phí từ một PDF, giữ cột mức phí, điều kiện áp dụng, đơn vị và số trang nguồn.

## Quality Checklist

- [ ] Nội dung trích xuất không mất điều kiện hoặc chú thích.
- [ ] Số liệu quan trọng đã đối chiếu.
- [ ] Không nhận OCR chưa kiểm tra là dữ liệu chắc chắn.
- [ ] File mở được và có đủ trang trong khả năng kiểm tra.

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
- `spreadsheets`

## License

Bản hướng dẫn độc lập này dùng MIT; xem [LICENSE](LICENSE).
