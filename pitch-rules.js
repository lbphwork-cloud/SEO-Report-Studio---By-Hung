(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.PitchRules = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const LEVELS = [
    ['expert', 'Hiểu SEO'],
    ['novice', 'Không chuyên sâu'],
    ['unknown', 'Không xác định'],
  ];

  const DMU = [
    { k: 'initiator', label: 'Người khởi xướng', question: 'Vì sao cần thay đổi ngay lúc này?', guidance: 'Xác nhận vấn đề ban đầu, mục tiêu kinh doanh và cái giá của việc trì hoãn.' },
    { k: 'user', label: 'Người sử dụng', question: 'Ai sẽ phối hợp và vận hành hằng ngày?', guidance: 'Làm rõ đầu việc hai bên, dữ liệu cần cung cấp, nhịp báo cáo và khả năng thực thi.' },
    { k: 'influencer', label: 'Người ảnh hưởng', question: 'Ai đánh giá chất lượng giải pháp?', guidance: 'Cho thấy phương pháp, nguồn dữ liệu, benchmark và lý do chuyên môn đứng sau đề xuất.' },
    { k: 'decider', label: 'Người ra quyết định', question: 'Ai chịu trách nhiệm cho kết quả cuối?', guidance: 'Quy đề xuất về tăng trưởng, rủi ro, lợi thế cạnh tranh và lựa chọn cần chốt.' },
    { k: 'finance', label: 'Người phê duyệt tài chính', question: 'Ai duyệt ngân sách và điều khoản?', guidance: 'Bảo vệ logic giá, phạm vi, dòng tiền và nguyên tắc cho - nhận khi thương lượng.' },
    { k: 'gatekeeper', label: 'Người gác cổng', question: 'Ai kiểm soát thông tin và quyền tiếp cận?', guidance: 'Chuẩn hóa hồ sơ, tôn trọng quy trình và xác minh đường đi tới người có thẩm quyền.' },
  ];

  const ROLES = [
    { k: 'ceo', label: 'CEO / Ban lãnh đạo', dmu: ['decider'], cares: 'tăng trưởng doanh thu, ROI, vị thế thị trường và rủi ro tụt hậu', emphasize: 'quy mọi luận điểm về tác động kinh doanh và lợi thế cạnh tranh dài hạn', avoid: 'sa đà vào thuật ngữ kỹ thuật chưa gắn với quyết định', tags: ['strategy', 'roi', 'timeline'] },
    { k: 'cmo', label: 'Trưởng phòng Marketing', dmu: ['initiator', 'influencer'], cares: 'hiệu quả kênh, phân bổ ngân sách, KPI và benchmark đối thủ', emphasize: 'quick wins, KPI có cơ sở và vai trò của SEO trong marketing mix', avoid: 'đưa nhiều chỉ số rời rạc mà thiếu ưu tiên', tags: ['kpi', 'scope', 'timeline'] },
    { k: 'mkt', label: 'Nhân viên Marketing', dmu: ['user', 'initiator'], cares: 'đầu việc phối hợp, nội dung, chiến dịch và cách đo lường', emphasize: 'việc cụ thể, nhịp phối hợp và kết quả có thể theo dõi', avoid: 'nói chiến lược nhưng không chỉ ra cách thực hiện', tags: ['delivery', 'content', 'scope'] },
    { k: 'comms', label: 'Nhân viên Truyền thông / PR', dmu: ['user', 'influencer'], cares: 'độ phủ thương hiệu, nhận diện và uy tín', emphasize: 'liên kết SEO với độ phủ, nguồn tham chiếu và tài sản thương hiệu', avoid: 'chỉ nói về traffic mà bỏ qua brand', tags: ['brand', 'content'] },
    { k: 'sales', label: 'Giám đốc / Trưởng phòng Sales', dmu: ['influencer', 'user'], cares: 'lead chất lượng, từ khóa chuyển đổi và doanh thu', emphasize: 'phân biệt traffic mục tiêu với traffic lớn nhưng không tạo cơ hội bán hàng', avoid: 'hứa lead hoặc doanh thu khi chưa có dữ liệu lịch sử', tags: ['lead', 'kpi', 'roi'] },
    { k: 'owner', label: 'Chủ doanh nghiệp / SME', dmu: ['decider', 'finance'], cares: 'hiệu quả đồng tiền, tốc độ có kết quả và rủi ro đầu tư', emphasize: 'lộ trình ưu tiên, cơ sở tính KPI và bước tiếp theo rõ ràng', avoid: 'cam kết quá mức hoặc dùng lý thuyết dài dòng', tags: ['price', 'roi', 'timeline'] },
    { k: 'seo', label: 'Nhân viên / Trưởng nhóm SEO', dmu: ['user', 'influencer'], cares: 'phương pháp, dữ liệu, chiến thuật và khả năng phối hợp', emphasize: 'nguồn dữ liệu, giả định, cách triển khai và tiêu chí nghiệm thu', avoid: 'giải thích quá vỡ lòng hoặc né câu hỏi kỹ thuật', tags: ['technical', 'scope', 'content'] },
    { k: 'procurement', label: 'Phòng mua / Thu mua', dmu: ['finance', 'gatekeeper'], cares: 'giá, điều khoản, phạm vi, rủi ro nhà cung cấp và khả năng so sánh báo giá', emphasize: 'giá trị nhận được, phạm vi tương ứng và mọi nhượng bộ đều phải có điều kiện trao đổi', avoid: 'tự giảm giá, tiết lộ giá sàn hoặc nhượng bộ miễn phí khi chưa xác minh thẩm quyền', tags: ['price', 'procurement', 'terms'] },
  ];

  const COMPANY_TYPES = [
    { k: 'survival', label: 'Cơm áo gạo tiền', detail: 'Doanh thu dưới 500 tỷ, startup, áp lực bán hàng, mong muốn hiệu quả ngắn hạn.', horizon: '1–3 tháng', frame: 'Ưu tiên bài toán sống còn: lead mục tiêu, quick wins và lộ trình đầu tư theo giai đoạn.', avoid: 'vẽ lộ trình quá lớn mà không cho thấy kết quả gần.', tags: ['price', 'lead', 'timeline', 'roi'] },
    { k: 'growth', label: 'Tăng trưởng', detail: 'Doanh thu 500–5.000 tỷ, có thương hiệu, tham vọng mở rộng nhanh, chưa master SEO.', horizon: '3–6 tháng', frame: 'Đặt SEO như động cơ mở rộng độ phủ và giảm phụ thuộc vào paid media, với KPI và năng lực vận hành rõ.', avoid: 'chỉ bán hạng mục rời rạc thay vì hệ thống tăng trưởng.', tags: ['growth', 'kpi', 'scope'] },
    { k: 'private_enterprise', label: 'Siêu lớn tư nhân', detail: 'Doanh thu trên 5.000 tỷ, thương hiệu hàng đầu Việt Nam.', horizon: '6–12 tháng', frame: 'Nhấn quản trị quy mô, bảo vệ vị thế, governance, thương hiệu và rủi ro triển khai đa bên.', avoid: 'trình bày như một dự án SME hoặc thiếu cơ chế quản trị.', tags: ['strategy', 'brand', 'risk', 'terms'] },
    { k: 'seo_master', label: 'Giàu giỏi', detail: 'Doanh thu 500–5.000 tỷ, đã master về SEO.', horizon: '3–6 tháng', frame: 'Đi thẳng vào khoảng cách cạnh tranh, phương pháp, giả định dữ liệu và năng lực bổ sung mà đội nội bộ chưa có.', avoid: 'giảng SEO cơ bản hoặc dùng benchmark không có nguồn.', tags: ['technical', 'kpi', 'scope'] },
    { k: 'state', label: 'Nhà nước', detail: 'Doanh nghiệp hoặc đơn vị có quy trình, thẩm quyền và hồ sơ phê duyệt nhiều lớp.', horizon: '6–12 tháng', frame: 'Ưu tiên tính tuân thủ, hồ sơ, phạm vi, nghiệm thu, thẩm quyền và đường đi quyết định.', avoid: 'đi tắt quy trình hoặc hứa điều chưa có phê duyệt.', tags: ['gatekeeper', 'terms', 'risk', 'scope'] },
  ];

  const INDUSTRIES = [
    { k: 'finance', label: 'Tài chính, bảo hiểm, ngân hàng', note: 'Nhóm YMYL đòi hỏi độ tin cậy, chuyên gia, tuân thủ nội dung và authority cao; cần quản trị rủi ro phát ngôn.',
      signals: ['Người tìm kiếm so sánh lãi suất, quyền lợi, điều kiện và mức độ an toàn trước khi để lại thông tin.', 'Quyết định thường đi qua nhiều điểm chạm và chịu ảnh hưởng mạnh của uy tín thương hiệu.'],
      priorities: ['Chứng minh quy trình kiểm duyệt chuyên môn, tác giả và nguồn tham chiếu.', 'Tách nhóm nội dung tư vấn, sản phẩm và hỗ trợ để vừa xây niềm tin vừa tạo chuyển đổi.'],
      opportunities: ['Các cụm giải thích sản phẩm, điều kiện và so sánh minh bạch có thể đồng thời xây niềm tin và thu hút nhu cầu chất lượng.', 'Nội dung chuyên gia có thể trở thành tài sản thương hiệu nếu quy trình duyệt đủ nhanh và nhất quán.'],
      evidence: ['Quy trình kiểm duyệt, hồ sơ chuyên gia và nguồn dữ liệu được phép trích dẫn.', 'Dữ liệu lead đủ điều kiện, cuộc hẹn hoặc hồ sơ đăng ký thay vì chỉ có traffic.'],
      risks: ['Không dùng traffic đơn thuần làm bằng chứng hiệu quả nếu chưa nối với lead đủ điều kiện.', 'Tránh hứa thứ hạng hoặc phát ngôn tài chính khi chưa qua pháp chế/tuân thủ.'],
      questions: ['Ai chịu trách nhiệm duyệt nội dung chuyên môn và pháp lý?', 'Conversion nào được phép đo và dữ liệu nào có thể dùng để tối ưu?'] },
    { k: 'logistics', label: 'Logistics, vận tải, chuyển phát', note: 'Nhu cầu tìm kiếm gắn tuyến, địa bàn, loại hàng và năng lực vận hành; ưu tiên landing page dịch vụ và bằng chứng năng lực.',
      signals: ['Truy vấn thường cụ thể theo tuyến, loại hàng, thời gian, tải trọng hoặc địa bàn phục vụ.', 'Khách B2B cần kiểm tra năng lực thực tế trước khi yêu cầu báo giá.'],
      priorities: ['Thiết kế landing page theo dịch vụ, tuyến và khu vực có năng lực thật.', 'Đưa phạm vi phục vụ, SLA, quy trình và bằng chứng vận hành vào nội dung chuyển đổi.'],
      opportunities: ['Các trang tuyến/địa bàn đúng năng lực có thể bắt nhu cầu rất gần thời điểm yêu cầu báo giá.', 'Nội dung về quy trình và xử lý tình huống giúp bán năng lực vận hành, không chỉ bán giá cước.'],
      evidence: ['Bản đồ vùng phục vụ, SLA, đội xe/kho/bưu cục và chứng nhận có thể công khai.', 'Tỷ lệ RFQ đủ điều kiện hoặc cuộc gọi theo từng nhóm landing page.'],
      risks: ['Không mở rộng trang địa phương nếu doanh nghiệp không có năng lực phục vụ tương ứng.', 'Traffic thông tin rộng có thể không tạo RFQ nếu thiếu trang dịch vụ và CTA phù hợp.'],
      questions: ['Tuyến, loại hàng và nhóm khách nào có biên lợi nhuận hoặc ưu tiên cao?', 'Năng lực nào có thể công khai làm bằng chứng?'] },
    { k: 'retail', label: 'Bán lẻ tiêu dùng (thời trang, gia dụng, điện máy, viễn thông)', note: 'Cạnh tranh danh mục và sản phẩm cao, nhạy mùa vụ; ưu tiên kiến trúc danh mục, trải nghiệm mua và từ khóa thương mại.',
      signals: ['Nhu cầu phân tán theo danh mục, thuộc tính, thương hiệu, giá và mùa mua sắm.', 'Tồn kho, khuyến mại và trải nghiệm trang ảnh hưởng trực tiếp khả năng chuyển đổi.'],
      priorities: ['Ưu tiên kiến trúc category/filter, dữ liệu sản phẩm và internal link trước khi tăng số bài blog.', 'Kết nối SEO với merchandising, tồn kho, CRO và lịch thương mại.'],
      opportunities: ['Tối ưu danh mục và thuộc tính giúp mở rộng độ phủ từ khóa mua hàng ở quy mô lớn.', 'Nội dung hướng dẫn chọn mua có thể dẫn khách từ nhu cầu chưa rõ tới danh mục phù hợp.'],
      evidence: ['Dữ liệu tồn kho, biên lợi nhuận, mùa bán và danh mục chiến lược.', 'Doanh thu, add-to-cart hoặc đơn hàng theo landing page sau khi loại trừ tác động khuyến mại.'],
      risks: ['Tạo hàng loạt trang lọc có thể gây trùng lặp và phình index.', 'Không đặt KPI doanh thu nếu chưa làm rõ tồn kho, giá, ưu đãi và attribution.'],
      questions: ['Danh mục nào là chiến lược và thường xuyên đủ hàng?', 'Ai sở hữu dữ liệu sản phẩm, filter và lịch campaign?'] },
    { k: 'industrial', label: 'Máy móc, thiết bị công nghiệp', note: 'Chu kỳ B2B dài, truy vấn kỹ thuật và tệp hẹp; nội dung chuyên môn phải hỗ trợ tạo lead chất lượng thay vì chạy theo traffic lớn.',
      signals: ['Lượng tìm kiếm có thể thấp nhưng giá trị mỗi cơ hội cao và yêu cầu kỹ thuật sâu.', 'Người sử dụng, kỹ thuật, mua hàng và lãnh đạo có tiêu chí khác nhau trong cùng DMU.'],
      priorities: ['Phủ model, thông số, ứng dụng, ngành sử dụng, tài liệu kỹ thuật và dịch vụ sau bán.', 'Đo RFQ, cuộc gọi, tải tài liệu và lead đủ điều kiện thay vì chỉ đo traffic.'],
      opportunities: ['Từ khóa kỹ thuật có volume nhỏ nhưng có thể tiếp cận đúng dự án và người đánh giá giải pháp.', 'Thư viện ứng dụng/tài liệu tốt giúp sales rút ngắn thời gian giải thích ở đầu phễu.'],
      evidence: ['Datasheet, catalogue, chứng nhận, năng lực lắp đặt và dịch vụ sau bán.', 'Số RFQ đủ thông số, giá trị pipeline hoặc lead được sales chấp nhận.'],
      risks: ['Nội dung chung chung dễ thu hút sinh viên/người tìm hiểu hơn người mua.', 'Không tự diễn giải thông số hoặc khả năng máy khi chưa được kỹ thuật xác nhận.'],
      questions: ['Một lead đủ điều kiện cần có thông tin kỹ thuật nào?', 'Ai duyệt thông số và cung cấp tài liệu/case được phép công khai?'] },
    { k: 'software', label: 'Phần mềm, internet, viễn thông', note: 'Cần nội dung theo use case, pain point và so sánh giải pháp; SEO nuôi hành trình dùng thử, demo hoặc tư vấn.',
      signals: ['Khách tìm theo vấn đề, use case, tính năng, tích hợp và so sánh nhà cung cấp.', 'Sản phẩm thay đổi nhanh nên nội dung dễ lỗi thời nếu thiếu product marketing phối hợp.'],
      priorities: ['Xây cụm use case, integration, alternative/comparison và tài liệu hỗ trợ quyết định.', 'Nối SEO với signup, activation, demo hoặc pipeline thay vì dừng ở session.'],
      opportunities: ['Trang use case và integration có thể bắt nhu cầu rõ hơn các từ khóa sản phẩm chung.', 'Nội dung so sánh có bằng chứng giúp sản phẩm tham gia shortlist sớm hơn.'],
      evidence: ['Dữ liệu activation, demo, product-qualified lead và conversion theo use case.', 'Roadmap, tài liệu tích hợp, review và khác biệt sản phẩm đã được product team xác nhận.'],
      risks: ['Trang so sánh thiếu bằng chứng dễ làm giảm uy tín.', 'Không cam kết conversion nếu onboarding, pricing hoặc sản phẩm còn là nút thắt.'],
      questions: ['Sự kiện nào đại diện activation hoặc lead đủ điều kiện?', 'Roadmap sản phẩm ảnh hưởng nhóm nội dung nào trong 6–12 tháng tới?'] },
    { k: 'construction', label: 'Vật liệu xây dựng, nội thất, thiết kế nội thất, smarthome', note: 'Hành trình kết hợp cảm hứng, thông số, giá và nhà cung cấp; cần phủ từ khám phá tới truy vấn thương mại và địa phương.',
      signals: ['Người mua đi từ ý tưởng/hình ảnh tới vật liệu, thông số, dự toán và đơn vị thi công.', 'Quyết định chịu ảnh hưởng của showroom, địa bàn, kiến trúc sư, nhà thầu và tiến độ dự án.'],
      priorities: ['Kết nối gallery/case, trang vật liệu-sản phẩm, hướng dẫn lựa chọn và landing page địa phương.', 'Làm rõ năng lực thiết kế, cung ứng, thi công và bảo hành ở từng nhóm dịch vụ.'],
      opportunities: ['Nội dung cảm hứng có thể dẫn sang sản phẩm/dịch vụ nếu được liên kết theo phong cách, ngân sách và loại công trình.', 'Case theo địa bàn và loại công trình giúp khách tự đánh giá mức độ phù hợp trước khi liên hệ.'],
      evidence: ['Ảnh/case có quyền sử dụng, thông số vật liệu, phạm vi giá và chính sách bảo hành.', 'Lead theo loại công trình, địa bàn và mức ngân sách thay vì tổng số form.'],
      risks: ['Hình ảnh đẹp nhưng thiếu thông số, phạm vi giá và CTA sẽ khó tạo lead phù hợp.', 'Không dùng dự án hoặc hình ảnh chưa có quyền công bố.'],
      questions: ['Khách thường vào từ cảm hứng, sản phẩm hay nhu cầu thi công?', 'Địa bàn và loại công trình nào doanh nghiệp thực sự muốn nhận?'] },
    { k: 'travel', label: 'Du lịch, lữ hành, khách sạn', note: 'Nhu cầu theo mùa và điểm đến; ưu tiên nội dung hành trình, trang dịch vụ, local SEO và kế hoạch trước cao điểm.',
      signals: ['Search demand biến động theo mùa, kỳ nghỉ, điểm đến và thị trường khách.', 'Giá, phòng/chỗ trống, review và trải nghiệm đặt dịch vụ tác động mạnh tới conversion.'],
      priorities: ['Lập lịch nội dung và kỹ thuật trước mùa cao điểm đủ sớm để index/xếp hạng.', 'Kết nối destination content với tour/phòng còn bán được và local presence.'],
      opportunities: ['Nội dung điểm đến và lịch trình tạo nhu cầu sớm, sau đó dẫn về sản phẩm còn khả dụng.', 'Local SEO có thể tăng hiện diện cho khách đã ở gần và có ý định đặt cao.'],
      evidence: ['Lịch mùa vụ, booking window, tồn phòng/chỗ và thị trường khách ưu tiên.', 'Booking, cuộc gọi hoặc yêu cầu tư vấn theo điểm đến và thời gian đặt trước.'],
      risks: ['Đánh giá sai mùa vụ có thể biến tăng/giảm tự nhiên thành kết luận hiệu quả SEO.', 'Trang hết chỗ hoặc giá cũ làm lãng phí nhu cầu đang có.'],
      questions: ['Mùa đặt trước của từng sản phẩm bắt đầu khi nào?', 'Nguồn nào cập nhật giá, tồn và lịch khởi hành cho website?'] },
    { k: 'education', label: 'Giáo dục, việc làm, xuất khẩu lao động, định cư, visa', note: 'Quyết định có mức cân nhắc cao và nhạy uy tín; cần nội dung tư vấn rõ điều kiện, quy trình, bằng chứng và mùa tuyển sinh.',
      signals: ['Người tìm kiếm cần hiểu điều kiện, chi phí, thời hạn, kết quả và mức độ hợp pháp trước khi tư vấn.', 'Phụ huynh, học viên/người lao động và người trả tiền có thể là các vai trò DMU khác nhau.'],
      priorities: ['Chuẩn hóa chương trình, điều kiện, lộ trình, FAQ và bằng chứng được phép sử dụng.', 'Lập kế hoạch theo mùa tuyển sinh/tuyển dụng và đo lead đủ điều kiện.'],
      opportunities: ['Nội dung giải đáp điều kiện/quy trình có thể giảm câu hỏi lặp lại và sàng lọc lead trước tư vấn.', 'Cụm nội dung theo chương trình, quốc gia và đối tượng giúp phủ trọn hành trình cân nhắc dài.'],
      evidence: ['Thông tin chương trình, điều kiện, chi phí và quy định được người có thẩm quyền duyệt.', 'Lead đủ điều kiện, lịch hẹn và hồ sơ hợp lệ theo từng chương trình.'],
      risks: ['Tránh cam kết visa, việc làm, thu nhập hoặc kết quả học tập khi không có căn cứ/quyền phê duyệt.', 'Thông tin quy định lỗi thời có thể tạo rủi ro niềm tin và pháp lý.'],
      questions: ['Tiêu chí nào xác định lead đủ điều kiện?', 'Ai chịu trách nhiệm cập nhật quy định, học phí và điều kiện chương trình?'] },
    { k: 'services', label: 'Dịch vụ (Marketing, luật, kế toán,...)', note: 'Khách hàng đánh giá chuyên môn và độ tin cậy trước khi liên hệ; ưu tiên case có quyền sử dụng, nội dung chuyên gia và trang dịch vụ chuyển đổi.',
      signals: ['Người mua đánh giá năng lực qua vấn đề đã giải quyết, chuyên gia và mức độ phù hợp ngành.', 'Nhu cầu có thể ít nhưng giá trị hợp đồng cao; danh tiếng và referral hỗ trợ SEO.'],
      priorities: ['Xây trang dịch vụ theo vấn đề/đối tượng, nội dung chuyên gia và case được phép công bố.', 'Đo consultation, lead đủ điều kiện và pipeline có nguồn thay vì số form tổng.'],
      opportunities: ['Nội dung chuyên gia theo vấn đề cụ thể giúp doanh nghiệp được tìm thấy trước khi khách lập shortlist.', 'Case và góc nhìn có chiều sâu có thể hỗ trợ cả SEO, bán hàng và xây thương hiệu chuyên môn.'],
      evidence: ['Hồ sơ chuyên gia, phương pháp, case/testimonial được phép sử dụng.', 'Consultation đủ điều kiện, cơ hội bán hàng và pipeline có nguồn rõ ràng.'],
      risks: ['Case mơ hồ hoặc testimonial không được duyệt làm giảm độ tin cậy.', 'Không chạy theo volume rộng nếu đội bán hàng không muốn phục vụ nhóm nhu cầu đó.'],
      questions: ['Dạng khách hàng và vấn đề nào doanh nghiệp muốn thắng nhiều hơn?', 'Chuyên gia nào có thể đứng tên và duyệt nội dung?'] },
    { k: 'jewelry', label: 'Trang sức, vàng', note: 'Giá trị giao dịch và niềm tin thương hiệu cao; ưu tiên sản phẩm, kiến thức lựa chọn, minh bạch và trải nghiệm đa kênh.',
      signals: ['Khách kết hợp tìm sản phẩm, giá/chất liệu, ý nghĩa dịp mua và cửa hàng gần nhất.', 'Hình ảnh, chứng nhận, chính sách đổi/bảo hành và uy tín ảnh hưởng lớn tới quyết định.'],
      priorities: ['Chuẩn hóa dữ liệu sản phẩm, bộ sưu tập, kiến thức chất liệu/kích cỡ và local store pages.', 'Kết nối hành trình online với hẹn tư vấn, giữ sản phẩm hoặc ghé cửa hàng.'],
      opportunities: ['Nội dung theo dịp mua, phong cách và ngân sách giúp mở rộng ngoài truy vấn tên sản phẩm.', 'Trang cửa hàng và dịch vụ tư vấn có thể chuyển nhu cầu online thành trải nghiệm tại điểm bán.'],
      evidence: ['Chứng nhận, chính sách đổi/bảo hành, dữ liệu giá và tồn kho được cập nhật.', 'Đặt lịch, giữ sản phẩm, chỉ đường hoặc doanh thu có thể nối với hành trình tìm kiếm.'],
      risks: ['Giá và tồn kho thay đổi nhưng nội dung không đồng bộ sẽ làm giảm niềm tin.', 'Không đưa tuyên bố về chất lượng, nguồn gốc hoặc giá trị đầu tư khi chưa có bằng chứng.'],
      questions: ['Conversion chính là mua online, đặt lịch hay tới cửa hàng?', 'Dữ liệu giá, tồn kho và chứng nhận được đồng bộ từ hệ thống nào?'] },
  ];

  const OBJECTIONS = [
    { k: 'price_high', tags: ['price', 'procurement'], q: 'Giá bên em cao hơn hoặc chưa đủ tốt.', intent: 'Kiểm tra biên độ giảm giá và mức tự tin vào giá trị.', answer: 'Không tự giảm giá. Hỏi mức chênh đang so với cùng phạm vi nào, sau đó đối chiếu KPI, nguồn lực, trách nhiệm và rủi ro. Nếu cần giảm ngân sách, cùng giảm hoặc chia giai đoạn phạm vi tương ứng.' },
    { k: 'competitor_cheaper', tags: ['price', 'procurement'], q: 'Đối thủ rẻ hơn nhiều, bên em khớp giá nhé.', intent: 'Biến giải pháp thành hàng hóa để tạo đấu giá ngược.', answer: 'Xác minh báo giá có cùng KPI, phạm vi, thời hạn và tiêu chuẩn nghiệm thu hay không. Không khớp một mức giá rời khỏi cấu hình giải pháp; đề nghị so sánh trên cùng một bảng tiêu chí.' },
    { k: 'budget_ceiling', tags: ['price', 'procurement', 'roi'], q: 'Ngân sách chỉ có từng này, không thể hơn.', intent: 'Đặt neo ngân sách hoặc phản ánh giới hạn thật.', answer: 'Không tranh luận ngay về con số. Hỏi ngân sách đã được phê duyệt hay đang là dự kiến, mục tiêu nào bắt buộc giữ; thiết kế lại giai đoạn/phạm vi thay vì giảm giá cho cùng một cam kết.' },
    { k: 'cost_breakdown', tags: ['price', 'procurement', 'terms'], q: 'Bóc tách chi phí từng hạng mục để phòng mua gọt giá.', intent: 'Tìm giá sàn và tách các phần có lợi để ép biên lợi nhuận.', answer: 'Bóc tách theo gói giá trị, đầu ra và trách nhiệm, không tiết lộ cấu trúc lợi nhuận nội bộ. Mọi thay đổi hạng mục phải đi cùng thay đổi KPI, rủi ro hoặc trách nhiệm.' },
    { k: 'last_minute', tags: ['procurement', 'terms'], q: 'Sắp ký rồi, bổ sung thêm hạng mục hoặc giảm thêm một chút.', intent: 'Rỉa rói phút chót khi người bán sợ mất deal.', answer: 'Tạm dừng và ghi nhận đây là thay đổi phạm vi. Chỉ đồng ý theo nguyên tắc cho - nhận: đổi lấy thời hạn hợp đồng, lịch thanh toán, phạm vi khác hoặc quyết định ký rõ ràng.' },
    { k: 'authority', tags: ['procurement', 'gatekeeper'], q: 'Người đang đàm phán nói chưa có quyền quyết và phải xin thêm một vòng.', intent: 'Mở thêm vòng ép giá hoặc thẩm quyền thực sự chưa rõ.', answer: 'Xác minh DMU và tiêu chí phê duyệt trước khi nhượng bộ. Tóm tắt phần đã thống nhất bằng văn bản và đề nghị trao đổi cùng người có thẩm quyền ở vòng tiếp theo.' },
    { k: 'kpi_huge', tags: ['kpi', 'lead'], q: 'Tại sao KPI traffic/lead thấp hơn cam kết rất lớn của đối thủ?', intent: 'Kiểm tra cơ sở tính KPI hoặc tìm lời hứa hấp dẫn hơn.', answer: 'Trình bày công thức có nguồn: search volume, CTR, khả năng lên top, dữ liệu GA4/GSC và tỷ lệ chuyển đổi lịch sử. Phân biệt traffic mục tiêu với traffic mở rộng/ảo; không nâng KPI chỉ để thắng báo giá.' },
    { k: 'lead_commitment', tags: ['lead', 'kpi', 'roi'], q: 'Có cam kết lead hoặc doanh thu không?', intent: 'Muốn SEO gắn trực tiếp với kết quả kinh doanh.', answer: 'Có thể xem xét KPI lead khi có dữ liệu lịch sử, định nghĩa conversion, attribution và trách nhiệm CRO/sales rõ. Không hứa doanh thu nếu giá, sản phẩm và năng lực chốt sale nằm ngoài phạm vi.' },
    { k: 'raise_kpi_no_budget', tags: ['kpi', 'lead', 'price'], q: 'Nâng KPI nhưng không tăng giá được không?', intent: 'Yêu cầu thêm giá trị mà không đổi nguồn lực.', answer: 'Giải thích cơ sở KPI hiện tại. Muốn tăng kết quả phải thay một biến: phạm vi từ khóa, CRO, ưu đãi bán hàng, thời gian hoặc nguồn lực; đưa các phương án cho - nhận để khách lựa chọn.' },
    { k: 'three_month_trial', tags: ['timeline', 'roi'], q: 'Làm thử ba tháng để đánh giá hoặc muốn có kết quả ngay.', intent: 'Giảm rủi ro và cần bằng chứng ngắn hạn.', answer: 'Quản trị kỳ vọng: ba tháng phù hợp để hoàn thiện nền tảng và đo leading indicators, chưa đại diện chu kỳ SEO. Nếu chia giai đoạn, chốt tiêu chí nghiệm thu nền tảng/quick wins thay vì hứa KPI cuối.' },
    { k: 'ads_instead', tags: ['roi', 'strategy'], q: 'Tại sao không dồn tiền chạy Ads cho nhanh?', intent: 'So sánh tốc độ và hiệu quả vốn giữa các kênh.', answer: 'Ads phù hợp tạo nhu cầu ngắn hạn; SEO xây tài sản và giảm phụ thuộc paid trong dài hạn. Không nói SEO miễn phí hoặc luôn tốt hơn Ads; đề xuất vai trò từng kênh theo mục tiêu và thời gian.' },
    { k: 'few_keywords', tags: ['scope', 'technical'], q: 'Chỉ làm vài từ khóa hotkey hoặc từ khóa ngắn được không?', intent: 'Muốn giảm chi phí hoặc đang nhìn SEO như Ads.', answer: 'Làm rõ mục tiêu branding hay bán hàng. Giải thích cụm chủ đề và hành trình tìm kiếm hỗ trợ authority/chuyển đổi; nếu chỉ cần vài từ khóa ngắn trong ngắn hạn, Ads có thể phù hợp hơn.' },
    { k: 'work_volume', tags: ['scope', 'terms'], q: 'Có cam kết toàn bộ khối lượng công việc trong plan không?', intent: 'Muốn kiểm soát đầu vào và nghiệm thu.', answer: 'Phân biệt KPI kết quả với khối lượng điều chỉnh theo dữ liệu. Nếu cần, cam kết khối lượng tối thiểu và mốc nghiệm thu, vẫn giữ quyền tái phân bổ nguồn lực để đạt KPI.' },
    { k: 'warranty', tags: ['risk', 'terms'], q: 'Bảo hành thêm hoặc bảo hành traffic/GEO được không?', intent: 'Muốn giảm rủi ro sau nghiệm thu.', answer: 'Nêu đúng đối tượng và thời hạn bảo hành đã duyệt. Thứ hạng có thể bảo hành theo hợp đồng; traffic chịu mùa vụ/search volume, còn GEO biến động theo nền tảng nên không tự mở rộng cam kết khi chưa có cơ sở.' },
    { k: 'payment', tags: ['terms', 'procurement'], q: 'Không tạm ứng hoặc thanh toán sau 60 ngày được không?', intent: 'Chuyển rủi ro dòng tiền sang nhà cung cấp.', answer: 'Giải thích nguồn lực phải được huy động từ đầu và lịch thanh toán gắn với mốc nghiệm thu. Mọi kéo dài công nợ cần được phê duyệt và đổi lại điều kiện thương mại/phạm vi phù hợp.' },
    { k: 'internal_team', tags: ['scope', 'technical'], q: 'Đã có đội SEO nội bộ, chỉ cần tư vấn hoặc cam kết top.', intent: 'Tránh mua trùng nguồn lực.', answer: 'Làm rõ năng lực và phần thiếu của đội nội bộ. Thiết kế RACI, phạm vi tư vấn/implementation và KPI mà SEONGON thực sự kiểm soát; không nhận cam kết cho đầu việc ngoài quyền thực thi.' },
    { k: 'content_ai', tags: ['content', 'technical'], q: 'Có dùng AI viết content không?', intent: 'Lo chất lượng, bản quyền hoặc rủi ro thuật toán.', answer: 'AI có thể hỗ trợ nghiên cứu và tăng năng suất, nhưng nội dung phải qua chuyên môn, kiểm chứng, biên tập và chịu trách nhiệm chất lượng. Không đánh đồng nội dung AI với nội dung kém chất lượng.' },
    { k: 'algorithm', tags: ['risk', 'technical'], q: 'Google đổi thuật toán thì xử lý thế nào?', intent: 'Đánh giá độ bền vững và năng lực ứng phó.', answer: 'Không hứa miễn nhiễm. Nêu phương pháp mũ trắng, theo dõi biến động, chẩn đoán theo dữ liệu và cơ chế ưu tiên xử lý; tách biến động thị trường khỏi lỗi triển khai.' },
  ];

  const NEGOTIATION_GROUPS = [
    { k: 'direct', label: 'Tấn công trực diện vào giá', signals: ['Yêu cầu tự đưa giá tốt hơn', 'Đòi bóc giá sàn', 'Neo một mức thấp vô lý', 'Gọt từng hạng mục'], response: 'Không tự đấu giá với chính mình; hỏi điều kiện, phạm vi và tiêu chí so sánh trước khi nói đến giá.' },
    { k: 'competition', label: 'Dùng đối thủ và hỏa mù', signals: ['Nói đối thủ rẻ hơn nhưng thiếu cấu hình so sánh', 'Cấy thông tin giá chưa kiểm chứng', 'Dùng báo giá làm con thỏ mồi', 'Tạo đấu giá ngược'], response: 'Yêu cầu so sánh cùng phạm vi/KPI, kiểm chứng dữ kiện và quay về khác biệt có giá trị.' },
    { k: 'psychology', label: 'Thao túng tâm lý và cảm xúc', signals: ['Im lặng để chờ tự giảm', 'Tốt - xấu', 'Nổi giận hoặc gây tội lỗi', 'Giả vờ miễn cưỡng'], response: 'Tạm dừng, giữ kỷ luật cảm xúc, ghi nhận câu hỏi và không nhượng bộ để lấp khoảng im lặng.' },
    { k: 'process', label: 'Rút kiệt sức lực và kiểm soát quy trình', signals: ['Yêu cầu làm lại vô hạn', 'Trì hoãn/hủy hẹn', 'Dùng chi phí chìm', 'Xuất hiện cấp phê duyệt mới'], response: 'Chốt quy trình, DMU, tiêu chí quyết định và số vòng làm việc; xác nhận bằng văn bản sau mỗi vòng.' },
    { k: 'last_minute', label: 'Rỉa rói phút chót', signals: ['Thêm yêu cầu khi sắp ký', 'Tuyên bố đã rồi', 'Lật lại điều đã thống nhất'], response: 'Xem là change request; mọi nhượng bộ phải có đối ứng và được ghi lại trước khi ký.' },
  ];

  const GOAL_RULES = {
    pitch: { label: 'Chinh phục khách hàng mới', tags: ['strategy', 'scope', 'risk'], focus: 'Làm rõ lý do cần thay đổi, khác biệt của giải pháp và một bước tiếp theo đủ an toàn để khách đồng ý.', ask: 'Thống nhất phạm vi cần làm rõ và người tham gia vòng tiếp theo.' },
    review: { label: 'Review khách hàng hiện tại', tags: ['kpi', 'delivery', 'scope'], focus: 'Tách kết quả, nguyên nhân và quyết định cần điều chỉnh; không biến buổi review thành đọc lại báo cáo.', ask: 'Chốt ưu tiên, người phụ trách và mốc kiểm tra kế tiếp.' },
    budget: { label: 'Xin thêm ngân sách hoặc mở rộng gói', tags: ['price', 'roi', 'kpi'], focus: 'Nối ngân sách bổ sung với khoảng cách đã thấy, năng lực cần thêm và kết quả có thể kiểm chứng.', ask: 'Chốt phương án đầu tư, phạm vi đổi lại và người phê duyệt.' },
    invest: { label: 'Thuyết phục đầu tư vào SEO', tags: ['strategy', 'roi', 'risk'], focus: 'Đặt SEO trong bài toán tăng trưởng, chi phí trì hoãn và vai trò phối hợp với các kênh khác.', ask: 'Thống nhất nguyên tắc đầu tư và bước xây business case chi tiết.' },
    internal: { label: 'Báo cáo và đồng thuận nội bộ', tags: ['delivery', 'scope', 'authority'], focus: 'Tạo một cách hiểu chung về hiện trạng, trách nhiệm và quyết định cần phối hợp giữa các bộ phận.', ask: 'Chốt chủ sở hữu từng đầu việc và cơ chế cập nhật tiến độ.' },
  };

  const COMPANY_PLAYBOOKS = {
    survival: { proof: 'Ưu tiên bằng chứng gần tiền: lead đủ điều kiện, quick win, chi phí và mốc kiểm chứng ngắn.', close: 'Đề xuất giai đoạn nhỏ, tiêu chí dừng/đi tiếp và mức nguồn lực rõ ràng.' },
    growth: { proof: 'Chứng minh khả năng mở rộng: độ phủ, hệ thống nội dung, năng lực vận hành và KPI theo giai đoạn.', close: 'Chốt một roadmap tăng trưởng có mốc năng lực, dữ liệu và người chịu trách nhiệm.' },
    private_enterprise: { proof: 'Chứng minh governance, quản trị rủi ro, khả năng phối hợp nhiều bên và bảo vệ thương hiệu.', close: 'Chốt cơ chế phê duyệt, pilot có kiểm soát và tiêu chuẩn nghiệm thu trước khi mở rộng.' },
    seo_master: { proof: 'Đi thẳng vào dữ liệu, giả định, khoảng cách kỹ thuật và năng lực bổ sung cho đội nội bộ.', close: 'Chốt phạm vi bổ sung, RACI và tiêu chí chứng minh giá trị ngoài năng lực sẵn có.' },
    state: { proof: 'Ưu tiên hồ sơ, căn cứ, phạm vi, thủ tục, thẩm quyền và tiêu chuẩn nghiệm thu.', close: 'Chốt đúng quy trình, bộ hồ sơ cần có và người chịu trách nhiệm ở mỗi bước.' },
  };

  const LEVEL_PLAYBOOKS = {
    expert: {
      label: 'Hiểu SEO', opening: 'Đi thẳng vào kết luận, nguồn dữ liệu, giả định và khoảng cách phương pháp.',
      depth: 'Có thể dùng thuật ngữ chuẩn; chuẩn bị appendix để đào sâu kỹ thuật, benchmark và cách đo.',
      proof: 'Ưu tiên dữ liệu gốc, công thức, tiêu chí nghiệm thu và giới hạn của kết luận.',
      avoid: 'Không giảng kiến thức SEO cơ bản hoặc dùng nhận định thiếu nguồn.',
      check: 'Tiêu chí kỹ thuật hoặc giả định nào anh/chị muốn phản biện trước?',
    },
    novice: {
      label: 'Không chuyên sâu', opening: 'Mở bằng tác động kinh doanh và quyết định cần chốt, sau đó mới giải thích nguyên nhân SEO.',
      depth: 'Dịch thuật ngữ sang doanh thu, chi phí, rủi ro, khách hàng và năng lực thực thi; mỗi slide chỉ giữ một ý chính.',
      proof: 'Ưu tiên một con số dễ hiểu, so sánh trực quan và ví dụ gắn với hành vi khách hàng.',
      avoid: 'Không dùng dày đặc DR, referring domains, index hoặc thuật ngữ kỹ thuật mà thiếu ý nghĩa kinh doanh.',
      check: 'Anh/chị muốn xem tác động kinh doanh, cách làm hay rủi ro trước?',
    },
    unknown: {
      label: 'Chưa rõ mức hiểu SEO', opening: 'Bắt đầu bằng ngôn ngữ kinh doanh đơn giản và hỏi một câu để xác định độ sâu phù hợp.',
      depth: 'Trình bày hai lớp: kết luận dễ hiểu trước, số liệu và phương pháp để mở khi người nghe yêu cầu.',
      proof: 'Dùng bằng chứng trực quan nhưng luôn giữ nguồn và giả định sẵn để trả lời sâu.',
      avoid: 'Không tự giả định họ không biết SEO hoặc đi quá sâu ngay từ đầu.',
      check: 'Anh/chị muốn em đi nhanh vào kết luận hay mở thêm cách tính và dữ liệu phía sau?',
    },
  };

  const INDUSTRY_TAGS = {
    finance: ['risk', 'brand', 'content'], logistics: ['scope', 'lead', 'delivery'], retail: ['growth', 'content', 'kpi'],
    industrial: ['technical', 'lead', 'scope'], software: ['growth', 'technical', 'lead'], construction: ['brand', 'lead', 'content'],
    travel: ['timeline', 'content', 'kpi'], education: ['risk', 'content', 'lead'], services: ['brand', 'lead', 'content'], jewelry: ['brand', 'risk', 'content'],
  };

  const FLOW_LIBRARY = {
    pitch: ['Lý do cần thay đổi và điều gì đang bị bỏ lỡ', 'Vị thế so với đối thủ và cơ hội ưu tiên', 'Giải pháp, bằng chứng và cách giảm rủi ro', 'Bước tiếp theo cần thống nhất'],
    review: ['Kết quả so với mục tiêu đã chốt', 'Điều gì tạo ra kết quả và điều gì cản trở', 'Ưu tiên điều chỉnh trong kỳ tiếp theo', 'Trách nhiệm và mốc kiểm tra'],
    budget: ['Khoảng cách đang làm mất cơ hội', 'Kết quả đã chứng minh và giới hạn nguồn lực hiện tại', 'Các phương án đầu tư cùng phần giá trị đổi lại', 'Quyết định ngân sách và thẩm quyền phê duyệt'],
    invest: ['Bài toán tăng trưởng và chi phí trì hoãn', 'Dữ liệu thị trường, đối thủ và dư địa SEO', 'Vai trò SEO trong hệ kênh và lộ trình đầu tư', 'Nguyên tắc đo lường và bước xây business case'],
    internal: ['Điều mọi bên cần hiểu giống nhau', 'Hiện trạng, nguyên nhân và tác động liên phòng ban', 'Việc cần làm theo thứ tự ưu tiên', 'Chủ sở hữu, phụ thuộc và nhịp cập nhật'],
  };

  function unique(values) { return [...new Set(values.filter(Boolean))]; }

  function weightedTags(context) {
    const weights = new Map();
    const add = (tags, score) => (tags || []).forEach((tag) => weights.set(tag, (weights.get(tag) || 0) + score));
    const audiences = context.aud || [];
    const primary = choosePrimaryAudience(context);
    audiences.forEach((role) => add(role.tags, role === primary ? 4 : 1));
    add(context.companyType && context.companyType.tags, 2);
    add((GOAL_RULES[context.goal] || GOAL_RULES.internal).tags, 3);
    add(context.industry && INDUSTRY_TAGS[context.industry.k], 2);
    if (audiences.some((role) => role.k === 'procurement')) add(['procurement', 'terms', 'price'], 4);
    return weights;
  }

  function selectObjections(context, limit) {
    const weights = weightedTags(context);
    return OBJECTIONS
      .map((item, index) => ({ item, index, score: item.tags.reduce((sum, tag) => sum + (weights.get(tag) || 0), 0) }))
      .sort((a, b) => b.score - a.score || a.index - b.index)
      .slice(0, limit || 6)
      .map(({ item }) => item);
  }

  function buildDmuMap(audiences) {
    return DMU.map((role) => ({
      ...role,
      people: (audiences || []).filter((person) => (person.dmu || []).includes(role.k)).map((person) => person.label),
    }));
  }

  function negotiationGroups(context) {
    const procurement = (context.aud || []).some((role) => role.k === 'procurement');
    return procurement || ['pitch', 'budget', 'invest'].includes(context.goal) ? NEGOTIATION_GROUPS : [];
  }

  function choosePrimaryAudience(context) {
    const audiences = context.aud || [];
    const orderByGoal = {
      budget: ['procurement', 'ceo', 'owner', 'cmo'], invest: ['ceo', 'owner', 'cmo', 'procurement'],
      pitch: ['ceo', 'owner', 'cmo', 'sales'], review: ['cmo', 'seo', 'mkt', 'ceo'], internal: ['ceo', 'cmo', 'seo', 'mkt'],
    };
    const order = orderByGoal[context.goal] || [];
    return [...audiences].sort((a, b) => {
      const ai = order.indexOf(a.k), bi = order.indexOf(b.k);
      return (ai < 0 ? 99 : ai) - (bi < 0 ? 99 : bi);
    })[0] || null;
  }

  function buildFlow(context) {
    const minutes = Math.max(5, parseInt(context.dur || '15', 10) || 15);
    const base = FLOW_LIBRARY[context.goal] || FLOW_LIBRARY.internal;
    let steps = [...base];
    if (minutes >= 30) steps.splice(2, 0, 'Bằng chứng, giả định và câu hỏi phản biện');
    if (minutes >= 45) steps.splice(steps.length - 1, 0, 'Thảo luận DMU, rủi ro và phương án triển khai');
    if (minutes <= 5) steps = [base[0], base[1], base[base.length - 1]];
    const weights = steps.map((_, index) => index === 1 ? 1.35 : (index === steps.length - 1 ? .8 : 1));
    const total = weights.reduce((sum, value) => sum + value, 0);
    let assigned = 0;
    return steps.map((label, index) => {
      const value = index === steps.length - 1 ? Math.max(1, minutes - assigned) : Math.max(1, Math.round(minutes * weights[index] / total));
      assigned += value;
      return { t: label, m: value };
    });
  }

  function buildStrategy(context) {
    const goal = GOAL_RULES[context.goal] || GOAL_RULES.internal;
    const company = context.companyType ? COMPANY_PLAYBOOKS[context.companyType.k] : null;
    const industry = context.industry || null;
    const primary = choosePrimaryAudience(context);
    const audiences = context.aud || [];
    const levels = unique(audiences.map((role) => role.level));
    const focus = unique([goal.focus, context.companyType && context.companyType.frame, primary && primary.emphasize, industry && industry.priorities && industry.priorities[0]]);
    const proof = unique([company && company.proof, industry && industry.evidence && industry.evidence[0], primary && `Với ${primary.label}, bằng chứng phải trả lời trực tiếp mối quan tâm về ${primary.cares}.`]);
    const avoid = unique([context.companyType && context.companyType.avoid, primary && primary.avoid, industry && industry.risks && industry.risks[0]]);
    const tensions = [];
    if (audiences.some((role) => role.k === 'procurement') && audiences.some((role) => ['ceo', 'owner', 'cmo'].includes(role.k))) tensions.push('Chốt giá trị kinh doanh với người quyết định trước, sau đó mới khóa phạm vi và điều kiện với Phòng mua; không để cuộc pitch bắt đầu bằng mặc cả giá.');
    if (levels.length > 1 || levels.includes('unknown')) tensions.push('Dùng hai lớp: nói kết luận kinh doanh trên slide chính, giữ số liệu/phương pháp chi tiết để trả lời người hiểu SEO.');
    if (audiences.some((role) => role.k === 'seo') && audiences.some((role) => ['ceo', 'owner'].includes(role.k))) tensions.push('Không để phần kỹ thuật lấn át quyết định; nối mỗi luận điểm kỹ thuật với tác động, rủi ro hoặc nguồn lực.');
    const ask = context.cta || (company && company.close) || goal.ask;
    const combination = [goal.label, context.companyType && context.companyType.label, industry && industry.label, primary && primary.label].filter(Boolean).join(' × ');
    const duration = parseInt(context.dur || '15', 10) || 15;
    const detailMode = duration <= 5
      ? 'Chỉ dùng một kết luận, một bằng chứng mạnh nhất và một quyết định cần chốt.'
      : duration <= 15
        ? 'Giữ phần chính ở mức quyết định; chỉ mở số liệu chi tiết khi người nghe hỏi.'
        : duration <= 30
          ? 'Có thể trình bày giả định, bằng chứng và phương án; vẫn tách phần kỹ thuật thành lớp riêng.'
          : 'Dành thời gian cho phản biện, DMU, rủi ro và thống nhất cách triển khai giữa các bên.';
    const audiencePlans = audiences.map((role, index) => {
      const dmu = role.dmu || [];
      const level = LEVEL_PLAYBOOKS[role.level] || LEVEL_PLAYBOOKS.unknown;
      let decision = 'Chốt điều họ cần xác nhận hoặc cung cấp cho bước tiếp theo.';
      if (dmu.includes('decider')) decision = `Đề nghị họ xác nhận hướng đi và ${ask.charAt(0).toLowerCase()}${ask.slice(1)}`;
      else if (dmu.includes('finance')) decision = 'Chốt tiêu chí duyệt ngân sách, phạm vi tương ứng và điều kiện thương mại.';
      else if (dmu.includes('user')) decision = 'Chốt đầu việc phối hợp, dữ liệu cần cung cấp và năng lực thực thi.';
      else if (dmu.includes('influencer')) decision = 'Chốt tiêu chí chuyên môn họ sẽ dùng để khuyến nghị hoặc phản biện giải pháp.';
      const industryProof = industry && industry.evidence && industry.evidence[index % industry.evidence.length];
      return {
        k: role.k,
        primary: role === primary,
        level: role.level || 'unknown',
        opening: level.opening,
        depth: level.depth,
        focus: `${role.emphasize}${industry && industry.priorities ? `; trong ngành này, nối với ${industry.priorities[index % industry.priorities.length].toLowerCase()}` : ''}.`,
        proof: `${industryProof || (company && company.proof) || `Bằng chứng trả lời mối quan tâm về ${role.cares}.`} ${level.proof}`,
        avoid: `${role.avoid} ${level.avoid}`,
        check: level.check,
        decision,
      };
    });
    const audienceSummary = audiences.map((role) => `${role.label} — ${(LEVEL_PLAYBOOKS[role.level] || LEVEL_PLAYBOOKS.unknown).label}`).join('; ');
    return { combination, audienceSummary, goal, company, industry, primary, focus, proof, avoid, tensions, ask, detailMode, audiencePlans, flow: buildFlow(context), objections: selectObjections(context, 7) };
  }

  return { LEVELS, DMU, ROLES, COMPANY_TYPES, INDUSTRIES, OBJECTIONS, NEGOTIATION_GROUPS, GOAL_RULES, LEVEL_PLAYBOOKS, selectObjections, buildDmuMap, negotiationGroups, choosePrimaryAudience, buildFlow, buildStrategy };
});
