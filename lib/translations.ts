export type Lang = "vi" | "en";

export const t = {
  vi: {
    meta: {
      title: "AICoachTools — Bộ công cụ AI tự động hóa cho Content Creator",
      description:
        "Bộ công cụ AI giúp content creator Việt Nam tối ưu workflow: tự động export CapCut, tạo metadata SEO YouTube, quản lý affiliate và nhiều hơn nữa.",
    },
    nav: {
      features: "AutoCapCut",
      tools: "Công cụ",
      pricing: "Bảng giá",
      faq: "FAQ",
      download: "Tải AutoCapCut",
    },
    hero: {
      badge: "AI Tools · Content Creator · MMO",
      title1: "Tự động hóa workflow",
      title2: "cho Content Creator Việt Nam",
      desc: "AICoachTools cung cấp bộ công cụ AI giúp bạn tối ưu từng khâu trong quy trình sản xuất nội dung: export video hàng loạt, tạo metadata SEO, quản lý affiliate — tất cả trên một nền tảng.",
      ctaDownload: "Khám phá công cụ",
      ctaPricing: "Xem bảng giá",
      note: "2 công cụ đang hoạt động · Thêm tool sắp ra mắt · Dùng thử miễn phí",
      stats: [
        { value: "2", label: "Công cụ live" },
        { value: "100+", label: "Content creator dùng" },
        { value: "0₫", label: "Dùng thử miễn phí" },
      ],
    },
    features: {
      label: "AutoCapCut · Tính năng",
      title: "Tự động export hàng loạt từ CapCut",
      subtitle: "Thay vì click export từng project một — AutoCapCut xử lý cả batch trong khi bạn làm việc khác.",
      items: [
        { icon: "⚡", title: "Batch export không giới hạn", desc: "Chọn danh sách project, nhấn Start — tool tự xử lý từng cái một đến khi xong." },
        { icon: "🎯", title: "Tự nhận diện trạng thái CapCut", desc: "Phát hiện khi nào CapCut đang ở trang Home, đang render, hay gặp lỗi để xử lý đúng." },
        { icon: "🔄", title: "Đồng bộ timeline tự động", desc: "Tự đồng bộ video/audio, điều chỉnh thời lượng ảnh, và căn subtitle theo đúng timing." },
        { icon: "🛡️", title: "Tự phục hồi khi lỗi", desc: "Nếu CapCut crash hoặc không phản hồi, tool tự khởi động lại và tiếp tục từ project đang dở." },
        { icon: "🔔", title: "Thông báo khi hoàn thành", desc: "Nhận Windows notification sau mỗi project hoặc khi toàn bộ batch xong." },
        { icon: "📌", title: "Chạy nền, không chiếm màn hình", desc: "Thu nhỏ xuống System Tray, tiếp tục làm việc khác trong khi tool export ngầm." },
      ],
    },
    howItWorks: {
      label: "Cách dùng",
      title: "Dùng thế nào?",
      steps: [
        { title: "Cài đặt & mở app", desc: "Tải file .exe, cài đặt và mở AutoCapCut lên." },
        { title: "Chọn thư mục project", desc: "Trỏ đến thư mục chứa các project CapCut của bạn." },
        { title: "Chọn project cần export", desc: "Tick chọn một hoặc nhiều project từ danh sách." },
        { title: "Nhấn Start và chờ", desc: "Tool tự động mở CapCut, export từng project và thông báo khi xong." },
      ],
    },
    toolsHub: {
      label: "Hệ sinh thái",
      title: "Bộ công cụ dành cho Content Creator",
      subtitle: "Mỗi tool giải quyết một vấn đề cụ thể — dùng riêng lẻ hoặc kết hợp để tối ưu workflow.",
      available: "Có sẵn",
      autocapcutDesc: "Tự động export hàng loạt project CapCut Desktop. Không cần API, không cần plugin.",
      viewDetail: "Xem chi tiết",
      comingSoonLabel: "Sắp ra mắt",
      autoMetaLabel: "Mới",
      autoMetaDesc: "Tự động tạo title, description, tags chuẩn SEO cho YouTube bằng AI. Tiết kiệm 30 phút/video.",
      autoMetaCta: "Dùng miễn phí",
      autoSrtDesc: "Dịch file phụ đề .SRT/.VTT sang tiếng Việt và 6 ngôn ngữ khác bằng AI. Tự nhiên, giữ đúng timestamp.",
      autoSrtCta: "Dùng miễn phí",
      comingSoon: [
        { icon: "📊", title: "AutoAffiliate", desc: "Quản lý toàn bộ affiliate links Shopee/Lazada, theo dõi click và doanh thu theo từng video." },
      ],
    },
    pricing: {
      label: "Bảng giá",
      title: "Đơn giản, minh bạch",
      subtitle: "Dùng thử miễn phí, nâng cấp khi cần.",
      sixMonth: "Gói 6 tháng:",
      sixMonthSave: "— tiết kiệm 17% so với monthly.",
      plans: [
        {
          title: "Miễn phí", price: "0₫", period: "",
          features: ["Tối đa 3 project/batch", "Tất cả tính năng cơ bản", "Cập nhật miễn phí"],
          cta: "Tải xuống", highlight: false,
        },
        {
          title: "Pro Monthly", price: "249,000₫", period: "/tháng",
          features: ["Không giới hạn project", "Sync timeline nâng cao", "Ưu tiên hỗ trợ", "Cập nhật miễn phí"],
          cta: "Mua ngay", highlight: false,
        },
        {
          title: "Pro 6 Tháng", price: "1,199,000₫", period: " / 6 tháng",
          features: ["Không giới hạn project", "Sync timeline nâng cao", "Ưu tiên hỗ trợ", "Cập nhật miễn phí", "Tiết kiệm 17%"],
          cta: "Mua ngay", highlight: true, badge: "Phổ biến nhất",
        },
        {
          title: "Pro Lifetime", price: "2,499,000₫", period: " một lần",
          features: ["Không giới hạn project", "Tất cả tính năng Pro", "Cập nhật vĩnh viễn", "Không phí tháng"],
          cta: "Mua vĩnh viễn", highlight: false, badge: "Tiết kiệm nhất",
        },
      ],
    },
    faq: {
      title: "Câu hỏi thường gặp",
      items: [
        { q: "AutoCapCut hoạt động như thế nào?", a: "Tool điều khiển CapCut Desktop thông qua mouse/keyboard simulation và Windows API — giống như một người dùng thực nhưng nhanh hơn và không mắc lỗi. Không cần CapCut cung cấp API hay plugin." },
        { q: "Có cần để màn hình mở không?", a: "Cần trong quá trình export vì tool cần tương tác trực tiếp với CapCut. Tuy nhiên bạn có thể thu nhỏ về System Tray và dùng máy tính bình thường — chỉ cần không đóng CapCut." },
        { q: "Tool có hỗ trợ tất cả phiên bản CapCut không?", a: "Hỗ trợ CapCut Desktop từ phiên bản 4.x trở lên trên Windows 10/11. Nếu CapCut cập nhật giao diện, chúng tôi sẽ cập nhật tool theo." },
        { q: "Nếu CapCut crash giữa chừng thì sao?", a: "Tool tự động phát hiện khi CapCut không phản hồi, thử khởi động lại và tiếp tục từ project đang dở. Nếu không khôi phục được, sẽ bỏ qua project đó và chuyển sang cái tiếp theo." },
        { q: "License dùng được trên mấy máy?", a: "Mỗi license kích hoạt được trên 1 máy. Nếu đổi máy, deactivate trước rồi activate trên máy mới." },
        { q: "Có hoàn tiền không?", a: "Có — hoàn tiền 100% trong vòng 7 ngày nếu tool không hoạt động đúng trên máy của bạn. Liên hệ qua email để được hỗ trợ." },
      ],
    },
    footer: {
      tagline: "Bộ công cụ tự động hóa dành cho content creator Việt Nam.",
      contact: "Liên hệ",
      privacy: "Chính sách",
      rights: "Tất cả quyền được bảo lưu.",
    },
  },

  en: {
    meta: {
      title: "AICoachTools — AI Automation Tools for Content Creators",
      description:
        "AI tools to optimize your content workflow: batch export CapCut, generate YouTube SEO metadata, manage affiliates, and more.",
    },
    nav: {
      features: "AutoCapCut",
      tools: "Tools",
      pricing: "Pricing",
      faq: "FAQ",
      download: "Download AutoCapCut",
    },
    hero: {
      badge: "AI Tools · Content Creator · MMO",
      title1: "Automate your workflow",
      title2: "for Content Creators",
      desc: "AICoachTools provides AI tools to optimize every stage of your content production: batch video export, YouTube SEO metadata generation, affiliate management — all on one platform.",
      ctaDownload: "Explore tools",
      ctaPricing: "View pricing",
      note: "2 tools live · More coming soon · Free to try",
      stats: [
        { value: "2", label: "Tools live" },
        { value: "100+", label: "Content creators" },
        { value: "Free", label: "To try" },
      ],
    },
    features: {
      label: "AutoCapCut · Features",
      title: "Batch export from CapCut automatically",
      subtitle: "Instead of clicking export on each project — AutoCapCut handles the entire batch while you do other work.",
      items: [
        { icon: "⚡", title: "Unlimited batch export", desc: "Select a list of projects, hit Start — the tool processes each one until done." },
        { icon: "🎯", title: "Auto-detect CapCut state", desc: "Detects when CapCut is on the Home screen, rendering, or has an error, and handles each case correctly." },
        { icon: "🔄", title: "Auto timeline sync", desc: "Syncs video/audio, adjusts image durations, and aligns subtitles to the correct timing." },
        { icon: "🛡️", title: "Auto-recovery on errors", desc: "If CapCut crashes or stops responding, the tool restarts it and continues from the interrupted project." },
        { icon: "🔔", title: "Done notifications", desc: "Receive Windows notifications after each project or when the entire batch is complete." },
        { icon: "📌", title: "Runs in background", desc: "Minimize to the System Tray and keep working while the tool exports in the background." },
      ],
    },
    howItWorks: {
      label: "How it works",
      title: "How does it work?",
      steps: [
        { title: "Install & open the app", desc: "Download the .exe file, install it, and open AutoCapCut." },
        { title: "Select your project folder", desc: "Point to the folder containing your CapCut projects." },
        { title: "Choose projects to export", desc: "Check one or more projects from the list." },
        { title: "Hit Start and wait", desc: "The tool automatically opens CapCut, exports each project, and notifies you when done." },
      ],
    },
    toolsHub: {
      label: "Ecosystem",
      title: "Tools for Content Creators",
      subtitle: "Each tool solves a specific problem — use individually or combine to optimize your workflow.",
      available: "Available",
      autocapcutDesc: "Batch export CapCut Desktop projects automatically. No API, no plugin needed.",
      viewDetail: "View details",
      comingSoonLabel: "Coming soon",
      autoMetaLabel: "New",
      autoMetaDesc: "Auto-generate SEO-optimized titles, descriptions, and tags for YouTube with AI. Save 30 minutes per video.",
      autoMetaCta: "Try for free",
      autoSrtDesc: "Translate .SRT/.VTT subtitle files to Vietnamese and 6 other languages with AI. Natural, timestamp-perfect.",
      autoSrtCta: "Try for free",
      comingSoon: [
        { icon: "📊", title: "AutoAffiliate", desc: "Manage all Shopee/Lazada affiliate links, track clicks and revenue per video." },
      ],
    },
    pricing: {
      label: "Pricing",
      title: "Simple & transparent",
      subtitle: "Try for free, upgrade when you need it.",
      sixMonth: "6-month plan:",
      sixMonthSave: "— save 17% vs monthly.",
      plans: [
        {
          title: "Free", price: "0₫", period: "",
          features: ["Up to 3 projects/batch", "All core features", "Free updates"],
          cta: "Download", highlight: false,
        },
        {
          title: "Pro Monthly", price: "249,000₫", period: "/mo",
          features: ["Unlimited projects", "Advanced timeline sync", "Priority support", "Free updates"],
          cta: "Buy now", highlight: false,
        },
        {
          title: "Pro 6 Months", price: "1,199,000₫", period: " / 6 months",
          features: ["Unlimited projects", "Advanced timeline sync", "Priority support", "Free updates", "Save 17%"],
          cta: "Buy now", highlight: true, badge: "Most popular",
        },
        {
          title: "Pro Lifetime", price: "2,499,000₫", period: " one-time",
          features: ["Unlimited projects", "All Pro features", "Lifetime updates", "No monthly fee"],
          cta: "Buy lifetime", highlight: false, badge: "Best value",
        },
      ],
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        { q: "How does AutoCapCut work?", a: "The tool controls CapCut Desktop via mouse/keyboard simulation and Windows API — like a real user but faster and error-free. No CapCut API or plugin needed." },
        { q: "Do I need to keep the screen on?", a: "Yes, during export the tool needs direct interaction with CapCut. However, you can minimize it to the System Tray and use your computer normally — just don't close CapCut." },
        { q: "Does it support all versions of CapCut?", a: "Supports CapCut Desktop version 4.x and above on Windows 10/11. If CapCut updates its UI, we'll update the tool accordingly." },
        { q: "What if CapCut crashes mid-batch?", a: "The tool automatically detects when CapCut is unresponsive, tries to restart it, and continues from the interrupted project. If recovery fails, it skips that project and moves to the next." },
        { q: "How many machines can I use my license on?", a: "Each license can be activated on 1 machine. To switch machines, deactivate first, then activate on the new machine." },
        { q: "Is there a refund policy?", a: "Yes — 100% refund within 7 days if the tool doesn't work correctly on your machine. Contact us via email for support." },
      ],
    },
    footer: {
      tagline: "Automation tools for content creators.",
      contact: "Contact",
      privacy: "Privacy",
      rights: "All rights reserved.",
    },
  },
};

export type Translations = typeof t.vi;
