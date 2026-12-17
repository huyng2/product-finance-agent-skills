# Điều phối luồng BA bằng ngôn ngữ tự nhiên

Đây là hook hướng dẫn cho agent, không phải shell hook/event listener. Dùng trước khi bắt đầu và sau khi hoàn tất một đầu ra BA. Người dùng không cần nhớ tên skill. Chọn theo ý định và đầu ra họ yêu cầu, không chỉ theo một từ khóa; lời nói mới nhất có ưu tiên.

| Nhu cầu/câu nói tự nhiên | Skill đích | Đầu ra |
| --- | --- | --- |
| Phân tích nghiệp vụ, rà logic/nhánh thiếu, business rule, đặc tả, user story, acceptance criteria; Business-analysis/BA | business-analyst | Luồng và yêu cầu có thể kiểm chứng |
| Phác luồng, vẽ nháp, sơ đồ chữ, giải thích nhanh | ba-phac-luong | Sơ đồ chữ ngay trong chat |
| Vẽ luồng, flowchart, user journey, bản sửa tiếp được | ba-ve-luong | File Excalidraw chỉnh sửa được |
| Làm sơ đồ dễ nhìn, dàn lại luồng, bản trình bày, render/xuất hình | ba-trinh-bay-luong | Sơ đồ có bố cục được kiểm tra và file nguồn |
| Làm bản tương tác, bấm từng bước để xem, khám phá hệ thống | ba-luong-tuong-tac | Sơ đồ tương tác và mã nguồn |

## Khi nhận yêu cầu

- Đọc yêu cầu hiện tại cùng đầu ra gần nhất. Nếu mục tiêu thuộc skill khác trong bảng, tìm đúng SKILL.md trong catalog đang có hoặc thư mục anh em của skill này, đọc nó rồi chuyển; không bắt người dùng gõ tên. Không coi một link chéo là đã chạy skill.
- Khi đã yêu cầu nhiều đầu ra, nối các bước cần thiết trong cùng công việc. Với yêu cầu một đầu ra, hoàn thành đầu ra đó trước; bước khác chỉ là gợi ý. Không ép người dùng đi qua cả năm skill.
- Giữ ngữ cảnh đã có. Không hỏi lại thông tin đã chốt. Chỉ hỏi khi thiếu dữ kiện ảnh hưởng đáng kể đến logic; nếu có thể tiếp tục, ghi giả định và xử lý phần độc lập.
- Nhận diện ngữ cảnh hội thoại: sau một gợi ý vừa đưa, “tiếp đi”/“làm tiếp” chọn bước được khuyến nghị gần nhất nếu chỉ có một bước chính rõ ràng; “vẽ bản đó” dùng luồng đang bàn; “làm bản tương tác” chọn ba-luong-tuong-tac. Nếu có nhiều luồng hoặc nhiều lựa chọn ngang nhau, hỏi một câu ngắn để xác định.
- Nếu target chưa có trong catalog hoặc thư mục skill anh em, nêu thiếu khả năng và vẫn làm phần có thể làm; không tự tải/cài skill khác hoặc giả vờ target đã được kích hoạt.

## Ngữ cảnh chuyển bước

Truyền lại những gì đã có; không tự tạo bộ tài liệu mới chỉ để chuyển skill:

1. Mục tiêu, phạm vi, As-Is/To-Be, nguồn tham chiếu hoặc file hiện có.
2. Vai trò/phân quyền, sự kiện bắt đầu, kết quả kết thúc.
3. Các bước và nhánh có mã ổn định (nếu chưa có, thêm mã ngắn khi thực sự cần), điều kiện rẽ nhánh, ngoại lệ và thay đổi trạng thái.
4. Business rule, dữ liệu đầu vào/đầu ra và acceptance criteria liên quan.
5. Nội dung đã chốt, giả định, câu hỏi mở, phiên bản/file sẽ dùng tiếp.

Giữ tên và mã từ nguồn qua các định dạng. Thay đổi logic phải được nêu rõ; không âm thầm sửa khi chỉ đổi hình thức. Trong chat, tiếp tục từ ngữ cảnh hiện tại. Nếu đã lưu tài liệu vào workspace, dùng đường dẫn tuyệt đối và cập nhật tài liệu đó theo quy ước dự án; không ghi dữ liệu khách hàng vào kho skill chung. Skill vẽ giúp biểu diễn luồng, không tự chứng nhận tuân thủ BPMN.

## Khi hoàn tất một đầu ra

- Nếu còn bước hữu ích, kết bằng 1–2 câu tiếng Việt: nói rõ việc tiếp theo, lý do và một câu người dùng có thể nói. Gợi ý một bước chính, tối đa một lựa chọn thay thế có ích. Dùng nhãn dễ hiểu, không bắt nhớ tên kỹ thuật và không liệt kê cả catalog.
- Ví dụ sau phân tích: “Luồng đã rõ vai trò và nhánh ngoại lệ. Bước hợp lý tiếp theo là phác nhanh để kiểm tra; bạn có thể nói ‘phác luồng này’.”
- Ví dụ sau phác: “Có thể chuyển bản này thành sơ đồ chỉnh sửa được. Chỉ cần nói ‘vẽ bản này’.”
- Ví dụ sau vẽ: “Có thể dàn bản này để review với các bên; chỉ cần nói ‘làm bản trình bày’. Nếu muốn bấm xem từng bước, nói ‘làm bản tương tác’.”
- Nếu người dùng đã yêu cầu bước kế tiếp trong phạm vi công việc hiện tại, thực hiện luôn thay vì dừng để xin xác nhận lại. Khi công việc đã đủ hoặc họ không muốn gợi ý, dừng; không lặp đề xuất và không tạo vòng chuyển skill.
- Chuyển skill không tự cấp quyền publish, gửi dữ liệu ra dịch vụ hay sửa tài liệu ngoài phạm vi đã được yêu cầu.
