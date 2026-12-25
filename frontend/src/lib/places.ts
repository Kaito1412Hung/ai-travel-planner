/**
 * Địa điểm mẫu để làm giao diện trước. Khi backend có bảng địa điểm thì dữ liệu này chuyển vào database.
 * slug: tên không dấu, nằm trên địa chỉ /dia-diem/cau-rong. photo: mã ảnh trên Unsplash. lat, lng: toạ độ.
 * best: nên đi lúc nào. stay: chơi bao lâu. ticket: giá vé (tra tháng 12/2026). about: 2 đoạn giới thiệu
 */

export const CITIES = [
  { slug: "da-lat", name: "Đà Lạt", region: "Miền Trung" },
  { slug: "da-nang", name: "Đà Nẵng", region: "Miền Trung" },
  { slug: "vung-tau", name: "Vũng Tàu", region: "Miền Nam" },
  { slug: "hoi-an", name: "Hội An", region: "Miền Trung" },
  { slug: "hue", name: "Huế", region: "Miền Trung" },
  { slug: "ha-noi", name: "Hà Nội", region: "Miền Bắc" },
  { slug: "ha-long", name: "Hạ Long", region: "Miền Bắc" },
  { slug: "ninh-binh", name: "Ninh Bình", region: "Miền Bắc" },
  { slug: "sa-pa", name: "Sa Pa", region: "Miền Bắc" },
  { slug: "nha-trang", name: "Nha Trang", region: "Miền Trung" },
  { slug: "phu-quoc", name: "Phú Quốc", region: "Miền Nam" },
  { slug: "tp-hcm", name: "TP.HCM", region: "Miền Nam" },
  { slug: "ha-giang", name: "Hà Giang", region: "Miền Bắc" },
  { slug: "cao-bang", name: "Cao Bằng", region: "Miền Bắc" },
  { slug: "quy-nhon", name: "Quy Nhơn", region: "Miền Trung" },
  { slug: "can-tho", name: "Cần Thơ", region: "Miền Nam" },
  { slug: "phong-nha", name: "Phong Nha", region: "Miền Trung" },
];

export const REGIONS = ["Miền Bắc", "Miền Trung", "Miền Nam"];

export const PLACE_TYPES = [
  { slug: "bien", name: "Biển" },
  { slug: "nui-rung", name: "Núi rừng" },
  { slug: "di-tich", name: "Di tích" },
  { slug: "pho-cho", name: "Phố và chợ" },
];

export const PLACES = [
  {
    slug: "ho-tuyen-lam",
    name: "Hồ Tuyền Lâm",
    city: "da-lat",
    type: "nui-rung",
    note: "Hồ rộng giữa rừng thông, hợp chèo thuyền và cắm trại",
    photo: "1556161650-55f8bf3b5609",
    photoBy: "Thái An",
    lat: 11.895,
    lng: 108.435,
    best: "Sáng sớm",
    stay: "2 đến 3 tiếng",
    ticket: "Miễn phí",
    area: "Cách trung tâm 6 km",
    about: [
      "Hồ nước ngọt rộng nằm giữa rừng thông, cách trung tâm Đà Lạt chừng 6 km về phía nam. Sáng sớm mặt hồ hay có sương, trời lạnh nên nhớ mang áo khoác.",
      "Quanh hồ có chỗ thuê thuyền, chèo SUP và cắm trại, tiền trả riêng từng dịch vụ. Thiền viện Trúc Lâm nằm trên đồi ngay gần đó, ghé luôn trong một buổi là vừa.",
    ],
  },
  {
    slug: "ga-da-lat",
    name: "Ga Đà Lạt",
    city: "da-lat",
    type: "di-tich",
    note: "Nhà ga cũ ba mái nhọn, kính màu",
    photo: "1654672281552-61427c541486",
    photoBy: "gau xam",
    lat: 11.941,
    lng: 108.455,
    best: "Buổi sáng",
    stay: "1 tiếng",
    ticket: "Khoảng 50.000đ",
    area: "Gần trung tâm",
    about: [
      "Nhà ga xây từ những năm 1930, có ba mái nhọn gợi hình núi Langbiang và dãy cửa kính nhiều màu. Trong sân còn đầu máy hơi nước cũ để chụp ảnh.",
      "Ga mở cửa khoảng 7 giờ 30 đến 17 giờ. Có tàu chạy chậm xuống Trại Mát, tới nơi đi bộ một chút là gặp chùa Linh Phước. Vé tàu mua riêng, nên hỏi giờ chạy trước.",
    ],
  },
  {
    slug: "nha-tho-con-ga",
    name: "Nhà thờ Con Gà",
    city: "da-lat",
    type: "di-tich",
    note: "Tháp chuông cao có tượng gà trên đỉnh",
    photo: "1648210777529-fe379b3b14fc",
    photoBy: "Nguyen Khiem",
    lat: 11.936,
    lng: 108.437,
    best: "Buổi sáng",
    stay: "30 phút",
    ticket: "Miễn phí",
    area: "Trung tâm Đà Lạt",
    about: [
      "Tên chính thức là Nhà thờ chính tòa Đà Lạt, xây từ năm 1931 đến 1942. Người dân gọi là nhà thờ Con Gà vì trên đỉnh tháp chuông cao 47 m có tượng một con gà.",
      "Đây vẫn là nơi làm lễ hằng ngày, bên trong thường chỉ mở vào giờ lễ. Khi vào nhớ mặc lịch sự và giữ im lặng. Hồ Xuân Hương cách đó không xa, đi bộ được.",
    ],
  },
  {
    slug: "doi-thong-buoi-som",
    name: "Đồi thông buổi sớm",
    city: "da-lat",
    type: "nui-rung",
    note: "Dậy sớm săn sương trên đồi",
    photo: "1678099006439-dba9e4d3f9f5",
    photoBy: "Pete Walls",
    lat: 11.98,
    lng: 108.5,
    best: "5 đến 7 giờ sáng",
    stay: "2 tiếng",
    ticket: "Miễn phí",
    area: "Ngoại ô Đà Lạt",
    about: [
      "Quanh Đà Lạt có nhiều đồi thông để đón bình minh. Khi nắng vừa lên, sương còn đọng dưới thung lũng, cả ngọn đồi như nổi trên mây.",
      "Sương nhiều hay ít tuỳ hôm, thường đẹp nhất sau một đêm trời quang và lạnh. Đường đồi buổi sớm tối và trơn, chạy xe chậm, mang áo ấm và đèn pin.",
    ],
  },
  {
    slug: "cau-rong",
    name: "Cầu Rồng",
    city: "da-nang",
    type: "pho-cho",
    note: "Cầu hình rồng bắc qua sông Hàn",
    photo: "1781963577464-aae78aa7be67",
    photoBy: "Cong Long Vu",
    lat: 16.061,
    lng: 108.227,
    best: "Buổi tối",
    stay: "1 tiếng",
    ticket: "Miễn phí",
    area: "Bờ sông Hàn",
    about: [
      "Cầu Rồng bắc qua sông Hàn, nối trung tâm Đà Nẵng với phía biển Mỹ Khê. Thân cầu là một con rồng bằng thép uốn lượn, đầu quay ra biển.",
      "Tối thứ Bảy, Chủ nhật và ngày lễ, rồng phun lửa rồi phun nước lúc 21 giờ. Nên tới sớm nửa tiếng để chọn chỗ đứng ở bờ đông, gần đầu rồng. Đứng sát quá là ướt áo.",
    ],
  },
  {
    slug: "cau-vang-ba-na",
    name: "Cầu Vàng Bà Nà",
    city: "da-nang",
    type: "nui-rung",
    note: "Cây cầu nằm trên đôi bàn tay đá khổng lồ",
    photo: "1741138327956-dfa75763b50d",
    photoBy: "Linda Gerbec",
    lat: 15.995,
    lng: 107.996,
    best: "Sáng sớm",
    stay: "Cả ngày",
    ticket: "Khoảng 1.000.000đ",
    area: "Cách trung tâm 35 km",
    about: [
      "Cây cầu dài khoảng 150 m nằm trên núi Bà Nà, trông như được đôi bàn tay đá khổng lồ nâng lên. Muốn tới cầu phải mua vé vào Sun World Bà Nà Hills, vé đã gồm cáp treo.",
      "Khu này mở từ 8 giờ. Lên chuyến cáp đầu tiên thì cầu còn vắng, dễ chụp ảnh. Trên núi mát hơn dưới phố nhiều và hay có mây mù, nên xem thời tiết trước khi mua vé. Người Đà Nẵng có giá riêng rẻ hơn.",
    ],
  },
  {
    slug: "ngu-hanh-son",
    name: "Ngũ Hành Sơn",
    city: "da-nang",
    type: "di-tich",
    note: "Núi đá có chùa và hang động bên trong",
    photo: "1498747468843-5ec2ad31cb89",
    photoBy: "Jack Young",
    lat: 16.004,
    lng: 108.263,
    best: "Sáng sớm",
    stay: "2 đến 3 tiếng",
    ticket: "40.000đ",
    area: "Cách trung tâm 8 km",
    about: [
      "Cụm núi đá vôi nằm sát biển, đặt tên theo Kim, Mộc, Thủy, Hỏa, Thổ. Khách thường leo ngọn Thủy Sơn, trên đó có chùa, có chỗ ngắm biển và động Huyền Không với ánh nắng rọi từ trần hang.",
      "Mở cửa 7 giờ đến 17 giờ. Có thang máy lên lưng chừng núi, vé riêng khoảng 15.000đ một lượt, nhưng vẫn phải leo thêm bậc đá nên đi giày bệt. Dưới chân núi là làng đá mỹ nghệ Non Nước.",
    ],
  },
  {
    slug: "bien-my-khe",
    name: "Biển Mỹ Khê",
    city: "da-nang",
    type: "bien",
    note: "Bãi cát dài ngay trong thành phố",
    photo: "1723142282970-1fd415eec1ad",
    photoBy: "Jess Silaya",
    lat: 16.06,
    lng: 108.247,
    best: "Sáng sớm, chiều mát",
    stay: "Nửa ngày",
    ticket: "Miễn phí",
    area: "Cách trung tâm 3 km",
    about: [
      "Bãi biển cát mịn nằm ngay trong thành phố, từ Cầu Rồng chạy xe vài phút là tới. Người dân ra tắm từ 5 giờ sáng, đông vui nhất là lúc bình minh và cuối chiều.",
      "Biển êm và nắng đẹp từ khoảng tháng 4 đến tháng 8. Cuối năm sóng lớn, nên tắm trong khu có cứu hộ và để ý cờ báo. Dọc đường ven biển có nhiều quán hải sản.",
    ],
  },
  {
    slug: "mui-nghe",
    name: "Mũi Nghê",
    city: "da-nang",
    type: "bien",
    note: "Vách đá nhìn ra biển ở bán đảo Sơn Trà",
    photo: "1700795732606-ca0d780f9f77",
    photoBy: "Toàn Vinh",
    lat: 16.12,
    lng: 108.33,
    best: "Bình minh",
    stay: "Nửa ngày",
    ticket: "Miễn phí",
    area: "Bán đảo Sơn Trà",
    about: [
      "Mỏm đá nhô ra biển ở bán đảo Sơn Trà, nhìn xa giống con nghê đang nằm. Đây là một trong những chỗ đón mặt trời mọc đẹp nhất Đà Nẵng.",
      "Đường ra mũi phải đi bộ khá lâu qua rừng và đá tảng, có đoạn dốc. Nên đi mùa khô, đi theo nhóm, mang giày bám tốt và đủ nước uống. Đừng đi khi trời mưa hoặc biển động.",
    ],
  },
  {
    slug: "deo-hai-van",
    name: "Đèo Hải Vân",
    city: "da-nang",
    type: "nui-rung",
    note: "Cung đường đèo ven biển nối Huế và Đà Nẵng",
    photo: "1528606589862-7d68b7e3c95a",
    photoBy: "Jordan Opel",
    lat: 16.187,
    lng: 108.131,
    best: "Ngày trời quang",
    stay: "Nửa ngày",
    ticket: "Miễn phí",
    area: "Giữa Huế và Đà Nẵng",
    about: [
      "Con đèo dài khoảng 20 km nối Huế với Đà Nẵng, một bên là núi, một bên nhìn xuống biển. Từ khi có hầm Hải Vân, xe tải ít đi đường này nên chạy xe máy dễ chịu hơn trước.",
      "Trên đỉnh đèo có Hải Vân Quan, cửa ải cũ thời Nguyễn đã được sửa lại. Mùa mưa cuối năm đèo nhiều sương mù. Trước khi đi nhớ kiểm tra phanh và đổ đầy xăng.",
    ],
  },
  {
    slug: "bai-sau",
    name: "Bãi Sau",
    city: "vung-tau",
    type: "bien",
    note: "Bãi tắm dài và đông vui nhất Vũng Tàu",
    photo: "1623596711744-c10ed15581d9",
    photoBy: "bovin wook",
    lat: 10.337,
    lng: 107.092,
    best: "Sáng sớm, chiều mát",
    stay: "Nửa ngày",
    ticket: "Miễn phí",
    area: "Đường Thùy Vân",
    about: [
      "Bãi tắm dài nhất Vũng Tàu, cát thoải, chạy dọc đường Thùy Vân. Khách sạn, quán ăn, chỗ gửi xe và tắm nước ngọt đều ở gần.",
      "Cuối tuần và ngày lễ rất đông, muốn thoáng thì đi ngày thường hoặc ra biển trước 7 giờ sáng. Có đoạn sóng xoáy, chỉ nên tắm chỗ có cứu hộ và cờ báo an toàn.",
    ],
  },
  {
    slug: "hon-ba",
    name: "Hòn Bà",
    city: "vung-tau",
    type: "bien",
    note: "Đảo nhỏ có miếu cổ, nước rút thì đi bộ ra được",
    photo: "1678785205231-90d61135750f",
    photoBy: "Mia Truong",
    lat: 10.322,
    lng: 107.092,
    best: "Lúc nước rút",
    stay: "1 đến 2 tiếng",
    ticket: "Miễn phí",
    area: "Cuối Bãi Sau",
    about: [
      "Hòn đảo nhỏ ngoài Bãi Sau, trên đảo có ngôi miếu cổ thờ Bà. Khi nước biển rút, một lối đá dài khoảng 200 m hiện ra và bạn đi bộ được từ bờ sang đảo.",
      "Giờ nước rút mỗi ngày một khác, xem lịch thuỷ triều trước khi đi và quay về trước khi nước dâng. Đá phủ hà rất sắc và trơn, nên mang giày, đừng đi chân đất.",
    ],
  },
  {
    slug: "tuong-chua-kito",
    name: "Tượng Chúa Kitô",
    city: "vung-tau",
    type: "di-tich",
    note: "Tượng lớn trên đỉnh núi Nhỏ, nhìn bao quát biển",
    photo: "1789482679462-9bc191494753",
    photoBy: "Tat Linh Nguyen",
    lat: 10.327,
    lng: 107.084,
    best: "Sáng sớm, chiều mát",
    stay: "1 đến 2 tiếng",
    ticket: "Miễn phí",
    area: "Đỉnh núi Nhỏ",
    about: [
      "Tượng cao 32 m đứng dang tay trên đỉnh núi Nhỏ, nhìn ra biển. Từ chân núi phải leo khoảng 800 bậc thang, có ghế nghỉ và cây bóng mát dọc đường.",
      "Trong lòng tượng có 133 bậc xoắn ốc dẫn lên vai tượng, đứng đó thấy cả Bãi Sau và thành phố. Vào trong phải bỏ giày dép và mặc đồ kín đáo. Nên leo sớm cho đỡ nắng.",
    ],
  },
  {
    slug: "pho-co-hoi-an",
    name: "Phố cổ Hội An",
    city: "hoi-an",
    type: "pho-cho",
    note: "Tường vàng, đèn lồng, thuyền trên sông Hoài",
    photo: "1691927644510-e8cc4a2a31ee",
    photoBy: "Hieu Do Quang",
    lat: 15.877,
    lng: 108.328,
    best: "Chiều tối",
    stay: "Nửa ngày",
    ticket: "80.000đ",
    area: "Trung tâm Hội An",
    about: [
      "Thương cảng cũ với nhà tường vàng, mái ngói rêu và Chùa Cầu hơn 400 năm tuổi. Phố nhỏ, chỉ đi bộ hoặc đạp xe, đi hết trong một buổi.",
      "Vé 80.000đ dành cho khách Việt Nam, dùng để vào các nhà cổ và hội quán. Nên tới khoảng 16 giờ, xem nhà cổ khi trời còn sáng rồi ở lại ngắm đèn lồng. Nhớ ăn cao lầu và bánh mì.",
    ],
  },
  {
    slug: "cho-dem-den-long",
    name: "Chợ đêm đèn lồng",
    city: "hoi-an",
    type: "pho-cho",
    note: "Cả dãy phố sáng đèn lồng khi trời tối",
    photo: "1691927644490-e1a24b366a5e",
    photoBy: "Hieu Do Quang",
    lat: 15.875,
    lng: 108.325,
    best: "Sau 18 giờ",
    stay: "1 đến 2 tiếng",
    ticket: "Miễn phí",
    area: "Đường Nguyễn Hoàng",
    about: [
      "Khu chợ đêm nằm bên kia cầu An Hội, đi bộ từ phố cổ vài phút là tới. Hai bên đường treo kín đèn lồng, đứng chỗ nào chụp ảnh cũng đẹp.",
      "Ở đây bán đồ ăn vặt, quà lưu niệm và đèn lồng gấp gọn mang về được. Nên hỏi giá trước khi mua. Gần đó có thuyền chở khách ra sông Hoài thả đèn hoa đăng.",
    ],
  },
  {
    slug: "dai-noi-hue",
    name: "Đại Nội Huế",
    city: "hue",
    type: "di-tich",
    note: "Hoàng thành của triều Nguyễn",
    photo: "1567272131881-8ce2275deb67",
    photoBy: "Veronica Reverse",
    lat: 16.47,
    lng: 107.577,
    best: "Sáng sớm",
    stay: "3 tiếng",
    ticket: "200.000đ",
    area: "Trung tâm Huế",
    about: [
      "Nơi các vua triều Nguyễn ở và làm việc, nằm trong Kinh thành Huế và là Di sản Thế giới. Những chỗ nên xem là Ngọ Môn, điện Thái Hòa, Thế Miếu và Cửu Đỉnh.",
      "Mùa hè mở từ 6 giờ 30, mùa đông từ 7 giờ. Khu này rộng và ít bóng cây, nên đi sớm, mang nón và nước. Mua vé điện tử trước thì đỡ phải xếp hàng.",
    ],
  },
  {
    slug: "chua-thien-mu",
    name: "Chùa Thiên Mụ",
    city: "hue",
    type: "di-tich",
    note: "Tháp bảy tầng bên bờ sông Hương",
    photo: "1720098966886-1b888d86088b",
    photoBy: "Hongbin",
    lat: 16.453,
    lng: 107.545,
    best: "Chiều muộn",
    stay: "1 tiếng",
    ticket: "Miễn phí",
    area: "Bờ sông Hương",
    about: [
      "Ngôi chùa lập từ năm 1601 trên đồi Hà Khê, nhìn thẳng xuống sông Hương. Tháp Phước Duyên bảy tầng phía trước chùa là hình ảnh quen thuộc của Huế.",
      "Chùa cách trung tâm khoảng 5 km. Có thể đi xe đạp dọc bờ sông hoặc đi thuyền rồng từ bến Tòa Khâm. Ghé lúc cuối chiều sẽ kịp ngắm mặt trời lặn trên sông. Mặc đồ kín vai và gối.",
    ],
  },
  {
    slug: "ho-guom",
    name: "Hồ Gươm",
    city: "ha-noi",
    type: "pho-cho",
    note: "Cầu Thê Húc đỏ và hàng cây quanh hồ",
    photo: "1611195328596-d8dcf57f5cea",
    photoBy: "Harry Tran",
    lat: 21.029,
    lng: 105.852,
    best: "Sáng sớm, cuối tuần",
    stay: "1 đến 2 tiếng",
    ticket: "Miễn phí",
    area: "Trung tâm Hà Nội",
    about: [
      "Hồ nằm giữa trung tâm Hà Nội, gắn với chuyện vua Lê Lợi trả gươm cho rùa thần. Giữa hồ có Tháp Rùa, cầu Thê Húc sơn đỏ dẫn vào đền Ngọc Sơn. Đền có bán vé riêng.",
      "Cuối tuần đường quanh hồ thành phố đi bộ, có nhạc và trò chơi dân gian. Sáng sớm thì yên hơn, người dân ra tập thể dục. Phố cổ nằm ngay phía bắc, đi bộ sang ăn sáng rất tiện.",
    ],
  },
  {
    slug: "van-mieu-quoc-tu-giam",
    name: "Văn Miếu Quốc Tử Giám",
    city: "ha-noi",
    type: "di-tich",
    note: "Trường đại học đầu tiên của nước ta",
    photo: "1713371887721-41d1e9b82b32",
    photoBy: "JM Eserjose",
    lat: 21.028,
    lng: 105.835,
    best: "8 đến 9 giờ sáng",
    stay: "1 đến 2 tiếng",
    ticket: "70.000đ",
    area: "Phố Quốc Tử Giám",
    about: [
      "Văn Miếu lập năm 1070, sáu năm sau có thêm Quốc Tử Giám, trường đại học đầu tiên của nước ta. Bên trong có Khuê Văn Các và 82 bia đá ghi tên người đỗ tiến sĩ.",
      "Mở cửa 8 giờ đến 17 giờ. Sinh viên có thẻ được giảm nửa giá, dưới 15 tuổi miễn phí. Đừng sờ đầu rùa đá, chỗ này đã rào lại để giữ di tích. Mùa thi rất đông học trò tới cầu may.",
    ],
  },
  {
    slug: "chua-tran-quoc",
    name: "Chùa Trấn Quốc",
    city: "ha-noi",
    type: "di-tich",
    note: "Ngôi chùa cổ bên hồ Tây",
    photo: "1712432144397-aa3da9dede31",
    photoBy: "BehindTheTmuna",
    lat: 21.048,
    lng: 105.837,
    best: "Cuối chiều",
    stay: "45 phút",
    ticket: "Miễn phí",
    area: "Đường Thanh Niên",
    about: [
      "Một trong những ngôi chùa lâu đời nhất Hà Nội, có từ khoảng 1.500 năm trước. Chùa nằm trên bán đảo nhỏ ở hồ Tây, nổi bật với tòa tháp đỏ nhiều tầng.",
      "Ghé lúc cuối chiều rồi đi dạo đường Thanh Niên ngắm hoàng hôn hồ Tây là hợp nhất. Mặc đồ kín vai và gối. Ngày rằm và mùng một chùa rất đông.",
    ],
  },
  {
    slug: "pho-duong-tau",
    name: "Phố đường tàu",
    city: "ha-noi",
    type: "pho-cho",
    note: "Quán cà phê sát đường ray, có lúc bị hạn chế ra vào",
    photo: "1758298597219-7302631af516",
    photoBy: "Florian Delée",
    lat: 21.03,
    lng: 105.843,
    best: "Theo giờ tàu chạy",
    stay: "1 tiếng",
    ticket: "Miễn phí",
    area: "Gần phố cổ",
    about: [
      "Đoạn đường ray chạy sát nhà dân, hai bên là các quán cà phê nhỏ. Khi tàu tới, chủ quán dọn bàn ghế và gọi khách lùi sát vào tường.",
      "Khu này có lúc bị rào lại vì lý do an toàn, nên hỏi quán trước khi tới. Chỉ vào khi có chủ quán hướng dẫn, đứng sau vạch, đừng ra đường ray chụp ảnh khi tàu sắp chạy qua.",
    ],
  },
  {
    slug: "vinh-ha-long",
    name: "Vịnh Hạ Long",
    city: "ha-long",
    type: "bien",
    note: "Hàng nghìn đảo đá trên mặt nước xanh",
    photo: "1643029891412-92f9a81a8c16",
    photoBy: "Marina Lobato",
    lat: 20.91,
    lng: 107.18,
    best: "Tháng 9 đến tháng 11",
    stay: "Nửa ngày trở lên",
    ticket: "Khoảng 460.000đ",
    area: "Cảng tàu Hạ Long",
    about: [
      "Vịnh biển có gần 2.000 đảo đá vôi, được UNESCO công nhận là Di sản Thế giới. Tàu tham quan thường ghé hang Sửng Sốt, đảo Ti Tốp hoặc hang Luồn.",
      "Tuyến ngắn đi khoảng 4 tiếng. Giá trên là ước tính cho một người, gồm vé vịnh, phí cảng và tàu ghép. Muốn ngủ lại trên vịnh thì đặt du thuyền riêng. Khi có bão tàu sẽ ngừng chạy.",
    ],
  },
  {
    slug: "trang-an",
    name: "Tràng An",
    city: "ninh-binh",
    type: "nui-rung",
    note: "Ngồi thuyền len qua hang và núi đá",
    photo: "1626743656249-5d8fa287b941",
    photoBy: "Thai Tong",
    lat: 20.253,
    lng: 105.915,
    best: "7 đến 9 giờ sáng",
    stay: "3 đến 4 tiếng",
    ticket: "Khoảng 250.000đ",
    area: "Cách Ninh Bình 7 km",
    about: [
      "Khu sông nước giữa núi đá vôi, là Di sản Thế giới từ năm 2014. Bạn ngồi thuyền chèo tay len qua các hang nước, dọc đường dừng ở vài ngôi đền cổ.",
      "Mỗi thuyền chở khoảng 4 người, có vài tuyến để chọn, đi mất chừng 3 tiếng. Giá mỗi nơi ghi từ 250.000đ đến 300.000đ, đã gồm tiền thuyền. Nhớ mang nón, nước và cúi đầu khi qua hang thấp.",
    ],
  },
  {
    slug: "hang-mua",
    name: "Hang Múa",
    city: "ninh-binh",
    type: "nui-rung",
    note: "Leo bậc đá lên ngắm sông và ruộng lúa",
    photo: "1686766219304-5e2fb0df9d2d",
    photoBy: "Fernando Strabuli",
    lat: 20.229,
    lng: 105.935,
    best: "Sáng sớm, chiều muộn",
    stay: "2 tiếng",
    ticket: "Có bán vé",
    area: "Gần Tam Cốc",
    about: [
      "Leo khoảng 500 bậc đá là lên tới đỉnh núi có tượng rồng uốn lượn. Từ đây nhìn xuống thấy sông Ngô Đồng chạy giữa ruộng lúa Tam Cốc.",
      "Đẹp nhất là cuối tháng 5, đầu tháng 6 khi lúa chín vàng. Bậc đá dốc và ít bóng mát, nên tránh giờ trưa và mang giày bám tốt.",
    ],
  },
  {
    slug: "chua-bich-dong",
    name: "Chùa Bích Động",
    city: "ninh-binh",
    type: "di-tich",
    note: "Chùa cổ dựa vào vách núi đá",
    photo: "1678686780742-a7d4df70ec01",
    photoBy: "Alex Wolfe",
    lat: 20.218,
    lng: 105.916,
    best: "Buổi sáng",
    stay: "1 tiếng",
    ticket: "Khoảng 20.000đ",
    area: "Gần Tam Cốc",
    about: [
      "Ngôi chùa cổ xây dựa vào vách núi, chia làm ba tầng là chùa Hạ, chùa Trung và chùa Thượng. Giữa đường có một hang tối, đi xuyên qua mới lên được tầng trên.",
      "Mùa hè ao trước cổng chùa nở đầy hoa sen. Từ bến Tam Cốc đạp xe qua đây khoảng 10 phút, rất hợp để ghép chung một buổi.",
    ],
  },
  {
    slug: "fansipan",
    name: "Fansipan",
    city: "sa-pa",
    type: "nui-rung",
    note: "Nóc nhà Đông Dương, lên bằng cáp treo",
    photo: "1732099083114-4fb49a280eec",
    photoBy: "Vivu Vietnam",
    lat: 22.303,
    lng: 103.775,
    best: "Tháng 9 đến tháng 11",
    stay: "Nửa ngày",
    ticket: "Khoảng 850.000đ",
    area: "Cách Sa Pa 3 km",
    about: [
      "Đỉnh núi cao 3.143 m, cao nhất ba nước Đông Dương. Cáp treo đưa bạn lên gần đỉnh, sau đó leo thêm khoảng 600 bậc hoặc đi tàu leo núi, vé tàu mua riêng.",
      "Trên đỉnh lạnh hơn Sa Pa nhiều, có hôm xuống dưới 0 độ, nhớ mang áo ấm. Chuyến cáp đi lên cuối cùng khoảng 15 giờ 30. Xem dự báo thời tiết trước, gặp hôm mây mù là không thấy gì.",
    ],
  },
  {
    slug: "bien-nha-trang",
    name: "Biển Nha Trang",
    city: "nha-trang",
    type: "bien",
    note: "Vịnh biển cong ôm lấy thành phố",
    photo: "1533002832-1721d16b4bb9",
    photoBy: "Huy",
    lat: 12.238,
    lng: 109.197,
    best: "Tháng 2 đến tháng 8",
    stay: "Nửa ngày",
    ticket: "Miễn phí",
    area: "Đường Trần Phú",
    about: [
      "Bãi biển dài cong theo đường Trần Phú, ngay trung tâm thành phố. Một bên là hàng dừa và công viên, bên kia đường là khách sạn, quán ăn.",
      "Sáng sớm nước trong và ít người nhất. Cuối năm thường có mưa và sóng lớn. Từ đây dễ đặt tàu ra các đảo để lặn ngắm san hô.",
    ],
  },
  {
    slug: "hon-chong",
    name: "Hòn Chồng",
    city: "nha-trang",
    type: "bien",
    note: "Bãi đá lớn nhô ra biển",
    photo: "1687025846473-9bd391575faa",
    photoBy: "StarUniqu3",
    lat: 12.273,
    lng: 109.206,
    best: "Sáng sớm, chiều muộn",
    stay: "1 tiếng",
    ticket: "Khoảng 30.000đ",
    area: "Phía bắc thành phố",
    about: [
      "Cụm đá lớn xếp chồng lên nhau sát mép biển, có tảng in hình giống bàn tay khổng lồ. Người dân kể đó là dấu tay của một ông khổng lồ khi ngã xuống đây.",
      "Mở cửa khoảng 7 giờ đến 19 giờ. Trong khu có nhà gỗ kiểu Huế, thường có biểu diễn nhạc cụ dân tộc. Đá sát biển trơn, đi dép có quai sẽ chắc chân hơn.",
    ],
  },
  {
    slug: "thap-ba-ponagar",
    name: "Tháp Bà Ponagar",
    city: "nha-trang",
    type: "di-tich",
    note: "Cụm tháp Chăm xây bằng gạch",
    photo: "1617857995575-d102f16fd3e7",
    photoBy: "CreateTravel.tv",
    lat: 12.265,
    lng: 109.195,
    best: "Buổi sáng",
    stay: "1 tiếng",
    ticket: "Khoảng 30.000đ",
    area: "Bờ sông Cái",
    about: [
      "Cụm tháp gạch của người Chăm, xây trong khoảng thế kỷ 8 đến 13, thờ nữ thần Po Nagar. Đến nay vẫn chưa ai biết chắc người Chăm đã gắn gạch bằng cách nào.",
      "Mở cửa khoảng 8 giờ đến 18 giờ. Đây là nơi thờ cúng, muốn vào trong tháp phải mặc đồ kín, có áo choàng cho mượn. Lễ hội lớn nhất diễn ra vào tháng 3 âm lịch.",
    ],
  },
  {
    slug: "bai-khem",
    name: "Bãi Khem",
    city: "phu-quoc",
    type: "bien",
    note: "Cát trắng mịn, nước trong",
    photo: "1732243395944-cb3ff9311091",
    photoBy: "Vivu Vietnam",
    lat: 10.036,
    lng: 104.031,
    best: "Tháng 11 đến tháng 4",
    stay: "Nửa ngày",
    ticket: "Miễn phí",
    area: "Phía nam đảo",
    about: [
      "Bãi biển ở phía nam Phú Quốc, cát trắng mịn như kem, nước trong và thoải. Tên bãi đọc chệch từ chữ kem mà ra.",
      "Mùa khô từ tháng 11 đến tháng 4 biển êm nhất. Một phần bãi thuộc khu nghỉ dưỡng nên đi theo lối công cộng. Từ đây sang Bãi Sao hoặc Thị trấn Hoàng Hôn đều gần.",
    ],
  },
  {
    slug: "bai-sao",
    name: "Bãi Sao",
    city: "phu-quoc",
    type: "bien",
    note: "Bãi biển cong với hàng dừa",
    photo: "1698809807960-758cf416e96e",
    photoBy: "Vivu Vietnam",
    lat: 10.058,
    lng: 104.037,
    best: "Tháng 11 đến tháng 4",
    stay: "Nửa ngày",
    ticket: "Miễn phí",
    area: "Đông nam đảo",
    about: [
      "Bãi biển hình vòng cung ở phía đông nam đảo, cát trắng, có nhiều cây dừa nghiêng ra biển và xích đu để chụp ảnh.",
      "Nước nông và êm vào mùa khô, hợp đi cùng trẻ nhỏ. Mùa mưa phía này hay có sóng và rác dạt vào. Hàng quán thường tính tiền ghế và tắm nước ngọt, nên hỏi giá trước.",
    ],
  },
  {
    slug: "cau-hon",
    name: "Cầu Hôn",
    city: "phu-quoc",
    type: "bien",
    note: "Chỗ ngắm mặt trời lặn trên biển",
    photo: "1704765707828-285e88d1648b",
    photoBy: "Vivu Vietnam",
    lat: 10.026,
    lng: 104.007,
    best: "Hoàng hôn",
    stay: "1 tiếng",
    ticket: "50.000đ đến 100.000đ",
    area: "Phía nam đảo",
    about: [
      "Hai nhánh cầu vươn ra biển nhưng không chạm nhau, giữa hai đầu chỉ cách khoảng 30 cm. Các cặp đôi đứng hai bên và nghiêng người sang hôn nhau.",
      "Giờ hoàng hôn từ 16 đến 19 giờ vé cao hơn các giờ khác. Vào cuối năm, mặt trời lặn đúng khoảng hở giữa hai nhánh cầu. Nên tới sớm để có chỗ đứng đẹp.",
    ],
  },
  {
    slug: "thi-tran-hoang-hon",
    name: "Thị trấn Hoàng Hôn",
    city: "phu-quoc",
    type: "pho-cho",
    note: "Dãy nhà nhiều màu nhìn ra biển",
    photo: "1730714103959-5d5a30acf547",
    photoBy: "Vivu Vietnam",
    lat: 10.028,
    lng: 104.01,
    best: "Chiều tối",
    stay: "2 đến 3 tiếng",
    ticket: "Miễn phí",
    area: "Phía nam đảo",
    about: [
      "Khu phố xây theo kiểu các thị trấn ven Địa Trung Hải, nhà nhiều màu xếp tầng trên sườn đồi nhìn ra biển. Đi dạo và chụp ảnh thì không mất tiền.",
      "Buổi tối thường có nhạc nước và pháo hoa trên biển, muốn ngồi khán đài xem thì mua vé. Ga cáp treo Hòn Thơm và Cầu Hôn đều nằm ngay trong khu này.",
    ],
  },
  {
    slug: "cho-ben-thanh",
    name: "Chợ Bến Thành",
    city: "tp-hcm",
    type: "pho-cho",
    note: "Khu chợ lâu đời ở trung tâm Sài Gòn",
    photo: "1680783307371-749c26e0f5c3",
    photoBy: "l ch",
    lat: 10.7725,
    lng: 106.698,
    best: "Buổi sáng",
    stay: "1 đến 2 tiếng",
    ticket: "Miễn phí",
    area: "Trung tâm Sài Gòn",
    about: [
      "Khu chợ hoạt động từ năm 1914, tháp đồng hồ ở cửa nam là hình ảnh quen thuộc của Sài Gòn. Trong chợ bán vải, quà lưu niệm, đồ khô và có khu ăn uống.",
      "Nên hỏi giá vài sạp rồi mới mua, trả giá là chuyện bình thường. Giữ kỹ điện thoại và ví khi chợ đông. Ga metro Bến Thành nằm ngay trước chợ.",
    ],
  },
  {
    slug: "nha-tho-duc-ba",
    name: "Nhà thờ Đức Bà",
    city: "tp-hcm",
    type: "di-tich",
    note: "Nhà thờ gạch đỏ với hai tháp chuông",
    photo: "1586004631071-8be9d3e5aa5c",
    photoBy: "Thái An",
    lat: 10.7798,
    lng: 106.699,
    best: "Sáng sớm",
    stay: "30 phút",
    ticket: "Miễn phí",
    area: "Trung tâm Sài Gòn",
    about: [
      "Nhà thờ xây từ năm 1877 đến 1880, gạch đỏ chở từ Pháp sang. Phía trước là công viên nhỏ và tượng Đức Mẹ Hòa Bình.",
      "Nhà thờ đang được sửa chữa lớn, dự kiến tới cuối năm 2027 mới xong. Lúc này chủ yếu ngắm từ bên ngoài. Bưu điện Thành phố và Đường sách Nguyễn Văn Bình ở ngay bên cạnh.",
    ],
  },
  {
    slug: "buu-dien-thanh-pho",
    name: "Bưu điện Thành phố",
    city: "tp-hcm",
    type: "di-tich",
    note: "Toà nhà kiểu Pháp ngay cạnh nhà thờ",
    photo: "1586004551686-d9c4fab26471",
    photoBy: "Thái An",
    lat: 10.78,
    lng: 106.7,
    best: "Buổi sáng",
    stay: "30 phút",
    ticket: "Miễn phí",
    area: "Cạnh nhà thờ Đức Bà",
    about: [
      "Toà nhà xây xong năm 1891 theo kiểu Pháp, trần vòm cao và có hai tấm bản đồ cổ vẽ trên tường. Đến nay đây vẫn là bưu điện, vẫn nhận thư mỗi ngày.",
      "Vào trong không mất tiền. Bạn mua một tấm bưu thiếp, dán tem rồi gửi luôn cho bạn bè tại quầy. Xong ra Đường sách ngồi cà phê, chỉ cách vài bước.",
    ],
  },
  {
    slug: "ruong-bac-thang-hoang-su-phi",
    name: "Ruộng bậc thang Hoàng Su Phì",
    city: "ha-giang",
    type: "nui-rung",
    note: "Lúa chín vàng khoảng tháng 9, tháng 10",
    photo: "1670654534716-91f59fe06a26",
    photoBy: "Minh Triet",
    lat: 22.74,
    lng: 104.68,
    best: "Tháng 9, tháng 10",
    stay: "1 đến 2 ngày",
    ticket: "Miễn phí",
    area: "Phía tây Hà Giang",
    about: [
      "Những thửa ruộng xếp tầng trên sườn núi, do người Dao, La Chí, Nùng làm qua nhiều đời. Các xã Bản Phùng, Bản Luốc và Thông Nguyên có nhiều chỗ ngắm đẹp.",
      "Lúa chín vàng từ giữa tháng 9 đến đầu tháng 10. Muốn xem ruộng ngập nước loáng như gương thì đi tháng 5, tháng 6. Đường núi quanh co, nên ngủ lại homestay một đêm.",
    ],
  },
  {
    slug: "hem-tu-san",
    name: "Hẻm Tu Sản",
    city: "ha-giang",
    type: "nui-rung",
    note: "Đi thuyền trên sông Nho Quế giữa hai vách núi",
    photo: "1772013972268-22b8bb3799df",
    photoBy: "Harry Le",
    lat: 23.24,
    lng: 105.4,
    best: "Buổi sáng",
    stay: "2 tiếng",
    ticket: "Khoảng 150.000đ",
    area: "Dưới đèo Mã Pí Lèng",
    about: [
      "Khe núi sâu hàng trăm mét nằm dưới đèo Mã Pí Lèng, dòng Nho Quế xanh ngọc chảy qua giữa. Ngồi thuyền nhìn lên, hai vách đá dựng đứng gần như chạm trời.",
      "Vé thuyền khoảng 100.000đ đến 150.000đ một người, chưa tính xe đưa từ trên đèo xuống bến. Đường xuống bến dốc và hẹp, tay lái chưa vững thì nên đi xe ôm của người bản địa.",
    ],
  },
  {
    slug: "thac-ban-gioc",
    name: "Thác Bản Giốc",
    city: "cao-bang",
    type: "nui-rung",
    note: "Thác nước nhiều tầng ở biên giới phía Bắc",
    photo: "1789482522101-1cb6d18fb4fb",
    photoBy: "Tat Linh Nguyen",
    lat: 22.854,
    lng: 106.724,
    best: "Tháng 8 đến tháng 10",
    stay: "2 tiếng",
    ticket: "Khoảng 45.000đ",
    area: "Biên giới Trùng Khánh",
    about: [
      "Thác nhiều tầng trên sông Quây Sơn, ngay biên giới Việt Nam và Trung Quốc. Cuối mùa mưa nước vẫn nhiều mà đã trong xanh, là lúc thác đẹp nhất.",
      "Có bè tre chở khách tới gần chân thác, khoảng 50.000đ một người. Đây là khu biên giới nên nhớ mang giấy tờ tuỳ thân. Động Ngườm Ngao cách đó vài km, ghé luôn trong ngày.",
    ],
  },
  {
    slug: "bien-nhon-ly",
    name: "Biển Nhơn Lý",
    city: "quy-nhon",
    type: "bien",
    note: "Làng chài với bãi biển hoang sơ",
    photo: "1722944175475-6bbc2d6812c6",
    photoBy: "Alice Dang",
    lat: 13.89,
    lng: 109.29,
    best: "Tháng 3 đến tháng 8",
    stay: "Nửa ngày",
    ticket: "Miễn phí",
    area: "Cách Quy Nhơn 20 km",
    about: [
      "Làng chài nằm trên bán đảo Phương Mai, có bãi cát dài và những bức tường vẽ tranh trong xóm. Buổi sáng thuyền về, hải sản bán ngay trên bãi.",
      "Eo Gió nằm sát bên, đi bộ theo lối ven vách đá để ngắm biển, có bán vé. Từ bến Nhơn Lý có ca nô sang bãi Kỳ Co. Cuối năm biển động, nên đi mùa nắng.",
    ],
  },
  {
    slug: "cho-noi-can-tho",
    name: "Chợ nổi Cần Thơ",
    city: "can-tho",
    type: "pho-cho",
    note: "Mua bán ngay trên ghe, nên đi từ sáng sớm",
    photo: "1529271230144-e8c648ef570d",
    photoBy: "Vince Gx",
    lat: 10.005,
    lng: 105.745,
    best: "5 giờ 30 đến 8 giờ",
    stay: "2 đến 3 tiếng",
    ticket: "Thuyền khoảng 500.000đ",
    area: "Cách trung tâm 6 km",
    about: [
      "Chợ nổi Cái Răng họp trên sông từ lúc trời còn tờ mờ. Mỗi ghe treo món mình bán lên một cây sào cao gọi là cây bẹo, nhìn từ xa là biết ghe bán gì.",
      "Thuê cả thuyền khoảng 500.000đ cho nhóm tới 7 người, đi ghép thì rẻ hơn. Nên xuống bến Ninh Kiều từ 5 giờ sáng và ăn tô bún ngay trên ghe. Ghe buôn bây giờ ít hơn trước nhiều.",
    ],
  },
  {
    slug: "dong-phong-nha",
    name: "Động Phong Nha",
    city: "phong-nha",
    type: "nui-rung",
    note: "Đi thuyền vào hang động có sông ngầm",
    photo: "1719461208440-ae18bcc471bb",
    photoBy: "Phạm Mạnh",
    lat: 17.582,
    lng: 106.283,
    best: "Tháng 2 đến tháng 8",
    stay: "3 tiếng",
    ticket: "150.000đ, chưa gồm thuyền",
    area: "Thị trấn Phong Nha",
    about: [
      "Hang động có sông ngầm trong vườn quốc gia Phong Nha - Kẻ Bàng, Di sản Thế giới. Thuyền chạy ngược sông Son rồi tắt máy, chèo tay vào trong hang để ngắm thạch nhũ.",
      "Thuyền tính theo chuyến, khoảng 550.000đ chở tối đa 12 người, nên ghép với khách khác cho rẻ. Mùa mưa lũ khoảng tháng 9 đến tháng 11 có lúc phải đóng cửa, nhớ hỏi trước.",
    ],
  },
];

export type Place = (typeof PLACES)[number];
export type City = (typeof CITIES)[number];

/** Các mục tự chọn cho trang chủ và trang Khám phá */
export const POPULAR_CITIES = [
  "da-nang",
  "ha-noi",
  "da-lat",
  "phu-quoc",
  "hoi-an",
  "nha-trang",
  "ha-long",
  "hue",
  "vung-tau",
  "ninh-binh",
  "tp-hcm",
  "sa-pa",
];
export const MUST_SEE = [
  "Vịnh Hạ Long",
  "Phố cổ Hội An",
  "Cầu Vàng Bà Nà",
  "Tràng An",
  "Đại Nội Huế",
  "Fansipan",
  "Bãi Khem",
  "Hồ Tuyền Lâm",
];
export const BEACHES = [
  "Bãi Khem",
  "Biển Nha Trang",
  "Mũi Nghê",
  "Hòn Bà",
  "Biển Mỹ Khê",
];

/**
 * Địa chỉ ảnh trên Unsplash. wide: ảnh tràn hết màn hình, cần nét hơn.
 * next.config.ts chỉ cho phép đúng 2 đuôi này, đổi thì phải đổi cả hai chỗ
 */
export function photoUrl(photo: string, wide = false) {
  return `https://images.unsplash.com/photo-${photo}?w=${wide ? 2400 : 1400}&q=80`;
}

/** Bỏ dấu và viết thường: "Đà Nẵng" → "da nang", để gõ không dấu vẫn tìm ra */
function plain(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replaceAll("đ", "d");
}

const nameOf = (list: { slug: string; name: string }[], slug: string) =>
  list.find((item) => item.slug === slug)?.name ?? "";

export const cityName = (slug: string) => nameOf(CITIES, slug);
export const typeName = (slug: string) => nameOf(PLACE_TYPES, slug);
export const countIn = (city: string) =>
  PLACES.filter((place) => place.city === city).length;

/** "Cầu Rồng, Đà Nẵng". Tên đã có sẵn nơi đó (Vịnh Hạ Long) thì không lặp lại */
export function fullName({ name, city }: Place) {
  const area = cityName(city);
  return name.includes(area) ? name : `${name}, ${area}`;
}

/** Ảnh đại diện của một nơi: lấy địa điểm đầu tiên của nơi đó */
export const coverOf = (city: string) =>
  PLACES.find((place) => place.city === city);

/** Ảnh lớn đầu trang của các nơi này */
export const slidesOf = (cities: string[]) =>
  cities.flatMap((city) => {
    const place = coverOf(city);
    if (!place) return [];
    return { src: photoUrl(place.photo, true), caption: fullName(place) };
  });

export const placeHref = (place: Place) => `/dia-diem/${place.slug}`;
export const findPlace = (slug: string) =>
  PLACES.find((place) => place.slug === slug);

/** Khoảng cách đường thẳng giữa hai nơi, tính bằng km (công thức haversine: trái đất tròn nên không dùng Pytago được) */
function distanceKm(a: Place, b: Place) {
  const rad = Math.PI / 180;
  const h =
    Math.sin(((b.lat - a.lat) * rad) / 2) ** 2 +
    Math.cos(a.lat * rad) *
      Math.cos(b.lat * rad) *
      Math.sin(((b.lng - a.lng) * rad) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

/** Mọi nơi khác kèm khoảng cách, gần nhất đứng trước */
export function placesByDistance(from: Place) {
  return PLACES.filter((place) => place !== from)
    .map((place) => ({ place, km: distanceKm(from, place) }))
    .sort((a, b) => a.km - b.km);
}

/** Lấy địa điểm theo tên, giữ đúng thứ tự */
export const pickPlaces = (names: string[]) =>
  names.flatMap((name) => PLACES.find((place) => place.name === name) ?? []);

/** Địa điểm của một miền, xếp xen kẽ các nơi để không bị 6 thẻ Đà Nẵng nằm liền nhau */
export function placesInRegion(region: string) {
  const groups = CITIES.filter((city) => city.region === region).map((city) =>
    PLACES.filter((place) => place.city === city.slug),
  );
  const longest = Math.max(...groups.map((group) => group.length));
  return Array.from({ length: longest }, (_, index) =>
    groups.flatMap((group) => group[index] ?? []),
  ).flat();
}

export interface PlaceFilter {
  q: string;
  city: string;
  type: string;
}

/** Mọi từ gõ vào đều phải có trong tên, nơi, loại hoặc mô tả */
export function searchPlaces({ q, city, type }: PlaceFilter) {
  const words = plain(q).split(/\s+/).filter(Boolean);
  return PLACES.filter((place) => {
    if (city && place.city !== city) return false;
    if (type && place.type !== type) return false;
    const text = plain(
      [
        place.name,
        nameOf(CITIES, place.city),
        nameOf(PLACE_TYPES, place.type),
        place.note,
      ].join(" "),
    );
    return words.every((word) => text.includes(word));
  });
}
