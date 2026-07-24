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
    { k: 'survival', label: 'Cơm áo gạo tiền', detail: 'Doanh thu dưới 500 tỷ, startup, áp lực bán hàng, mong muốn hiệu quả ngắn hạn.', horizon: '0–6 tháng', frame: 'Ưu tiên bài toán sống còn: lead mục tiêu, quick wins và lộ trình đầu tư theo giai đoạn.', avoid: 'vẽ lộ trình quá lớn mà không cho thấy kết quả gần.', tags: ['price', 'lead', 'timeline', 'roi'] },
    { k: 'growth', label: 'Tăng trưởng', detail: 'Doanh thu 500–5.000 tỷ, có thương hiệu, tham vọng mở rộng nhanh, chưa master SEO.', horizon: '6–18 tháng', frame: 'Đặt SEO như động cơ mở rộng độ phủ và giảm phụ thuộc vào paid media, với KPI và năng lực vận hành rõ.', avoid: 'chỉ bán hạng mục rời rạc thay vì hệ thống tăng trưởng.', tags: ['growth', 'kpi', 'scope'] },
    { k: 'private_enterprise', label: 'Siêu lớn tư nhân', detail: 'Doanh thu trên 5.000 tỷ, thương hiệu hàng đầu Việt Nam.', horizon: '12–24 tháng', frame: 'Nhấn quản trị quy mô, bảo vệ vị thế, governance, thương hiệu và rủi ro triển khai đa bên.', avoid: 'trình bày như một dự án SME hoặc thiếu cơ chế quản trị.', tags: ['strategy', 'brand', 'risk', 'terms'] },
    { k: 'seo_master', label: 'Giàu giỏi', detail: 'Doanh thu 500–5.000 tỷ, đã master về SEO.', horizon: '6–18 tháng', frame: 'Đi thẳng vào khoảng cách cạnh tranh, phương pháp, giả định dữ liệu và năng lực bổ sung mà đội nội bộ chưa có.', avoid: 'giảng SEO cơ bản hoặc dùng benchmark không có nguồn.', tags: ['technical', 'kpi', 'scope'] },
    { k: 'state', label: 'Nhà nước', detail: 'Doanh nghiệp hoặc đơn vị có quy trình, thẩm quyền và hồ sơ phê duyệt nhiều lớp.', horizon: 'theo kế hoạch và thủ tục phê duyệt', frame: 'Ưu tiên tính tuân thủ, hồ sơ, phạm vi, nghiệm thu, thẩm quyền và đường đi quyết định.', avoid: 'đi tắt quy trình hoặc hứa điều chưa có phê duyệt.', tags: ['gatekeeper', 'terms', 'risk', 'scope'] },
  ];

  const INDUSTRIES = [
    { k: 'finance', label: 'Tài chính, bảo hiểm, ngân hàng', note: 'Nhóm YMYL đòi hỏi độ tin cậy, chuyên gia, tuân thủ nội dung và authority cao; cần quản trị rủi ro phát ngôn.' },
    { k: 'logistics', label: 'Logistics, vận tải, chuyển phát', note: 'Nhu cầu tìm kiếm gắn tuyến, địa bàn, loại hàng và năng lực vận hành; ưu tiên landing page dịch vụ và bằng chứng năng lực.' },
    { k: 'retail', label: 'Bán lẻ tiêu dùng (thời trang, gia dụng, điện máy, viễn thông)', note: 'Cạnh tranh danh mục và sản phẩm cao, nhạy mùa vụ; ưu tiên kiến trúc danh mục, trải nghiệm mua và từ khóa thương mại.' },
    { k: 'industrial', label: 'Máy móc, thiết bị công nghiệp', note: 'Chu kỳ B2B dài, truy vấn kỹ thuật và tệp hẹp; nội dung chuyên môn phải hỗ trợ tạo lead chất lượng thay vì chạy theo traffic lớn.' },
    { k: 'software', label: 'Phần mềm, internet, viễn thông', note: 'Cần nội dung theo use case, pain point và so sánh giải pháp; SEO nuôi hành trình dùng thử, demo hoặc tư vấn.' },
    { k: 'construction', label: 'Vật liệu xây dựng, nội thất, thiết kế nội thất, smarthome', note: 'Hành trình kết hợp cảm hứng, thông số, giá và nhà cung cấp; cần phủ từ khám phá tới truy vấn thương mại và địa phương.' },
    { k: 'travel', label: 'Du lịch, lữ hành, khách sạn', note: 'Nhu cầu theo mùa và điểm đến; ưu tiên nội dung hành trình, trang dịch vụ, local SEO và kế hoạch trước cao điểm.' },
    { k: 'education', label: 'Giáo dục, việc làm, xuất khẩu lao động, định cư, visa', note: 'Quyết định có mức cân nhắc cao và nhạy uy tín; cần nội dung tư vấn rõ điều kiện, quy trình, bằng chứng và mùa tuyển sinh.' },
    { k: 'services', label: 'Dịch vụ (Marketing, luật, kế toán,...)', note: 'Khách hàng đánh giá chuyên môn và độ tin cậy trước khi liên hệ; ưu tiên case có quyền sử dụng, nội dung chuyên gia và trang dịch vụ chuyển đổi.' },
    { k: 'jewelry', label: 'Trang sức, vàng', note: 'Giá trị giao dịch và niềm tin thương hiệu cao; ưu tiên sản phẩm, kiến thức lựa chọn, minh bạch và trải nghiệm đa kênh.' },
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

  function unique(values) { return [...new Set(values.filter(Boolean))]; }

  function selectObjections(context, limit) {
    const tags = [];
    (context.aud || []).forEach((role) => tags.push(...(role.tags || [])));
    if (context.companyType) tags.push(...(context.companyType.tags || []));
    if (context.goal === 'budget' || context.goal === 'invest') tags.push('price', 'roi', 'kpi');
    if ((context.aud || []).some((role) => role.k === 'procurement')) tags.push('procurement', 'terms');
    const wanted = unique(tags);
    return OBJECTIONS
      .map((item, index) => ({ item, index, score: item.tags.reduce((sum, tag) => sum + (wanted.includes(tag) ? 1 : 0), 0) }))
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

  return { LEVELS, DMU, ROLES, COMPANY_TYPES, INDUSTRIES, OBJECTIONS, NEGOTIATION_GROUPS, selectObjections, buildDmuMap, negotiationGroups };
});
