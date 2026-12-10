import type { PortfolioDictionary } from './types';

export const vi: PortfolioDictionary = {
  nav: {
    brandName: 'TẠ KHẮC KHOAN',
    intro: 'Giới Thiệu',
    skills: 'Kỹ Năng',
    projects: 'Dự Án',
    experience: 'Kinh Nghiệm',
    copyEmailBtn: 'Chép Email',
    emailCopied: 'Đã sao chép!',
    copyFailed: 'Lỗi sao chép',
    commandBtnLabel: 'Mở Bảng Lệnh',
    openMenuLabel: 'Mở menu điều hướng',
    closeMenuLabel: 'Đóng menu điều hướng',
    toggleLanguageAria: 'Chuyển đổi ngôn ngữ giữa Tiếng Anh và Tiếng Việt',
    toggleThemeAria: 'Chuyển giao diện Sáng / Tối',
  },
  hero: {
    statusBadge: 'TP.HCM · Mở cơ hội Kỹ sư Phần mềm (Full-Stack, Applied AI & Game)',
    name: 'Tạ Khắc Khoan',
    role: 'Kỹ Sư Phần Mềm Full-Stack & Applied AI',
    summary:
      'Kỹ sư phần mềm tập trung vào giao diện web mượt, hệ thống full-stack ổn định và các luồng Applied AI thực tế. Có kinh nghiệm với React, TypeScript, .NET/Spring Boot, RAG/Hybrid Search và kiểm thử tự động.',
    copyEmailBtn: 'takhackhoan@gmail.com',
    emailCopied: 'Đã sao chép!',
    copyFailed: 'Lỗi sao chép',
    githubBtn: 'GitHub',
    profileName: 'Tạ Khắc Khoan',
    profileRole: 'Kỹ Sư Phần Mềm Full-Stack & Applied AI',
    location: 'TP. Hồ Chí Minh, Việt Nam (UTC+7)',
    avatarAlt: 'Chân dung Tạ Khắc Khoan, Kỹ sư Phần mềm Full-Stack & Applied AI',
  },
  skills: {
    eyebrow: 'Công nghệ sử dụng',
    title: 'Năng Lực Kỹ Thuật',
    categories: [
      {
        id: 'frontend',
        title: 'Frontend & UI',
        description:
          'Xây dựng giao diện React, Next.js và React Native đáp ứng đa thiết bị với TypeScript và Tailwind CSS.',
        tags: [
          'HTML5',
          'CSS3',
          'JavaScript (ES6+)',
          'TypeScript',
          'React',
          'Next.js',
          'React Native',
          'Tailwind CSS',
          'Ant Design',
          'Vue 3 (Cơ bản)',
          'Giao diện đa thiết bị',
        ],
      },
      {
        id: 'backend',
        title: 'Backend & AI',
        description:
          'Phát triển RESTful APIs bằng Spring Boot và .NET 8 / ABP Framework, tích hợp Applied AI (RAG, Hybrid Search, Evals).',
        tags: [
          'Java (Spring Boot)',
          'C# (.NET 8 / ASP.NET Core)',
          'ABP Framework',
          'RESTful APIs',
          'Gemini APIs',
          'Hybrid Search',
          'RAG',
          'Prompt Defense',
          'AI Evals',
        ],
      },
      {
        id: 'testing',
        title: 'Kiểm Thử & Chất Lượng',
        description:
          'Đảm bảo chất lượng phát hành qua Playwright E2E, 500+ xUnit tests, Postman và phân tích lỗi gốc.',
        tags: [
          'Playwright',
          'xUnit (500+ test tự động)',
          'Postman',
          'Axios',
          'Phân tích nguyên nhân gốc',
          'Kiểm thử hồi quy & khám phá',
        ],
      },
      {
        id: 'devops',
        title: 'Cơ Sở Dữ Liệu & Quy Trình',
        description:
          'Thiết kế lược đồ quan hệ, đóng gói Docker, review PR trên GitHub và quản lý sprint qua Taiga.',
        tags: [
          'SQL Server',
          'PostgreSQL',
          'Firebase',
          'Docker',
          'Git/GitHub (Review PR)',
          'Taiga',
          'Tài liệu kỹ thuật & BA',
        ],
      },
      {
        id: 'game',
        title: 'Game & Tạo Mẫu (Unity)',
        description:
          'Xây dựng gameplay Unity 2D tách lớp thuần C#, object pooling zero-GC, build WebGL và kiểm thử tự động NUnit.',
        tags: [
          'Unity 6 / 2D',
          'C#',
          'URP 2D',
          'WebGL',
          'Phaser 3',
          'NUnit',
          'AI Coding Agents',
        ],
      },
    ],
  },
  projects: {
    eyebrow: 'Dự án tiêu biểu',
    title: 'Dự Án Tiêu Biểu',
    subtitle:
      'Các prototype game Unity 2D, hệ thống Web/Applied AI công khai và dự án doanh nghiệp bảo mật NDA.',
    tabs: {
      all: 'Tất Cả',
      game: 'Game / Unity',
      public: 'Công Khai',
      enterprise: 'Doanh Nghiệp (NDA)',
    },
    gameHeader: {
      badge: 'Game / Unity · WebGL Chơi Thử & Prototype',
      subtitle: 'Kiến trúc gameplay C# tách lớp, tối ưu zero-GC cho mobile và đồng bộ server-authoritative.',
    },
    publicHeader: {
      badge: 'Công Khai · FPT Software Hướng Dẫn & Đánh Giá',
      subtitle: 'Được hướng dẫn và đánh giá nghiệm thu bởi kỹ sư FPT Software Academy.',
    },
    enterpriseHeader: {
      badge: 'Dự Án Doanh Nghiệp · Bảo Mật NDA',
      subtitle: 'Dự án thương mại tập trung vào kiến trúc hệ thống và kết quả đo lường được.',
    },
    solutionLabel: 'Kiến Trúc & Triển Khai',
    keyMetricsLabel: 'Chỉ số nổi bật',
    gameItems: [
      {
        id: 'neon-sling',
        code: 'GAME 01',
        statusBadge: 'Công Khai · Chơi Thử WebGL',
        contextBadge: 'Unity 6 · Mobile 9:16',
        title: 'Neon Sling — Game Bắn Arcade 2D Hybrid-Casual',
        tags: [
          'Unity 6',
          'C#',
          'URP 2D',
          'WebGL',
          'Object Pooling',
          'NUnit',
          'AI-Assisted Workflow',
        ],
        description:
          'Game arcade 2D hybrid-casual xây dựng với lõi thuần C#, object pooling zero-GC, vòng lặp nâng cấp meta và kiểm duyệt tự động trước khi build.',
        highlights: [
          {
            title: 'Lõi Thuần C# & Kiến Trúc FSM:',
            detail:
              'Tách lớp assembly 1 chiều (Game.Core với noEngineReferences: true ← Game.Runtime ← Game.Editor), vận hành FSM 3 trạng thái (Aiming → Flying → ResultUpgrade) và cân bằng dữ liệu bằng ScriptableObject.',
          },
          {
            title: 'Chuyển Động Zero-GC & Trải Nghiệm Mobile 9:16:',
            detail:
              'Prewarm UnityEngine.Pool.ObjectPool<T> cho toàn bộ vật cản/vật phẩm runtime, tùy chỉnh vật lý Box2D Ground Settle, SafeAreaFitter, hiệu ứng vệt skin động và âm thanh SFX sinh tự động mượt trên WebGL mobile.',
          },
          {
            title: 'Vòng Lặp Meta & Quảng Cáo Hybrid-Casual:',
            detail:
              'Xây dựng 4 nhánh nâng cấp tăng trưởng theo hàm mũ (Power, Bounce, Boost, Income), cửa hàng 8 skin (Balls & Slings) và mô phỏng luồng IAdsService / IAnalyticsService (x2 xu lượt chơi & mở khóa skin qua ads).',
          },
          {
            title: 'Quy Trình AI-Assisted & Tự Kiểm Chứng:',
            detail:
              'Chuẩn hóa kiến trúc qua AGENTS.md + CODEMAP.md cùng bộ Editor Tools (ScenePatcher, tạo UI/asset tự động), kết hợp kiểm thử NUnit EditMode/PlayMode và Pre-Build Validator tự động.',
          },
        ],
        metrics: [
          { value: 'FSM 3 Trạng Thái', label: 'Lõi Thuần C#' },
          { value: 'Zero-GC', label: 'Prewarmed Pools' },
          { value: 'WebGL', label: 'Bản Chơi Thử 9:16' },
        ],
        playUrl: 'https://khackhoan123.itch.io/neonsling',
        playLabel: 'Chơi Thử Prototype',
        repoUrl: 'https://github.com/khackhoan123/NeonSling',
        repoLabel: 'Xem Repository',
        diagram: {
          title: 'Sơ Đồ Kiến Trúc & Core Loop',
          subtitle: 'Assembly C# 1 chiều, FSM 3 trạng thái, Zero-GC ObjectPool & QA Gate',
          imageSrc: '/diagrams/neon-sling-architecture.svg',
          imageAlt:
            'Sơ đồ kiến trúc và vòng lặp cốt lõi Unity 6 của Neon Sling gồm Game.Core thuần C#, Game.Runtime zero-GC và Game.Editor QA',
        },
      },
      {
        id: 'casual-rpg-prototype',
        code: 'GAME 02',
        statusBadge: 'Riêng Tư · Đang Phát Triển',
        contextBadge: 'Unity 2D + Backend .NET 8',
        isPrivate: true,
        title: '2D Casual RPG Prototype',
        tags: ['Unity 2D', 'C#', '.NET 8', 'SignalR', 'PostgreSQL', 'AI-Assisted Workflow'],
        description:
          'Prototype RPG 2D kết hợp cơ chế gameplay mượt trên Unity 2D với hệ thống kinh tế xác thực phía server bằng .NET 8 và SignalR.',
        highlights: [
          {
            title: 'Hệ Thống Gameplay Cốt Lõi:',
            detail:
              'Triển khai Finite State Machine (FSM) dạng module và cơ chế điều khiển nhấn-giữ-thả phản hồi nhanh trên Unity 2D & C#.',
          },
          {
            title: 'Kinh Tế Xác Thực Phía Server:',
            detail:
              'Thiết kế đồng bộ client-server thời gian thực với .NET 8, SignalR và PostgreSQL để kiểm chứng tiến trình và chống gian lận phía client.',
          },
          {
            title: 'Kiểm Chứng & Lặp Nhanh:',
            detail:
              'Tăng tốc dựng prototype bằng quy trình AI coding kết hợp 15 unit test tự động bao phủ các trường hợp biên của trạng thái và kinh tế game.',
          },
        ],
        metrics: [
          { value: 'Unity 2D', label: 'FSM Module' },
          { value: 'SignalR', label: 'Đồng Bộ Server' },
          { value: '15 Tests', label: 'State & Economy' },
        ],
        privateNote: 'Repository riêng tư · Chi tiết gameplay được bảo mật',
      },
    ],
    publicItems: [
      {
        id: 'cosmate',
        code: 'PUBLIC 01',
        evaluationBadge: 'Đạt Đánh Giá Fresher',
        contextBadge: 'FPT Software Hướng Dẫn',
        title: 'CosMate — Nền Tảng Thuê Trang Phục Cosplay Tích Hợp AI',
        tags: [
          'Java 21',
          'Spring Boot 3',
          'React 19 / React Native',
          'Gemini API',
          'Hybrid Search',
          'RAG',
          'Evals',
          'STOMP WebSocket',
          'Spring Retry',
          'SQL Server 2022',
          'Docker',
        ],
        description:
          'Nền tảng thuê trang phục đa vai trò với 248 RESTful APIs (47 Controllers, 52 Entities), Hybrid Search, RAG có kiểm soát và kiểm chứng 27/27 AI Evals.',
        highlights: [
          {
            title: 'Multi-Tier AI Routing & Resilience:',
            detail:
              'Tách luồng @Async indexing, định tuyến AiModelRouter (Gemini 3.8 Flash suy luận / 3.5 Flash Lite tốc độ cao), @Retryable (3x exponential backoff), @Recover dự phòng và SQL fallbackSearch tất định.',
          },
          {
            title: 'Cross-Domain Dual-Vector Hybrid Search:',
            detail:
              'Tìm kiếm Cosine Similarity trên RAM theo tỷ lệ 70% ảnh / 30% text (ngưỡng > 0.5, giới hạn top-30) kết hợp trích xuất đặc trưng VLM khớp ảnh anime 2D với trang phục thật.',
          },
          {
            title: 'Code-Enforced 50/50 Controlled RAG & HITL:',
            detail:
              'Tổng hợp quy tắc hàng tuần qua @Scheduled ghi vào PENDING_DYNAMIC_POSE_RULES chờ Admin duyệt approve/reject chống Data Poisoning, kèm khóa trần điểm 50/50 bằng Java (clampedWcs + clampedCommunity).',
          },
          {
            title: 'AI Defense in Depth & Atomic Billing:',
            detail:
              'Cách ly input người dùng bằng thẻ XML <untrusted_user_data> (PromptGuardrailUtil), ép đầu ra cấu trúc qua Gemini responseSchema và trừ token bằng câu lệnh SQL UPDATE nguyên tử chống race condition (deductTokensSafe).',
          },
          {
            title: 'Quantitative Verification:',
            detail:
              '26 bài test JUnit 5 offline (đạt 100%) kết hợp bộ 27 ca kiểm thử AI Evals thực tế (evals/eval_report.md) đạt 10/10 chặn Prompt Injection EN/VI, 8/8 tuân thủ JSON Schema và 9/9 độ chính xác Moderation.',
          },
        ],
        metrics: [
          { value: '248 APIs', label: '47 Controllers · 52 Entities' },
          { value: '27/27 Evals', label: '100% Injection, Schema & Mod' },
          { value: '8 RBAC Roles', label: '26 JUnit Tests · Đạt FSoft' },
        ],
        repoUrl: 'https://github.com/khackhoan123/cosmate',
        repoLabel: 'Xem Repository',
        mediaSlots: [
          {
            title: 'Sơ Đồ Kiến Trúc',
            subtitle: 'Luồng hệ thống & pipeline Spring Async + Gemini AI',
            imageSrc: '/diagrams/cosmate-ai-architecture.svg',
            imageAlt: 'Sơ đồ kiến trúc hệ thống AI ứng dụng CosMate gồm 3 vùng bảo mật, 9 thành phần và 12 luồng dữ liệu',
          },
        ],
      },
      {
        id: 'cinemanage',
        code: 'PUBLIC 02',
        evaluationBadge: 'Đạt Đánh Giá Thực Tập',
        contextBadge: 'FPT Software Hướng Dẫn',
        title: 'CineManage System — Hệ Sinh Thái Đặt Vé Xem Phim Thời Gian Thực',
        tags: ['.NET Core Web API', 'React', 'TypeScript', 'SignalR', 'VNPAY', 'JWT'],
        description:
          'Hệ thống đặt vé với 50+ RESTful APIs, khóa ghế thời gian thực SignalR và thanh toán VNPAY.',
        highlights: [
          {
            title: 'SignalR Realtime:',
            detail: 'Khóa ghế dưới 100ms, ngăn chặn triệt để đặt trùng ghế.',
          },
          {
            title: '50+ RESTful APIs:',
            detail: 'Xây dựng API .NET Core với Repository & Unit of Work.',
          },
          {
            title: 'Tích hợp VNPAY:',
            detail: 'Xử lý thanh toán, hoàn tiền tự động và xác thực Webhook IPN.',
          },
          {
            title: 'Quản trị cụm rạp:',
            detail: 'Quản lý lịch chiếu theo phòng, loại ghế và giá vé linh hoạt.',
          },
        ],
        metrics: [
          { value: '50+ APIs', label: '.NET Core Web API' },
          { value: '< 100ms', label: 'SignalR Realtime' },
          { value: 'Đạt', label: 'Đánh giá Thực tập' },
        ],
        repoUrl: 'https://github.com/khackhoan123/cinema-management-system',
        repoLabel: 'Xem Repository',
      },
    ],
    enterpriseItems: [
      {
        id: 'pickcourt',
        code: 'DỰ ÁN THỰC TẾ 01',
        ndaBadge: 'Doanh Nghiệp · NDA',
        domainBadge: 'Đặt Sân Thể Thao',
        title: 'PickCourt Platform — Nền Tảng Đặt Sân & Vận Hành Đa Chi Nhánh',
        tags: ['.NET 8', 'ABP Framework', 'Next.js', 'React Native', 'xUnit', 'GitHub (Review PR)', 'Taiga'],
        problemLabel: 'Bài Toán Nghiệp Vụ',
        problem:
          'Cần hệ thống đặt sân đa chi nhánh xử lý xung đột lịch, giá và hủy lịch không lỗi hồi quy.',
        roleLabel: 'Vai Trò Của Tôi',
        role: 'Phát triển tính năng vận hành thực tế trên .NET 8, Next.js và React Native cùng 500+ bài test tự động và review PR / Taiga hằng ngày.',
        solutionLabel: 'Giải Pháp Kỹ Thuật',
        solution:
          'Triển khai dịch vụ .NET 8 & ABP DDD, luồng giao diện Next.js & React Native và bộ test tự động xung đột lịch.',
        impactLabel: 'Kết Quả Đo Lường',
        impact:
          '500+ bài test tự động (xUnit & kiểm thử giao diện) phát hiện sớm các tình huống biên và ổn định phát hành.',
        metrics: [
          { value: '500+', label: 'Bài Test Tự Động' },
          { value: 'PR + Taiga', label: 'Quy trình QA hằng ngày' },
          { value: 'NDA', label: 'Dự án Doanh nghiệp' },
        ],
      },
      {
        id: 'freshlink-wms',
        code: 'DỰ ÁN THỰC TẾ 02',
        ndaBadge: 'Doanh Nghiệp · NDA',
        domainBadge: 'Kho Lạnh & Mini-WMS',
        title: 'FreshLink Mini-WMS — Quản Lý Tồn Kho & Điều Phối Đơn Hàng',
        tags: ['Team Lead & BA', '.NET 8', 'ABP Framework', 'Luồng Nghiệp Vụ', 'Tiêu Chí Nghiệm Thu'],
        problemLabel: 'Bài Toán Nghiệp Vụ',
        problem:
          'Quy trình kho thiếu luồng nhập/xuất chuẩn hóa và kịch bản kiểm thử rõ ràng.',
        roleLabel: 'Vai Trò Của Tôi',
        role: 'Team Leader & BA chuyển hóa nghiệp vụ thành luồng quy trình, kịch bản kiểm thử và tiêu chí nghiệm thu.',
        solutionLabel: 'Giải Pháp Kỹ Thuật',
        solution:
          'Thiết kế ERD và kiến trúc ABP DDD cho bài toán theo dõi tồn kho theo lô (Lot/Batch Inventory Tracking) cùng quy trình phân quyền theo vai trò (Role-Based Workflows).',
        impactLabel: 'Kết Quả Đo Lường',
        impact:
          'Đồng bộ team 5 thành viên ngay từ đầu, loại bỏ sai lệch nghiệp vụ và việc làm lại.',
        metrics: [
          { value: '5 Thành Viên', label: 'Team Dẫn Dắt' },
          { value: 'BA + QA', label: 'Luồng & Tiêu Chí' },
          { value: 'NDA', label: 'Dự án Doanh nghiệp' },
        ],
      },
    ],
  },
  experience: {
    eyebrow: 'Kinh nghiệm & Học vấn',
    title: 'Kinh Nghiệm & Học Vấn',
    subtitle: 'Thực tập doanh nghiệp, kiểm thử tự động, dẫn dắt đội ngũ và nền tảng học thuật.',
    milestones: [
      {
        period: '09/2026 – 12/2026',
        title: 'Thực tập sinh Kỹ thuật Phần mềm',
        organization: 'LAZTAR (PickCourt Platform & FreshLink Mini-WMS)',
        description:
          'Vận hành theo quy trình Agile Scrum: phát triển PickCourt (.NET 8, Next.js, React Native) với 500+ bài test xUnit/giao diện, review PR qua Taiga và dẫn dắt team 5 người FreshLink Mini-WMS với vai trò BA.',
      },
      {
        period: '12/2024 – 04/2025 & 01/2026 – 07/2026',
        title: 'Học viên / Thực tập sinh Kỹ thuật Phần mềm',
        organization: 'FPT Software Academy',
        description:
          'Vận hành theo Agile Scrum: xây dựng giao diện React/TypeScript và API Spring Boot / ASP.NET Core với đầy đủ trạng thái tải, xác thực dữ liệu và xử lý lỗi.',
      },
      {
        period: '2022 – 2026',
        title: 'Cử nhân Kỹ thuật Phần mềm',
        organization: 'Đại học FPT — Định hướng Korean BrSE',
        description:
          'Hoàn thành chương trình Kỹ thuật Phần mềm về giải thuật, OOP, design patterns và chuyên ngành Korean BrSE.',
        honors: [
          {
            medal: 'gold',
            text: 'Bebras Tư duy Thuật toán — High Distinction',
          },
          {
            medal: 'silver',
            text: 'Giải Nhì HSG Toán cấp Quận',
          },
          {
            medal: 'bronze',
            text: 'Giải Ba HSG Toán cấp Thành phố',
          },
        ],
      },
    ],
    languages: {
      title: 'Năng Lực Ngôn Ngữ',
      description: 'Giao tiếp kỹ thuật rõ ràng bằng tiếng Anh và tiếng Hàn trung cấp.',
      items: [
        {
          name: 'Tiếng Anh (English)',
          badge: 'Thành thạo trong môi trường làm việc',
          description: 'Viết tài liệu kỹ thuật rõ ràng, đọc hiểu RFC/API và review PR.',
        },
        {
          name: 'Tiếng Hàn (Korean)',
          badge: 'TOPIK cấp 3 (Trung cấp)',
          description: 'Giao tiếp trung cấp, đọc hiểu tài liệu SRS và nền tảng Korean BrSE.',
        },
      ],
      readyBanner:
        'Sẵn sàng cho vị trí Full-Stack, Applied AI & Game (Unity) tại TP.HCM (UTC+7) & từ xa.',
    },
  },
  footer: {
    eyebrow: 'Liên hệ',
    title: 'Kết Nối & Trao Đổi',
    subtitle: 'Sẵn sàng trao đổi về cơ hội Full-Stack, Applied AI & Game Engineering.',
    copyEmailBtn: 'takhackhoan@gmail.com',
    sendEmailBtn: 'Gửi Email',
    emailLabel: 'EMAIL',
    emailHint: 'Bấm để sao chép',
    emailCopiedHint: 'Đã sao chép vào bộ nhớ tạm',
    phoneLabel: 'ĐIỆN THOẠI // ZALO',
    phoneHint: 'Bấm để sao chép',
    phoneCopiedHint: 'Đã sao chép số',
    locationLabel: 'KHU VỰC LÀM VIỆC',
    locationValue: 'TP. Hồ Chí Minh, Việt Nam (UTC+7)',
    locationSub: 'Trực tiếp, kết hợp hoặc từ xa',
    githubLabel: 'GITHUB',
    githubSub: 'Kho mã nguồn',
    copyright: '© 2026 Tạ Khắc Khoan. Xây dựng với Next.js, TypeScript và Tailwind CSS.',
    backToTop: 'Về đầu trang',
  },
  commandPalette: {
    title: 'Bảng Lệnh Nhanh',
    placeholder: 'Nhập lệnh hoặc tìm kiếm...',
    emptyState: 'Không tìm thấy lệnh phù hợp.',
    closeLabel: 'Đóng bảng lệnh',
    groups: {
      navigation: 'Điều Hướng',
      projects: 'Lọc Dự Án',
      actions: 'Thao Tác',
    },
    actions: {
      goAbout: 'Giới Thiệu',
      goSkills: 'Kỹ Năng',
      goProjects: 'Dự Án',
      goExperience: 'Kinh Nghiệm & Học Vấn',
      filterAll: 'Tất Cả Dự Án',
      filterGame: 'Dự Án Game / Unity',
      filterPublic: 'Dự Án Công Khai (FSoft)',
      filterEnterprise: 'Dự Án Doanh Nghiệp (NDA)',
      toggleLanguage: 'Đổi Ngôn Ngữ',
      toggleTheme: 'Đổi Giao Diện Sáng / Tối',
      copyEmail: 'Sao Chép Email',
    },
  },
};
