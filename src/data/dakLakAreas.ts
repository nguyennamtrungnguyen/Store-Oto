/**
 * Dữ liệu địa lý thực tế toàn tỉnh Đắk Lắk (15 Thành phố / Thị xã / Huyện,
 * các tuyến Quốc lộ - Tỉnh lộ huyết mạch và danh sách xã, phường, tuyến đường chính)
 * phục vụ tra cứu cứu hộ & SEO địa phương từ khóa "vá lốp xe lưu động gần nhất".
 *
 * Nguyên tắc: 100% địa danh thực tế tại Đắk Lắk, KHÔNG bịa giá hay cam kết số phút ảo.
 */

import { images, type FaqItem, type SiteImage } from "@/data/siteConfig";

export interface DakLakZone {
  slug: string;
  /** Tên ngắn hiển thị trên thẻ và breadcrumb */
  shortName: string;
  /** Nhãn tuyến đường / vị trí so với cơ sở KM 19 QL14 */
  corridorBadge: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  image: SiteImage;
  /** Các huyện / thành phố / thị xã thuộc cụm tuyến này */
  districts: string[];
  /** Các tuyến Quốc lộ, Tỉnh lộ, Đèo, Đường chính */
  roads: string[];
  /** Danh sách đầy đủ các phường, thị trấn, xã tiêu biểu để tài xế tra cứu */
  communesAndWards: string[];
  /** Hướng dẫn thực tế đặc thù của từng tuyến đường */
  routeNotes: {
    heading: string;
    paragraphs: string[];
    bullets: string[];
  }[];
  faqs: FaqItem[];
}

export const dakLakZones: DakLakZone[] = [
  {
    slug: "cu-mgar-cuor-dang",
    shortName: "Cuôr Đăng · Cư M'gar · QL14",
    corridorBadge: "Tâm điểm gần cơ sở nhất · KM 19 QL14",
    metaTitle: "Vá lốp xe lưu động gần nhất Cư M'gar, Cuôr Đăng, QL14 – 24/24",
    metaDescription:
      "Cơ sở Anh Bảy đặt ngay KM 19 QL14 xã Cuôr Đăng – vá lốp xe lưu động gần nhất 24/24 tại Cư M'gar, Quảng Phú, Ea Pốk, Ea Drơng, KCN Phú Xuân cho xe con đến xe tải, container. Gọi 0914 146 300.",
    h1: "Vá lốp xe lưu động gần nhất tại Cuôr Đăng, Cư M'gar & Quốc lộ 14 (24/24h)",
    intro:
      "Cơ sở Mâm Lốp Ô Tô Anh Bảy nằm ngay mặt tiền KM 19 Quốc lộ 14 (cạnh cây xăng xã Cuôr Đăng) – là điểm xuất phát gần nhất khi xe của bạn bị cán đinh, xì lốp, nổ vỏ trên trục QL14, Tỉnh lộ 8 hay các xã thuộc khu vực Cư M'gar. Trực xuyên đêm 24/24h cho mọi loại xe từ xe con 4–7 chỗ, bán tải đến xe tải nặng, xe ben và đầu kéo container.",
    image: images.hero,
    districts: ["Huyện Cư M'gar", "Xã Cuôr Đăng"],
    roads: [
      "Quốc lộ 14 (Đường Hồ Chí Minh KM 12 – KM 26)",
      "Tỉnh lộ 8 (ĐT688 đi Quảng Phú – Ea Pốk)",
      "Đường vào Khu công nghiệp Phú Xuân",
      "Các tuyến liên xã Cuôr Đăng – Ea Drơng – Ea H'đing",
    ],
    communesAndWards: [
      "Xã Cuôr Đăng",
      "Thị trấn Quảng Phú",
      "Thị trấn Ea Pốk",
      "Xã Ea Drơng",
      "Xã Cư Suê",
      "Xã Ea H'đing",
      "Xã Ea Kpam",
      "Xã Ea Tul",
      "Xã Ea Tar",
      "Xã Ea Kiết",
      "Xã Ea Kuếh",
      "Xã Ea M'nang",
      "Xã Ea M'dróh",
      "Xã Quảng Hiệp",
      "Xã Cư Dliê M'nông",
      "Xã Cư M'gar",
      "KCN Phú Xuân",
    ],
    routeNotes: [
      {
        heading: "Lợi thế vị trí ngay mặt tiền KM 19 Quốc lộ 14",
        paragraphs: [
          "Vì xưởng và kho mâm – lốp – ruột đặt trực tiếp tại KM 19 QL14 xã Cuôr Đăng, xe đồ nghề của Anh Bảy có thể xuất phát ngay lập tức khi nhận cuộc gọi từ tài xế gặp sự cố quanh khu vực Cư M'gar và trục đường Hồ Chí Minh.",
        ],
        bullets: [
          "Có xe chở máy nén khí, súng bắn ốc hơi công suất lớn tháo ốc xe tải thùng, xe ben, xe đầu kéo container ngay bên lề đường.",
          "Xử lý tận nơi cả xe du lịch, SUV, bán tải đi đường nhựa lẫn xe chở nông sản trong đường liên xã, đường rẫy.",
          "Sẵn kho lốp mới nguyên tem, lốp cũ còn gai, mâm sắt/mâm đúc và ruột (săm) tại tiệm để mang ra thay ngay nếu vỏ xe bị rách lớn.",
        ],
      },
      {
        heading: "Mốc dễ báo vị trí quanh Cuôr Đăng – Cư M'gar",
        paragraphs: [
          "Bạn có thể bấm nút Lấy vị trí GPS ngay trên website hoặc đọc cho Anh Bảy cột mốc KM trên QL14, cổng KCN Phú Xuân, trường THPT Nguyễn Trãi, ngã ba đi Quảng Phú hoặc bảng tên buôn/xã gần nhất.",
        ],
        bullets: [
          "Báo giá rõ ràng trước khi lên đường, không phát sinh mập mờ.",
          "Phục vụ 24/24h kể cả nửa đêm, rạng sáng và dịp lễ Tết.",
        ],
      },
    ],
    faqs: [
      {
        question: "Xe bị bể lốp ngay đoạn Cuôr Đăng hoặc KCN Phú Xuân thì gọi số nào nhanh nhất?",
        answer:
          "Bạn gọi trực tiếp 0914 146 300. Tiệm Anh Bảy nằm ngay KM 19 QL14 xã Cuôr Đăng nên đây là khu vực gần xưởng nhất, hoạt động 24/24h.",
      },
      {
        question: "Xe vào trong đường liên xã Quảng Phú, Ea Tar, Ea Kiết bị thủng lốp có vào vá tận nơi không?",
        answer:
          "Có. Bạn gửi định vị GPS qua Zalo 0914 146 300 kèm cỡ lốp, Anh Bảy sẽ xác nhận đường vào và mang đồ nghề tới tận chỗ.",
      },
    ],
  },

  {
    slug: "buon-ma-thuot",
    shortName: "TP. Buôn Ma Thuột (BMT)",
    corridorBadge: "Trung tâm tỉnh · Trục Nam QL14",
    metaTitle: "Vá lốp xe lưu động gần nhất Buôn Ma Thuột (BMT) 24/24 – Anh Bảy",
    metaDescription:
      "Cần tìm vá lốp xe lưu động gần nhất tại TP. Buôn Ma Thuột (Buôn Mê Thuột)? Trực 24/24h hỗ trợ xe con, bán tải, xe khách, xe tải, container khắp các phường xã & tuyến đường BMT. Gọi 0914 146 300.",
    h1: "Vá lốp, vá xe ô tô lưu động gần nhất tại TP. Buôn Ma Thuột (Buôn Mê Thuột) 24/24h",
    intro:
      "Xe ô tô bị xẹp bánh, cán đinh hay nổ lốp ngay trên đường phố Buôn Ma Thuột (Buôn Mê Thuột), trong khu công nghiệp Tân An, Hòa Phú hay trên tuyến đường tránh BMT lúc đêm khuya? Gọi ngay Anh Bảy 0914 146 300 – nhận vá lốp xe lưu động 24/24h cho tất cả các dòng xe từ xe con 4–7 chỗ, bán tải đến xe khách giường nằm, xe tải nặng và xe đầu kéo container.",
    image: images.lopMoi,
    districts: ["Thành phố Buôn Ma Thuột", "Buôn Mê Thuột (BMT)"],
    roads: [
      "Đường Nguyễn Chí Thanh · Nguyễn Tất Thành (Trục QL14 vào trung tâm BMT)",
      "Đường tránh Tây Buôn Ma Thuột · Đường tránh Đông BMT",
      "Đường Lê Duẩn · Giải Phóng · Võ Văn Kiệt · Hà Huy Tập",
      "Đại lộ Đông Tây · Phan Chu Trinh · Y Jut · Lê Thánh Tông",
      "Đường Nguyễn Văn Cừ · Phạm Ngũ Lão · Đinh Tiên Hoàng · Trần Quý Cáp",
      "Đường Mai Hắc Đế · Y Ngông · Y Wang · Nguyễn Lương Bằng (đi sân bay BMT)",
    ],
    communesAndWards: [
      "Phường Tân An",
      "Phường Tân Hòa",
      "Phường Tân Lập",
      "Phường Tân Lợi",
      "Phường Tân Thành",
      "Phường Tân Tiến",
      "Phường Thành Công",
      "Phường Thành Nhất",
      "Phường Thắng Lợi",
      "Phường Thống Nhất",
      "Phường Tự An",
      "Phường Ea Tam",
      "Phường Khánh Xuân",
      "Xã Hòa Thắng",
      "Xã Hòa Thuận",
      "Xã Hòa Phú",
      "Xã Hòa Khánh",
      "Xã Hòa Xuân",
      "Xã Cư Êbur",
      "Xã Ea Tu",
      "Xã Ea Kao",
      "KCN Tân An",
      "KCN Hòa Phú",
    ],
    routeNotes: [
      {
        heading: "Phục vụ nhanh từ cửa ngõ Bắc Buôn Ma Thuột đến các phường, tuyến tránh",
        paragraphs: [
          "Từ KM 19 QL14 (Cuôr Đăng) kết nối thẳng một trục đường lớn Nguyễn Chí Thanh – Hà Huy Tập – Đường tránh Tây vào TP. Buôn Ma Thuột, xe cứu hộ lốp Anh Bảy đặc biệt cơ động tại khu vực Hòa Thuận, KCN Tân An, Tân An, Tân Lợi, Ea Tam, Tân Hòa và toàn tuyến đường tránh nơi xe tải, xe khách, container lưu thông ngày đêm.",
        ],
        bullets: [
          "Vá lốp không ruột tận nơi cho xe con, xe gia đình, xe dịch vụ tại nhà riêng, bãi đỗ, chung cư hoặc trên phố.",
          "Tháo lắp, thay lốp, thay ruột lưu động cho xe tải giao hàng, xe ben, xe container trên tuyến tránh BMT, KCN Tân An, KCN Hòa Phú.",
          "Hỗ trợ mở ốc bánh bị siết quá chặt, bơm hơi và kiểm tra áp suất an toàn trước khi xe chạy tiếp.",
        ],
      },
      {
        heading: "Khi gọi vá lốp xe lưu động ở Buôn Ma Thuột cần lưu ý gì?",
        paragraphs: [
          "Bạn chỉ cần đọc số nhà + tên đường/phường tại Buôn Ma Thuột (hoặc gửi vị trí qua Zalo / nút định vị GPS trên web) kèm dòng xe và cỡ lốp. Anh Bảy báo rõ thời gian di chuyển thực tế và chi phí trọn gói trước khi xuất phát.",
        ],
        bullets: [
          "Làm việc xuyên đêm 24/24h – giải quyết nỗi lo các tiệm làm lốp trong phố đã đóng cửa sau 18h tối.",
          "Có thể mang sẵn lốp mới hoặc lốp cũ còn gai từ kho ra thay tận chỗ nếu vỏ xe bị rách hông.",
        ],
      },
    ],
    faqs: [
      {
        question: "Buổi tối hoặc rạng sáng các tiệm trong TP. Buôn Ma Thuột đóng cửa, gọi Anh Bảy có nhận làm không?",
        answer:
          "Có! Cơ sở Anh Bảy hoạt động 24/24h xuyên đêm. Rất nhiều tài xế gặp sự cố tại BMT, KCN Tân An và đường tránh vào ban đêm đều gọi 0914 146 300 để được hỗ trợ tận nơi.",
      },
      {
        question: "Xe đậu trong hẻm hoặc bãi xe ở nội thành Buôn Ma Thuột có vá tại chỗ được không?",
        answer:
          "Được. Với xe con và bán tải trong phố/hẻm, Anh Bảy mang bộ đồ nghề vá lốp và kích hơi gọn nhẹ vào tận nơi xử lý mà bạn không cần cẩu kéo xe đi xa.",
      },
    ],
  },

  {
    slug: "buon-ho-krong-buk-ea-hleo",
    shortName: "Buôn Hồ · Krông Búk · Ea H'leo · Krông Năng",
    corridorBadge: "Trục Bắc Đắk Lắk · QL14 & QL29",
    metaTitle: "Vá lốp xe lưu động Buôn Hồ, Krông Búk, Ea H'leo, Krông Năng 24/24",
    metaDescription:
      "Cứu hộ & vá lốp xe lưu động gần nhất 24/24 dọc Bắc QL14 & QL29: Thị xã Buôn Hồ (Đèo Hà Lan), Krông Búk (Chư Kpô, Pơng Drang), Ea H'leo, Krông Năng – đủ dòng xe đến container. Gọi 0914 146 300.",
    h1: "Vá lốp xe lưu động 24/24h tại Thị xã Buôn Hồ, Krông Búk, Ea H'leo & Krông Năng",
    intro:
      "Tuyến Quốc lộ 14 từ Cuôr Đăng ngược lên Đèo Hà Lan – Thị xã Buôn Hồ – Krông Búk – Ea H'leo và nhánh Quốc lộ 29 đi Krông Năng là cung đường huyết mạch của xe tải đường dài, xe khách Bắc Nam, xe đầu kéo container và xe con đi Gia Lai. Khi gặp sự cố lốp trên cung đường này bất kể ngày đêm, hãy gọi Anh Bảy 0914 146 300.",
    image: images.vaLop,
    districts: ["Thị xã Buôn Hồ", "Huyện Krông Búk", "Huyện Ea H'leo", "Huyện Krông Năng"],
    roads: [
      "Quốc lộ 14 hướng Bắc (Cuôr Đăng – Đèo Hà Lan – Buôn Hồ – Chư Kpô – Pơng Drang – Ea Đrăng)",
      "Đường tránh Thị xã Buôn Hồ",
      "Quốc lộ 29 (Buôn Hồ đi Phú Xuân – thị trấn Krông Năng)",
      "Các tuyến tỉnh lộ kết nối Cư Né, Ea Khal, Dliê Ya",
    ],
    communesAndWards: [
      "Phường An Lạc (Buôn Hồ)",
      "Phường An Bình",
      "Phường Đạt Hiếu",
      "Phường Đoàn Kết",
      "Phường Thiện An",
      "Phường Thống Nhất",
      "Phường Bình Tân",
      "Xã Bình Thuận",
      "Xã Cư Bao",
      "Đèo Hà Lan",
      "Thị trấn Pơng Drang (Krông Búk)",
      "Xã Chư Kpô",
      "Xã Cư Né",
      "Xã Cư Pơng",
      "Xã Tân Lập",
      "Thị trấn Ea Đrăng (Ea H'leo)",
      "Xã Ea Khal",
      "Xã Ea Nam",
      "Xã Dliê Yang",
      "Thị trấn Krông Năng",
      "Xã Phú Xuân",
      "Xã Phú Lộc",
      "Xã Tam Giang",
    ],
    routeNotes: [
      {
        heading: "Cứu hộ lốp chuyên nghiệp cho cả xe con lẫn xe tải nặng, đầu kéo container trên Đèo Hà Lan & QL14",
        paragraphs: [
          "Từ KM 19 QL14 xã Cuôr Đăng chạy thẳng hướng Bắc chỉ ít phút là tới chân Đèo Hà Lan, Chư Kpô và Thị xã Buôn Hồ. Đây là đoạn đường nhiều xe tải chở hàng nặng và container dễ gặp sự cố nổ vỏ, hư ruột hoặc xì hơi.",
        ],
        bullets: [
          "Đầy đủ súng hơi lớn, con đội thủy lực tải trọng cao, tay công mở tắc-kê xe tải 3–5 chân và rơ-moóc container.",
          "Sẵn các cỡ lốp tải lớn (như 11.00R20, 12.00R20, 12R22.5...), ruột bố, yếm lốp và lốp xe con/bán tải tại kho.",
          "Hỗ trợ an toàn ban đêm: khuyến nghị tài xế bật đèn cảnh báo và đặt vật báo hiệu cách đuôi xe tối thiểu 30–50m trên đèo dốc.",
        ],
      },
    ],
    faqs: [
      {
        question: "Xe container hoặc xe khách bị nổ lốp đoạn Đèo Hà Lan – Chư Kpô lúc nửa đêm gọi có tới được không?",
        answer:
          "Tới được ngay! Đèo Hà Lan và Chư Kpô nằm rất gần cơ sở KM 19 QL14 xã Cuôr Đăng của Anh Bảy, và tiệm trực 24/24h kèm đầy đủ súng hơi làm xe lớn.",
      },
      {
        question: "Tôi ở xa hơn phía Ea H'leo hoặc Krông Năng thì sao?",
        answer:
          "Bạn cứ gọi 0914 146 300 báo vị trí thực tế. Anh Bảy sẽ kiểm tra khoảng cách di chuyển, báo rõ thời gian dự kiến và chi phí để bạn chủ động quyết định.",
      },
    ],
  },

  {
    slug: "krong-pac-ea-kar-mdrak-ql26",
    shortName: "Krông Pắc · Ea Kar · M'Đrắk (QL26)",
    corridorBadge: "Trục Đông Đắk Lắk · Quốc lộ 26",
    metaTitle: "Vá lốp xe lưu động Quốc lộ 26: Krông Pắc, Ea Kar, M'Đrắk 24/24",
    metaDescription:
      "Hỗ trợ vá lốp xe lưu động 24/24 tuyến Quốc lộ 26 (Đắk Lắk đi Nha Trang): Krông Pắc (Phước An), Ea Kar (Ea Knốp), M'Đrắk – sửa đủ dòng xe con đến xe tải, container. Gọi Anh Bảy 0914 146 300.",
    h1: "Vá lốp xe lưu động 24/24h tuyến Quốc lộ 26: Krông Pắc, Ea Kar & M'Đrắk",
    intro:
      "Quốc lộ 26 nối Buôn Ma Thuột qua Phước An (Krông Pắc), Ea Kar, Ea Knốp tới M'Đrắk và Đèo Phượng Hoàng là tuyến vận tải sầm uất đi Khánh Hòa – Nha Trang. Khi xe con, xe du lịch, xe tải nông sản/sầu riêng hay xe container gặp sự cố lốp trên trục QL26 mà chưa tìm được điểm vá mở cửa, hãy gọi Anh Bảy 0914 146 300 để được tư vấn và tiếp ứng 24/24h.",
    image: images.mam,
    districts: ["Huyện Krông Pắc", "Huyện Ea Kar", "Huyện M'Đrắk"],
    roads: [
      "Quốc lộ 26 (Buôn Ma Thuột – Phước An – Ea Kar – Ea Knốp – M'Đrắk – Đèo Phượng Hoàng)",
      "Đường Đông Trường Sơn · Tỉnh lộ 9 · Tỉnh lộ 3",
      "Các tuyến đường nông sản sầu riêng, cà phê quanh Krông Pắc – Ea Kar",
    ],
    communesAndWards: [
      "Thị trấn Phước An (Krông Pắc)",
      "Xã Ea Knuếc",
      "Xã Hòa Đông",
      "Xã Hòa An",
      "Xã Hòa Tiến",
      "Xã Ea Yông",
      "Xã Ea Phê",
      "Xã Ea Kuăng",
      "Thị trấn Ea Kar",
      "Thị trấn Ea Knốp",
      "Xã Cư Ni",
      "Xã Ea Đar",
      "Xã Ea Kmút",
      "Xã Ea Ô",
      "Xã Xuân Phú",
      "Thị trấn M'Đrắk",
      "Xã Ea Pil",
      "Xã Krông Jing",
      "Đèo Phượng Hoàng",
    ],
    routeNotes: [
      {
        heading: "Hỗ trợ xe du lịch, xe tải chở nông sản & xe container trên trục QL26",
        paragraphs: [
          "Đặc thù tuyến Quốc lộ 26 có lượng lớn xe tải lạnh, container đóng hàng sầu riêng ở Krông Pắc – Ea Kar và xe gia đình đi biển Nha Trang, thường chạy xuyên đêm khi các tiệm ven đường đã nghỉ.",
        ],
        bullets: [
          "Tiếp nhận cuộc gọi 24/24h qua số 0914 146 300, kiểm tra vị trí GPS trên QL26 và báo rõ thời gian + chi phí di chuyển thực tế.",
          "Tư vấn chuẩn kích cỡ mâm, lốp, ruột cần mang theo để xử lý dứt điểm một lần, giúp xe kịp giờ giao hàng hoặc hành trình.",
        ],
      },
    ],
    faqs: [
      {
        question: "Xe hư lốp ở Krông Pắc hoặc Ea Kar gọi Anh Bảy có hỗ trợ ra tận nơi không?",
        answer:
          "Có. Bạn gọi 0914 146 300 và gửi vị trí GPS trên QL26. Anh Bảy sẽ tính quãng đường thực tế từ cơ sở sang vị trí của bạn, báo trước thời gian và chi phí rõ ràng rồi mới xuất phát.",
      },
    ],
  },

  {
    slug: "cu-kuin-krong-ana-lak-krong-bong-ql27",
    shortName: "Cư Kuin · Krông Ana · Lắk · Krông Bông (QL27)",
    corridorBadge: "Trục Nam Đắk Lắk · Quốc lộ 27",
    metaTitle: "Vá lốp xe lưu động Quốc lộ 27: Cư Kuin, Krông Ana, Lắk, Krông Bông",
    metaDescription:
      "Vá lốp xe lưu động 24/24 khu vực Nam Đắk Lắk & Quốc lộ 27: Cư Kuin (Dray Bhăng), Krông Ana (Buôn Trấp), Lắk (Liên Sơn), Krông Bông – nhận làm xe con đến xe tải lớn. Gọi 0914 146 300.",
    h1: "Vá lốp xe lưu động 24/24h tuyến Quốc lộ 27: Cư Kuin, Krông Ana, Lắk & Krông Bông",
    intro:
      "Trục Quốc lộ 27 đi sân bay Buôn Ma Thuột – Cư Kuin – Lắk (hướng đi Lâm Đồng – Đà Lạt) cùng Tỉnh lộ 2 đi Buôn Trấp (Krông Ana) và Tỉnh lộ 9 đi Krông Bông có nhiều đoạn đèo dốc và đường liên huyện vắng tiệm sửa lốp ban đêm. Cơ sở Anh Bảy trực điện thoại 24/24h hỗ trợ cứu hộ, vá và thay lốp cho mọi dòng xe.",
    image: images.lop,
    districts: ["Huyện Cư Kuin", "Huyện Krông Ana", "Huyện Lắk", "Huyện Krông Bông"],
    roads: [
      "Quốc lộ 27 (Hòa Thắng – Dray Bhăng – Giang Sơn – Liên Sơn – Đèo Chuối)",
      "Tỉnh lộ 2 (Buôn Ma Thuột đi thị trấn Buôn Trấp – Krông Ana)",
      "Tỉnh lộ 12 · Tỉnh lộ 9 (đi thị trấn Krông Kmar – Krông Bông)",
      "Đường trục vào Sân bay Buôn Ma Thuột",
    ],
    communesAndWards: [
      "Xã Dray Bhăng (Cư Kuin)",
      "Xã Ea Tiêu",
      "Xã Ea Ktur",
      "Xã Ea Bhốk",
      "Xã Ea Ning",
      "Xã Hòa Hiệp",
      "Thị trấn Buôn Trấp (Krông Ana)",
      "Xã Bình Hòa",
      "Xã Quảng Điền",
      "Xã Dray Sáp",
      "Xã Ea Na",
      "Thị trấn Liên Sơn (Lắk)",
      "Xã Đắk Liêng",
      "Xã Bông Krang",
      "Xã Yang Tao",
      "Thị trấn Krông Kmar (Krông Bông)",
      "Xã Khuê Ngọc Điền",
      "Xã Hòa Lễ",
      "Xã Hòa Phong",
    ],
    routeNotes: [
      {
        heading: "Cứu hộ lốp xe đi sân bay BMT, xe tuyến Đà Lạt – Đắk Lắk và xe tải địa phương",
        paragraphs: [
          "Tài xế đón khách sân bay sớm, xe du lịch chạy tuyến QL27 đi Đà Lạt hoặc xe tải chở vật liệu, nông sản quanh Cư Kuin – Krông Ana khi gặp sự cố chỉ cần gửi tọa độ GPS trên web hoặc qua Zalo.",
        ],
        bullets: [
          "Hỗ trợ tất cả các loại xe từ ô tô con 4–7 chỗ, bán tải đến xe khách, xe ben, xe tải nặng và container.",
          "Thống nhất chi phí di chuyển và phương án vá hoặc thay lốp/ruột rõ ràng qua điện thoại trước khi đi.",
        ],
      },
    ],
    faqs: [
      {
        question: "Xe đi đón sân bay Buôn Ma Thuột hoặc đoạn Cư Kuin lúc 4–5 giờ sáng bị xẹp lốp gọi có làm không?",
        answer:
          "Có! Tiệm Anh Bảy trực 24/24h kể cả rạng sáng. Bạn gọi ngay 0914 146 300 để Anh Bảy kiểm tra lộ trình và hỗ trợ kịp thời.",
      },
    ],
  },

  {
    slug: "buon-don-ea-sup",
    shortName: "Buôn Đôn · Ea Súp (Tây Đắk Lắk)",
    corridorBadge: "Trục Tây Đắk Lắk · Tỉnh lộ 1 & QL14C",
    metaTitle: "Vá lốp xe lưu động Buôn Đôn, Ea Súp (Đắk Lắk) 24/24 – Anh Bảy",
    metaDescription:
      "Hỗ trợ vá lốp, thay vỏ – ruột ô tô lưu động 24/24 tuyến Tỉnh lộ 1 đi Buôn Đôn (Tân Hòa, Ea Nuôl, Krông Na) và Ea Súp cho xe du lịch, bán tải, xe tải, container. Gọi Anh Bảy 0914 146 300.",
    h1: "Vá lốp xe lưu động 24/24h khu vực Buôn Đôn & Ea Súp – Tây Đắk Lắk",
    intro:
      "Cung đường Tỉnh lộ 1 (ĐT681) từ Buôn Ma Thuột đi Buôn Đôn – Ea Súp có nhiều đoạn xuyên rừng, trang trại điện mặt trời và nông trường ít tiệm sửa chữa ô tô, đặc biệt vào buổi tối. Khi xe du lịch, xe bán tải hay xe tải nặng, xe ben gặp sự cố lốp ở khu vực này, hãy gọi Anh Bảy 0914 146 300 để được hỗ trợ phương án cứu hộ và mang đúng cỡ lốp/ruột ra thay tận nơi.",
    image: images.ruot,
    districts: ["Huyện Buôn Đôn", "Huyện Ea Súp"],
    roads: [
      "Tỉnh lộ 1 / ĐT681 (Buôn Ma Thuột – Ea Nuôl – Tân Hòa – Krông Na – Thị trấn Ea Súp)",
      "Quốc lộ 14C · Tỉnh lộ 5",
    ],
    communesAndWards: [
      "Xã Ea Nuôl (Buôn Đôn)",
      "Xã Ea Wer",
      "Xã Tân Hòa",
      "Xã Cuôr Knia",
      "Xã Ea Bar",
      "Xã Ea Huar",
      "Xã Krông Na",
      "Thị trấn Ea Súp",
      "Xã Ea Bung",
      "Xã Ea Lê",
      "Xã Ea Rốk",
      "Xã Cư M'lan",
      "Xã Ia Lốp",
    ],
    routeNotes: [
      {
        heading: "Mẹo gửi tọa độ khi hư xe trên tuyến Buôn Đôn – Ea Súp sóng yếu",
        paragraphs: [
          "Ở những đoạn đường rừng hoặc trang trại sóng 4G chập chờn không mở được Zalo, bạn chỉ cần bấm nút Định vị GPS & Gửi SMS trên website – hệ thống sẽ tạo sẵn tin nhắn SMS kèm tọa độ vệ tinh gửi tới số 0914 146 300 của Anh Bảy ngay cả khi không có mạng Internet.",
        ],
        bullets: [
          "Đọc sẵn cỡ lốp in trên hông vỏ xe (hoặc cỡ ruột đối với xe ben, xe tải nông trường) để Anh Bảy mang dự phòng theo xe.",
          "Luôn báo trước chi phí và thời gian di chuyển thực tế tùy cự ly để tài xế yên tâm.",
        ],
      },
    ],
    faqs: [
      {
        question: "Đoạn đường vắng không có mạng 4G để gửi Zalo thì làm sao báo vị trí cho Anh Bảy?",
        answer:
          "Bạn có thể gọi thoại trực tiếp 0914 146 300 hoặc gửi tin nhắn SMS thông thường kèm mốc cây số, ngã ba xã gần nhất.",
      },
    ],
  },
];

/** Danh sách phẳng tất cả 15 Thành phố / Thị xã / Huyện của tỉnh Đắk Lắk dùng cho Schema.org */
export const allDakLakDistricts = [
  "Thành phố Buôn Ma Thuột",
  "Thị xã Buôn Hồ",
  "Huyện Cư M'gar",
  "Huyện Krông Búk",
  "Huyện Ea H'leo",
  "Huyện Krông Năng",
  "Huyện Krông Pắc",
  "Huyện Ea Kar",
  "Huyện M'Đrắk",
  "Huyện Cư Kuin",
  "Huyện Krông Ana",
  "Huyện Lắk",
  "Huyện Krông Bông",
  "Huyện Buôn Đôn",
  "Huyện Ea Súp",
] as const;
