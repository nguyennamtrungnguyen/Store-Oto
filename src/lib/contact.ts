import { siteConfig } from "@/data/siteConfig";

export type ContactKey = "call" | "sms" | "zalo" | "facebook" | "directions";

export interface ContactAction {
  key: ContactKey;
  label: string;
  /** Nhãn ngắn cho thanh nút dưới đáy điện thoại */
  shortLabel: string;
  description: string;
  href: string;
  external: boolean;
}

/** Danh sách các kênh liên hệ nhanh. Facebook tự ẩn khi chưa điền link. */
export function getContactActions(): ContactAction[] {
  const { links, phone } = siteConfig;
  const actions: ContactAction[] = [
    {
      key: "call",
      label: "Gọi ngay",
      shortLabel: "Gọi",
      description: phone.display,
      href: links.call,
      external: false,
    },
    {
      key: "zalo",
      label: "Nhắn Zalo",
      shortLabel: "Zalo",
      description: "Gửi vị trí, ảnh lốp",
      href: links.zalo,
      external: true,
    },
    {
      key: "sms",
      label: "Nhắn tin SMS",
      shortLabel: "SMS",
      description: "Khi sóng yếu",
      href: links.sms,
      external: false,
    },
    {
      key: "facebook",
      label: "Facebook",
      shortLabel: "Facebook",
      description: "Trang của tiệm",
      href: links.facebook,
      external: true,
    },
    {
      key: "directions",
      label: "Chỉ đường",
      shortLabel: "Chỉ đường",
      description: "Google Maps",
      href: links.directions,
      external: true,
    },
  ];
  return actions.filter((a) => a.href.length > 0);
}
