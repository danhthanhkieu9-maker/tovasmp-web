/**
 * =========================================================================
 * CẤU HÌNH TRUNG TÂM WEBSITE TOVASMP.NET
 * Chỉnh sửa nhanh toàn bộ thông tin máy chủ, liên kết và tính năng tại đây.
 * =========================================================================
 */

window.TOVA_CONFIG = {
  // 1. Thông tin máy chủ
  server: {
    name: "TovaSMP",
    brandTitle: "TOVASMP.NET",
    ip: "tovasmp.net",
    bedrockPort: "19132",
    versionLabel: "1.21+ (Java & Bedrock)",
    platformLabel: "Java & PE (Port 19132)",
    motdFallback: "Sinh Tồn Đa Người Chơi • Ổn Định 24/7",
    // Nguồn kiểm tra trạng thái & số người chơi trực tuyến theo thời gian thực
    realtimeApiUrl: "https://api.minetools.eu/ping/tovasmp.net",
    statusApiUrl: "https://api.mcsrvstat.us/3/tovasmp.net",
    bedrockApiUrl: "https://api.mcsrvstat.us/bedrock/3/tovasmp.net:19132",
    backupApiUrl: "https://mcapi.us/server/status?ip=tovasmp.net",
    // Tự động cập nhật số người chơi mỗi 20 giây (ms)
    refreshIntervalMs: 20000
  },

  // 2. Liên kết cộng đồng & Cửa hàng
  // Để trống "" nếu bạn tạm thời chưa sử dụng mạng xã hội đó (nút sẽ tự ẩn gọn gàng)
  links: {
    store: "https://store.tovasmp.net",          // Link Cửa hàng / Nạp thẻ
    discord: "https://discord.gg/tovasmp",       // Link mời Discord máy chủ
    // Điền Discord Server ID (Widget ID) để hiển thị tự động số thành viên đang online.
    // Bật tại Discord: Server Settings -> Widget -> Enable Server Widget -> Copy Server ID.
    // Để trống "" nếu chưa bật Widget.
    discordServerId: "",
    tiktok: "https://www.tiktok.com/@tovasmp.net",
    youtube: "https://youtube.com/@tovamc_vietnam?si=iSeDUoSuEclQM4fM"
  },

  // 3. Nội dung cụm duy nhất: TOVA SMP
  smpShowcase: {
    badge: "CỤM DUY NHẤT • SMP",
    title: "TOVA SMP",
    subtitle: "Sinh Tồn Đa Người Chơi",
    description:
      "Toàn bộ tài nguyên phần cứng và tâm huyết phát triển của TovaSMP được dồn trọn cho một cụm Sinh Tồn duy nhất — nơi mọi người chơi PC lẫn điện thoại cùng xây dựng, giao thương và chinh phục thử thách trong một cộng đồng gắn kết.",
    features: [
      {
        icon: "flame",
        title: "Sinh tồn thuần chất & tối ưu mượt mà",
        description:
          "Vận hành ổn định 20 TPS trên hạ tầng hiệu năng cao, đảm bảo trải nghiệm mượt mà không giật lag ngay cả khi đông người chơi."
      },
      {
        icon: "gavel",
        title: "Chợ Đấu Giá (/ah) & Đặt Hàng (/order)",
        description:
          "Hệ thống giao dịch tự do giữa người chơi với bộ lọc tìm kiếm nhanh, minh bạch và cơ chế kiểm duyệt chống gian lận, chống dupe."
      },
      {
        icon: "coins",
        title: "Hệ thống Kinh Tế, Shop & CoinShop",
        description:
          "Nền kinh tế được cân bằng kỹ lưỡng, lộ trình cày cuốc công bằng cho mọi người chơi cùng cửa hàng vật phẩm đa dạng."
      },
      {
        icon: "devices",
        title: "Hỗ trợ đa nền tảng Java & PE (Bedrock)",
        description:
          "Kết nối liền mạch giữa PC (Java Edition) và điện thoại, máy tính bảng (PE / Bedrock) trong cùng một thế giới sinh tồn."
      },
      {
        icon: "sparkles",
        title: "Menu tương tác trực quan & Sự kiện định kỳ",
        description:
          "Hệ thống GUI thân thiện giúp tân thủ làm quen chỉ sau vài phút, kết hợp chuỗi sự kiện cộng đồng sôi động hàng tuần."
      },
      {
        icon: "shield",
        title: "Hệ thống Anti-Cheat & Bảo vệ tài khoản",
        description:
          "Bảo vệ tài khoản an toàn tuyệt đối cùng lớp chống gian lận hiện đại, giữ vững môi trường sinh tồn và PvP công bằng."
      }
    ]
  },

  // 4. Nội quy máy chủ
  rules: [
    {
      code: "01",
      title: "Cấm Hack / Client gian lận",
      description:
        "Nghiêm cấm sử dụng mọi phần mềm thứ ba, Hack Client, X-Ray, Auto-Click/Macro PvP hoặc mod gây mất cân bằng trò chơi."
    },
    {
      code: "02",
      title: "Cấm Dupe / Lợi dụng lỗi (Bug)",
      description:
        "Tuyệt đối không nhân bản vật phẩm hoặc trục lợi từ lỗi máy chủ. Người chơi chủ động báo lỗi cho BQT sẽ nhận phần thưởng xứng đáng."
    },
    {
      code: "03",
      title: "Tôn trọng người chơi",
      description:
        "Giữ thái độ văn minh, không xúc phạm, phân biệt vùng miền, quấy rối hoặc gây rối cộng đồng trên kênh chat chung."
    },
    {
      code: "04",
      title: "Cấm quảng cáo & Spam",
      description:
        "Không gửi IP máy chủ khác, đường dẫn độc hại, lôi kéo người chơi hoặc spam tin nhắn làm loãng kênh chat chung."
    }
  ],

  // 5. Câu hỏi thường gặp (FAQ)
  faqs: [
    {
      question: "Chơi TovaSMP có bắt buộc dùng tài khoản Minecraft bản quyền không?",
      answer:
        "Không bắt buộc. TovaSMP hỗ trợ cả tài khoản Minecraft bản quyền lẫn tài khoản thường (Crack). Khi vào máy chủ lần đầu, bạn chỉ cần gõ lệnh <code>/register &lt;mật_khẩu&gt; &lt;nhập_lại&gt;</code> và dùng <code>/login &lt;mật_khẩu&gt;</code> cho những lần đăng nhập sau."
    },
    {
      question: "Điện thoại (PE/Bedrock) có chơi chung được với bạn bè dùng PC (Java) không?",
      answer:
        "Hoàn toàn được! Cả hai nền tảng cùng tham gia vào chung thế giới <strong>TovaSMP</strong>. Người chơi PC dùng địa chỉ <code>tovasmp.net</code>, còn người chơi điện thoại nhập IP <code>tovasmp.net</code> kèm Port <code>19132</code> hoặc bấm nút mở nhanh ở mục Hướng dẫn."
    },
    {
      question: "Những lệnh cơ bản người chơi mới nên biết trên TovaSMP là gì?",
      answer:
        "Bạn có thể sử dụng <code>/menu</code> để mở bảng tính năng tổng hợp, <code>/rtp</code> để dịch chuyển ngẫu nhiên ra vùng sinh tồn, <code>/sethome</code> &amp; <code>/home</code> để lưu vị trí nhà, <code>/ah</code> để mở Chợ Đấu Giá, <code>/order</code> để đặt mua vật phẩm và <code>/shop</code> để giao dịch nhanh."
    },
    {
      question: "TovaSMP có hệ thống Claim bảo vệ đất không? Làm sao giữ an toàn tài sản?",
      answer:
        "TovaSMP vận hành theo lối chơi <strong>SMP Eco sinh tồn không Claim</strong> để giữ trọn sự kịch tính và tự do. Hãy dùng <code>/rtp</code> đi thật xa để dựng căn cứ bí mật, cất vật phẩm quý trong <strong>Ender Chest</strong>, không chia sẻ tọa độ cho người lạ và đặt mật khẩu mạnh để bảo vệ tài khoản."
    },
    {
      question: "Khi gặp sự cố, quên mật khẩu hoặc muốn tố cáo vi phạm thì liên hệ ở đâu?",
      answer:
        'Hãy tham gia <a href="https://discord.gg/tovasmp" data-bind-href="discord" target="_blank" rel="noopener noreferrer">Discord chính thức của TovaSMP</a> và mở Ticket tại kênh Hỗ Trợ. Đội ngũ Quản Trị Viên sẽ kiểm tra log và xử lý nhanh chóng, minh bạch nhất cho bạn.'
    }
  ]
};
