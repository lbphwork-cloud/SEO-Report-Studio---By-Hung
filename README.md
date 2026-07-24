# SEO Report Studio

Ứng dụng web tạo báo cáo so sánh SEO từ dữ liệu Ahrefs Batch Analysis. Dự án được nhập từ repository `lbphwork-cloud/SEO-Report-Studio---By-Hung` tại commit `1ad3f0794fb762a3459a32f82326ce812a7df20a` và được quản lý như một dự án con của SEONGON.

## Chạy local

```bash
cd seo-report-studio
python3 -m http.server 4173
```

Mở `http://localhost:4173`. Khi chưa cấu hình Supabase, ứng dụng vẫn chạy ở chế độ local nhưng không có đăng nhập/lưu báo cáo.

## Cấu hình

1. Sao chép `config.example.js` thành `config.js` nếu cần dùng Supabase.
2. Điền Project URL và publishable/anon key. Không đưa `service_role` key vào mã nguồn.
3. Trên Vercel, đặt `ANTHROPIC_API_KEY` và tùy chọn `CLAUDE_MODEL` trong Environment Variables.
4. Chạy `supabase-setup.sql` trong một Supabase project mới đã được phê duyệt. Trước khi rollout, gán `app_metadata.role = admin` cho đúng tài khoản quản trị bằng kênh quản trị Supabase an toàn.

## Kiểm tra

```bash
npm test
```

Kiểm tra tĩnh xác nhận các file bắt buộc, cấu hình an toàn và các header triển khai quan trọng. Xem thêm [DEPLOY.md](DEPLOY.md).

## Rule base cho người pitch

`pitch-rules.js` là nguồn rule base của phần “Định hướng trình bày”. Rule base hiện gồm:

- 8 nhóm người nghe, trong đó có Phòng mua/Thu mua;
- 6 vai trò DMU: khởi xướng, sử dụng, ảnh hưởng, quyết định, phê duyệt tài chính và gác cổng;
- 5 loại hình doanh nghiệp và 10 nhóm ngành đã chuẩn hóa;
- 18 nhóm phản đối thường gặp được chắt lọc từ bộ Q&A BD SEO tháng 3/2026;
- 5 nhóm tín hiệu ép giá và nguyên tắc phản ứng được chắt lọc từ cẩm nang “25 trò ép giá của phòng thu mua”.

Rule base chỉ đưa ra hướng khai thác và khung phản hồi, không tự bịa case, KPI, giá hoặc điều khoản. Lựa chọn `Other` ở trường ngành bắt buộc gọi `/api/industry`; nếu API chưa cấu hình, app dừng và yêu cầu kết nối thay vì tự suy đoán.

## An toàn dữ liệu

- Không commit API key, `service_role` key hoặc dữ liệu báo cáo khách hàng.
- AI được gọi qua `/api/analyze` và `/api/industry`; không lưu Anthropic API key trong trình duyệt.
- Supabase publishable key có thể xuất hiện ở client, nhưng Row-Level Security vẫn phải được bật và kiểm tra.
- Repository không đi kèm dữ liệu Ahrefs hoặc báo cáo đã tạo.
