# Product & Finance Agent Skills

A personal collection of **46 AI-agent skills** for product work, finance and fund management, workflow automation, and everyday document creation.

Mình dùng dự án này để tổ chức các cách làm việc với AI thành những workflow có thể đọc, chỉnh sửa và tái sử dụng. Mỗi skill tập trung vào một công việc cụ thể, với điều kiện sử dụng, đầu vào, quy trình và đầu ra riêng.

Bộ sưu tập gồm skill từ thư viện cá nhân, ba skill Product mới và các bản public độc lập thay cho những skill phụ thuộc tài sản hoặc điều kiện phân phối của nhà cung cấp. Nguồn và phiên bản được ghi trong [SOURCES.md](SOURCES.md).

## Explore the collection

| Group | Skills | Focus |
|---|---:|---|
| [Product Skills](skills/product/README.md) | 22 | Discovery, BA, UX, feasibility, stakeholders, roadmap and delivery |
| [Finance and Fund Management](skills/finance-and-fund-management/README.md) | 9 | Investment systems, controls, operations and financial reporting |
| [Automate](skills/automate/README.md) | 9 | Source discovery, data contracts, workflow design and validation |
| [Office Suites](skills/office-suites/README.md) | 6 | Documents, slides, spreadsheets, PDF, templates and visualization |

## How a skill works

A skill is a set of instructions for an AI agent. It is not a standalone app and does not automatically provide access to data, services or tools. Read a skill's SKILL.md, supply the relevant context, and use an agent environment that supports the required tools.

Copy an entire skill folder into the directory your agent uses for skills. Keep its supporting files intact. The category folders in this repository are for browsing; install individual skill folders unless your agent explicitly supports recursive discovery.

Start with one skill that matches the task. Related skills can help with the next step, but are not instructions to load every skill or spawn agents automatically. Several older collection skills mention optional capabilities outside this curated set; check tool availability before using them.

## Example workflows

**From idea to a delivery plan**

product-discovery → feasibility-assessment → stakeholder-management → roadmapping → business-analyst → prd-architect-v3

**From business rules to a usable flow**

business-analyst → ba-phac-luong → ba-ve-luong → ba-trinh-bay-luong or ba-luong-tuong-tac

**From a manual report to a repeatable workflow**

flow-discovery-analyst → flow-data-contract-specialist → flow-process-architect → flow-presentation-builder → flow-validation-gate

**From data to a business discussion**

spreadsheets → financial-budget or market-trends-report → business-review → presentations

These are examples, not mandatory sequences. Skip steps when the relevant inputs and decisions already exist.

## Try it

> Dùng feasibility-assessment để đánh giá ý tưởng tự động đối soát cuối ngày. So sánh hiện trạng, MVP và tự động hóa đầy đủ; ghi rõ giả định và điều kiện cần kiểm chứng.

> Dùng stakeholder-management để làm rõ quyền quyết định giữa Product, Operations và Compliance khi thay đổi cơ chế duyệt giao dịch.

> Dùng roadmapping để sắp xếp các sáng kiến theo Now / Next / Later, gắn outcome, phụ thuộc và năng lực đội ngũ.

> Dùng financial-budget để tạo cấu trúc ngân sách theo tháng bằng dữ liệu minh họa, có kiểm tra tổng và giải thích chênh lệch.

## Skill catalog

### Product Skills — 22

| Skill | Mô tả |
|---|---|
| [business-analyst](skills/product/business-analyst/SKILL.md) | Phân tích yêu cầu, quy trình hiện tại/tương lai, quy tắc nghiệp vụ và tiêu chí nghiệm thu. |
| [prd-architect-v3](skills/product/prd-architect-v3/SKILL.md) | Viết PRD chi tiết với wireframe, đặc tả thành phần và logic màn hình. |
| [product-discovery](skills/product/product-discovery/SKILL.md) | Làm rõ vấn đề, phản biện giả định và xác thực giải pháp trước khi triển khai. |
| [product-strategist](skills/product/product-strategist/SKILL.md) | Xây dựng định hướng sản phẩm, phạm vi tính năng và đặc tả giải pháp. |
| [product-research](skills/product/product-research/SKILL.md) | Nghiên cứu thị trường, đối thủ, công nghệ và trải nghiệm sản phẩm. |
| [ba-phac-luong](skills/product/ba-phac-luong/SKILL.md) | Phác luồng nghiệp vụ bằng sơ đồ chữ, tập trung vào vai trò, trạng thái, quyết định và ngoại lệ trước khi dựng sơ đồ chi tiết. |
| [ba-ve-luong](skills/product/ba-ve-luong/SKILL.md) | Chuyển quy trình thành sơ đồ chỉnh sửa được, có nhãn bước, vai trò, điều kiện rẽ nhánh và chú giải rõ ràng. |
| [ba-trinh-bay-luong](skills/product/ba-trinh-bay-luong/SKILL.md) | Biên tập sơ đồ nghiệp vụ để dễ review và trình bày, giữ nguyên ý nghĩa, điều kiện và khả năng chỉnh sửa. |
| [ba-luong-tuong-tac](skills/product/ba-luong-tuong-tac/SKILL.md) | Tạo góc nhìn quy trình có thể bấm vào từng bước hoặc vai trò để xem giải thích, dữ liệu và quy tắc liên quan. |
| [user-guide-writer](skills/product/user-guide-writer/SKILL.md) | Viết hướng dẫn sử dụng ngắn gọn theo thao tác, điều kiện và kết quả. |
| [ux-ui-designer](skills/product/ux-ui-designer/SKILL.md) | Thiết kế giao diện, design system, màu sắc và typography. |
| [frontend-dev](skills/product/frontend-dev/SKILL.md) | Xây dựng giao diện web, component, trạng thái và tích hợp API. |
| [qa-engineer](skills/product/qa-engineer/SKILL.md) | Tổ chức kiểm thử đầu cuối, tự động hóa kiểm thử và nghiệm thu người dùng. |
| [prompt-engineer](skills/product/prompt-engineer/SKILL.md) | Thiết kế prompt, tối ưu ngữ cảnh và quy trình làm việc với AI agent. |
| [skill-creator](skills/product/skill-creator/SKILL.md) | Đóng gói năng lực thành skill tái sử dụng với cấu trúc và hướng dẫn rõ ràng. |
| [master-pm](skills/product/master-pm/SKILL.md) | Lập kế hoạch, chia việc và điều phối các vai trò AI trong dự án. |
| [ai-handoff-specialist](skills/product/ai-handoff-specialist/SKILL.md) | Đóng gói đặc tả, tài liệu và ngữ cảnh để bàn giao cho AI khác tiếp tục triển khai. |
| [ui_ux_expert](skills/product/ui_ux_expert/SKILL.md) | Thiết kế phần mềm tài chính nhiều dữ liệu, ưu tiên thao tác nhanh và xử lý ngoại lệ. |
| [product-owner](skills/product/product-owner/SKILL.md) | Làm rõ ý tưởng, phản biện yêu cầu, định nghĩa luồng UX và PRD ban đầu. |
| [feasibility-assessment](skills/product/feasibility-assessment/SKILL.md) | Đánh giá tính khả thi về giá trị, công nghệ, dữ liệu, vận hành, chi phí và tiến độ; đề xuất điều kiện triển khai. |
| [stakeholder-management](skills/product/stakeholder-management/SKILL.md) | Lập bản đồ bên liên quan, quyền quyết định, trách nhiệm, kế hoạch trao đổi và xử lý bất đồng. |
| [roadmapping](skills/product/roadmapping/SKILL.md) | Xây dựng roadmap theo mục tiêu, ưu tiên, năng lực và phụ thuộc; quản lý đánh đổi và thay đổi kế hoạch. |

### Finance and Fund Management — 9

| Skill | Mô tả |
|---|---|
| [ims](skills/finance-and-fund-management/ims/SKILL.md) | Thiết kế tổng thể hệ thống quản lý đầu tư, ranh giới module và nguồn dữ liệu chuẩn. |
| [pm](skills/finance-and-fund-management/pm/SKILL.md) | Rà soát phân bổ tài sản, thực thi chiến lược, giao dịch và hiệu quả danh mục. |
| [compliance](skills/finance-and-fund-management/compliance/SKILL.md) | Thiết kế kiểm soát trước giao dịch, hạn mức, danh sách hạn chế và cơ chế ngoại lệ. |
| [operation](skills/finance-and-fund-management/operation/SKILL.md) | Thiết kế vận hành lệnh, phân bổ, đối soát và xử lý ngoại lệ. |
| [accounting](skills/finance-and-fund-management/accounting/SKILL.md) | Rà soát ghi nhận giao dịch, hạch toán, tiền, vị thế và khả năng truy vết. |
| [market-trends-report](skills/finance-and-fund-management/market-trends-report/SKILL.md) | Phân tích xu hướng thị trường theo bằng chứng, phân biệt sự kiện với diễn giải và trình bày hàm ý cho sản phẩm hoặc doanh nghiệp. |
| [financial-budget](skills/finance-and-fund-management/financial-budget/SKILL.md) | Lập ngân sách và theo dõi thực tế, dự báo và chênh lệch với giả định, kỳ dữ liệu và quy tắc dấu rõ ràng. |
| [business-review](skills/finance-and-fund-management/business-review/SKILL.md) | Tổ chức báo cáo kết quả kinh doanh theo mục tiêu, KPI, nguyên nhân chênh lệch và quyết định cần chốt. |
| [team-alignment](skills/finance-and-fund-management/team-alignment/SKILL.md) | Chuẩn bị tài liệu thống nhất mục tiêu, phạm vi, vai trò, cách phối hợp và quyết định của một đội hoặc sáng kiến. |

### Automate — 9

| Skill | Mô tả |
|---|---|
| [fund_scraper](skills/automate/fund_scraper/SKILL.md) | Thu thập tổng NAV, NAV/chứng chỉ quỹ và số lượng chứng chỉ quỹ lưu hành. |
| [flow-pm](skills/automate/flow-pm/SKILL.md) | Điều phối công việc phân tích và tự động hóa quy trình qua các vai trò chuyên trách. |
| [flow-discovery-analyst](skills/automate/flow-discovery-analyst/SKILL.md) | Truy vết quy trình hiện tại từ dữ liệu nguồn đến báo cáo đầu ra dựa trên bằng chứng. |
| [flow-data-contract-specialist](skills/automate/flow-data-contract-specialist/SKILL.md) | Chuẩn hóa trường dữ liệu, khóa, đơn vị, kỳ dữ liệu và trạng thái thiếu dữ liệu. |
| [flow-process-architect](skills/automate/flow-process-architect/SKILL.md) | Thiết kế công việc xử lý, phụ thuộc, điểm duyệt, chạy lại và theo dõi trạng thái. |
| [flow-presentation-builder](skills/automate/flow-presentation-builder/SKILL.md) | Quy định cách chuyển dữ liệu đã duyệt thành bảng, biểu đồ, báo cáo và slide. |
| [flow-validation-gate](skills/automate/flow-validation-gate/SKILL.md) | Kiểm tra toàn tuyến từ nguồn đến đầu ra, tính đúng và khả năng tái lập kết quả. |
| [memory-tracker](skills/automate/memory-tracker/SKILL.md) | Theo dõi tiến độ, quyết định, thay đổi và bộ nhớ dự án để duy trì ngữ cảnh giữa các phiên làm việc. |
| [caveman](skills/automate/caveman/SKILL.md) | Rút gọn cách trả lời của AI để tiết kiệm token và giảm độ dài nội dung. |

### Office Suites — 6

| Skill | Mô tả |
|---|---|
| [documents](skills/office-suites/documents/SKILL.md) | Soạn và biên tập tài liệu có cấu trúc: báo cáo, đề xuất, biên bản và hướng dẫn; tạo DOCX hoặc Markdown theo yêu cầu. |
| [presentations](skills/office-suites/presentations/SKILL.md) | Chuyển mục tiêu và nội dung nguồn thành bài trình chiếu có mạch kể chuyện, thông điệp từng slide và file chỉnh sửa được khi công cụ hỗ trợ. |
| [spreadsheets](skills/office-suites/spreadsheets/SKILL.md) | Tổ chức và phân tích bảng tính, thiết kế công thức, kiểm tra đối chiếu và trình bày kết quả với giả định rõ ràng. |
| [pdf](skills/office-suites/pdf/SKILL.md) | Đọc, trích xuất, tổng hợp và tạo PDF; giữ dấu vết theo trang và kiểm tra bố cục trong giới hạn công cụ sẵn có. |
| [template-creator](skills/office-suites/template-creator/SKILL.md) | Thiết kế template tài liệu, bảng tính hoặc bài trình chiếu từ yêu cầu và mẫu được phép sử dụng; tách nội dung cố định khỏi trường cần điền. |
| [visualize](skills/office-suites/visualize/SKILL.md) | Chọn và xây hình thức trực quan phù hợp với câu hỏi: biểu đồ, sơ đồ, mô phỏng hoặc giao diện HTML tương tác bằng công cụ sẵn có. |

## Project structure

```text
product-finance-agent-skills/
├── README.md
├── catalog.json
├── SOURCES.md
├── LICENSE.md
├── LICENSE-REVIEW.md
└── skills/
    ├── product/
    ├── finance-and-fund-management/
    ├── automate/
    └── office-suites/
```

## Scope and current status

This is a curated working collection, not a claim that every skill has been validated in production. Some skills overlap by design: for example, ux-ui-designer covers general design foundations while ui_ux_expert focuses on dense enterprise and finance interfaces.

The six Office Suites skills and four financial/reporting templates are independent public editions. They do not include the provider's proprietary runtime, scripts or reference files. The report templates are reusable content workflows; binary template files are not bundled.

Example prompts and newly written guides use illustrative scenarios rather than customer data. Machine-specific inventories, account credentials and local project history are excluded.

## Sources and licensing

This repository has mixed provenance and no blanket license. Newly authored public guides carry their own MIT license; Caveman preserves its upstream MIT notice. Other supplied local skills are included without a new license grant or an unsupported authorship claim.

Read [SOURCES.md](SOURCES.md), [LICENSE.md](LICENSE.md) and [LICENSE-REVIEW.md](LICENSE-REVIEW.md) before redistributing individual parts.

## Validate the catalog

Node.js is only needed for this optional check. No package installation is required.

```sh
node scripts/validate-catalog.mjs
```

The check verifies the 46 skill entries, folder names, descriptions, per-skill MIT notices and local Markdown links. It does not execute the workflows or claim production validation.

## Maintaining the collection

Keep each skill focused on one job. When changing a workflow, update its examples, related skills and catalog entry. Add supporting scripts only when they solve a real repeated task and can be tested in the target environment.
