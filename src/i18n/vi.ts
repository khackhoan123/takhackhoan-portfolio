import type { PortfolioDictionary } from './types';

export const vi: PortfolioDictionary = {
  nav: {
    brandName: 'TẠ KHẮC KHOAN',
    intro: 'Giới Thiệu',
    skills: 'Kỹ Năng',
    projects: 'Dự Án',
    experience: 'Học Vấn & KN',
    cvPdf: 'CV (PDF)',
    toggleLanguageAria: 'Chuyển đổi ngôn ngữ giữa Tiếng Anh và Tiếng Việt',
  },
  hero: {
    statusBadge: 'OPEN TO WORK • FULL-STACK / BRSE (TP.HCM)',
    name: 'TẠ KHẮC KHOAN',
    role: 'Full-Stack Software Engineer & Korean Bridge System Engineer (BrSE)',
    summary:
      'Kỹ sư Kỹ thuật phần mềm tốt nghiệp Đại học FPT với kinh nghiệm phát triển Backend (.NET 8 / Spring Boot), Web (React / Next.js), Mobile (React Native), hơn 500+ xUnit automated tests và tích hợp AI đa phương thức.',
    downloadCvBtn: 'Xem & Tải CV',
    githubBtn: 'GitHub',
    emailBtn: 'Email',
    emailCopied: 'Đã chép!',
    profileName: 'Tạ Khắc Khoan',
    profileRole: 'Software Engineer / BrSE',
    location: 'TP. Thủ Đức, TP.HCM',
    avatarAlt: 'Tạ Khắc Khoan — Kỹ sư phần mềm Full-Stack & Korean BrSE',
  },
  skills: {
    eyebrow: 'Năng lực công nghệ & Chuyên môn',
    title: 'Technical Arsenal',
    subtitle:
      'Kiến trúc phân tầng từ lõi Backend .NET/Java, kiểm thử tự động đến React/React Native và AI đa phương thức.',
    categories: [
      {
        id: 'backend',
        title: 'Backend & Arch',
        subtitle: 'Enterprise Core',
        description:
          'Thiết kế Clean Architecture & DDD với .NET 8 / ABP Framework và Spring Boot, xử lý bất đồng bộ, bảo mật RBAC và hơn 500+ xUnit automated tests.',
        tags: [
          '.NET 8',
          'ABP Framework',
          'xUnit',
          'Java 21',
          'Spring Boot 3',
          'Spring Security',
          'RESTful APIs',
        ],
      },
      {
        id: 'frontend',
        title: 'Modern Frontend',
        subtitle: 'Web & Mobile',
        description:
          'Xây dựng giao diện React, Next.js và React Native hiệu năng cao với TypeScript, UI Dark Glassmorphism và WebGL/Three.js.',
        tags: [
          'React',
          'React Native',
          'TypeScript',
          'Next.js',
          'Tailwind CSS',
          'SignalR',
          'Three.js / OGL',
        ],
      },
      {
        id: 'ai',
        title: 'AI & Integrations',
        subtitle: 'Multimodal & Vectors',
        description:
          'Tích hợp Google Gemini Multimodal API cho thị giác máy tính và gợi ý thông minh, In-memory Vector Search và Cosine Similarity.',
        tags: [
          'Gemini Multimodal API',
          'Vector Embeddings',
          'In-memory Vector Search',
          'Cosine Similarity',
        ],
      },
      {
        id: 'devops',
        title: 'DevOps & Database',
        subtitle: 'Deploy & Modeling',
        description:
          'Thiết kế ERD & Domain Modeling, tối ưu truy vấn cơ sở dữ liệu quan hệ, đóng gói Docker đa dịch vụ và triển khai Linux VPS.',
        tags: ['SQL Server', 'PostgreSQL', 'MySQL', 'Docker', 'VPS Deploy', 'Linux'],
      },
    ],
  },
  projects: {
    eyebrow: 'Minh chứng thực tế & Doanh nghiệp',
    title: 'Featured Projects',
    subtitle:
      'Phân tách rõ ràng giữa các dự án Public được FPT Software đánh giá và các Case Study doanh nghiệp bảo mật NDA.',
    tabs: {
      all: 'Tất Cả Dự Án',
      public: 'Public · FPT Đánh Giá',
      enterprise: 'Enterprise · NDA',
    },
    publicHeader: {
      badge: 'Public · FPT Software Mentored & Evaluated',
      title: 'Dự Án Public & Được Đánh Giá Chuyên Môn',
      subtitle: 'Được hướng dẫn và đánh giá nghiệm thu bởi đội ngũ kỹ sư FPT Software Academy.',
    },
    enterpriseHeader: {
      badge: 'Enterprise Case Studies · Private · NDA',
      title: 'Case Study Doanh Nghiệp Thực Tế (NDA)',
      subtitle: 'Các dự án thương mại bảo mật NDA — tập trung vào kiến trúc, domain modeling và tác động đo lường được.',
    },
    solutionLabel: 'Mô Tả & Kiến Trúc Giải Pháp:',
    keyMetricsLabel: 'Chỉ số nổi bật',
    publicItems: [
      {
        id: 'cosmate',
        code: 'PUBLIC 01',
        evaluationBadge: 'Passed Fresher Evaluation',
        contextBadge: 'FPT Software Mentored',
        title: 'CosMate — Nền Tảng Thuê Trang Phục Cosplay Tích Hợp AI',
        tags: [
          'Java 21',
          'Spring Boot 3',
          'React',
          'Gemini Multimodal API',
          'Cosine Similarity',
          'Spring Async',
          'Docker',
        ],
        description:
          'Nền tảng thuê trang phục cosplay đa người dùng hỗ trợ 3 phân quyền và 80+ RESTful APIs. Tích hợp AI chấm điểm dáng và đề xuất thông minh qua Gemini Multimodal API và In-memory Vector Search (Cosine Similarity). Tối ưu tiến trình AI bằng Spring Async và đóng gói Docker.',
        highlights: [
          {
            title: '80+ RESTful APIs:',
            detail: 'Bảo mật RBAC đa cấp độ với Spring Security & JWT Token.',
          },
          {
            title: 'Gemini Multimodal API:',
            detail: 'Phân tích hình ảnh và chấm điểm độ khớp dáng cosplay.',
          },
          {
            title: 'In-Memory Vector Search:',
            detail: 'Trích xuất embeddings và xếp hạng tương đồng bằng Cosine Similarity.',
          },
          {
            title: 'Spring Async & Docker:',
            detail: 'Xử lý bất đồng bộ tác vụ AI và đóng gói triển khai bằng Docker.',
          },
        ],
        metrics: [
          { value: '80+ APIs', label: 'RESTful Endpoints', accent: 'amber' },
          { value: '3 Roles', label: 'RBAC Permissions', accent: 'light' },
          { value: 'Passed', label: 'Fresher Evaluation', accent: 'emerald' },
        ],
        repoUrl: 'https://github.com/khackhoan0103',
        repoLabel: 'Xem Repository',
        archivedNote: 'Live VPS đã lưu trữ sau đánh giá',
        mediaSlots: [
          {
            title: 'Sơ Đồ Kiến Trúc (Architecture Diagram)',
            subtitle: 'Vị trí đặt sơ đồ luồng hệ thống & Spring Async + Gemini AI',
          },
          {
            title: 'GIF Demo Tương Tác',
            subtitle: 'Vị trí đặt GIF demo chấm điểm dáng AI & Vector Search',
          },
        ],
      },
      {
        id: 'cinemanage',
        code: 'PUBLIC 02',
        evaluationBadge: 'Passed Internship Evaluation',
        contextBadge: 'FPT Software Mentored',
        title: 'CineManage System — Hệ Sinh Thái Đặt Vé Xem Phim Thời Gian Thực',
        tags: ['.NET Core Web API', 'React', 'TypeScript', 'SignalR', 'VNPAY', 'JWT'],
        description:
          'Hệ sinh thái đặt vé xem phim với 50+ RESTful APIs. Khóa ghế theo thời gian thực bằng SignalR Hubs ngăn chặn đặt trùng ghế, bảo mật JWT và tích hợp cổng thanh toán VNPAY.',
        highlights: [
          {
            title: 'SignalR Realtime:',
            detail: 'Khóa ghế dưới 100ms, loại bỏ hoàn toàn lỗi đặt trùng ghế (race condition).',
          },
          {
            title: '50+ RESTful APIs:',
            detail: 'Kiến trúc module hóa trên .NET Core Web API với Repository & Unit of Work.',
          },
          {
            title: 'Tích hợp VNPAY:',
            detail: 'Quy trình thanh toán an toàn, hoàn tiền tự động và xác thực Webhook IPN.',
          },
          {
            title: 'Quản trị cụm rạp:',
            detail: 'Quản lý lịch chiếu theo phòng, phân loại ghế VIP/Standard và giá vé linh hoạt.',
          },
        ],
        metrics: [
          { value: '50+ APIs', label: '.NET Core Web API', accent: 'amber' },
          { value: '< 100ms', label: 'SignalR Realtime', accent: 'light' },
          { value: 'Passed', label: 'Internship Evaluation', accent: 'emerald' },
        ],
        repoUrl: 'https://github.com/khackhoan0103',
        repoLabel: 'Xem Repository',
        archivedNote: 'Live VPS đã lưu trữ sau đánh giá',
      },
    ],
    enterpriseItems: [
      {
        id: 'pickcourt',
        code: 'CASE STUDY 01',
        ndaBadge: 'Enterprise · NDA',
        domainBadge: 'Đặt Sân Thể Thao & Mobile',
        title: 'PickCourt — Nền Tảng Đặt Sân & Vận Hành Đa Chi Nhánh',
        tags: ['.NET 8', 'ABP Framework', 'React Native', 'xUnit', 'PostgreSQL'],
        problemLabel: 'Bài Toán Nghiệp Vụ',
        problem:
          'Đơn vị vận hành sân cần hệ thống đặt sân đa chi nhánh xử lý các quy tắc phức tạp về khung giờ, bảng giá, hủy lịch và đặt định kỳ trên cả Web và Mobile mà không bị trùng lịch.',
        roleLabel: 'Vai Trò Của Tôi',
        role: 'Full-Stack Developer Intern, BA & Team Lead — dẫn dắt team 5 người, thiết kế domain model/acceptance criteria và trực tiếp phát triển lõi .NET 8 cùng các tính năng React Native.',
        solutionLabel: 'Giải Pháp Kỹ Thuật',
        solution:
          'Xây dựng các service DDD module hóa trên .NET 8 & ABP Framework với ràng buộc nghiệp vụ chặt chẽ, phát triển màn hình đặt sân React Native và bộ kiểm thử hồi quy tự động.',
        impactLabel: 'Kết Quả Đo Lường',
        impact:
          '500+ xUnit automated tests bao phủ các quy tắc đặt sân phức tạp, giảm thiểu lỗi hồi quy xuống mức tối đa và tăng tốc nghiệm thu từng sprint.',
        metrics: [
          { value: '500+', label: 'xUnit Automated Tests', accent: 'amber' },
          { value: '5 Người', label: 'Quy mô Team dẫn dắt', accent: 'light' },
          { value: 'NDA', label: 'Dự án Doanh nghiệp', accent: 'emerald' },
        ],
        diagramSlot: {
          title: 'Sơ Đồ Kiến Trúc Draw.io (Đã ẩn thông tin nhạy cảm)',
          subtitle: 'PickCourt DDD bounded contexts & luồng trạng thái đặt sân (NDA-safe)',
        },
      },
      {
        id: 'freshlink-wms',
        code: 'CASE STUDY 02',
        ndaBadge: 'Enterprise · NDA',
        domainBadge: 'Kho Lạnh & Mini-WMS',
        title: 'FreshLink Mini-WMS — Quản Lý Tồn Kho & Điều Phối Đơn Hàng',
        tags: ['.NET 8', 'ABP Framework', 'ERD & Domain Modeling', 'React Native', 'BA'],
        problemLabel: 'Bài Toán Nghiệp Vụ',
        problem:
          'Quy trình xử lý hàng tươi sống thiếu khả năng truy xuất lô hàng theo thời gian thực, theo dõi hạn sử dụng và chuẩn hóa thao tác nhập/xuất kho.',
        roleLabel: 'Vai Trò Của Tôi',
        role: 'Business Analyst, Domain Architect & Team Lead — chuyển hóa quy trình vận hành thành sơ đồ ERD, domain boundaries và acceptance criteria cho đội ngũ 5 kỹ sư.',
        solutionLabel: 'Giải Pháp Kỹ Thuật',
        solution:
          'Thiết kế lược đồ ERD chuẩn hóa và các thực thể ABP Framework cho biến động tồn kho theo lô, kết hợp luồng nhập/soạn hàng trên mobile và nhật ký kiểm toán phân quyền.',
        impactLabel: 'Kết Quả Đo Lường',
        impact:
          'Hoàn thiện bộ ERD, domain modeling và acceptance criteria rõ ràng ngay từ đầu, giúp team 5 người triển khai đồng bộ và loại bỏ việc làm lại do lệch nghiệp vụ.',
        metrics: [
          { value: 'ERD + DDD', label: 'Kiến trúc Domain', accent: 'amber' },
          { value: '5 Người', label: 'Đồng bộ Team', accent: 'light' },
          { value: 'NDA', label: 'Dự án Doanh nghiệp', accent: 'emerald' },
        ],
        diagramSlot: {
          title: 'Sơ Đồ Kiến Trúc Draw.io (Đã ẩn thông tin nhạy cảm)',
          subtitle: 'FreshLink Mini-WMS ERD & luồng trạng thái kho (NDA-safe)',
        },
      },
    ],
  },
  experience: {
    eyebrow: 'Hành trình học vấn & Kinh nghiệm',
    title: 'Experience & Education',
    subtitle:
      'Kinh nghiệm dẫn dắt đội ngũ, đào tạo Full-Stack doanh nghiệp và năng lực ngoại ngữ cầu nối Hàn - Anh.',
    milestones: [
      {
        period: '09/2026 – Hiện tại',
        title: 'Full-Stack Developer Intern, BA & Team Lead',
        organization: 'LAZTAR Co., Ltd.',
        description:
          'Dẫn dắt đội ngũ 5 thành viên phát triển hệ thống doanh nghiệp trên .NET 8 (ABP Framework) và React Native. Thiết kế ERD, domain modeling, acceptance criteria; trực tiếp phát triển API backend, tính năng mobile và viết hơn 500+ xUnit automated tests.',
        highlight: true,
      },
      {
        period: '01/2026 – 07/2026',
        title: 'Java Full-stack Fresher Training',
        organization: 'FPT Software Academy',
        description:
          'Chương trình đào tạo Fresher chuyên sâu về Java 21, Spring Boot 3, Spring Security, kiến trúc microservices và quy trình Agile/Scrum. Hoàn thành xuất sắc đánh giá với dự án CosMate.',
      },
      {
        period: '12/2024 – 04/2025',
        title: '.NET & React Internship',
        organization: 'FPT Software Academy',
        description:
          'Thực tập sinh kỹ thuật phần mềm, tham gia phát triển CineManage System với .NET Core Web API, React TypeScript, SignalR thời gian thực và tích hợp VNPAY. Đạt đánh giá tốt nghiệp thực tập.',
      },
      {
        period: '2022 – 2026',
        title: 'Cử nhân Kỹ thuật Phần mềm (Software Engineering)',
        organization: 'Đại học FPT — Định hướng Kỹ sư Cầu nối tiếng Hàn (BrSE)',
        description:
          'Tốt nghiệp cử nhân Kỹ thuật Phần mềm chính quy với nền tảng khoa học máy tính, cấu trúc dữ liệu & giải thuật, OOP, Design Patterns và chuyên ngành Korean BrSE.',
      },
    ],
    languages: {
      title: 'Năng Lực Ngôn Ngữ',
      description:
        'Nền tảng ngoại ngữ vững chắc sẵn sàng đáp ứng vai trò Kỹ sư cầu nối (BrSE) hoặc làm việc trong môi trường dự án công nghệ quốc tế.',
      items: [
        {
          name: 'Tiếng Hàn (Korean)',
          badge: 'TOPIK Level 3',
          badgeVariant: 'gold',
          description:
            'Khả năng giao tiếp trực tiếp, đọc hiểu tài liệu đặc tả yêu cầu phần mềm (SRS), dịch thuật tài liệu kỹ thuật và trao đổi nghiệp vụ với khách hàng Hàn Quốc.',
        },
        {
          name: 'Tiếng Anh (English)',
          badge: 'Upper-Intermediate (IELTS 6.0 Equiv.)',
          badgeVariant: 'neutral',
          description:
            'Nghiên cứu tài liệu công nghệ chuyên sâu, RFC, tài liệu API chuẩn hóa quốc tế, giao tiếp và viết báo cáo kỹ thuật trôi chảy.',
        },
      ],
      readyBanner:
        'Sẵn sàng tiếp nhận vị trí Full-stack Engineer hoặc Korean BrSE tại TP.HCM & Remote.',
    },
  },
  footer: {
    eyebrow: 'Kênh liên lạc trực tiếp',
    title: 'Sẵn Sàng Hợp Tác & Cống Hiến',
    subtitle:
      'Hãy kết nối với tôi để trao đổi về cơ hội nghề nghiệp, dự án phần mềm hoặc các vị trí Kỹ sư cầu nối công nghệ (BrSE).',
    downloadCvBtn: 'Xem & Tải CV',
    sendEmailBtn: 'Gửi Thư Điện Tử',
    emailLabel: 'EMAIL TRỰC TIẾP',
    emailHint: 'Bấm để sao chép',
    emailCopiedHint: 'Đã sao chép vào bộ nhớ tạm',
    phoneLabel: 'ĐIỆN THOẠI // ZALO',
    phoneHint: 'Bấm để sao chép',
    phoneCopiedHint: 'Đã sao chép số',
    locationLabel: 'KHU VỰC LÀM VIỆC',
    locationValue: 'TP. Thủ Đức, TP.HCM',
    locationSub: 'Việt Nam // On-site & Hybrid',
    githubLabel: 'GITHUB PROFILE',
    githubSub: 'Repositories & Mã nguồn',
    copyright:
      '© 2026 TẠ KHẮC KHOAN. Bản quyền cá nhân. Thiết kế theo tiêu chuẩn Dark Skeuomorphism & Glassmorphism.',
    backToTop: 'Về đầu trang',
  },
  cvModal: {
    title: 'Hồ Sơ Kỹ Sư — Tạ Khắc Khoan',
    downloadPdfBtn: 'Tải PDF chính thức (English CV)',
    printBtn: 'In hồ sơ (Print)',
    closeBtn: 'Đóng',
    headerName: 'TẠ KHẮC KHOAN',
    headerRole: 'Full-Stack Software Engineer & Korean Bridge System Engineer (BrSE)',
    headerLocation: 'TP. Thủ Đức, TP.HCM',
    summaryTitle: 'TÓM TẮT NĂNG LỰC',
    summaryText:
      'Kỹ sư Kỹ thuật phần mềm tốt nghiệp Đại học FPT và Full-Stack Developer / BA & Team Lead với kinh nghiệm thực chiến .NET 8 (ABP Framework), Java 21 (Spring Boot 3), React, Next.js, React Native, 500+ xUnit automated tests và AI đa phương thức. Năng lực tiếng Hàn (TOPIK 3) và tiếng Anh (Upper-Intermediate) sẵn sàng cho vị trí Full-Stack hoặc Korean BrSE.',
    skillsTitle: 'KỸ NĂNG CÔNG NGHỆ',
    skillsList: [
      {
        label: 'Backend:',
        value:
          '.NET 8, ABP Framework, xUnit, Java 21, Spring Boot 3, Spring Security, ASP.NET Core Web API, RESTful APIs.',
      },
      {
        label: 'Frontend & Mobile:',
        value: 'React, React Native, TypeScript, Next.js, Tailwind CSS, SignalR, Three.js / OGL.',
      },
      {
        label: 'AI & Algorithms:',
        value:
          'Google Gemini Multimodal API, In-memory Vector Search, Vector Embeddings, Cosine Similarity.',
      },
      {
        label: 'DevOps & DB:',
        value: 'SQL Server, PostgreSQL, MySQL, Docker, Linux VPS Deployment, Git, Firebase.',
      },
    ],
    projectsTitle: 'DỰ ÁN TIÊU BIỂU',
    projectsList: [
      {
        name: 'PickCourt & FreshLink Mini-WMS',
        stack: '.NET 8, ABP Framework, React Native, xUnit, ERD/DDD',
        badge: 'Enterprise · NDA (LAZTAR Co., Ltd.)',
        bullets: [
          'Dẫn dắt team 5 người; thiết kế ERD, domain modeling và acceptance criteria.',
          'Phát triển lõi .NET 8 / ABP Framework, tính năng React Native và 500+ xUnit automated tests.',
        ],
      },
      {
        name: 'CosMate',
        stack: 'Java 21, Spring Boot 3, React, Gemini Multimodal API, Cosine Similarity, Docker',
        badge: 'Passed Fresher Evaluation · FPT Software',
        bullets: [
          'Xây dựng 80+ RESTful APIs với phân quyền RBAC 3 cấp độ và Spring Async cho tác vụ AI.',
          'Tích hợp Gemini Multimodal API và In-memory Vector Search (Cosine Similarity); đóng gói Docker.',
        ],
      },
      {
        name: 'CineManage System',
        stack: '.NET Core Web API, React, TypeScript, SignalR, VNPAY',
        badge: 'Passed Internship Evaluation · FPT Software',
        bullets: [
          'Phát triển 50+ RESTful APIs với cơ chế khóa ghế thời gian thực SignalR ngăn chặn đặt trùng.',
          'Tích hợp cổng thanh toán VNPAY với xác thực Webhook IPN và hoàn tiền tự động.',
        ],
      },
    ],
    experienceTitle: 'KINH NGHIỆM & HỌC VẤN',
    experienceList: [
      {
        organization: 'LAZTAR Co., Ltd.',
        role: 'Full-Stack Developer Intern, BA & Team Lead (.NET 8, ABP, React Native, 500+ xUnit tests)',
        period: '09/2026 – Hiện tại',
      },
      {
        organization: 'FPT Software Academy',
        role: 'Java Full-stack Fresher Training',
        period: '01/2026 – 07/2026',
      },
      {
        organization: 'FPT Software Academy',
        role: '.NET & React Internship',
        period: '12/2024 – 04/2025',
      },
      {
        organization: 'Đại học FPT',
        role: 'Cử nhân Kỹ thuật Phần mềm — Định hướng Korean BrSE',
        period: '2022 – 2026',
      },
    ],
    languagesTitle: 'NĂNG LỰC NGOẠI NGỮ',
    languagesList: [
      {
        label: 'Tiếng Hàn (Korean):',
        detail:
          'TOPIK Level 3 — Giao tiếp, đọc hiểu tài liệu SRS và trao đổi kỹ thuật với đối tác Hàn Quốc.',
      },
      {
        label: 'Tiếng Anh (English):',
        detail:
          'Upper-Intermediate (IELTS 6.0 Equiv.) — Nghiên cứu tài liệu RFC/API, giao tiếp và viết báo cáo chuyên môn.',
      },
    ],
    footerNote: 'Hồ sơ kỹ sư Tạ Khắc Khoan • Bản cập nhật 2026',
    printBtnShort: 'In Hồ Sơ (Print)',
    downloadPdfShort: 'Tải PDF Chính Thức',
  },
};
