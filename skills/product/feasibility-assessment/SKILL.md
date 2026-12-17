---
name: feasibility-assessment
description: "Đánh giá tính khả thi của sản phẩm, tính năng hoặc dự án theo giá trị kinh doanh, công nghệ, dữ liệu, vận hành, chi phí và tiến độ. Dùng trước khi cam kết triển khai, chọn build/buy/reuse, duyệt MVP hoặc xử lý ràng buộc mới; tạo khuyến nghị Go, Conditional Go, Hold hoặc No-Go dựa trên bằng chứng."
metadata:
  type: specialist
  category: product
  related-skills:
    - master-pm
    - product-discovery
    - product-research
    - business-analyst
    - stakeholder-management
    - roadmapping
---

# Feasibility Assessment

## Overview

Đánh giá liệu một phương án có thể đạt mục tiêu trong các ràng buộc thực tế hay không.
Tạo hồ sơ quyết định có bằng chứng, phương án thay thế, điều kiện triển khai và các điểm chưa chắc chắn.

## When to Activate

- Cần trả lời một ý tưởng hoặc tính năng có làm được không.
- Chuẩn bị duyệt MVP, ngân sách hoặc phạm vi dự án.
- Cần so sánh tự xây, mua, tích hợp hoặc tái sử dụng.
- Xuất hiện giới hạn mới về dữ liệu, nhân lực hoặc thời gian.
- Cần đánh giá một tích hợp, quy trình tự động hóa hoặc sản phẩm tài chính.
- Stakeholder muốn cam kết ngày giao khi điều kiện triển khai chưa rõ.

## Scope

### In scope

- Khả thi về kinh doanh, kỹ thuật, dữ liệu và vận hành.
- Năng lực đội ngũ, chi phí vòng đời và mốc thời gian.
- Ràng buộc bảo mật, tuân thủ và khả năng tiếp nhận thay đổi.
- Phương án thay thế, rủi ro, thử nghiệm và điều kiện quyết định.

### Boundaries

- Không thay thế discovery để chứng minh nhu cầu người dùng.
- Không biến đánh giá sơ bộ thành thiết kế kỹ thuật chi tiết.
- Không tự duyệt ngân sách, hợp đồng hoặc ngày phát hành.
- Không kết luận tuân thủ pháp lý chỉ từ suy luận.

## Inputs

- Vấn đề, nhóm người dùng và kết quả mong muốn.
- Phạm vi đề xuất và các phần có thể cắt giảm.
- Mốc thời gian, ngân sách, đội ngũ và hệ thống hiện tại.
- Nguồn dữ liệu, tài liệu tích hợp và điều kiện nhà cung cấp.
- Các quyết định, nghiên cứu và ước lượng đã có.

Nếu thiếu đầu vào, lập bản đánh giá sơ bộ với giả định được ghi rõ.
Chỉ hỏi các câu còn thiếu có thể làm thay đổi lựa chọn hoặc quyết định.
Tiếp tục những phần độc lập trong khi chờ thông tin quan trọng.

## The Process

### 1. Frame the decision

1. Viết câu hỏi quyết định cụ thể và người có quyền quyết định.
2. Nêu kết quả cần đạt và chỉ số thành công.
3. Tách ràng buộc bắt buộc khỏi mong muốn.
4. Xác định thời hạn quyết định và thời hạn triển khai riêng biệt.
5. Chốt mức độ đánh giá: sơ bộ, chuẩn bị thử nghiệm hoặc sẵn sàng cam kết.

### 2. Establish evidence

1. Đọc tài liệu và tài sản sẵn có trước khi hỏi lại.
2. Ghi nguồn, thời điểm và phạm vi áp dụng của mỗi bằng chứng.
3. Phân loại thông tin thành Verified, Estimate, Assumption hoặc Unknown.
4. Không coi một tuyên bố của nhà cung cấp là kết quả tích hợp đã kiểm chứng.
5. Xác minh thông tin thay đổi theo thời gian khi nó ảnh hưởng quyết định.

| Label | Ý nghĩa | Cách sử dụng |
|---|---|---|
| Verified | Có bằng chứng trực tiếp | Có thể dùng làm cơ sở trong phạm vi đã kiểm chứng |
| Estimate | Ước lượng có phương pháp | Ghi khoảng, cơ sở và người cần xác nhận |
| Assumption | Tạm giả định | Ghi cách kiểm chứng và tác động nếu sai |
| Unknown | Chưa biết | Ghi chủ sở hữu và bước làm rõ |

### 3. Compare options

Luôn xem xét phương án giữ nguyên hiện trạng làm đường cơ sở.
Chọn thêm các phương án có ý nghĩa: thu hẹp MVP, tái sử dụng, mua hoặc tự xây.
So sánh trên cùng mục tiêu và cùng khoảng thời gian đánh giá.
Loại sớm phương án vi phạm ràng buộc bắt buộc đã được xác nhận.

### 4. Assess feasibility dimensions

| Chiều đánh giá | Câu hỏi cần trả lời |
|---|---|
| Business | Ai được lợi, lợi ích đo thế nào, tổn thất nếu không làm? |
| Technical | Năng lực hệ thống và tích hợp có đáp ứng yêu cầu? |
| Data | Dữ liệu có sẵn, đủ chất lượng và có quyền sử dụng? |
| Operational | Ai vận hành, giám sát, xử lý lỗi và hỗ trợ? |
| Economic | Tổng chi phí và giá trị kỳ vọng nằm trong mức chấp nhận? |
| Schedule | Phụ thuộc và năng lực có phù hợp mốc cần đạt? |
| Security and compliance | Các kiểm soát bắt buộc đã có chủ sở hữu xác nhận? |
| Adoption | Người dùng có thể chuyển đổi và làm việc theo cách mới? |

Đánh dấu Not applicable khi có lý do, không ép chấm đủ mọi chiều.
Với hệ thống quỹ, xem thêm đối soát, dấu vết kiểm toán và xử lý giao dịch lỗi.
Các yêu cầu pháp lý cụ thể phải dựa trên nguồn hiện hành và review đúng thẩm quyền.

### 5. Estimate effort, cost and benefits

1. Chia thành hạng mục công việc đủ để giải thích ước lượng.
2. Tách ngày công khỏi thời gian lịch.
3. Ghi năng lực thực có, công việc song song và phụ thuộc bên ngoài.
4. Dùng khoảng thấp/cơ sở/cao khi chưa đủ dữ liệu.
5. Tính cả chuyển đổi dữ liệu, đào tạo, hỗ trợ và bảo trì.
6. Với mua ngoài, xem giấy phép, tích hợp, gia hạn và chi phí thoát.
7. Ghi đơn vị tiền tệ, kỳ tính và các khoản chưa bao gồm.
8. Không tạo ROI chính xác khi lợi ích hoặc chi phí chưa có cơ sở.

### 6. Identify blockers and uncertainty

Tách blocker bắt buộc khỏi rủi ro có thể giảm thiểu.
Một điểm số trung bình cao không được che lấp blocker.
Với mỗi bất định trọng yếu, đề xuất thử nghiệm nhỏ nhất có ích.
Ghi giả thuyết, phương pháp, thời lượng, chi phí và ngưỡng đạt.
Phân công chủ sở hữu được xác nhận hoặc ghi Proposed owner.

### 7. Recommend a decision

| Kết quả | Điều kiện sử dụng |
|---|---|
| Go | Đủ bằng chứng cho phạm vi đang xét và không còn blocker bắt buộc |
| Conditional Go | Có thể tiến hành phạm vi giới hạn với điều kiện và điểm kiểm tra rõ |
| Hold | Chưa đủ bằng chứng hoặc đang chờ phụ thuộc quan trọng |
| No-Go | Vi phạm ràng buộc bắt buộc hoặc giá trị không đủ theo tiêu chí đã thống nhất |

Ghi rõ đây là khuyến nghị, không phải phê duyệt thay stakeholder.
Nêu phương án ưu tiên, lý do, đánh đổi và tình huống làm thay đổi kết luận.
Chuyển các điều kiện đã chấp thuận cho roadmapping.

## Output Templates

### Decision brief

```markdown
# Feasibility Assessment: [Tên sáng kiến]
- Decision question:
- Assessed scope:
- Decision owner:
- Recommendation:
- Evidence confidence:
- Expected outcome and measure:
- Mandatory constraints:
- Preferred option and rationale:
- Conditions before commitment:
- Next decision date:
```

### Option comparison

| Option | Outcome | Cost range | Calendar range | Key dependency | Blocker | Confidence |
|---|---|---|---|---|---|---|
| Hiện trạng | ... | ... | ... | ... | ... | ... |
| MVP thu hẹp | ... | ... | ... | ... | ... | ... |
| Phương án khác | ... | ... | ... | ... | ... | ... |

### Validation plan

| Unknown | Impact if wrong | Smallest useful test | Pass condition | Owner | Due |
|---|---|---|---|---|---|
| ... | ... | ... | ... | Proposed owner | ... |

## Example

Yêu cầu: tự động lấy NAV cho báo cáo hằng ngày.
Chưa có bằng chứng về lịch cập nhật hoặc quyền truy cập API.
Không khuyến nghị Go chỉ vì đã có thư viện gọi API.
Đề xuất Conditional Go cho thử nghiệm trên dữ liệu mẫu được phép sử dụng.
Ngưỡng đạt gồm độ đầy đủ, độ mới, đối soát và xử lý ngày thiếu dữ liệu.
Chỉ đề xuất triển khai sau khi quyền sử dụng và trách nhiệm vận hành rõ ràng.

## Quality Checklist

- [ ] Câu hỏi quyết định, phạm vi và chủ sở hữu rõ ràng.
- [ ] Có đường cơ sở và phương án thay thế phù hợp.
- [ ] Bằng chứng tách khỏi ước lượng và giả định.
- [ ] Có chi phí vòng đời, năng lực và phụ thuộc.
- [ ] Blocker không bị điểm tổng hợp che lấp.
- [ ] Thử nghiệm có ngưỡng đạt và bước tiếp theo.
- [ ] Khuyến nghị có điều kiện và mức độ chắc chắn.

## Rules

- Trả lời bằng ngôn ngữ của người dùng.
- Điều chỉnh độ sâu theo tầm quan trọng của quyết định.
- Không bịa số liệu, người duyệt hoặc cam kết của nhà cung cấp.
- Không tự sửa hệ thống hoặc liên hệ bên ngoài để thực hiện đánh giá.
- Chỉ dùng scoring khi thang điểm và trọng số được giải thích.
- Nếu dữ liệu thiếu có thể đổi kết luận, dùng Hold hoặc khuyến nghị giới hạn.

## Quick Reference

| Tình huống | Hành động |
|---|---|
| Deadline cố định | So sánh cắt phạm vi, đổi phương án hoặc bổ sung năng lực có căn cứ |
| Dữ liệu chưa rõ | Thiết kế kiểm chứng trước khi cam kết |
| Stakeholder bất đồng tiêu chí | Chuyển stakeholder-management để làm rõ quyền quyết định |
| Phương án đã được duyệt | Chuyển roadmapping để sắp ưu tiên và phụ thuộc |

## Skill Links

- **Parent**: master-pm.
- **Collaborates with**: product-discovery, product-research, business-analyst, stakeholder-management.
- **Prepares for**: roadmapping.
- **Escalates to**: người sở hữu quyết định và chuyên gia phụ trách ràng buộc chưa được xác nhận.
