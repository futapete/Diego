export const projects = [
  {
    id: 5,
    title: "TaskFlow",
    description: "A web and mobile task app for daily work, task groups, and field assignments.",
    category: "Web + Mobile App",
    status: null,
    image: "/projects/taskflow/web-dashboard.png",
    screenshots: [
      "/projects/taskflow/web-login.png",
      "/projects/taskflow/web-dashboard.png",
      "/projects/taskflow/web-tasks.png",
      "/projects/taskflow/web-create.png",
      "/projects/taskflow/web-review.png",
      "/projects/taskflow/web-employees.png",
      "/projects/taskflow/web-download.png",
      "/projects/taskflow/mobile-login.jpg",
      "/projects/taskflow/mobile-home.jpg",
      "/projects/taskflow/mobile-today.jpg",
      "/projects/taskflow/mobile-tasks.jpg",
      "/projects/taskflow/mobile-settings.jpg"
    ],
    tags: ["Laravel", "Android"],
    link: "https://taskflow.kg3itw.com",
    github: null,
    details: "TaskFlow pairs a web app with an Android client for assigned work. On the web, managers use the dashboard, task board, task creation, review, and employee directory, then share the mobile download. On mobile, people move from login to a home dashboard, today's tasks, a task list with project grouping, and account settings."
  },
  {
    id: 4,
    title: "DOUBLE-K Computer",
    description: "A storefront for Double K Computer Retail and Services, with catalog search, tiered pricing, and customer accounts. Still in testing.",
    category: "E-Commerce",
    status: "In testing",
    image: "/projects/doublek/home.png",
    screenshots: [
      "/projects/doublek/home.png",
      "/projects/doublek/products.png",
      "/projects/doublek/services.png",
      "/projects/doublek/about.png",
      "/projects/doublek/login.png"
    ],
    tags: ["Laravel", "Inertia", "Tailwind CSS"],
    link: "https://doublek.kg3itw.com",
    github: null,
    details: "Building the DOUBLE-K Computer storefront for product browsing, search, and account-based pricing. The catalog supports category and brand filters, product variants, reseller and VIP prices, and a cart flow. The public site is live for testing while product media and checkout are still being finished."
  },
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A Laravel-based ecommerce platform with product catalog, cart, checkout flow, and order management tools.",
    category: "Full-Stack Web App",
    image: "/projects/ecommerce/home.png",
    screenshots: [
      "/projects/ecommerce/home.png",
      "/projects/ecommerce/clearance.png",
      "/projects/ecommerce/build-pc.png",
      "/projects/ecommerce/login.png"
    ],
    status: null,
    tags: ["Laravel", "Tailwind CSS", "MySQL", "REST API Integration"],
    link: "https://kg3itw.com",
    github: null,
    details: "Developed a full-featured ecommerce system focused on product browsing, cart handling, and order management. The platform includes backend business logic, database design, and administrative controls to support daily operations, product maintenance, and customer order workflows."
  },
  {
    id: 2,
    title: "ShopDesk",
    description: "A desktop business suite combining POS, inventory, attendance, payroll, and accounting workflows in one application.",
    category: "Desktop Business System",
    image: "/projects/pos-system/pos.png",
    screenshots: [
      "/projects/pos-system/dashboard.png",
      "/projects/pos-system/products.png",
      "/projects/pos-system/inventory.png",
      "/projects/pos-system/categories.png",
      "/projects/pos-system/suppliers.png"
    ],
    status: null,
    tags: ["Node.js", "Express.js", "Electron", "SQLite"],
    link: null,
    github: null,
    details: "Built a desktop-based business system that combines point of sale, inventory tracking, HR daily time record, payroll, and accounting modules. The application supports sales transactions, stock monitoring, employee attendance, and reporting through an integrated admin interface designed for streamlined business operations."
  }
];
