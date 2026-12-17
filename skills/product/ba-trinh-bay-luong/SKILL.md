---
name: ba-trinh-bay-luong
description: "Biên tập sơ đồ nghiệp vụ để dễ review và trình bày, giữ nguyên ý nghĩa, điều kiện và khả năng chỉnh sửa."
metadata:
  type: specialist
  category: product
  edition: independent-public
  related-skills:
    - business-analyst
    - ba-phac-luong
    - ba-ve-luong
    - ba-luong-tuong-tac
---

# BA: Trình bày luồng

## Overview

Biên tập sơ đồ nghiệp vụ để dễ review và trình bày, giữ nguyên ý nghĩa, điều kiện và khả năng chỉnh sửa.

Đây là bản public được viết độc lập cho dự án này, không phải bản sao của skill plugin.

## When to Activate

- Sơ đồ hiện có khó đọc hoặc quá dày.
- Cần chuẩn bị sơ đồ cho workshop hoặc tài liệu trình bày.

## Inputs

- Mô tả quy trình hoặc sơ đồ hiện có.
- Vai trò, điều kiện, ngoại lệ và định dạng mong muốn.

Nếu thiếu thông tin không chặn công việc, tiếp tục và ghi rõ giả định.
Chỉ hỏi các thông tin có thể thay đổi kết quả hoặc phạm vi.

## Workflow

### 1. Đọc mô hình gốc

1. Xác định mục tiêu trình bày và nội dung bắt buộc giữ.
2. Không đổi logic chỉ để sơ đồ trông gọn hơn.

### 2. Tách mức chi tiết

1. Tạo góc nhìn tổng quan và phần chi tiết nếu cần.
2. Ghi rõ chỗ đã thu gọn để người đọc biết phạm vi.

### 3. Dàn bố cục

1. Căn nút, thống nhất khoảng cách và giảm cạnh giao nhau.
2. Dùng màu có ý nghĩa và kèm chú giải.

### 4. Kiểm tra

1. Đối chiếu số bước và điều kiện với bản gốc.
2. Kiểm tra nhãn, độ tương phản và kích thước chữ ở tỷ lệ xuất.

### 5. Bàn giao

1. Giao bản chỉnh sửa được và ảnh xuất nếu có.
2. Tóm tắt thay đổi trình bày; liệt kê thay đổi logic đề xuất riêng.

## Outputs

- Sơ đồ hoặc nội dung theo định dạng đã chọn.
- Mô tả vai trò, nhánh và giả định.
- Hướng dẫn sử dụng hoặc chỉnh sửa nếu có file.

## Working Outline

1. Mục tiêu người xem
2. Góc nhìn tổng quan
3. Chi tiết
4. Chú giải
5. Thay đổi / giả định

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
- `ba-luong-tuong-tac`

## License

Bản hướng dẫn độc lập này dùng MIT; xem [LICENSE](LICENSE).
