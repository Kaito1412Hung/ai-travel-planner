# Hung-Booking (AI Travel Planner) — sổ tay cho Claude

Tên hiện trên web là **Hung-Booking**. Thư mục, repo GitHub, database vẫn giữ tên `ai-travel-planner`.

Web lên lịch trình du lịch Việt Nam cho nhóm bạn bằng AI. Project cho CV thực tập fullstack của chủ project.
Chủ project đang **học web cơ bản**, lần đầu dùng NestJS và Docker → giải thích từng bước, dễ hiểu.

## Quy tắc làm việc (bắt buộc)

- **Project này độc lập hoàn toàn.** Không dùng chung code, database, tài khoản, cấu hình với project khác trên máy, không nhắc tên project khác trong code, tài liệu, commit.
- **Luôn trả lời bằng tiếng Việt**, kể cả phần tóm tắt cuối và nút bấm.
- **Làm từ từ, từng bước nhỏ. Xong bước nào test xong thì dừng** cho chủ project xem.
- **Claude KHÔNG tự `git commit` và `git push`.** Chủ project tự gõ: đưa 3 lệnh ngắn gọn (viết sẵn nội dung commit), nói rõ gõ ở đâu và thấy gì là đúng.
- Chức năng mới: giải thích + ví dụ → chờ duyệt → làm → test cả chức năng cũ → tài liệu. "Chỉ hỏi thôi" = không đụng file. **Giao diện mới: tự chọn kiểu rồi làm thật luôn, không vẽ bản xem trước, không dừng lại hỏi chọn kiểu** (chủ project dặn 2026-12-25).
- Test trước khi commit: `npm run typecheck`, `lint`, `build` ở cả 2 bên, `npm test` ở backend. Push xong xem CI (khi đã có).
- Test xong thì xoá dữ liệu test mình tạo ra. Xoá dữ liệu của chủ project → liệt kê trước, chờ xác nhận.
- **Không đọc / sửa file `.env`**, không bao giờ commit `.env`, không ghi mật khẩu hay mã khoá trong chat. Chủ project tự điền `.env` theo `.env.example`.
- Xong mỗi bước → bổ sung `HUONG-DAN-TEST.md` (không đưa lên git), cuối mỗi phần có khối **📂 Code liên quan** (file mới ghi "(mới)").

## Công nghệ và cổng

| Phần | Dùng gì | Cổng |
| --- | --- | --- |
| Frontend | Next.js 16 (App Router), React 19, Tailwind CSS 4 | 3001 |
| Backend | NestJS 12 (chạy trên Express), zod, Vitest | 4001 |
| Database | PostgreSQL 18 trong Docker (`docker-compose.yml`), SQL thuần bằng `pg` | 5433 |

Không dùng cổng mặc định (3000 / 4000 / 5432) để khỏi đụng chương trình khác trên máy. Trình duyệt chỉ gọi `/api/*` của frontend, Next.js chuyển tiếp sang backend (`next.config.ts`).

Dev server trong `.claude/launch.json`: `travel-backend`, `travel-frontend` → Claude chạy bằng `preview_start`.

## Lưu ý kỹ thuật

- Backend là **ES module**: import file trong project phải có đuôi `.js` (VD `./health.module.js`) dù file thật là `.ts`.
- Thêm thư viện backend: dùng `npx npm@11 install <tên>` (npm 10 trên máy bị lỗi `edgesOut`). `npm ci` / `npm install` theo file khoá thì npm 10 chạy bình thường.
- Database: `docker compose up -d` để bật, `npm run db:migrate --prefix backend` để tạo / nâng cấp bảng. Đổi bảng → thêm file mới trong `backend/src/database/migrations/` (`002_...sql`), **không sửa file đã chạy**. `docker compose down -v` xoá sạch dữ liệu → không tự chạy.
- Trên máy chỉ cần `.env` khi muốn có admin, còn lại có sẵn giá trị mặc định trong `env.ts`. Sửa `.env` xong phải tắt bật lại backend. Web thật bắt buộc có `DATABASE_URL`.
- `npm test` dùng database riêng `travel_planner_test`, tự xoá và tạo lại mỗi lần chạy, không đụng dữ liệu đang dùng. Cần Docker đang bật.
- Tài liệu + bấm thử API: `/api/docs` (Swagger). Dữ liệu gửi lên kiểm tra bằng `new ZodPipe(schema)`, tài liệu lấy từ chính schema đó bằng `@ZodBody(schema, ví dụ)`.
- Đăng nhập: JWT trong cookie httpOnly `travel_token` (đặt tên riêng vì cookie localhost dùng chung mọi cổng). API cần đăng nhập: `@UseGuards(AuthGuard)` + `@CurrentUser()`. `token_version` tăng 1 = mọi vé cũ hết dùng được.
- API chỉ cho admin: `@RequireRole('admin')` (đã gồm AuthGuard), dán lên hàm hoặc cả controller. Admin đầu tiên: điền `ADMIN_EMAIL`, `ADMIN_PASSWORD` trong `backend/.env`, backend bật lên chưa có thì tự tạo (`admin.seeder.ts`). Nâng một tài khoản có sẵn: `npm run make-admin --prefix backend -- email`. Các admin sau thì bấm nút ở trang `/quan-ly/tai-khoan` (`PATCH /api/admin/users/:id/role`, không tự đổi quyền của mình được). Trang quản lý mới: bọc nội dung trong `<AdminPage>` (tự chặn người không phải admin, có sẵn thanh bên), phần lấy dữ liệu để trong component con, thêm một dòng ở `admin-menu.ts`.
- Chặn dò mật khẩu: `login-limiter.ts`, sai quá 5 lần (máy + email), 30 lần (máy), 20 lần (email) trong 15 phút → 429.
- **Bước 8 phải làm:** backend đang thấy mọi khách chung 1 IP (IP của Next.js) vì Next.js chuyển nguyên `X-Forwarded-For` do khách tự khai nên không tin được. Khi đưa lên mạng phải cấu hình `trust proxy` đúng nhà cung cấp, không thì 30 lần sai của cả web gộp lại là mọi người bị chặn.
- `setup-app.ts` là cấu hình chung cho `main.ts` và test → thêm pipe, cookie, tiền tố... ở đó.

## Quy ước code

- Từ bước 5: mỗi chức năng làm **cả backend lẫn giao diện cùng lúc**, xong là bấm thử được trên web.
- Giao diện màu "Biển" (đã duyệt): màu khai báo ở `frontend/src/app/globals.css` (`brand`, `ink`, `line`, `danger`...), không ghi mã màu lẻ trong trang. Nút chính `btn-primary`, khung nội dung `container-page`, icon dùng `lucide-react`.
- Kiểu giao diện đã duyệt (2026-12-23, thay kiểu "Thoáng" cũ): **kiểu Traveloka / Klook**. Ảnh lớn tràn ngang đầu trang (`PhotoHero`), chữ trắng và khung tìm trắng nằm trên ảnh, menu trong suốt rồi thành trắng khi cuộn (`<Header overlay />`). Mỗi mục một dáng khác nhau (ô dọc, thẻ, ảnh to nhỏ), lướt ngang bằng `Carousel`. Nút cam `btn-accent` chỉ cho việc chính nhất. Tiêu đề Montserrat đậm vừa (chủ project chê chữ quá to và đậm), chữ thường Be Vietnam Pro. Thiết kế trang mới: vào xem web nổi tiếng trước rồi mới vẽ.
- Ảnh lấy từ Unsplash (giấy phép miễn phí, đúng địa danh). Ảnh trong `frontend/src/images/` thì ghi tên người chụp trong trang Giới thiệu (`app/gioi-thieu/page.tsx`). Hỏi trước khi tải ảnh mới.
- **Chưa cần làm / test cho điện thoại**, chỉ lo màn hình máy tính cho tới khi chủ project nói.
- Trang cần biết ai đang đăng nhập: gọi `getCurrentUser()` (`lib/session.ts`) trong Server Component. Form gửi bằng `apiPost()` (`lib/api.ts`), lỗi từng ô lấy từ backend. Đăng nhập / đăng xuất xong phải `router.refresh()`.
- Trang bình thường ghép `Header` + `<main className="container-page">` + `Footer`. Địa chỉ trang bằng tiếng Việt không dấu (`/dang-nhap`).
- Chữ trên giao diện và thông báo lỗi: tiếng Việt có dấu. Tên biến / hàm: tiếng Anh.
- Mỗi chức năng một thư mục module: `<tên>.module.ts`, `.controller.ts`, `.service.ts`.

- Footer nền sáng, chia theo miền. **Footer chỉ để link ngắn**, không ghi giải thích dài hay danh sách tên (chủ project chê lung tung). Chỉ gắn vào menu những trang đã làm xong.
- Menu chính chỉ dành cho người đi chơi: Khám phá, Điểm đến, Lên lịch trình, "Chuyến đi của tôi", ai cũng thấy kể cả chưa đăng nhập. **Không để mục quản lý trên menu** (chủ project chê thừa): lối vào Dashboard là nút có chữ cạnh avatar, chỉ admin thấy. "Chuyến đi của tôi" là một mục ở trang chủ (`MyTrips`, `/#chuyen-di`); chưa có chuyến thì hiện khung mời tạo, chưa đăng nhập thì mời đăng ký.
- Bấm menu tới một mục trong trang thì **trượt êm** (chủ project thích): `scroll-smooth` trong `globals.css`, `HashScroll` lo trường hợp bấm lại mục đang mở. Mục mới muốn trượt tới: đặt `id` + `scroll-mt-26` (chừa chỗ cho menu), link dạng `/#id`.
- Trang Khám phá `/kham-pha`: chưa lọc thì hiện nhiều mục (`Discover`), đang lọc thì hiện lưới kết quả (`Results`). Bộ lọc nằm trên địa chỉ `?noi=da-nang&loai=bien&q=cau`, `?xem=tat-ca` là xem hết. 177 địa điểm ở 63 điểm đến, đủ 34 tỉnh, nằm trong bảng `places` và `cities`. API: `GET /api/cities`, `GET /api/places?city=&type=&q=`, `GET /api/places/:slug` (`backend/src/places/`), tìm không dấu bằng `unaccent` của PostgreSQL. Frontend gọi qua `lib/places-api.ts` (chỉ trong Server Component), kiểu dữ liệu và hàm dùng chung ở `lib/places.ts`. Backend tắt thì hiện `app/error.tsx`, riêng menu và chân trang dùng `getCitiesOrNone()` để các trang khác vẫn mở được. Các mục tự chọn (`MUST_SEE`, `BEACHES`, `POPULAR_CITIES`) ghi bằng slug. Chỗ đứng đầu mỗi nơi là ảnh đại diện của nơi đó. Nút tim tạm lưu trong trình duyệt (`LikeButton`), có API yêu thích thì chuyển sang lưu theo tài khoản. Ảnh địa điểm lấy link, không tải về: mã Unsplash, hoặc `commons/...` là Wikimedia Commons (bắt buộc có `license` và tên người chụp, tự hiện ở trang Giới thiệu; chỉ dùng cỡ 1280 và 1920 của `thumb.wikimedia.org`). `photoUrl()` và `remotePatterns` trong `next.config.ts` phải khớp nhau. Giá vé không có nguồn thì ghi "Xem giá tại cổng", không đoán.
- Khu quản trị (chủ project gửi ảnh mẫu, làm lại 2026-12-30): không dùng menu và chân trang của khách. Thanh bên `AdminSidebar` nền tối `ink`, dòng đang mở màu `brand` (chủ project không chịu đổi sang nền xanh ngọc), rộng 14.5rem, đứng yên: trang lẻ nằm trên cùng, chức năng có từ 2 trang thì thành nhóm chữ in hoa bấm để sổ ra; khai báo hết ở `admin-menu.ts`, chỉ ghi chức năng đã có thật. Thanh ngang `AdminTopBar`: bên trái là đang ở đâu (`AdminCrumbs`), bên phải là tên admin, bấm thì xổ ra Hồ sơ, Xem trang web, Đăng xuất. Đầu mỗi trang dùng `AdminHeading` (tiêu đề, số lượng, một câu ngắn, nút chính), bộ lọc nằm trong khung trắng có nhãn phía trên, chuyển trang bằng `Pager` ở chân bảng, việc làm được với mỗi dòng (Sửa, Xem, Xoá) gom vào nút ba chấm `RowMenu` (chủ project chê để cả chữ nhìn kì). Nội dung trải hết bề ngang. Admin mở Hồ sơ cũng nằm trong khung này. Cả khu bọc trong `compact` (`globals.css`): chữ thường 14px, tiêu đề 24px, khoảng cách thu lại (chủ project chê bản đầu to), nên đừng tự đặt cỡ chữ riêng. Trang đầu tên là "Tổng quan" `/quan-ly` ("Dashboard" là tên gọi cả khu này) (`GET /api/admin/dashboard`, `dashboard.service.ts`): 4 ô số (địa điểm, điểm đến, tài khoản, chuyến đi; chủ project chê 3 ô nhìn kì; mỗi icon một màu, chỉ ghi tên và số, không thêm dòng chú thích), 5 tài khoản và 5 chuyến mới nhất; không lấy tên chuyến và ghi chú vì là chữ riêng của người dùng. Admin đăng nhập xong vào Dashboard, người thường về trang chủ (`lib/after-login.ts`). Admin gõ địa chỉ web cũng vào thẳng Dashboard, còn bấm link trong web hoặc F5 thì vẫn xem được trang chủ (`openedDirectly()` trong `lib/session.ts`).
- Quản lý địa điểm `/quan-ly/dia-diem` (danh sách, tìm, lọc, 20 chỗ một trang), `/quan-ly/them-dia-diem`, `/quan-ly/dia-diem/:slug` (sửa). API: `GET /api/admin/cities`, `POST /api/admin/places`, `PUT` và `DELETE /api/admin/places/:slug` (`admin-places.controller.ts`), kiểm tra bằng `placeSchema`. Địa chỉ (slug) tự đặt theo tên lúc thêm, đổi tên thì giữ nguyên. Cùng điểm đến không được trùng tên (migration 007). Admin dán địa chỉ ảnh, `photoCode()` đổi thành mã để lưu (ngược với `photoUrl()`). Xoá là xoá hẳn, hỏi lại bằng `ConfirmDialog` (dùng chung cho mọi việc cần hỏi lại, `danger` là nút đỏ). Điểm đến hết địa điểm thì khách không thấy nữa, nên trang nào ghi sẵn slug phải chịu được khi slug đó không còn. Chưa có chức năng thêm điểm đến.
- Chuyến đi: bảng `trips` (migration 008), mỗi chuyến thuộc một người và có 1 điểm đến chính, tối đa 30 ngày, 50 người. API `GET`, `POST /api/trips` (`backend/src/trips/`), câu SQL nào cũng kèm `user_id`; chuyến của người khác thì trả 404. Form `/tao-chuyen-di?den=da-nang&ngay=3&nguoi=4` (link tạo bằng `newTripHref()`), chưa đăng nhập thì sang `/dang-ky?tiep=...` rồi quay lại; `pathAfterLogin()` (`lib/after-login.ts`) chỉ nhận địa chỉ của form này để không bị gài link lạ. Ngày luôn là chữ dạng `2027-01-10`, hàm về ngày ở `lib/trips.ts`, "hôm nay" tính theo giờ Việt Nam. Chọn ngày bằng `DateRange` (lịch 2 tháng tự làm), chọn số bằng `Stepper`, không dùng ô ngày của trình duyệt.
- Trang đăng nhập / đăng ký (làm lại 2026-12-25, chủ project chê kiểu nửa ảnh nửa form): ảnh phủ cả màn hình, không có menu, chỉ có logo góc trái và nút "Về trang chủ" góc phải, form nằm chính giữa. Ô nhập (`TextField`): nhãn đậm nằm riêng phía trên ô (chủ project không thích nhãn dính trong ô).
- Trang hồ sơ `/ho-so` (bấm avatar trên menu; làm lại 2026-12-25, chủ project chê bản đầu xấu và thiếu thông tin): cột trái (`ProfileSidebar`) có ảnh, % hoàn thiện, 3 mục; bên phải là form trong khung `Panel`. Mục: Thông tin cá nhân (`PUT /api/profile`), `/so-thich` (`PUT /api/profile/preferences`, để dành cho AI), `/mat-khau` (`POST /api/profile/password`, các máy khác bị đăng xuất). Thông tin riêng tư chỉ trả cho chính chủ (`User`), danh sách admin dùng `Account` nên không có.
- Ảnh đại diện: trình duyệt cắt vuông, thu còn 256px JPEG (`AvatarPicker`) rồi gửi base64, lưu trong bảng `user_avatars`, xem ở `/api/avatars/:id?v=...`.
- Form: ô nhập dùng chung nằm ở `components/form/` (`TextField`, `TextArea`, `Select`, `Choices` là các ô bấm chọn), gửi bằng `useApiForm` (`lib/use-api-form.ts`). `Select` là ô chọn tự làm, luôn xổ xuống dưới (chủ project chê danh sách `<select>` của trình duyệt xấu và lật lên trên) → cả web dùng `Select`, không dùng thẻ `<select>`. Có `empty` thì được để trống, thêm `icon` + `title` là ra dáng khung tìm kiếm. Khung chứa nó không được `overflow-hidden`.
- Chrome của chủ project có tiện ích chèn `bis_skin_checked` vào trang nên Next.js báo "Issues" đỏ (hydration), không phải lỗi của web.
- Trang chi tiết `/dia-diem/cau-rong` (kiểu "Ảnh lớn", chủ project chọn 2026-12-25): ảnh tràn ngang, khung trắng đè mép ảnh, bản đồ đứng yên ghép từ ô ảnh OpenStreetMap (`PlaceMap`, chưa cần thư viện). Nội dung nằm trong bảng `places` (`best`, `stay`, `ticket`, `area`, `about`), giá vé tra tháng 12/2026, nguồn lệch nhau thì ghi "Khoảng". Nút "Lên lịch trình" mở form tạo chuyến đã chọn sẵn điểm đến, làm tới lịch từng ngày thì đổi thành "Thêm vào chuyến đi". Bản đồ lớn đánh số (kiểu 3 trong bản vẽ) để dành cho trang lịch trình.
- Footer: chủ project để tạm như hiện tại, sẽ sửa nội dung sau (đã soạn 3 bản, nghiêng về bản "Hung-Booking, Hỗ trợ, Quy định").

## Lộ trình

1. Khung NestJS + Docker + tài khoản + đưa lên mạng (đang làm: xong bước 4/8)
2. Địa điểm, tìm kiếm, yêu thích, đánh giá · 3. Lịch trình làm tay, bản đồ, kéo thả · 4. AI tạo và sửa lịch trình (so giá các bên AI cho chủ project chọn trước) · 5. Chat AI, thời tiết · 6. Nhóm, realtime, bình chọn, thông báo · 7. Chia tiền · 8. Admin, thống kê · 9. Hoàn thiện, quên mật khẩu, PDF, CI đẩy image lên Docker Hub

Phần 1: ① khung project ✅ ② PostgreSQL bằng Docker + bảng users ✅ ③ đăng ký, đăng nhập, phân quyền, đăng xuất mọi thiết bị, chặn dò mật khẩu ✅ ④ giao diện: trang chủ, đăng ký, đăng nhập ✅ ⑤ hồ sơ (đổi tên, mật khẩu), rồi đăng nhập Google ⑥ test + CI ⑦ Dockerfile, bật cả web bằng 1 lệnh ⑧ đưa lên mạng

Đã có giao diện Khám phá và chi tiết địa điểm. Từ 2026-12-25 chủ project muốn làm chắc phần cơ bản trước: ① phân quyền trên web ✅, khu quản trị có Dashboard ✅ ② CRUD địa điểm (bảng, API tìm kiếm, trang quản lý thêm / sửa / xoá) ✅ ③ CRUD chuyến đi (đang làm: bước 1 tạo và hiện ở trang chủ ✅, bước 2 kiểu "Chuyến sắp tới" ảnh lớn có đếm ngược + trang chi tiết, bước 3 sửa / xoá) ④ lịch trình từng ngày + bản đồ ⑤ hồ sơ ✅ ⑥ đăng nhập Google.

AI chỉ được chọn địa điểm trong bảng của mình, backend kiểm tra lại trước khi lưu (chống bịa).
