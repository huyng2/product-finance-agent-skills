---
name: roadmapping
description: "Xây dựng và cập nhật product roadmap theo mục tiêu, kết quả đo lường, ưu tiên, năng lực và phụ thuộc. Dùng khi lập kế hoạch quý/năm, chuyển chiến lược thành sáng kiến, chọn Now/Next/Later, đánh đổi phạm vi hoặc điều chỉnh roadmap khi có thay đổi; phân biệt kế hoạch dự kiến với cam kết đã duyệt."
metadata:
  type: specialist
  category: product
  related-skills:
    - master-pm
    - product-strategist
    - product-discovery
    - feasibility-assessment
    - stakeholder-management
    - business-analyst
---

# Roadmapping

## Overview

Chuyển mục tiêu sản phẩm thành thứ tự các sáng kiến có kết quả đo lường, phụ thuộc và điều kiện triển khai.
Duy trì roadmap như một kế hoạch có thể điều chỉnh, với mức độ chắc chắn và trạng thái cam kết rõ ràng.

## When to Activate

- Cần lập roadmap quý, năm hoặc nhiều giai đoạn.
- Có nhiều sáng kiến cạnh tranh nguồn lực.
- Cần quyết định làm gì trước và hoãn điều gì.
- Chiến lược hoặc yêu cầu mới làm thay đổi kế hoạch.
- Cần trình bày roadmap cho đội triển khai, lãnh đạo hoặc khách hàng.
- Cần chuyển kết quả discovery và feasibility thành kế hoạch sản phẩm.

## Scope

### In scope

- Mục tiêu, outcome, sáng kiến và thứ tự ưu tiên.
- Năng lực đội ngũ, phụ thuộc và giới hạn công việc đồng thời.
- Lựa chọn Now/Next/Later, theo quý hoặc theo milestone.
- Mức chắc chắn, tiêu chí vào/ra và lịch review roadmap.
- Phân tích đánh đổi khi thêm, bỏ hoặc lùi sáng kiến.

### Boundaries

- Không thay thế sprint backlog hay kế hoạch kỹ thuật chi tiết.
- Không biến điểm ưu tiên thành quyết định tự động.
- Không cam kết ngày phát hành thay đội ngũ và stakeholder.
- Không coi ngày mong muốn là bằng chứng về khả năng triển khai.
- Không tự thay đổi task tracker hoặc xuất bản roadmap bên ngoài.

## Inputs

- Tầm nhìn, chiến lược và mục tiêu sản phẩm.
- Dữ liệu baseline, chỉ số thành công và phản hồi người dùng.
- Danh sách sáng kiến, yêu cầu bắt buộc và công việc đang làm.
- Kết quả discovery, feasibility và các quyết định đã có.
- Năng lực đội ngũ, effort range và phụ thuộc.
- Khung thời gian, đối tượng xem roadmap và giới hạn chia sẻ.

Nếu năng lực hoặc ước lượng chưa có, dùng thứ tự tương đối và ghi rõ giả định.
Không tự tạo deadline để lấp ô trong bảng.
Ưu tiên xác minh những khoảng trống có thể làm đổi thứ tự hoặc phạm vi.

## The Process

### 1. Set planning context

1. Xác định người đọc và quyết định roadmap cần hỗ trợ.
2. Chốt khoảng thời gian và mức chi tiết.
3. Liệt kê mục tiêu và chỉ số kết quả.
4. Ghi baseline, target và nguồn số liệu nếu đã có.
5. Nếu target chưa duyệt, ghi Proposed target.
6. Phân biệt deadline bắt buộc với mốc mong muốn.

### 2. Normalize initiatives

Gộp các yêu cầu cùng giải quyết một vấn đề thành sáng kiến.
Giữ khả năng truy vết về yêu cầu gốc khi gộp.
Tách sáng kiến quá lớn thành các lát giá trị có thể kiểm chứng.
Không chia quá nhỏ thành danh sách ticket trên roadmap cấp lãnh đạo.

Mỗi sáng kiến cần:

- ID và tên rõ nghĩa.
- Vấn đề hoặc cơ hội.
- Người dùng hoặc nhóm hưởng lợi.
- Mục tiêu chiến lược liên quan.
- Outcome kỳ vọng và cách đo.
- Phạm vi tối thiểu và phần loại trừ.
- Bằng chứng, độ chắc chắn và câu hỏi còn mở.
- Effort range và phụ thuộc nếu đã biết.

### 3. Separate discovery and delivery

1. Đánh dấu sáng kiến cần nghiên cứu thêm.
2. Đưa thử nghiệm vào roadmap khi nó có quyết định cần hỗ trợ.
3. Đặt tiêu chí chuyển sang delivery.
4. Không xếp cam kết delivery nếu blocker khả thi chưa được giải quyết.
5. Một sáng kiến có thể bị dừng sau discovery mà không được coi là thất bại kế hoạch.

### 4. Prioritize transparently

Chọn phương pháp nhẹ nhất phù hợp dữ liệu.
Dùng đánh giá định tính nếu không có cơ sở cho điểm số.
Chỉ dùng một framework chính trong cùng lần so sánh.

| Method | Khi phù hợp | Điều cần ghi rõ |
|---|---|---|
| Value / effort | Ưu tiên sơ bộ với dữ liệu còn ít | Thang đo và độ chắc chắn |
| RICE | Có thể ước lượng reach, impact, confidence, effort | Kỳ đo, đơn vị và ý nghĩa điểm |
| MoSCoW | Cần chốt phạm vi trong giới hạn đã biết | Điều kiện để một mục được coi là Must |
| Cost of delay / job size | Có cơ sở so sánh thiệt hại do chậm | Cùng thang đo và cùng kỳ đánh giá |

Nếu dùng RICE: score = reach × impact × confidence / effort.
Confidence phải dùng cùng biểu diễn, ví dụ 0–1.
Effort phải dương và cùng đơn vị giữa các sáng kiến.
Không điền số giả chỉ để có bảng xếp hạng.
Ghi lý do khi thứ tự cuối khác thứ tự điểm số.
Các nghĩa vụ bắt buộc phải có nguồn và người xác nhận.

### 5. Apply capacity and dependencies

1. Xác định năng lực khả dụng sau công việc đang cam kết.
2. Tính đến vận hành, hỗ trợ, bảo trì và nghỉ phép nếu có dữ liệu.
3. Ghi rõ đơn vị như team-week hoặc person-day.
4. Không cộng lẫn effort của các chuyên môn không thay thế được nhau.
5. Kiểm tra phụ thuộc dữ liệu, nhà cung cấp và phê duyệt.
6. Xác định các việc có thể chạy song song thực tế.
7. Để buffer dựa trên bất định hoặc dữ liệu lịch sử; ghi giả định nếu chưa có.
8. Nếu vượt năng lực, đưa lựa chọn cắt phạm vi, lùi thời điểm hoặc bỏ việc khác.

### 6. Choose roadmap format

| Format | Khi sử dụng |
|---|---|
| Now / Next / Later | Bất định còn cao hoặc chưa đủ cơ sở cho ngày cụ thể |
| Theo quý | Cần gắn kế hoạch với nhịp quản trị và năng lực |
| Theo milestone | Có cổng kiểm chứng hoặc phụ thuộc quan trọng |
| Timeline | Có đủ cơ sở cho thời lượng, lịch và trình tự |

Ghi tiêu chí của từng horizon nếu dùng Now/Next/Later.
Giảm chi tiết và mức chắc chắn ở các khoảng xa hơn.
Nếu dùng ngày, phân biệt Target, Forecast và Approved commitment.
Không gọi một mốc là Approved nếu chưa có bằng chứng phê duyệt.

### 7. Define entry and exit criteria

Entry có thể gồm discovery đủ bằng chứng, khả thi và phụ thuộc sẵn sàng.
Exit phải thể hiện kết quả hoặc điều kiện nghiệm thu quan trọng.
Delivery complete và outcome achieved là hai trạng thái khác nhau.
Nêu ngày hoặc sự kiện cần đo lại outcome sau phát hành.
Ghi điều kiện dừng, chuyển hướng hoặc tái đánh giá.

### 8. Review and maintain

1. Đề xuất nhịp review phù hợp với mức biến động của sản phẩm.
2. Review sớm khi mục tiêu, năng lực hoặc phụ thuộc thay đổi trọng yếu.
3. So sánh kế hoạch trước và sau.
4. Ghi sáng kiến thêm, bỏ, lùi hoặc đổi phạm vi cùng lý do.
5. Đưa ra tác động tới outcome và stakeholder bị ảnh hưởng.
6. Ghi người quyết định và trạng thái phê duyệt.
7. Không tự lên lịch họp, gửi thông báo hoặc cập nhật công cụ ngoài.

## Output Templates

### Roadmap context

```markdown
# Product Roadmap: [Sản phẩm / giai đoạn]
- Audience:
- Planning horizon:
- Product goals and outcome metrics:
- Capacity basis:
- Mandatory constraints:
- Assumptions and confidence:
- Commitment status:
- Review cadence or trigger:
```

### Roadmap table

| Horizon | ID / initiative | Outcome / metric | Discovery or delivery | Dependency | Effort | Owner | Confidence / status |
|---|---|---|---|---|---|---|---|
| Now | ... | ... | ... | ... | ... | Proposed owner | ... |
| Next | ... | ... | ... | ... | ... | Proposed owner | ... |
| Later | ... | ... | ... | ... | ... | Proposed owner | ... |

### Priority rationale

| Initiative | Evidence | Value | Effort basis | Risk / uncertainty | Priority rationale |
|---|---|---|---|---|---|
| ... | ... | ... | ... | ... | ... |

### Change log

| Change | Reason / evidence | Outcome impact | Capacity trade-off | Decision owner | Status |
|---|---|---|---|---|---|
| ... | ... | ... | ... | ... | Proposed/Approved |

## Example

Mục tiêu là giảm thời gian đối soát cuối ngày.
Now: đo baseline và xác thực chất lượng dữ liệu đầu vào.
Next: tự động ghép các giao dịch có khóa đáng tin cậy.
Later: gợi ý xử lý ngoại lệ sau khi đủ dữ liệu đánh giá.
Không đưa tính năng AI lên trước chỉ vì mức hấp dẫn về trình bày.
Nếu dữ liệu chưa đủ, đổi Next thành thử nghiệm thay vì hứa giao tính năng.
Với yêu cầu mới, nêu rõ phần công việc nào sẽ phải lùi hoặc cắt.

## Quality Checklist

- [ ] Sáng kiến gắn mục tiêu và kết quả đo lường.
- [ ] Bằng chứng và giả định được phân biệt.
- [ ] Discovery tách khỏi cam kết delivery.
- [ ] Ưu tiên có lý do và đơn vị so sánh rõ.
- [ ] Năng lực và phụ thuộc được kiểm tra.
- [ ] Ngày dự kiến tách khỏi cam kết đã duyệt.
- [ ] Có tiêu chí vào/ra, review và điều kiện đổi kế hoạch.

## Rules

- Trả lời bằng ngôn ngữ của người dùng.
- Không tạo roadmap chỉ gồm tính năng và ngày giao.
- Không dùng scoring để che giấu lựa chọn mang tính chiến lược.
- Không hứa đồng thời mọi yêu cầu khi năng lực hữu hạn.
- Không ghi owner, phê duyệt hoặc số liệu chưa có như sự thật.
- Với yêu cầu thêm việc, luôn chỉ ra đánh đổi nếu có ảnh hưởng năng lực.

## Quick Reference

| Tình huống | Hành động |
|---|---|
| Không có ước lượng | Dùng thứ tự tương đối và ghi Unknown |
| Không rõ khả thi | Chuyển feasibility-assessment trước khi cam kết |
| Stakeholder tranh ưu tiên | So sánh outcome và dùng stakeholder-management để chốt thẩm quyền |
| Thêm sáng kiến khẩn cấp | Trình bày phần bị dịch chuyển và người quyết định |

## Skill Links

- **Parent**: master-pm.
- **Collaborates with**: product-strategist, product-discovery, feasibility-assessment, stakeholder-management.
- **Prepares for**: business-analyst và kế hoạch triển khai chi tiết.
- **Escalates to**: người sở hữu sản phẩm và chủ sở hữu nguồn lực đã xác nhận.
