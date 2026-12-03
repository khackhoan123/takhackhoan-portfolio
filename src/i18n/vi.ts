import type { PortfolioDictionary } from './types';

export const vi: PortfolioDictionary = {
  nav: {
    brandName: 'TẠ KHẮC KHOAN',
    intro: 'Giới Thiệu',
    skills: 'Kỹ Năng',
    projects: 'Dự Án',
    experience: 'Kinh Nghiệm',
    cvPdf: 'CV (PDF)',
    cvPdfFallbackTooltip: 'Tải CV (Bản tiếng Anh)',
    toggleLanguageAria: 'Chuyển đổi ngôn ngữ giữa Tiếng Anh và Tiếng Việt',
  },
  hero: {
    statusBadge: 'OPEN TO WORK • FULL-STACK / FRONTEND ENGINEER (TP.HCM)',
    name: 'TẠ KHẮC KHOAN',
    role: 'Full-Stack & Frontend Software Engineer',
    summary:
      'Cử nhân Kỹ thuật Phần mềm (Đại học FPT) chuyên sâu về Phát triển Frontend (TypeScript, React, Next.js, Tailwind CSS), Full-Stack APIs (Java Spring Boot, ASP.NET Core / .NET 8), kiểm thử tự động (Playwright, 500+ xUnit tests) và tích hợp AI (Google Gemini Multimodal APIs).',
    downloadCvBtn: 'Xem & Tải CV',
    githubBtn: 'GitHub',
    emailBtn: 'Email',
    emailCopied: 'Đã chép!',
    profileName: 'Tạ Khắc Khoan',
    profileRole: 'Full-Stack & Frontend Engineer',
    location: 'TP. Hồ Chí Minh, Việt Nam (UTC+7)',
    avatarAlt: 'Tạ Khắc Khoan — Kỹ sư Phần mềm Full-Stack & Frontend',
  },
  skills: {
    eyebrow: 'Năng lực công nghệ & Chuyên môn',
    title: 'Technical Arsenal',
    subtitle:
      'Năng lực cân bằng từ giao diện Frontend hiện đại, lõi Backend .NET/Java đến kiểm thử tự động và quy trình triển khai.',
    categories: [
      {
        id: 'frontend',
        title: 'Frontend & UI',
        subtitle: 'Giao diện Web Hiện đại',
        description:
          'Xây dựng giao diện đáp ứng đa thiết bị với quản lý trạng thái chặt chẽ, kiến trúc component tái sử dụng và xử lý đồng nhất loading, validation, error states.',
        tags: [
          'HTML5',
          'CSS3',
          'JavaScript (ES6+)',
          'TypeScript',
          'React',
          'Next.js',
          'Tailwind CSS',
          'Ant Design',
          'Vue 3 (Cơ bản)',
          'Responsive UI',
        ],
      },
      {
        id: 'backend',
        title: 'Backend & AI',
        subtitle: 'APIs & AI Đa phương thức',
        description:
          'Thiết kế RESTful APIs module hóa trên Java Spring Boot và .NET 8 / ABP Framework, kết hợp Google Gemini Multimodal APIs và Vector Embeddings.',
        tags: [
          'Java (Spring Boot)',
          'C# (.NET 8 / ASP.NET Core)',
          'ABP Framework',
          'RESTful APIs',
          'Google Gemini Multimodal APIs',
          'Vector Embeddings (Cosine Similarity)',
        ],
      },
      {
        id: 'testing',
        title: 'Testing & Quality',
        subtitle: 'Kiểm thử & Độ tin cậy',
        description:
          'Đảm bảo chất lượng phát hành với Playwright E2E, 500+ xUnit automated tests, kiểm thử API bằng Postman/Axios và phân tích nguyên nhân gốc (RCA).',
        tags: [
          'Playwright',
          'xUnit (500+ automated tests)',
          'Postman',
          'Axios',
          'Root-Cause Analysis',
          'Regression & Exploratory Testing',
        ],
      },
      {
        id: 'devops',
        title: 'Database, DevOps & Workflow',
        subtitle: 'Dữ liệu & Vận hành Team',
        description:
          'Thiết kế cơ sở dữ liệu quan hệ, đóng gói Docker, review PR hằng ngày trên GitHub, quản lý sprint qua Taiga và viết tài liệu kỹ thuật / BA.',
        tags: [
          'SQL Server',
          'PostgreSQL',
          'Firebase',
          'Docker',
          'Git/GitHub (PR Reviews)',
          'Taiga',
          'Technical Documentation & BA',
        ],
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
      subtitle:
        'Các dự án thương mại bảo mật NDA — tập trung vào kiến trúc, domain modeling và tác động đo lường được.',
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
        repoUrl: 'https://github.com/khackhoan123/cosmate',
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
        repoUrl: 'https://github.com/khackhoan123/cinema-management-system',
        repoLabel: 'Xem Repository',
        archivedNote: 'Live VPS đã lưu trữ sau đánh giá',
      },
    ],
    enterpriseItems: [
      {
        id: 'pickcourt',
        code: 'CASE STUDY 01',
        ndaBadge: 'Enterprise · NDA',
        domainBadge: 'Đặt Sân Thể Thao & Vận Hành',
        title: 'PickCourt Platform — Nền Tảng Đặt Sân & Vận Hành Đa Chi Nhánh',
        tags: ['.NET 8', 'ABP Framework', 'xUnit', 'GitHub PR Reviews', 'Taiga'],
        problemLabel: 'Bài Toán Nghiệp Vụ',
        problem:
          'Đơn vị vận hành sân cần hệ thống đặt sân đa chi nhánh xử lý chặt chẽ xung đột lịch, quy tắc giá, hủy lịch và đặt định kỳ mà không phát sinh trùng lịch hay lỗi hồi quy UI.',
        roleLabel: 'Vai Trò Của Tôi',
        role: 'Software Engineering Intern — xây dựng các tính năng production đi kèm hơn 500+ automated tests (xUnit & kiểm tra validation frontend) và phối hợp hằng ngày qua GitHub PR reviews & Taiga.',
        solutionLabel: 'Giải Pháp Kỹ Thuật',
        solution:
          'Triển khai các service DDD module hóa trên .NET 8 & ABP Framework cùng ràng buộc nghiệp vụ, validation frontend và bộ kiểm thử tự động bao phủ xung đột lịch và edge cases.',
        impactLabel: 'Kết Quả Đo Lường',
        impact:
          '500+ automated tests (xUnit & frontend validation) bao phủ xung đột lịch, quy tắc nghiệp vụ và UI edge cases — nâng cao độ tin cậy phát hành và truy vết lỗi gốc.',
        metrics: [
          { value: '500+', label: 'Automated Tests', accent: 'amber' },
          { value: 'PR + Taiga', label: 'Quy trình QA hằng ngày', accent: 'light' },
          { value: 'NDA', label: 'Dự án Doanh nghiệp', accent: 'emerald' },
        ],
        diagramSlot: {
          title: 'Sơ Đồ Kiến Trúc Draw.io (Đã ẩn thông tin nhạy cảm)',
          subtitle: 'PickCourt Platform DDD bounded contexts & luồng trạng thái đặt sân (NDA-safe)',
        },
      },
      {
        id: 'freshlink-wms',
        code: 'CASE STUDY 02',
        ndaBadge: 'Enterprise · NDA',
        domainBadge: 'Kho Lạnh & Mini-WMS',
        title: 'FreshLink Mini-WMS — Quản Lý Tồn Kho & Điều Phối Đơn Hàng',
        tags: ['Team Lead & BA', '.NET 8', 'ABP Framework', 'System Workflows', 'Acceptance Criteria'],
        problemLabel: 'Bài Toán Nghiệp Vụ',
        problem:
          'Quy trình xử lý hàng tươi sống thiếu luồng hệ thống chuẩn hóa cho nhập/xuất kho, kịch bản kiểm thử và tiêu chí nghiệm thu rõ ràng cho đội ngũ phát triển.',
        roleLabel: 'Vai Trò Của Tôi',
        role: 'Team Leader & BA — chuyển hóa yêu cầu vận hành thành system workflows, kịch bản kiểm thử (test scenarios) và acceptance criteria cho đội ngũ 5 thành viên.',
        solutionLabel: 'Giải Pháp Kỹ Thuật',
        solution:
          'Thiết kế lược đồ ERD chuẩn hóa và luồng nghiệp vụ ABP Framework cho biến động tồn kho theo lô, kết hợp kịch bản kiểm thử và điểm kiểm soát phân quyền.',
        impactLabel: 'Kết Quả Đo Lường',
        impact:
          'Đồng bộ hóa đội ngũ 5 thành viên ngay từ đầu với system workflows, test scenarios và acceptance criteria rõ ràng, loại bỏ sai lệch nghiệp vụ.',
        metrics: [
          { value: '5 Thành Viên', label: 'Team Dẫn Dắt', accent: 'amber' },
          { value: 'BA + QA', label: 'Workflows & Criteria', accent: 'light' },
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
      'Kinh nghiệm phát triển sản phẩm thực tế, kiểm thử tự động, dẫn dắt đội ngũ và nền tảng cầu nối Hàn - Anh.',
    milestones: [
      {
        period: '09/2026 – Hiện tại',
        title: 'Software Engineering Intern',
        organization: 'LAZTAR (Dự án Doanh nghiệp: PickCourt Platform & FreshLink Mini-WMS)',
        description:
          'Phát triển tính năng production cho PickCourt cùng 500+ automated tests (xUnit & validation frontend) bao phủ xung đột lịch, quy tắc nghiệp vụ và UI edge cases. Phối hợp hằng ngày qua GitHub PR reviews và Taiga để truy vết lỗi gốc và đảm bảo độ tin cậy phát hành. Đảm nhận vai trò Team Leader & BA cho FreshLink Mini-WMS, chuyển hóa yêu cầu vận hành thành system workflows, test scenarios và acceptance criteria cho team 5 người.',
        highlight: true,
      },
      {
        period: '12/2024 – 04/2025 & 01/2026 – 07/2026',
        title: 'Software Engineering Trainee / Intern',
        organization: 'FPT Software Academy',
        description:
          'Xây dựng giao diện web đáp ứng và tích hợp RESTful APIs bằng React, TypeScript, Tailwind CSS, Java (Spring Boot) và ASP.NET Core. Phát triển các UI components tái sử dụng với xử lý nhất quán các trạng thái loading, validation, xác thực và lỗi API.',
      },
      {
        period: '2022 – 2026',
        title: 'Cử nhân Kỹ thuật Phần mềm (Software Engineering)',
        organization: 'Đại học FPT — Định hướng Kỹ sư Cầu nối tiếng Hàn (Korean BrSE)',
        description:
          'Tốt nghiệp Kỹ thuật Phần mềm chính quy với nền tảng khoa học máy tính, cấu trúc dữ liệu & giải thuật, OOP, Design Patterns và chuyên ngành Korean BrSE.',
      },
    ],
    languages: {
      title: 'Năng Lực Ngôn Ngữ',
      description:
        'Giao tiếp kỹ thuật rõ ràng bằng tiếng Anh và tiếng Hàn trung cấp cho môi trường quốc tế & BrSE.',
      items: [
        {
          name: 'Tiếng Anh (English)',
          badge: 'Professional Working Proficiency',
          badgeVariant: 'gold',
          description:
            'Giao tiếp và viết tài liệu kỹ thuật rõ ràng — đọc hiểu RFC/API specs, review PR và phối hợp hiệu quả trong đội ngũ kỹ thuật.',
        },
        {
          name: 'Tiếng Hàn (Korean)',
          badge: 'TOPIK Level 3 (Intermediate)',
          badgeVariant: 'neutral',
          description:
            'Giao tiếp tiếng Hàn trình độ trung cấp, đọc hiểu tài liệu đặc tả yêu cầu phần mềm (SRS) và nền tảng Korean BrSE.',
        },
      ],
      readyBanner:
        'Sẵn sàng tiếp nhận vị trí Full-Stack & Frontend Software Engineer tại TP.HCM (UTC+7) & Remote.',
    },
  },
  footer: {
    eyebrow: 'Kênh liên lạc trực tiếp',
    title: 'Sẵn Sàng Hợp Tác & Cống Hiến',
    subtitle:
      'Hãy kết nối với tôi để trao đổi về cơ hội nghề nghiệp Frontend, Full-Stack Software Engineer hoặc các dự án phần mềm.',
    downloadCvBtn: 'Xem & Tải CV',
    sendEmailBtn: 'Gửi Thư Điện Tử',
    emailLabel: 'EMAIL TRỰC TIẾP',
    emailHint: 'Bấm để sao chép',
    emailCopiedHint: 'Đã sao chép vào bộ nhớ tạm',
    phoneLabel: 'ĐIỆN THOẠI // ZALO',
    phoneHint: 'Bấm để sao chép',
    phoneCopiedHint: 'Đã sao chép số',
    locationLabel: 'KHU VỰC LÀM VIỆC',
    locationValue: 'TP. Hồ Chí Minh, Việt Nam (UTC+7)',
    locationSub: 'On-site, Hybrid & Remote',
    githubLabel: 'GITHUB PROFILE',
    githubSub: 'Repositories & Mã nguồn',
    copyright:
      '© 2026 TẠ KHẮC KHOAN. Bản quyền cá nhân. Thiết kế theo tiêu chuẩn Dark Skeuomorphism & Glassmorphism.',
    backToTop: 'Về đầu trang',
  },
  cvModal: {
    title: 'Hồ Sơ Kỹ Sư — Tạ Khắc Khoan',
    downloadPdfBtn: 'Tải PDF chính thức (Tiếng Việt)',
    downloadPdfFallbackBtn: 'Tải CV (Bản tiếng Anh)',
    printBtn: 'In hồ sơ (Print)',
    closeBtn: 'Đóng',
    headerName: 'TẠ KHẮC KHOAN',
    headerRole: 'Full-Stack & Frontend Software Engineer',
    headerLocation: 'TP. Hồ Chí Minh, Việt Nam (UTC+7)',
    summaryTitle: 'TÓM TẮT NĂNG LỰC',
    summaryText:
      'Cử nhân Kỹ thuật Phần mềm (Đại học FPT) chuyên sâu về Phát triển Frontend (TypeScript, React, Next.js, Tailwind CSS), Full-Stack APIs (Java Spring Boot, ASP.NET Core / .NET 8), kiểm thử tự động (Playwright, 500+ xUnit tests) và tích hợp AI (Google Gemini Multimodal APIs).',
    skillsTitle: 'KỸ NĂNG CÔNG NGHỆ',
    skillsList: [
      {
        label: 'Frontend & UI:',
        value:
          'HTML5, CSS3, JavaScript (ES6+), TypeScript, React, Next.js, Tailwind CSS, Ant Design, Vue 3 (Cơ bản), Responsive UI.',
      },
      {
        label: 'Backend & AI:',
        value:
          'Java (Spring Boot), C# (.NET 8 / ASP.NET Core, ABP Framework), RESTful APIs, Google Gemini Multimodal APIs, Vector Embeddings (Cosine Similarity).',
      },
      {
        label: 'Testing & Quality:',
        value:
          'Playwright, xUnit (500+ automated tests), Postman, Axios, Root-Cause Analysis, Regression & Exploratory Testing.',
      },
      {
        label: 'DB, DevOps & Workflow:',
        value:
          'SQL Server, PostgreSQL, Firebase, Docker, Git/GitHub (PR Reviews), Taiga, Technical Documentation & BA.',
      },
    ],
    projectsTitle: 'DỰ ÁN TIÊU BIỂU',
    projectsList: [
      {
        name: 'PickCourt Platform & FreshLink Mini-WMS',
        stack: '.NET 8, ABP Framework, xUnit, GitHub PR Reviews, Taiga, BA',
        badge: 'Enterprise · NDA (LAZTAR)',
        bullets: [
          'Phát triển tính năng production cho PickCourt cùng 500+ automated tests (xUnit & validation frontend) bao phủ xung đột lịch, quy tắc nghiệp vụ và UI edge cases.',
          'Đảm nhận Team Leader & BA cho FreshLink Mini-WMS, xây dựng system workflows, test scenarios và acceptance criteria cho team 5 người.',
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
        organization: 'LAZTAR',
        role: 'Software Engineering Intern (PickCourt Platform & FreshLink Mini-WMS)',
        period: '09/2026 – Hiện tại',
      },
      {
        organization: 'FPT Software Academy',
        role: 'Software Engineering Trainee / Intern (React, TypeScript, Spring Boot, ASP.NET Core)',
        period: '12/2024 – 04/2025 & 01/2026 – 07/2026',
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
        label: 'Tiếng Anh (English):',
        detail: 'Professional Working Proficiency — giao tiếp và viết tài liệu kỹ thuật rõ ràng.',
      },
      {
        label: 'Tiếng Hàn (Korean):',
        detail: 'TOPIK Level 3 (Intermediate) — đọc hiểu SRS và nền tảng Korean BrSE.',
      },
    ],
    footerNote: 'Hồ sơ kỹ sư Tạ Khắc Khoan • Bản cập nhật 2026',
    printBtnShort: 'In Hồ Sơ (Print)',
    downloadPdfShort: 'Tải CV (Bản tiếng Anh)',
  },
};
