---
name: ba-phac-luong
description: "Phác luồng nghiệp vụ bằng sơ đồ chữ, tập trung vào vai trò, trạng thái, quyết định và ngoại lệ trước khi dựng sơ đồ chi tiết."
metadata:
  type: specialist
  category: product
  edition: independent-public
  related-skills:
    - business-analyst
    - ba-ve-luong
    - ba-trinh-bay-luong
    - ba-luong-tuong-tac
---

# BA: Phác luồng nhanh

## Overview

Phác luồng nghiệp vụ bằng sơ đồ chữ, tập trung vào vai trò, trạng thái, quyết định và ngoại lệ trước khi dựng sơ đồ chi tiết.

Đây là bản public được viết độc lập cho dự án này, không phải bản sao của skill plugin.

## When to Activate

- Cần phác nhanh luồng để trao đổi trong chat.
- Cần kiểm tra logic của một quy trình trước khi vẽ.

## Inputs

- Mô tả quy trình hoặc sơ đồ hiện có.
- Vai trò, điều kiện, ngoại lệ và định dạng mong muốn.

Nếu thiếu thông tin không chặn công việc, tiếp tục và ghi rõ giả định.
Chỉ hỏi các thông tin có thể thay đổi kết quả hoặc phạm vi.

## Workflow

### 1. Chốt biên

1. Xác định điểm bắt đầu, kết thúc và mục tiêu.
2. Liệt kê vai trò và dữ liệu đầu vào đã biết.

### 2. Dựng luồng chính

1. Đánh số các bước và ghi vai trò thực hiện.
2. Dùng mũi tên thể hiện trình tự; ghi nhãn cho quyết định.

### 3. Thêm nhánh

1. Ghi điều kiện đạt/không đạt, hủy và thử lại nếu có.
2. Phân biệt thao tác con người với xử lý hệ thống.

### 4. Rà logic

1. Kiểm tra nhánh không có điểm kết thúc và bước thiếu người phụ trách.
2. Đánh dấu giả định thay vì tự bổ sung quy tắc.

### 5. Bàn giao

1. Giao sơ đồ chữ và câu hỏi cần xác nhận.
2. Đề xuất chuyển sang sơ đồ chỉnh sửa được nếu người dùng cần.

## Outputs

- Sơ đồ hoặc nội dung theo định dạng đã chọn.
- Mô tả vai trò, nhánh và giả định.
- Hướng dẫn sử dụng hoặc chỉnh sửa nếu có file.

## Working Outline

1. Vai trò
2. Đầu vào
3. Luồng chính
4. Nhánh / ngoại lệ
5. Trạng thái kết thúc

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
- `ba-ve-luong`
- `ba-trinh-bay-luong`
- `ba-luong-tuong-tac`

## License

Bản hướng dẫn độc lập này dùng MIT; xem [LICENSE](LICENSE).
