/**
 * TOÀN BỘ DỮ LIỆU CỦA WEBSITE NẰM Ở FILE NÀY.
 * Muốn đổi số điện thoại, địa chỉ, giờ làm việc, nội dung hỏi đáp, ảnh... chỉ cần sửa ở đây.
 *
 * Quy ước: chỗ nào chưa có thông tin thật thì để chuỗi rỗng "" hoặc null.
 * Giao diện sẽ tự ẩn nút/khối tương ứng hoặc hiện dòng "Đang cập nhật",
 * KHÔNG tự bịa giá, đánh giá hay số liệu.
 */

/* ---------------------------------- Kiểu dữ liệu ---------------------------------- */

export type Condition = "moi" | "cu";

export type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export interface OpeningHoursSpec {
  days: DayOfWeek[];
  /** Định dạng HH:MM, ví dụ "07:00" */
  opens: string;
  closes: string;
}

export interface SiteImage {
  /** Đường dẫn gốc KHÔNG có hậu tố kích thước, ví dụ "/images/hero" */
  base: string;
  /** Các bề rộng đã xuất sẵn: /images/hero-640.webp, /images/hero-1280.webp ... */
  widths: number[];
  /** Tỉ lệ khung hình gốc để tránh nhảy bố cục (CLS) */
  width: number;
  height: number;
  alt: string;
  /** true = ảnh minh họa, cần thay bằng ảnh thật của tiệm */
  isPlaceholder: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  slug: string;
  href: string;
  title: string;
  short: string;
  icon: "wrench" | "disc" | "circle" | "repeat" | "car" | "gauge";
  image: SiteImage;
}

export interface Product {
  name: string;
  description: string;
  conditions: Condition[];
  href: string;
  image: SiteImage;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ContentSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface PageContent {
  path: string;
  /** Thẻ <title> (template sẽ tự thêm tên tiệm phía sau) */
  metaTitle: string;
  metaDescription: string;
  /** Tên ngắn dùng cho breadcrumb */
  breadcrumb: string;
  h1: string;
  eyebrow: string;
  intro: string;
  image: SiteImage;
  sections: ContentSection[];
  faqs: FaqItem[];
}

export interface SiteVideo {
  src: string;
  poster: string;
  title: string;
  description: string;
}

/* ---------------------------------- Ảnh & Video thực tế ---------------------------------- */

const realImg = (
  name: string,
  alt: string,
  widths: number[],
  width: number,
  height: number,
): SiteImage => ({
  base: `/images/${name}`,
  widths,
  width,
  height,
  alt,
  isPlaceholder: false,
});

export const images = {
  /** Ảnh toàn cảnh ngang mặt tiền Cơ Sở Mâm Lốp Anh Bảy cạnh cây xăng trên QL14 (NỀN CHÍNH HERO) */
  hero: realImg(
    "hero",
    "Toàn cảnh Cơ Sở Mâm Lốp Anh Bảy nằm cạnh cây xăng tại KM 19, QL14, xã Cuôr Đăng, Đắk Lắk",
    [640, 1280],
    1280,
    960,
  ),
  /** Tấm ảnh cận cảnh bảng hiệu & bên trong xưởng Cơ Sở Mâm Lốp Anh Bảy */
  tiem: realImg(
    "tiem-anh-bay",
    "Bảng hiệu và không gian bên trong Cơ Sở Mâm Lốp Anh Bảy tại KM 19, QL14, xã Cuôr Đăng",
    [480, 720],
    720,
    1220,
  ),
  vaLop: realImg(
    "va-lop",
    "Lốp ô tô và mâm lốp thực tế xếp tại xưởng Mâm Lốp Anh Bảy",
    [480, 960],
    960,
    1280,
  ),
  mam: realImg(
    "mam",
    "Mâm sắt ô tô thực tế kiểm tra tại Cơ Sở Mâm Lốp Anh Bảy",
    [480, 960],
    960,
    900,
  ),
  lop: realImg(
    "lop",
    "Lốp ô tô, lốp xe con và bán tải còn gai sẵn hàng tại tiệm Anh Bảy",
    [480, 960],
    960,
    1280,
  ),
  lopMoi: realImg(
    "lop-moi",
    "Lốp ô tô mới nguyên tem nhiều kích cỡ tại tiệm Mâm Lốp Anh Bảy",
    [480, 956],
    956,
    1276,
  ),
  ruot: realImg(
    "ruot",
    "Lốp dùng ruột (Tube Type) lắp trên mâm ô tô tại xưởng Anh Bảy",
    [480, 720],
    720,
    1260,
  ),
} satisfies Record<string, SiteImage>;

export const videos: SiteVideo[] = [
  {
    src: "/images/video/video-sua-lop.mp4",
    poster: "/images/tiem-anh-bay-720.webp",
    title: "Tháo lắp & sửa chữa lốp trực tiếp tại tiệm Anh Bảy",
    description: "Cảnh thợ dùng súng hơi tháo lắp, kiểm tra lốp thực tế ngay trước mặt tiền tiệm trên Quốc lộ 14.",
  },
  {
    src: "/images/video/video-lam-viec.mp4",
    poster: "/images/va-lop-960.webp",
    title: "Công việc làm lốp thực tế của Cơ Sở Anh Bảy",
    description: "Hình ảnh làm việc thực tế hằng ngày phục vụ khách đi đường QL14 và khu vực xã Cuôr Đăng.",
  },
];

/* ---------------------------------- Thông tin cơ sở ---------------------------------- */

const PHONE_RAW = "0914146300";
const LAT = 12.7654304;
const LNG = 108.1832176;

export const siteConfig = {
  /**
   * Tên miền chính thức (KHÔNG có dấu / ở cuối).
   * Đặt biến môi trường NEXT_PUBLIC_SITE_URL khi build, ví dụ https://mamlopanhbay.vn
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com").replace(/\/$/, ""),
  name: "Mâm Lốp Ô Tô Anh Bảy Đắk Lắk",
  shortName: "Anh Bảy",
  legalName: "Mâm Lốp Ô Tô Anh Bảy",
  tagline: "Vá lốp lưu động – mua bán, trao đổi mâm, lốp, ruột ô tô",
  description:
    "Vá lốp ô tô lưu động trên QL14 và khu vực Cuôr Đăng, Đắk Lắk. Mua bán, trao đổi mâm, lốp, ruột ô tô mới và cũ, lốp xe con. Gọi Anh Bảy: 0914 146 300.",
  locale: "vi_VN",
  language: "vi",

  phone: {
    raw: PHONE_RAW,
    display: "0914 146 300",
    international: "+84914146300",
  },

  address: {
    street: "KM 19, Quốc lộ 14",
    ward: "xã Cuôr Đăng",
    province: "Đắk Lắk",
    country: "VN",
    full: "KM 19, QL14, xã Cuôr Đăng, Đắk Lắk",
    googleMapsLabel: "Mâm lốp ô tô Anh Bảy – QL14, Cuôr Đăng, Đắk Lắk",
    plusCode: "Q58M+57 Cuôr Đăng, Đắk Lắk",
  },

  geo: {
    lat: LAT,
    lng: LNG,
    placeId: "ChIJi8DrQQD7cTERnfaDU89FQ3c",
    /** Bản đồ đường đi 2D nhúng trực tiếp đúng địa điểm "Mâm lốp ô tô Anh Bảy" */
    embedPlaceUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.87!2d108.1832176!3d12.7654304!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3171fb0041ebc08b%3A0x774345cf5383f69d!2zTcOibSBs4buRcCDDtCB0w7QgQW5oIELhuqN5!5e0!3m2!1svi!2svn!4v1734440000000!5m2!1svi!2svn",
    /** Bản đồ Vệ tinh thực tế (!5e1, phóng cận cảnh 650m thấy rõ mái tiệm, sân & cây xăng kế bên) */
    embedSatelliteUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d650!2d108.1832176!3d12.7654304!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3171fb0041ebc08b%3A0x774345cf5383f69d!2zTcOibSBs4buRcCDDtCB0w7QgQW5oIELhuqN5!5e1!3m2!1svi!2svn!4v1734440000000!5m2!1svi!2svn",
  },

  /**
   * Giờ làm việc: CHƯA CÓ THÔNG TIN.
   * - display: dòng chữ hiển thị, ví dụ "Thứ 2 – Chủ nhật: 6:30 – 19:00".
   * - schema: dùng cho dữ liệu có cấu trúc Google, ví dụ
   *   [{ days: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], opens: "06:30", closes: "19:00" }]
   * Để null / [] thì web hiện "Đang cập nhật – vui lòng gọi trước".
   */
  hours: {
    display: null as string | null,
    schema: [] as OpeningHoursSpec[],
  },

  links: {
    call: `tel:${PHONE_RAW}`,
    sms: `sms:${PHONE_RAW}`,
    zalo: `https://zalo.me/${PHONE_RAW}`,
    /** Điền link trang Facebook của tiệm, ví dụ "https://www.facebook.com/ten-trang". Để "" sẽ ẩn nút. */
    facebook: "",
    directions: `https://www.google.com/maps/dir/?api=1&destination=${LAT},${LNG}`,
    mapsPlace:
      "https://www.google.com/maps/place/M%C3%A2m+l%E1%BB%91p+%C3%B4+t%C3%B4+Anh+B%E1%BA%A3y/@12.7654304,108.1832176,17z/data=!3m1!4b1!4m6!3m5!1s0x3171fb0041ebc08b:0x774345cf5383f69d!8m2!3d12.7654304!4d108.1832176!16s%2Fg%2F11ntfjx95n?hl=vi",
    /** Mở thẳng chế độ Vệ tinh Earth 3D nghiêng góc 45 độ nhìn vào mặt tiền tiệm trên Google Maps */
    maps3d:
      "https://www.google.com/maps/place/M%C3%A2m+l%E1%BB%91p+%C3%B4+t%C3%B4+Anh+B%E1%BA%A3y/@12.7645,108.1832176,160a,35y,0h,45t/data=!3m1!1e3!4m6!3m5!1s0x3171fb0041ebc08b:0x774345cf5383f69d!8m2!3d12.7654304!4d108.1832176!16s%2Fg%2F11ntfjx95n?hl=vi",
  },

  /** Khu vực phục vụ – chỉ mô tả địa danh, không cam kết bán kính hay thời gian */
  areaServed: ["Xã Cuôr Đăng", "Quốc lộ 14", "Tỉnh Đắk Lắk"],

  ogImage: { src: "/og.jpg", width: 1200, height: 630, alt: "Mâm Lốp Ô Tô Anh Bảy – vá lốp lưu động Đắk Lắk" },
} as const;

/* ---------------------------------- Điều hướng ---------------------------------- */

export const navItems: NavItem[] = [
  { label: "Trang chủ", href: "/" },
  { label: "Vá lốp lưu động", href: "/va-lop-luu-dong/" },
  { label: "Mâm ô tô", href: "/mam-o-to/" },
  { label: "Lốp ô tô", href: "/lop-o-to/" },
  { label: "Ruột ô tô", href: "/ruot-o-to/" },
  { label: "Liên hệ", href: "/lien-he/" },
];

/* ---------------------------------- Trang chủ ---------------------------------- */

export const hero = {
  eyebrow: "Vá lốp lưu động · QL14 · Cuôr Đăng, Đắk Lắk",
  title: "Thủng lốp trên đường?",
  highlight: "Gọi Anh Bảy",
  subtitle:
    "Báo vị trí qua điện thoại hoặc Zalo, Anh Bảy mang đồ nghề tới tận nơi vá lốp, thay lốp dự phòng. Ở tiệm có sẵn mâm, lốp, ruột ô tô mới và cũ để mua bán, trao đổi.",
  points: ["Đến tận nơi trên QL14", "Mâm – lốp – ruột mới & cũ", "Hỏi giá trước khi làm"],
};

export const services: Service[] = [
  {
    slug: "va-lop-luu-dong",
    href: "/va-lop-luu-dong/",
    title: "Vá lốp lưu động",
    short:
      "Xe thủng lốp giữa đường, trong rẫy hay trước nhà – gọi một cuộc, Anh Bảy tới vá hoặc thay lốp dự phòng giúp bạn.",
    icon: "wrench",
    image: images.vaLop,
  },
  {
    slug: "mam-o-to",
    href: "/mam-o-to/",
    title: "Mâm ô tô mới & cũ",
    short: "Mua bán, trao đổi mâm ô tô. Mang mâm cũ tới đổi hoặc nhắn thông số để Anh Bảy tìm mâm phù hợp.",
    icon: "disc",
    image: images.mam,
  },
  {
    slug: "lop-o-to",
    href: "/lop-o-to/",
    title: "Lốp ô tô, lốp xe con",
    short: "Lốp mới và lốp cũ còn gai cho xe con, xe gia đình. Kiểm tra lốp cũ kỹ trước khi giao.",
    icon: "circle",
    image: images.lop,
  },
  {
    slug: "ruot-o-to",
    href: "/ruot-o-to/",
    title: "Ruột ô tô",
    short: "Ruột (săm) ô tô mới và cũ cho xe dùng lốp có ruột. Nhận thay ruột tại tiệm hoặc tại chỗ.",
    icon: "repeat",
    image: images.ruot,
  },
];

export const products: Product[] = [
  {
    name: "Mâm ô tô",
    description: "Mâm cho xe con và xe gia đình, có hàng mới và hàng cũ. Nhận mua lại, trao đổi mâm cũ.",
    conditions: ["moi", "cu"],
    href: "/mam-o-to/",
    image: images.mam,
  },
  {
    name: "Lốp xe con & bán tải mới",
    description: "Lốp mới nguyên tem và lốp còn gai, chọn theo đúng thông số in trên hông lốp xe bạn.",
    conditions: ["moi", "cu"],
    href: "/lop-o-to/",
    image: images.lopMoi,
  },
  {
    name: "Ruột ô tô",
    description: "Ruột (săm) nhiều cỡ cho xe dùng lốp có ruột, có hàng mới và hàng cũ.",
    conditions: ["moi", "cu"],
    href: "/ruot-o-to/",
    image: images.ruot,
  },
  {
    name: "Lốp ô tô đã qua sử dụng",
    description: "Lốp cũ được kiểm tra gai, hông lốp và vết vá trước khi bán – phù hợp làm lốp dự phòng.",
    conditions: ["cu"],
    href: "/lop-o-to/",
    image: images.lop,
  },
];

export const processSteps: ProcessStep[] = [
  {
    title: "Gọi hoặc nhắn Zalo",
    description: "Gọi 0914 146 300 hoặc nhắn Zalo. Cho biết loại xe và tình trạng lốp (thủng, xẹp, nổ, rách hông...).",
  },
  {
    title: "Gửi vị trí",
    description: "Gửi định vị qua Zalo hoặc mô tả mốc km trên QL14. Anh Bảy báo trước thời gian dự kiến và chi phí.",
  },
  {
    title: "Anh Bảy tới tận nơi",
    description: "Trong lúc chờ: bật đèn khẩn cấp, đặt biển cảnh báo phía sau xe và đứng vào lề an toàn.",
  },
  {
    title: "Vá, thay lốp & kiểm tra",
    description: "Vá hoặc thay lốp, bơm đúng áp suất, kiểm tra lại các lốp còn lại rồi bạn mới tiếp tục hành trình.",
  },
];

export const gallery: SiteImage[] = [
  images.hero,
  images.tiem,
  images.lopMoi,
  images.lop,
  images.mam,
  images.vaLop,
  images.ruot,
];

export const homeFaqs: FaqItem[] = [
  {
    question: "Anh Bảy có đến tận nơi khi xe bị thủng lốp trên QL14 không?",
    answer:
      "Có. Đây là dịch vụ vá lốp lưu động: bạn gọi 0914 146 300 hoặc gửi vị trí qua Zalo, Anh Bảy sẽ xác nhận quãng đường, thời gian dự kiến và chi phí trước khi xuất phát.",
  },
  {
    question: "Phạm vi vá lốp lưu động đến đâu?",
    answer:
      "Tiệm ở KM 19, QL14, xã Cuôr Đăng. Phạm vi phục vụ tùy khoảng cách và thời điểm bạn gọi, vì vậy hãy gọi trực tiếp để Anh Bảy xác nhận có tới được hay không.",
  },
  {
    question: "Vá lốp, thay lốp giá bao nhiêu?",
    answer:
      "Chi phí phụ thuộc loại lốp, tình trạng vết thủng và quãng đường di chuyển. Anh Bảy báo giá trước qua điện thoại, bạn đồng ý rồi mới làm.",
  },
  {
    question: "Tiệm có thu mua, trao đổi mâm lốp cũ không?",
    answer:
      "Có. Tiệm mua bán và trao đổi mâm, lốp, ruột ô tô cả mới và cũ. Bạn có thể chụp ảnh mâm/lốp kèm thông số gửi qua Zalo để được tư vấn trước.",
  },
  {
    question: "Lốp bị thủng nào thì vá được, lốp nào phải thay?",
    answer:
      "Thông thường vết đinh nhỏ ở mặt gai có thể vá được. Lốp rách hông, phồng hông hoặc vết cắt lớn thường không nên vá mà nên thay. Anh Bảy sẽ kiểm tra thực tế rồi tư vấn cho bạn.",
  },
  {
    question: "Giờ làm việc của tiệm thế nào?",
    answer: siteConfig.hours.display
      ? `Tiệm làm việc: ${siteConfig.hours.display}. Trường hợp cần vá lốp gấp ngoài giờ, bạn cứ gọi 0914 146 300 để hỏi.`
      : "Giờ làm việc đang được cập nhật trên website. Để chắc chắn, bạn vui lòng gọi 0914 146 300 trước khi ghé tiệm.",
  },
];

/* ---------------------------------- Trang con ---------------------------------- */

export const pages = {
  vaLop: {
    path: "/va-lop-luu-dong/",
    metaTitle: "Vá lốp lưu động Đắk Lắk – cứu hộ lốp QL14",
    metaDescription:
      "Xe thủng lốp trên QL14 hay quanh Cuôr Đăng? Gọi Anh Bảy 0914 146 300 – vá lốp ô tô lưu động tận nơi, thay lốp dự phòng, bơm và kiểm tra áp suất.",
    breadcrumb: "Vá lốp lưu động",
    eyebrow: "Cứu hộ lốp QL14",
    h1: "Vá lốp lưu động Đắk Lắk – có mặt khi bạn kẹt giữa đường",
    intro:
      "Thủng lốp giữa đoạn đường vắng trên QL14 là chuyện không ai muốn. Thay vì cố chạy tiếp làm hỏng lốp và mâm, hãy dừng xe an toàn và gọi Anh Bảy. Tiệm ở KM 19, xã Cuôr Đăng, nhận vá lốp ô tô lưu động cho xe con và xe gia đình.",
    image: images.vaLop,
    sections: [
      {
        heading: "Khi nào nên gọi vá lốp lưu động?",
        paragraphs: [
          "Bạn nên gọi ngay khi thấy xe bị lệch lái, có tiếng lạch phạch ở bánh, đèn cảnh báo áp suất lốp bật sáng hoặc nhìn thấy lốp xẹp rõ. Chạy tiếp khi lốp đã xẹp dễ làm rách hông lốp và móp mâm, lúc đó chi phí sẽ cao hơn nhiều so với một lần vá.",
        ],
        bullets: [
          "Lốp xẹp do dính đinh, vật nhọn",
          "Lốp non hơi, xì chậm qua đêm",
          "Cần thay lốp dự phòng nhưng không có đồ nghề hoặc không tháo được ốc",
          "Lốp nổ, rách cần thay lốp khác để về tới tiệm",
        ],
      },
      {
        heading: "Chuẩn bị gì khi gọi Anh Bảy?",
        paragraphs: [
          "Vài thông tin dưới đây giúp Anh Bảy mang đúng đồ nghề và báo giá sát hơn ngay từ cuộc gọi đầu tiên:",
        ],
        bullets: [
          "Vị trí: gửi định vị qua Zalo, hoặc mốc km, tên thôn, cây xăng gần nhất",
          "Loại xe và cỡ lốp (dãy số in trên hông lốp, ví dụ 185/65R15)",
          "Ảnh chụp vết thủng hoặc chỗ hư hỏng nếu có thể",
          "Xe có lốp dự phòng hay không",
        ],
      },
      {
        heading: "An toàn trong lúc chờ",
        paragraphs: [
          "Đưa xe vào sát lề phải, bật đèn khẩn cấp và đặt biển cảnh báo phía sau xe ở khoảng cách đủ xa để xe phía sau kịp nhìn thấy. Mọi người nên ra khỏi xe và đứng trong lề, tránh đứng giữa xe và làn đường. Ban đêm, hãy giữ điện thoại có pin để Anh Bảy gọi lại khi tới gần.",
        ],
      },
    ],
    faqs: [
      {
        question: "Ban đêm có gọi vá lốp lưu động được không?",
        answer:
          "Bạn cứ gọi 0914 146 300. Anh Bảy sẽ cho biết có thể tới được hay không tùy thời điểm và quãng đường.",
      },
      {
        question: "Lốp không ruột (không săm) có vá tại chỗ được không?",
        answer:
          "Phần lớn vết thủng nhỏ ở mặt gai của lốp không ruột có thể vá tại chỗ. Nếu lốp rách hông hoặc vết thủng quá lớn, Anh Bảy sẽ tư vấn thay lốp.",
      },
      {
        question: "Tôi không biết mình đang ở đâu thì gửi vị trí thế nào?",
        answer:
          "Mở Zalo, vào khung chat với số 0914 146 300, bấm dấu + rồi chọn Vị trí để gửi định vị hiện tại. Hoặc đọc tên cột km, cây xăng, quán xá gần nhất.",
      },
    ],
  },

  mam: {
    path: "/mam-o-to/",
    metaTitle: "Mâm ô tô mới và cũ Đắk Lắk – mua bán, trao đổi",
    metaDescription:
      "Mua bán, trao đổi mâm ô tô mới và cũ tại KM 19 QL14, Cuôr Đăng, Đắk Lắk. Gửi thông số hoặc ảnh mâm qua Zalo 0914 146 300 để Anh Bảy tư vấn.",
    breadcrumb: "Mâm ô tô",
    eyebrow: "Mâm mới & mâm cũ",
    h1: "Mâm ô tô mới và cũ tại Cuôr Đăng, Đắk Lắk",
    intro:
      "Mâm bị cong, nứt sau một cú sập ổ gà, hay bạn muốn đổi bộ mâm khác cho xe? Anh Bảy mua bán và trao đổi mâm ô tô cả mới lẫn đã qua sử dụng. Mang mâm cũ tới tiệm hoặc gửi ảnh qua Zalo để được tư vấn trước.",
    image: images.mam,
    sections: [
      {
        heading: "Những thông số cần biết khi tìm mâm",
        paragraphs: [
          "Mâm lắp được lên xe không chỉ cần đúng đường kính. Nếu có thể, bạn hãy gửi kèm các thông tin sau (thường in ở mặt trong mâm hoặc trong sổ tay xe):",
        ],
        bullets: [
          "Đường kính và bề rộng mâm, ví dụ 15x6J",
          "PCD – số lỗ ốc và khoảng cách lỗ, ví dụ 4x100 hoặc 5x114.3",
          "Offset (ET) – độ lệch tâm của mâm",
          "Đường kính lỗ tâm (CB)",
        ],
      },
      {
        heading: "Trao đổi mâm cũ",
        paragraphs: [
          "Mâm cũ của bạn vẫn có giá trị. Anh Bảy xem tình trạng thực tế (cong, nứt, trầy, đã hàn hay chưa) rồi báo giá thu lại hoặc giá bù khi đổi sang mâm khác. Mọi thỏa thuận được nói rõ trước khi đổi.",
        ],
      },
      {
        heading: "Kiểm tra trước khi giao",
        paragraphs: [
          "Với mâm đã qua sử dụng, Anh Bảy kiểm tra độ đảo, vết nứt và ren lỗ ốc. Khi lắp, lốp được ra vào đúng kỹ thuật để không làm trầy mép mâm.",
        ],
      },
    ],
    faqs: [
      {
        question: "Mâm của xe khác có lắp sang xe tôi được không?",
        answer:
          "Chỉ lắp được khi trùng PCD, lỗ tâm phù hợp và offset nằm trong giới hạn cho phép. Gửi thông số hai xe để Anh Bảy kiểm tra giúp.",
      },
      {
        question: "Mâm bị cong có sửa được không?",
        answer:
          "Tùy mức độ cong và vị trí. Bạn mang mâm tới tiệm hoặc gửi ảnh để Anh Bảy xem và tư vấn nên sửa, đổi hay thay mâm khác.",
      },
      {
        question: "Mâm cũ có giá thế nào?",
        answer:
          "Giá mâm cũ phụ thuộc cỡ mâm, kiểu dáng và tình trạng. Vui lòng gọi hoặc nhắn Zalo để được báo giá cụ thể.",
      },
    ],
  },

  lop: {
    path: "/lop-o-to/",
    metaTitle: "Lốp ô tô, lốp xe con mới và cũ – Cuôr Đăng, Đắk Lắk",
    metaDescription:
      "Lốp xe con mới và lốp cũ còn gai tại KM 19 QL14, Cuôr Đăng. Thay lốp, ra vào lốp, mua bán trao đổi lốp ô tô. Hỏi giá Anh Bảy: 0914 146 300.",
    breadcrumb: "Lốp ô tô",
    eyebrow: "Lốp mới & lốp cũ",
    h1: "Lốp ô tô và lốp xe con mới, cũ ở Cuôr Đăng",
    intro:
      "Từ lốp mới cho người muốn yên tâm chạy đường dài đến lốp cũ còn gai làm lốp dự phòng tiết kiệm – tiệm Anh Bảy có cả hai. Bạn chỉ cần đọc dãy số trên hông lốp, gọi hoặc nhắn Zalo để kiểm tra hàng.",
    image: images.lop,
    sections: [
      {
        heading: "Đọc thông số lốp trong 30 giây",
        paragraphs: [
          "Trên hông lốp có một dãy như 185/65R15 88H. Đây là cách đọc:",
        ],
        bullets: [
          "185 – bề rộng mặt lốp (mm)",
          "65 – tỉ lệ chiều cao hông lốp so với bề rộng (%)",
          "R15 – lốp bố tròn, lắp mâm 15 inch",
          "88H – chỉ số tải và chỉ số tốc độ",
        ],
      },
      {
        heading: "Chọn lốp cũ thế nào cho an toàn?",
        paragraphs: [
          "Lốp cũ là lựa chọn hợp lý khi cần lốp dự phòng hoặc thay tạm. Khi chọn, cần chú ý những điểm sau – Anh Bảy cũng sẽ kiểm tra cùng bạn:",
        ],
        bullets: [
          "Gai lốp còn đủ sâu, mòn đều",
          "Hông lốp không nứt chân chim, không phồng",
          "Không có vết vá lớn hoặc vá gần hông",
          "Năm sản xuất (4 số cuối mã DOT trên hông lốp)",
        ],
      },
      {
        heading: "Thay lốp tại tiệm hoặc tại chỗ",
        paragraphs: [
          "Tại tiệm, lốp được tháo lắp và bơm đúng áp suất khuyến nghị của xe. Nếu bạn đang kẹt giữa đường, hãy xem dịch vụ vá lốp lưu động để Anh Bảy mang lốp tới tận nơi.",
        ],
      },
    ],
    faqs: [
      {
        question: "Có cần thay cả cặp lốp không?",
        answer:
          "Nên thay theo cặp trên cùng một trục để xe bám đường đều. Nếu chỉ thay một lốp, nên chọn lốp cùng cỡ và độ mòn gần giống lốp còn lại.",
      },
      {
        question: "Tôi có thể đổi lốp cũ lấy lốp khác không?",
        answer:
          "Có. Tiệm nhận trao đổi lốp. Anh Bảy xem tình trạng lốp của bạn rồi báo phần bù chênh lệch trước khi đổi.",
      },
      {
        question: "Tiệm có những cỡ lốp nào?",
        answer:
          "Hàng thay đổi theo thời điểm, đặc biệt là lốp cũ. Bạn gọi hoặc nhắn Zalo kèm thông số lốp để Anh Bảy kiểm tra hàng có sẵn.",
      },
    ],
  },

  ruot: {
    path: "/ruot-o-to/",
    metaTitle: "Ruột (săm) ô tô mới và cũ – Mâm Lốp Anh Bảy Đắk Lắk",
    metaDescription:
      "Bán ruột (săm) ô tô mới và cũ, thay ruột tại tiệm KM 19 QL14 Cuôr Đăng hoặc tại chỗ. Gọi 0914 146 300 để hỏi cỡ ruột còn hàng.",
    breadcrumb: "Ruột ô tô",
    eyebrow: "Ruột (săm) ô tô",
    h1: "Ruột ô tô mới và cũ – thay ruột nhanh gọn",
    intro:
      "Nhiều xe tải nhẹ, xe bán tải đời cũ và xe chạy đường rẫy vẫn dùng lốp có ruột. Khi ruột bị thủng nhiều lần hoặc mục, thay ruột mới là cách xử lý gọn và tiết kiệm. Tiệm Anh Bảy có ruột ô tô mới và cũ, nhận thay tại tiệm hoặc tại chỗ.",
    image: images.ruot,
    sections: [
      {
        heading: "Khi nào nên thay ruột thay vì vá?",
        paragraphs: [
          "Một vết thủng nhỏ trên ruột thường vá được. Nhưng bạn nên thay ruột mới trong các trường hợp sau:",
        ],
        bullets: [
          "Ruột đã có nhiều miếng vá",
          "Ruột bị rách dài, rách gần chân van",
          "Cao su ruột mục, nứt sau thời gian dài sử dụng",
          "Lốp bị chạy xẹp làm ruột bị cán nát",
        ],
      },
      {
        heading: "Chọn đúng cỡ ruột",
        paragraphs: [
          "Cỡ ruột phải khớp với cỡ lốp. Bạn chỉ cần đọc dãy thông số trên hông lốp (ví dụ 7.00-16 hoặc 195R15) và gửi cho Anh Bảy. Loại van (van thẳng hay van cong) cũng nên được kiểm tra để lắp vừa mâm.",
        ],
      },
      {
        heading: "Kiểm tra lốp khi thay ruột",
        paragraphs: [
          "Mỗi lần thay ruột, Anh Bảy kiểm tra mặt trong lốp xem còn đinh, dằm hay vết rách không – nguyên nhân phổ biến khiến ruột mới bị thủng lại ngay sau khi thay.",
        ],
      },
    ],
    faqs: [
      {
        question: "Lốp không ruột có lắp ruột vào được không?",
        answer:
          "Trong một số trường hợp có thể lắp ruột vào lốp không ruột để chạy tạm, nhưng cần đúng cỡ và tùy tình trạng lốp. Anh Bảy sẽ kiểm tra và tư vấn cụ thể.",
      },
      {
        question: "Ruột cũ có bền không?",
        answer:
          "Ruột cũ được kiểm tra kín hơi trước khi bán, phù hợp để thay tạm hoặc làm dự phòng. Nếu xe chạy thường xuyên, nên cân nhắc ruột mới.",
      },
    ],
  },

  lienHe: {
    path: "/lien-he/",
    metaTitle: "Liên hệ Anh Bảy – vá lốp, mâm lốp ô tô Cuôr Đăng",
    metaDescription:
      "Gọi 0914 146 300, nhắn Zalo hoặc chỉ đường tới tiệm Mâm Lốp Ô Tô Anh Bảy tại KM 19, QL14, xã Cuôr Đăng, Đắk Lắk.",
    breadcrumb: "Liên hệ",
    eyebrow: "Liên hệ",
    h1: "Liên hệ Mâm Lốp Ô Tô Anh Bảy",
    intro:
      "Cần vá lốp gấp, hỏi mâm, lốp, ruột còn hàng hay muốn ghé tiệm? Chọn cách liên hệ thuận tiện nhất bên dưới. Gọi điện là cách nhanh nhất khi bạn đang kẹt giữa đường.",
    image: images.hero,
    sections: [],
    faqs: [],
  },
} satisfies Record<string, PageContent>;
