export const projects = [
  {
    id: 5,
    title: "TaskFlow",
    description: "Internal work-assignment system for Double K Computer Retail & Services. Managers assign tasks on the web. Staff complete them on the phone.",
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
    tags: ["Laravel", "Expo", "MySQL", "Blade"],
    languages: [
      { name: "PHP", share: 68.6 },
      { name: "TypeScript", share: 28.2 },
      { name: "Shell", share: 1.7 },
      { name: "YAML", share: 0.7 },
      { name: "JavaScript", share: 0.6 },
      { name: "CSS", share: 0.3 },
    ],
    link: "https://taskflow.kg3itw.com",
    flow: [
      "A manager creates a company task. A project is optional.",
      "Staff who cannot assign work are given the task themselves.",
      "Assignees are notified in the app and by email. The creator is skipped.",
      "The phone shows tasks they were assigned, created, or that were shared.",
      "Completing a daily, weekly, or monthly task rolls the due date forward.",
    ],
    github: null,
    details: "TaskFlow is the internal work system for Double K Computer Retail & Services. Managers create and review tasks in a Laravel Blade admin. Staff complete them in an Expo app. A project is optional. Day-to-day work is task-first.\n\nThe API is Laravel 13 with Sanctum tokens for the phone and session auth for the website. Completing a daily, weekly, or monthly task rolls the due date forward and sets the status back to todo. Assignees are notified in the app and by email. The person who created the task is not notified. Guests can download the Android APK from the site. The iOS build is not published.",
    docs: {
      problem: "Office staff needed a browser to assign and review work, and field staff needed a phone app rather than the admin screens. Tasks should not require a project. Recurring work should come back after it is completed, and assignees should be told without notifying the person who just created the task.",
      solution: "A Laravel API and Blade site for managers, plus an Expo app for staff. Company tasks can be created without a project. Managers see every task. Everyone else sees work they were assigned, created, or that was shared through a project. Cyclic tasks roll forward on completion.",
      summary: "storeCompany creates a company task. If the user cannot assign work to others, the task is assigned to them. Assignees are published and notified, and the creator is left out of that notification.",
      filename: "backend/app/Http/Controllers/Api/TaskController.php",
      code: `public function storeCompany(StoreTaskRequest $request)
{
    $this->authorize('create', Task::class);

    $user = $request->user();
    $payload = $request->safe()->except(['assignee_ids']);
    $payload['assigned_role'] ??= $user->role;
    $payload['created_by'] = $user->id;

    if (! $user->canCreateTasks()) {
        unset($payload['project_id']);
    }

    $task = Task::query()->create($payload);

    $assigneeIds = collect($request->input('assignee_ids', []));
    if ($request->filled('assignee_id')) {
        $assigneeIds->push($request->integer('assignee_id'));
    }
    if (! $user->canCreateTasks() || $assigneeIds->filter()->isEmpty()) {
        $assigneeIds = collect([$user->id]);
    }

    $task->publishTo($assigneeIds, $user);
    $this->notifyAssignees($task, $assigneeIds, $user);

    return (new TaskResource($task->load(['project', 'assignees'])))->response()->setStatusCode(201);
}`,
    },
  },
  {
    id: 4,
    title: "Double K",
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
    tags: ["Laravel", "Inertia", "React", "Tailwind CSS"],
    languages: [
      { name: "TypeScript", share: 43.5 },
      { name: "PHP", share: 32.1 },
      { name: "Blade", share: 13.5 },
      { name: "JavaScript", share: 6.8 },
      { name: "CSS", share: 4.1 },
    ],
    link: "https://doublek.kg3itw.com",
    flow: [
      "OSPOS items, stock, and prices sync every five minutes.",
      "The storefront shows SRP, or the reseller or VIP price for that role.",
      "The customer adds products or bundles to a session cart and may apply a voucher.",
      "Checkout is delivery or pickup, with a QR payment screenshot.",
      "Stock is reserved until staff approve the payment and move the order.",
    ],
    github: null,
    details: "Storefront and admin for Double K Computer Retail And Services, with branches in Laoag, Bantay, San Fernando, and a Quezon City warehouse. Customers browse components, networking, CCTV, and power products. Staff run the catalog, orders, and inventory from one back office.\n\nStock and prices are imported from the store's OSPOS database and synced every five minutes. Everyone sees the SRP. Reseller and VIP prices show only after staff assign that role. Checkout is delivery or pickup, with a QR payment screenshot and reference number. Stock is reserved when the order is submitted.",
    docs: {
      problem: "Double K already sold from the stores and OSPOS, but there was no web catalog with live stock and role-based prices. Customers could not place an order and send payment proof without a quote by chat or at the counter.",
      solution: "A Laravel and Inertia React app imports OSPOS items, syncs stock and price, and shows SRP, reseller, or VIP price from the signed-in role. The session cart supports vouchers. Checkout reserves stock until staff verify the payment.",
      summary: "priceFor on the product returns the VIP price, then the reseller price, then the retail price. OSPOS maps its vip_price column to the reseller tier and sdp_price to VIP.",
      filename: "app/Models/Product.php",
      code: `public function priceFor(?User $user = null): float
{
    $user ??= Auth::user();

    if ($user?->hasRole(UserRole::Vip->value) && $this->vip_price !== null) {
        return (float) $this->vip_price;
    }

    if ($user?->hasRole(UserRole::Reseller->value) && $this->reseller_price !== null) {
        return (float) $this->reseller_price;
    }

    return (float) $this->retail_price;
}`,
    },
  },
  {
    id: 1,
    title: "KG3 Computer Trading",
    description: "Online storefront and back office for KG3 IT Warehouse, selling PC parts and tying online orders to the in-store point of sale.",
    category: "Full-Stack Web App",
    image: "/projects/ecommerce/home.png",
    screenshots: [
      "/projects/ecommerce/home.png",
      "/projects/ecommerce/clearance.png",
      "/projects/ecommerce/build-pc.png",
      "/projects/ecommerce/login.png"
    ],
    status: null,
    tags: ["Laravel", "MySQL", "Tailwind CSS"],
    languages: [
      { name: "Blade", share: 47.3 },
      { name: "PHP", share: 35.5 },
      { name: "JavaScript", share: 8.9 },
      { name: "CSS", share: 8.2 },
    ],
    link: "https://kg3itw.com",
    flow: [
      "A shopper browses parts, checks a PC build, or places cameras on a floor plan.",
      "Checkout quotes shipping with SPX.",
      "Payment is PayMongo, cash on delivery, or Skyro.",
      "The order is saved with its items, discount, and shipping fee.",
      "When writes are on, sold stock is reduced at the OSPOS location that holds it.",
    ],
    github: null,
    details: "Online storefront and back office for KG3 IT Warehouse, a PC-parts retailer with branches across Northern Luzon. Shoppers browse parts, laptops, printers, networking gear, and CCTV equipment, build a PC, or turn a floor plan into a CCTV quote.\n\nApproved orders write sold stock back to the OSPOS location that holds it when writes are enabled. Checkout supports PayMongo, cash on delivery, and Skyro. Shipping quotes use SPX Express. The PC builder checks socket, RAM, and PSU data.",
    docs: {
      problem: "In-store OSPOS inventory and the online catalog were separate. Buyers also needed compatible PC builds, a shipping cost before payment, and a way to turn a floor plan into a CCTV quote.",
      solution: "A Laravel storefront and admin. Checkout can sync stock to OSPOS, quote SPX shipping, and take PayMongo, cash on delivery, or Skyro. A PC builder checks compatibility, and a CCTV tool draws field of view on an uploaded floor plan.",
      summary: "Checkout accepts PayMongo, cash on delivery, or Skyro, and uses SPX for shipping. When writes are allowed, sold stock is decremented from the Laoag OSPOS location.",
      filename: "app/Http/Controllers/CartController.php",
      code: `$selectedPaymentMethod = in_array(request()->input('payment_method', 'paymongo'), ['paymongo', 'cod', 'skyro'], true)
    ? request()->input('payment_method', 'paymongo')
    : 'paymongo';
$selectedShippingMethod = request()->input('shipping_method', 'spx') === 'spx'
    ? 'spx'
    : 'spx';`,
    },
  },
  {
    id: 2,
    title: "ShopDesk",
    description: "NEXUSYS POS, an offline-first desktop point of sale for supermarket and restaurant operations.",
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
    tags: ["Electron", "React", "Express.js", "SQLite"],
    languages: [
      { name: "JavaScript", share: 84.5 },
      { name: "CSS", share: 13.2 },
      { name: "SQL", share: 2.2 },
    ],
    link: null,
    flow: [
      "Electron opens the React screens and starts the local Express API.",
      "SQLite opens on the machine in WAL mode.",
      "A cashier scans items, or a restaurant order is opened at a table.",
      "The kitchen display receives restaurant orders over a WebSocket.",
      "The receipt prints through ESC/POS on the LAN or USB.",
    ],
    github: null,
    details: "NEXUSYS POS (InventoryPOS) is an offline-first point of sale for supermarket and restaurant work. Electron hosts the React screens and starts an embedded Express API. SQLite keeps the data on the machine, so checkout still runs without a constant internet connection.\n\nCashiers run barcode checkout, tax, and cash, card, or e-wallet payments. Restaurant mode adds tables, orders, and a kitchen display. Admins manage users, stock, purchases, and reports. Receipts print over ESC/POS on LAN or USB.",
    docs: {
      problem: "Shops needed checkout and stock tracking when the connection was unreliable, and they needed both shelf sales and dine-in tables without two separate systems. Front-line staff also should not be able to change the configuration.",
      solution: "One Electron install starts the UI and the local API. SQLite stores the data, JWT and roles limit access, and the kitchen display gets live updates over a WebSocket. Receipts print with ESC/POS.",
      summary: "The local database opens SQLite in WAL mode, turns foreign keys on, and bootstraps the schema before the POS reads or writes a sale.",
      filename: "backend/src/config/database.js",
      code: `function getDb() {
  if (!dbInstance) {
    dbInstance = new DatabaseSync(sqliteDbPath);
    dbInstance.exec('PRAGMA journal_mode = WAL');
    dbInstance.exec('PRAGMA foreign_keys = ON');
    dbInstance.exec('PRAGMA busy_timeout = 5000');
    ensureSqliteSchema(dbInstance);`,
    },
  },
];
