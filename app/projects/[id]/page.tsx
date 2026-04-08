import fs from "fs/promises";
import path from "path";
import Link from "next/link";
import { marked } from "marked";
import NexusLightboxGallery from "@/components/NexusLightboxGallery";
import AuraLightboxGallery from "@/components/AuraLightboxGallery";
import QRLightboxGallery from "@/components/QRLightboxGallery";

const projectFileById: Record<string, string> = {
  "mealgo": "MealGo.md",
  "nexus-ai": "Nexus.md",
  "aura-health": "Aurahealth.md",
  "qr-toll": "QR.md",
};

const imageFolders = {
  customer: "Customer_images",
  rider: "Rider_images",
  admin: "Admin_Images",
  shopOwner: "ShopOwner_images",
} as const;

const supportedImageExtensions = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif"]);

const roleFeatureCoverage = {
  customer: [
    "Account registration and login",
    "Shop discovery and search",
    "Category browsing and item exploration",
    "Cart and checkout flow",
    "Order success and live tracking",
    "Order history and profile management",
    "Address management",
    "Loyalty and rewards view",
    "AI chat support flow",
  ],
  shopOwner: [
    "Merchant signup and login",
    "Approval-state handling (pending/rejected)",
    "Operational dashboard",
    "Order management and status handling",
    "Menu management (add/edit items)",
    "Category management",
    "Promo request and promotion workflows",
    "Shop analytics and stats",
    "Customer ratings and feedback monitoring",
    "Team/rider coordination and rider location view",
    "Shop notifications and profile management",
  ],
  rider: [
    "Rider signup and login",
    "Rider-to-shop application workflow",
    "Application status and pending approval states",
    "Online/offline availability controls",
    "Available orders queue",
    "Active delivery execution screen",
    "Earnings dashboard",
    "Delivery history",
    "Rider profile management",
  ],
  admin: [
    "Secure admin login",
    "Platform dashboard",
    "Shop approvals management",
    "Rider approvals management",
    "Customer management",
    "Shop owner management",
    "Rider management",
    "Global orders monitoring",
    "Platform analytics",
    "Settings and operational controls",
    "Menu catalog visibility/control",
    "Promo governance",
    "Ratings and feedback oversight",
    "Live map operations view",
  ],
};

const screenWalkthrough = {
  customer: {
    auth: [
      "Role Selection Screen",
      "Customer Signup Screen",
      "Customer Login Screen",
      "Forgot Password Screen",
    ],
    mainNav: ["Home", "Orders", "Cart", "Profile"],
    discovery: [
      "Home Screen",
      "Search Screen",
      "All Categories Screen",
      "Category Items Screen",
      "Shop Detail Screen",
      "Item Detail Screen/Sheet",
    ],
    ordering: [
      "Cart Screen",
      "Checkout Screen",
      "Order Success Screen",
      "Order Tracking Screen",
      "Orders Dashboard/History Screen",
    ],
    profile: [
      "Customer Profile Screen",
      "Customer Addresses Screen",
      "Loyalty Screen",
      "AI Chat Screen",
      "Support route placeholder (ready for expansion)",
    ],
  },
  shopOwner: {
    auth: [
      "Shop Signup Screen",
      "Shop Login Screen",
      "Shop Pending Screen",
      "Shop Rejected Screen",
    ],
    core: [
      "Shop Dashboard Screen",
      "Shop Orders Screen",
      "Shop Menu Screen",
      "Add/Edit Item Screen",
      "Manage Categories Screen",
      "Shop Promo Request Screen",
      "Shop Stats Screen",
      "Shop Customer Ratings Screen",
      "Shop Profile Screen",
      "Shop Team Screen",
      "Shop Rider Location Screen",
      "Shop Notifications Screen",
    ],
  },
  rider: {
    auth: [
      "Rider Signup Screen",
      "Rider Login Screen",
      "Rider Apply Shop Screen",
      "Rider Application Status Screen",
      "Rider Pending Screen",
    ],
    mainNav: ["Dashboard", "Available Orders", "Earnings", "History", "Profile"],
    delivery: [
      "Rider Dashboard Screen",
      "Rider Available Orders Screen",
      "Rider Active Delivery Screen",
      "Rider Earnings Screen",
      "Rider History Screen",
      "Rider Profile Screen",
    ],
  },
  admin: {
    shell: [
      "Admin Login Screen",
      "Admin Shell Screen (desktop and mobile nav)",
    ],
    control: [
      "Admin Home (Dashboard)",
      "Shop Approvals",
      "Rider Approvals",
      "Customers",
      "Shop Owners",
      "Riders",
      "Orders",
      "Analytics",
      "Settings",
      "Menu Catalog",
      "Promo Management",
      "Ratings and Feedback",
      "Admin Live Map",
    ],
  },
};

const endToEndJourneys = [
  {
    title: "Customer Journey",
    path: "Role Selection -> Signup/Login -> Discover Shops -> View Menu -> Add to Cart -> Checkout -> Order Success -> Live Tracking -> Order History",
  },
  {
    title: "Shop Owner Journey",
    path: "Signup -> Approval State -> Login -> Dashboard -> Manage Orders -> Update Menu -> Run Promotions -> Track Stats/Ratings -> Coordinate Riders",
  },
  {
    title: "Rider Journey",
    path: "Signup/Login -> Apply to Shop -> Approval/Pending -> Go Online -> Accept Available Order -> Active Delivery -> Complete Trip -> Check Earnings/History",
  },
  {
    title: "Admin Journey",
    path: "Admin Login -> Dashboard -> Approve Shops/Riders -> Monitor Users and Orders -> Manage Promos/Ratings -> Track Operations on Live Map",
  },
];

const techStack = [
  "Frontend: Flutter (Dart)",
  "State Management: Riverpod",
  "Navigation: GoRouter",
  "Backend: Supabase (Auth + PostgreSQL + Realtime)",
  "Data Models: Freezed + json_serializable",
  "Maps and Location: geolocator, google_maps_flutter, flutter_map",
  "Notifications/Background: flutter_local_notifications, flutter_background_service",
];

function toPublicImagePath(folderName: string, imageName: string): string {
  return `/MealGo/${encodeURIComponent(folderName)}/${encodeURIComponent(imageName)}`;
}

async function getImageList(folderName: string): Promise<string[]> {
  const folderPath = path.join(process.cwd(), "public", "MealGo", folderName);
  try {
    const entries = await fs.readdir(folderPath, { withFileTypes: true });
    return entries
      .filter((entry) => entry.isFile())
      .map((entry) => entry.name)
      .filter((name) => supportedImageExtensions.has(path.extname(name).toLowerCase()))
      .sort((a, b) => a.localeCompare(b));
  } catch {
    return [];
  }
}

async function getProjectImageList(projectFolder: string): Promise<string[]> {
  const folderPath = path.join(process.cwd(), "public", projectFolder);
  try {
    const entries = await fs.readdir(folderPath, { withFileTypes: true });
    return entries
      .filter((entry) => entry.isFile())
      .map((entry) => entry.name)
      .filter((name) => supportedImageExtensions.has(path.extname(name).toLowerCase()))
      .sort((a, b) => a.localeCompare(b));
  } catch {
    return [];
  }
}

function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mealgo-panel mealgo-float rounded-2xl p-5">
      <h3 className="text-lg font-black tracking-tight text-[#ffe4c4]">{title}</h3>
      <ul className="mt-3 space-y-2 text-sm text-orange-50/85">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[#ff8a1a]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function NexusListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="nexus-panel nexus-float rounded-2xl p-5">
      <h3 className="text-lg font-black tracking-tight text-[#dafbff]">{title}</h3>
      <ul className="mt-3 space-y-2 text-sm text-cyan-50/85">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[#61e8ff]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AuraListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="aura-panel aura-float rounded-2xl p-5">
      <h3 className="text-lg font-black tracking-tight text-[#e9fff9]">{title}</h3>
      <ul className="mt-3 space-y-2 text-sm text-emerald-50/85">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[#44f0c0]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function GallerySection({
  title,
  subtitle,
  folderName,
  files,
}: {
  title: string;
  subtitle: string;
  folderName: string;
  files: string[];
}) {
  return (
    <section className="mealgo-panel space-y-4 rounded-2xl p-5 md:p-7">
      <div>
        <h3 className="text-xl font-black tracking-tight text-[#ffe4c4]">{title}</h3>
        <p className="mt-1 text-sm text-[#ffd8b3]/75">{subtitle}</p>
      </div>

      {files.length === 0 ? (
        <p className="rounded-xl border border-orange-200/20 bg-black/20 p-4 text-sm text-orange-50/70">
          No images found in this folder yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {files.map((fileName, index) => (
            <figure
              key={fileName}
              className="mealgo-3d-card group relative overflow-hidden rounded-2xl border border-orange-300/25 bg-black/25"
              style={{ animationDelay: `${index * 45}ms` }}
            >
              <img
                src={toPublicImagePath(folderName, fileName)}
                alt={`${title} screen ${index + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}

async function MealGoPage() {
  const [customerImages, riderImages, adminImages, shopOwnerImages] = await Promise.all([
    getImageList(imageFolders.customer),
    getImageList(imageFolders.rider),
    getImageList(imageFolders.admin),
    getImageList(imageFolders.shopOwner),
  ]);

  return (
    <main className="mealgo-page-bg relative z-[1] min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="mealgo-aurora mealgo-aurora-a" />
        <div className="mealgo-aurora mealgo-aurora-b" />
        <div className="mealgo-orb mealgo-orb-a" />
        <div className="mealgo-orb mealgo-orb-b" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-24 md:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 rounded-lg border border-orange-200/30 bg-orange-50/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#ffe8d1] transition-colors hover:bg-orange-50/20"
          >
            <span>←</span>
            Back to Projects
          </Link>

          <div className="rounded-full border border-orange-300/25 bg-black/25 px-3 py-1 text-xs text-[#ffd8b3]/85">
            /projects/mealgo
          </div>
        </div>

        <section className="mealgo-hero mealgo-panel mb-8 overflow-hidden rounded-3xl p-6 md:p-10">
          <div className="max-w-4xl">
            <span className="inline-flex rounded-full border border-orange-300/35 bg-orange-400/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ffc78f]">
              MealGo
            </span>
            <h1 className="mealgo-title mt-5 text-4xl font-black tracking-tight text-white md:text-6xl" style={{ fontFamily: "Syne, sans-serif" }}>
              Production-Style Multi-Role Food Delivery Platform
            </h1>
            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#ffe0c4]/80 md:text-base">
              MealGo is a multi-role food delivery platform built with Flutter and Supabase. It combines four independent panels in one codebase: Customer App, Shop Owner App, Rider App, and Admin Console. This portfolio project demonstrates role-based authentication, guarded routing, order lifecycle management, merchant operations, rider dispatch, ratings, promotions, analytics, and realtime operations.
            </p>
          </div>
        </section>

        <section className="mealgo-panel mb-8 rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-black tracking-tight text-[#ffe4c4]">Product Highlights</h2>
          <ul className="mt-4 grid gap-3 text-sm text-orange-50/85 md:grid-cols-2">
            <li>Multi-tenant architecture with clear role boundaries</li>
            <li>Realtime backend with Supabase Auth, PostgreSQL, and Realtime channels</li>
            <li>Complete order lifecycle from browse to delivery completion</li>
            <li>Centralized admin governance (approvals, users, operations, analytics)</li>
            <li>Merchant-side operational tooling (orders, menu, promos, stats, ratings)</li>
            <li>Rider-side delivery workflow (availability, active trip, earnings, history)</li>
          </ul>
        </section>

        <section className="mb-8 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-[#ffe4c4]">Role-Based Feature Coverage</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <ListBlock title="Customer" items={roleFeatureCoverage.customer} />
            <ListBlock title="Shop Owner" items={roleFeatureCoverage.shopOwner} />
            <ListBlock title="Rider" items={roleFeatureCoverage.rider} />
            <ListBlock title="Admin" items={roleFeatureCoverage.admin} />
          </div>
        </section>

        <section className="mealgo-panel mb-8 space-y-4 rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-black tracking-tight text-[#ffe4c4]">Complete Screen Walkthrough</h2>
          <div className="grid gap-4 lg:grid-cols-2">
            <ListBlock title="Customer Authentication" items={screenWalkthrough.customer.auth} />
            <ListBlock
              title="Customer Main Navigation (4-tab shell)"
              items={screenWalkthrough.customer.mainNav.map((item, idx) => `${idx + 1}. ${item}`)}
            />
            <ListBlock title="Customer Discovery and Shopping" items={screenWalkthrough.customer.discovery} />
            <ListBlock title="Customer Ordering Flow" items={screenWalkthrough.customer.ordering} />
            <ListBlock title="Customer Profile and Utilities" items={screenWalkthrough.customer.profile} />
            <ListBlock title="Shop Owner Authentication and Approval" items={screenWalkthrough.shopOwner.auth} />
            <ListBlock title="Shop Owner Core Operations" items={screenWalkthrough.shopOwner.core} />
            <ListBlock title="Rider Authentication and Application" items={screenWalkthrough.rider.auth} />
            <ListBlock
              title="Rider Main Navigation (5-tab shell)"
              items={screenWalkthrough.rider.mainNav.map((item, idx) => `${idx + 1}. ${item}`)}
            />
            <ListBlock title="Rider Delivery Operations" items={screenWalkthrough.rider.delivery} />
            <ListBlock title="Admin Access and Shell" items={screenWalkthrough.admin.shell} />
            <ListBlock title="Admin Control Panels" items={screenWalkthrough.admin.control} />
          </div>
        </section>

        <section className="mealgo-panel mb-8 rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-black tracking-tight text-[#ffe4c4]">End-to-End Journeys</h2>
          <div className="mt-4 grid gap-3">
            {endToEndJourneys.map((journey) => (
              <div key={journey.title} className="rounded-xl border border-orange-300/25 bg-[#1b0f09]/70 p-4">
                <h3 className="text-base font-bold text-[#ffe4c4]">{journey.title}</h3>
                <p className="mt-1 text-sm text-[#ffe0c4]/80">{journey.path}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mealgo-panel mb-8 rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-black tracking-tight text-[#ffe4c4]">Tech Stack</h2>
          <ul className="mt-4 grid gap-2 text-sm text-orange-50/85 md:grid-cols-2">
            {techStack.map((item) => (
              <li key={item} className="rounded-lg border border-orange-300/20 bg-[#1a0f0a]/80 px-3 py-2">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mealgo-panel mb-8 rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-black tracking-tight text-[#ffe4c4]">Recruiter Summary</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#ffe0c4]/80 md:text-base">
            MealGo demonstrates practical full-product ownership across consumer experience, merchant tooling, logistics operations, and platform governance. It is an interview-ready portfolio project showing architecture, scalability thinking, and real operational workflows in a single production-style app.
          </p>
        </section>

        <section className="space-y-5">
          <h2 className="text-2xl font-black tracking-tight text-[#ffe4c4]">Visual Gallery (40+ Screens)</h2>
          <GallerySection
            title="Customer App Screens"
            subtitle="Mobile view gallery from assets/MealGo/Customer_images"
            folderName={imageFolders.customer}
            files={customerImages}
          />
          <GallerySection
            title="Rider App Screens"
            subtitle="Mobile view gallery from assets/MealGo/Rider_images"
            folderName={imageFolders.rider}
            files={riderImages}
          />
          <GallerySection
            title="Admin Console Screens"
            subtitle="Desktop view gallery from assets/MealGo/Admin_Images"
            folderName={imageFolders.admin}
            files={adminImages}
          />
          <GallerySection
            title="Shop Owner Console Screens"
            subtitle="Desktop view gallery from assets/MealGo/ShopOwner_images"
            folderName={imageFolders.shopOwner}
            files={shopOwnerImages}
          />
        </section>
      </div>
    </main>
  );
}

const nexusKeyFeatures = [
  "Daily timeline with upcoming tasks",
  "Task completion tracking with next-task countdown",
  "Exact-time Android alarms + local notifications",
  "In-app notification history with deep-link style entry points",
  "Night review and daily report for reflection",
  "AI chat for planning, motivation, and guidance",
  "Food logging with AI nutrition estimation from photos",
  "Optional activity, watch/BLE, sleep, and movement integrations",
];

const nexusScreens = [
  "Dashboard",
  "Daily Timeline",
  "AI Chat",
  "Food Log",
  "Food History",
  "Notification History",
  "Night Review",
  "Daily Report",
  "Settings",
  "Profile",
  "Watch Connection",
  "Sleep Tracker",
  "Movement Map",
  "Smart Notes",
  "Omni Guardian",
  "Sign In / Sign Up",
  "Interview / Intake (onboarding)",
];

const nexusFlow = [
  "Onboarding -> Create account -> Complete intake (Interview)",
  "Plan -> Build routine timeline and set day structure",
  "Execute -> Follow tasks with local reminders",
  "Review -> Night Review + Daily Report to improve discipline",
];

const nexusDetailed = [
  {
    title: "Dashboard",
    points: [
      "Quick snapshot of today with progress and key metrics",
      "Highlights next task focus",
      "Entry point for timeline execution, reports, and tools",
    ],
  },
  {
    title: "Daily Timeline",
    points: [
      "Shows tasks in sequence",
      "Keeps user focused on next action",
      "Tracks completion status for long-term consistency",
    ],
  },
  {
    title: "AI Chat",
    points: [
      "Guidance for planning and motivation",
      "Supports structured routine and reminder suggestions",
    ],
  },
  {
    title: "Food Log + Food History",
    points: [
      "Photo/manual meal entry",
      "AI calories/macros estimation",
      "Historical meal review by date",
    ],
  },
  {
    title: "Notification History",
    points: [
      "Timeline of reminder events",
      "Useful when reminders are missed",
      "Can reopen related screens where supported",
    ],
  },
  {
    title: "Night Review + Daily Report",
    points: [
      "End-of-day reflection",
      "Completed vs missed analysis",
      "Pattern awareness for next-day correction",
    ],
  },
  {
    title: "Settings + Profile",
    points: [
      "Preferences and reminder behavior",
      "Permissions and optional background controls",
      "Goals and personal configuration",
    ],
  },
  {
    title: "Watch, Sleep, Movement, Omni Guardian",
    points: [
      "Optional BLE/watch integration",
      "Sleep and movement context",
      "Guardian-style monitoring UI for discipline insights",
    ],
  },
];

const nexusTechOverview = [
  "Flutter (Android-first)",
  "Firebase Realtime Database",
  "Local alarms + local notifications for reminders",
  "Optional background service for periodic checks",
];

const auraCoreCapabilities = [
  {
    title: "Role-Based Experience",
    points: [
      "Patient, Doctor, and Admin journeys with secure role isolation",
      "Dedicated dashboards and visibility boundaries",
    ],
  },
  {
    title: "End-to-End Appointment Lifecycle",
    points: [
      "Request -> doctor review -> approval/rejection",
      "Upcoming tracking, completion, and post-visit feedback",
    ],
  },
  {
    title: "Real-Time Clinical Communication",
    points: [
      "One-to-one patient-doctor chat",
      "Media sharing for reports, screenshots, and updates",
    ],
  },
  {
    title: "AI Symptom Intelligence",
    points: [
      "Offline embedded analyzer for low connectivity",
      "Online Flask + scikit-learn mode with richer predictions",
      "Automatic fallback when online service is unavailable",
    ],
  },
  {
    title: "Governance and Quality Control",
    points: [
      "Doctor approvals, complaints, and platform monitoring",
      "Ratings and feedback oversight for trust and accountability",
    ],
  },
];

const auraRoleFeatures = {
  patient: [
    "Secure onboarding and persistent session handling",
    "Doctor discovery by name, specialization, and city",
    "Appointment booking with date/time and reason capture",
    "Appointment tracking across states",
    "AI symptom check for preliminary guidance",
    "Real-time chat with image attachments",
    "Notifications, ratings, feedback, and complaints",
    "Profile and settings management",
  ],
  doctor: [
    "Credential-based professional onboarding",
    "Dashboard for today and upcoming schedule",
    "Request queue management (approve/reject)",
    "Completed visits and follow-up support",
    "Patient list and consultation history visibility",
    "Real-time patient chat context",
    "Ratings analytics and feedback review",
    "Clinic profile configuration and account settings",
  ],
  admin: [
    "Protected platform operations access",
    "Operational metrics dashboard",
    "Doctor approval and lifecycle management",
    "Patient records and audit visibility",
    "Cross-platform appointment monitoring",
    "Complaint triage and issue resolution",
    "Ratings and feedback moderation visibility",
    "Centralized governance navigation",
  ],
};

const auraArchitecture = [
  {
    title: "Frontend Layer",
    points: [
      "Flutter app with role-based navigation flows",
      "Responsive layouts and reusable UI patterns",
      "Shared visual language across patient, doctor, and admin modules",
    ],
  },
  {
    title: "Backend/Data Layer",
    points: [
      "Firebase Realtime Database for live updates",
      "Firebase Authentication for identity and access control",
      "Realtime sync for chats, appointments, notifications, and feedback",
    ],
  },
  {
    title: "AI Service Layer",
    points: [
      "Python Flask API for online inference",
      "scikit-learn model for symptom-based predictions",
      "HTTP integration with fallback orchestration to offline analyzer",
    ],
  },
];

const auraTechStack = [
  "Mobile App: Flutter (Dart)",
  "Backend Services: Firebase Realtime Database, Firebase Authentication",
  "AI Backend: Python, Flask, scikit-learn",
  "Networking: HTTP",
  "Local Persistence: SharedPreferences",
  "Media Input: Image Picker",
  "UI/UX Libraries: Google Fonts, Animate Do, Flutter Animate",
];

const auraNonFunctional = [
  "Offline resilience for critical symptom checking",
  "Real-time responsiveness for chat and status tracking",
  "Role isolation to minimize unauthorized access",
  "Expandable module boundaries for future integrations",
  "Practical deployment path for clinics, students, and demos",
];

const auraJourneys = [
  "Patient Journey: Sign up -> Find doctor -> Book appointment -> Receive approval -> Chat/consult -> Rate experience -> Track history",
  "Doctor Journey: Register -> Complete profile -> Review requests -> Consult and update status -> Check feedback -> Maintain clinic data",
  "Admin Journey: Sign in -> Review metrics -> Approve doctors -> Resolve complaints -> Monitor quality trends",
];

const auraFutureEnhancements = [
  "E-prescription workflows",
  "Video consultation support",
  "Multi-language localization at scale",
  "Advanced analytics dashboards",
  "Stronger clinical decision-support models",
  "Cloud messaging and reminder automation",
];

async function NexusPage() {
  const nexusImages = await getProjectImageList("Nexus");

  return (
    <main className="nexus-page-bg relative z-[1] min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="nexus-aurora nexus-aurora-a" />
        <div className="nexus-aurora nexus-aurora-b" />
        <div className="nexus-orb nexus-orb-a" />
        <div className="nexus-orb nexus-orb-b" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-24 md:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 rounded-lg border border-cyan-200/30 bg-cyan-50/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#d9f4ff] transition-colors hover:bg-cyan-50/20"
          >
            <span>←</span>
            Back to Projects
          </Link>

          <div className="rounded-full border border-cyan-300/25 bg-black/25 px-3 py-1 text-xs text-[#bdebf2]/90">
            /projects/nexus-ai
          </div>
        </div>

        <section className="nexus-hero nexus-panel mb-8 overflow-hidden rounded-3xl p-6 md:p-10">
          <div className="max-w-4xl">
            <span className="inline-flex rounded-full border border-cyan-300/35 bg-cyan-400/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9de8f4]">
              Guardian AI (Nexus)
            </span>
            <h1 className="nexus-title mt-5 text-4xl font-black tracking-tight text-white md:text-6xl" style={{ fontFamily: "Syne, sans-serif" }}>
              Android-First Discipline + Health Companion
            </h1>
            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#d2f6f9]/85 md:text-base">
              Guardian AI (Nexus) is a productivity plus health companion designed to build daily discipline through a structured timeline, local reminders, and AI-assisted insights. It combines routine execution, reflection, and optional sensor integrations in one focused mobile experience.
            </p>
          </div>
        </section>

        <section className="nexus-panel mb-8 rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-black tracking-tight text-[#dafbff]">What This App Does</h2>
          <ul className="mt-4 grid gap-3 text-sm text-cyan-50/85 md:grid-cols-2">
            <li>Turns routine into a daily task timeline</li>
            <li>Sends local reminders without cloud functions</li>
            <li>Tracks activity/steps with optional watch/BLE support</li>
            <li>Adds AI chat and food analysis capabilities</li>
            <li>Supports daily review and consistency reporting</li>
          </ul>
        </section>

        <section className="mb-8 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-[#dafbff]">Key Features</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <NexusListBlock title="Discipline and Timeline" items={nexusKeyFeatures.slice(0, 2)} />
            <NexusListBlock title="Smart Reminders (Local-Only)" items={nexusKeyFeatures.slice(2, 4)} />
            <NexusListBlock title="Reports and Reflection" items={nexusKeyFeatures.slice(4, 6)} />
            <NexusListBlock title="Health, Sensors, Integrations" items={nexusKeyFeatures.slice(6)} />
          </div>
        </section>

        <section className="nexus-panel mb-8 rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-black tracking-tight text-[#dafbff]">Screens / Pages Included</h2>
          <ul className="mt-4 grid gap-2 text-sm text-cyan-50/85 sm:grid-cols-2 lg:grid-cols-3">
            {nexusScreens.map((screen) => (
              <li key={screen} className="rounded-lg border border-cyan-300/20 bg-[#071619]/70 px-3 py-2">
                {screen}
              </li>
            ))}
          </ul>
        </section>

        <section className="nexus-panel mb-8 rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-black tracking-tight text-[#dafbff]">App Flow</h2>
          <div className="mt-4 grid gap-3">
            {nexusFlow.map((step, index) => (
              <div key={step} className="rounded-xl border border-cyan-300/25 bg-[#07181d]/70 p-4">
                <h3 className="text-base font-bold text-[#d8fbff]">Step {index + 1}</h3>
                <p className="mt-1 text-sm text-[#c9f0f3]/85">{step}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="nexus-panel mb-8 rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-black tracking-tight text-[#dafbff]">Screens (Detailed)</h2>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {nexusDetailed.map((section) => (
              <NexusListBlock key={section.title} title={section.title} items={section.points} />
            ))}
          </div>
        </section>

        <section className="nexus-panel mb-8 rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-black tracking-tight text-[#dafbff]">Tech Overview</h2>
          <ul className="mt-4 grid gap-2 text-sm text-cyan-50/85 md:grid-cols-2">
            {nexusTechOverview.map((item) => (
              <li key={item} className="rounded-lg border border-cyan-300/20 bg-[#071619]/70 px-3 py-2">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="nexus-panel mb-8 rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-black tracking-tight text-[#dafbff]">Privacy</h2>
          <ul className="mt-4 grid gap-2 text-sm text-cyan-50/85">
            <li>The app uses Firebase for user data storage.</li>
            <li>Notifications are generated locally on-device.</li>
          </ul>
        </section>

        <section className="nexus-panel mb-8 rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-black tracking-tight text-[#dafbff]">Contact</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#d2f6f9]/85 md:text-base">
            If you want the APK, a demo build, or a walkthrough video:
          </p>
          <p className="mt-2 text-sm font-semibold text-[#9de8f4]">khizarlodhi04@gmail.com</p>
        </section>

        <section className="space-y-5">
          <h2 className="text-2xl font-black tracking-tight text-[#dafbff]">Visual Gallery</h2>
          <NexusLightboxGallery files={nexusImages} projectFolder="Nexus" />
        </section>
      </div>
    </main>
  );
}

async function AuraHealthPage() {
  const auraImages = await getProjectImageList("AuraHealth");

  return (
    <main className="aura-page-bg relative z-[1] min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="aura-aurora aura-aurora-a" />
        <div className="aura-aurora aura-aurora-b" />
        <div className="aura-orb aura-orb-a" />
        <div className="aura-orb aura-orb-b" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-24 md:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 rounded-lg border border-emerald-200/30 bg-emerald-50/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#e8fff7] transition-colors hover:bg-emerald-50/20"
          >
            <span>←</span>
            Back to Projects
          </Link>

          <div className="rounded-full border border-emerald-300/25 bg-black/25 px-3 py-1 text-xs text-[#caf7ea]/90">
            /projects/aura-health
          </div>
        </div>

        <section className="aura-hero aura-panel mb-8 overflow-hidden rounded-3xl p-6 md:p-10">
          <div className="max-w-4xl">
            <span className="inline-flex rounded-full border border-emerald-300/35 bg-emerald-400/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9cf5dd]">
              Aura Health
            </span>
            <h1 className="aura-title mt-5 text-4xl font-black tracking-tight text-white md:text-6xl" style={{ fontFamily: "Syne, sans-serif" }}>
              Smart Healthcare Platform
            </h1>
            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#d5ffef]/85 md:text-base">
              Aura Health is a complete healthcare management platform built with Flutter, Firebase, and a hybrid AI engine (offline plus online). It connects patients, doctors, and administrators in one production-style system supporting discovery, appointment booking, consultation support, follow-up, and quality monitoring.
            </p>
          </div>
        </section>

        <section className="aura-panel mb-8 rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-black tracking-tight text-[#e9fff9]">Why This Project</h2>
          <ul className="mt-4 grid gap-3 text-sm text-emerald-50/85 md:grid-cols-2">
            <li>Patients can find doctors, book visits, chat, track appointments, and submit feedback.</li>
            <li>Doctors can manage schedules, patients, and clinic details in one dashboard.</li>
            <li>Admins maintain trust via approvals, complaints, and quality oversight.</li>
            <li>AI symptom checking remains usable without internet via offline intelligence.</li>
          </ul>
        </section>

        <section className="aura-panel mb-8 rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-black tracking-tight text-[#e9fff9]">Product Vision</h2>
          <ul className="mt-4 grid gap-2 text-sm text-emerald-50/85 md:grid-cols-2">
            <li>Accessible in low-connectivity environments</li>
            <li>Reliable with graceful offline behavior</li>
            <li>Transparent via ratings, feedback, and complaints</li>
            <li>Scalable multi-role architecture for future expansion</li>
          </ul>
        </section>

        <section className="mb-8 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-[#e9fff9]">Core System Capabilities</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {auraCoreCapabilities.map((capability) => (
              <AuraListBlock key={capability.title} title={capability.title} items={capability.points} />
            ))}
          </div>
        </section>

        <section className="mb-8 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-[#e9fff9]">Feature Breakdown by User Role</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <AuraListBlock title="Patient Features" items={auraRoleFeatures.patient} />
            <AuraListBlock title="Doctor Features" items={auraRoleFeatures.doctor} />
            <AuraListBlock title="Admin Features" items={auraRoleFeatures.admin} />
          </div>
        </section>

        <section className="aura-panel mb-8 rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-black tracking-tight text-[#e9fff9]">AI Module Details</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#d5ffef]/85 md:text-base">
            The AI symptom checker is architected for constrained environments with offline-first support, curated symptom logic, fast response times, confidence-oriented wording, and strong medical disclaimer flow. Online mode improves prediction depth when available, while offline mode preserves continuity.
          </p>
        </section>

        <section className="mb-8 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-[#e9fff9]">Architecture Overview</h2>
          <div className="grid gap-4 lg:grid-cols-3">
            {auraArchitecture.map((layer) => (
              <AuraListBlock key={layer.title} title={layer.title} items={layer.points} />
            ))}
          </div>
        </section>

        <section className="aura-panel mb-8 rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-black tracking-tight text-[#e9fff9]">Technology Stack</h2>
          <ul className="mt-4 grid gap-2 text-sm text-emerald-50/85 md:grid-cols-2">
            {auraTechStack.map((item) => (
              <li key={item} className="rounded-lg border border-emerald-300/20 bg-[#061712]/70 px-3 py-2">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="aura-panel mb-8 rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-black tracking-tight text-[#e9fff9]">Non-Functional Strengths</h2>
          <ul className="mt-4 grid gap-2 text-sm text-emerald-50/85 md:grid-cols-2">
            {auraNonFunctional.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="aura-panel mb-8 rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-black tracking-tight text-[#e9fff9]">Typical User Journeys</h2>
          <div className="mt-4 grid gap-3">
            {auraJourneys.map((journey) => (
              <div key={journey} className="rounded-xl border border-emerald-300/25 bg-[#061a14]/70 p-4 text-sm text-[#d5ffef]/85">
                {journey}
              </div>
            ))}
          </div>
        </section>

        <section className="aura-panel mb-8 rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-black tracking-tight text-[#e9fff9]">Setup and Run</h2>
          <div className="mt-4 space-y-4 text-sm text-emerald-50/85">
            <div>
              <h3 className="font-bold text-[#e9fff9]">Prerequisites</h3>
              <ul className="mt-2 grid gap-1 md:grid-cols-2">
                <li>Flutter SDK</li>
                <li>Dart SDK</li>
                <li>Firebase project</li>
                <li>Android Studio or VS Code with Flutter extension</li>
                <li>Python 3.8+ (for online AI mode)</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-[#e9fff9]">Quick Start</h3>
              <pre className="mt-2 overflow-x-auto rounded-lg border border-emerald-300/20 bg-[#03110d] p-3 text-xs text-emerald-100/90">flutter pub get{"\n"}flutter run</pre>
            </div>

            <div>
              <h3 className="font-bold text-[#e9fff9]">Optional: Start Online AI Service</h3>
              <pre className="mt-2 overflow-x-auto rounded-lg border border-emerald-300/20 bg-[#03110d] p-3 text-xs text-emerald-100/90">cd &quot;ai model&quot;{"\n"}pip install -r requirements.txt{"\n"}python api.py</pre>
            </div>

            <div>
              <h3 className="font-bold text-[#e9fff9]">Build Android APK</h3>
              <pre className="mt-2 overflow-x-auto rounded-lg border border-emerald-300/20 bg-[#03110d] p-3 text-xs text-emerald-100/90">flutter build apk --release</pre>
            </div>
          </div>
        </section>

        <section className="aura-panel mb-8 rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-black tracking-tight text-[#e9fff9]">Medical and Safety Notice</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#d5ffef]/85 md:text-base">
            Aura Health AI symptom checker is a decision-support aid, not a medical diagnosis system. Users should consult licensed healthcare professionals for clinical decisions, emergency care, and treatment plans.
          </p>
        </section>

        <section className="aura-panel mb-8 rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-black tracking-tight text-[#e9fff9]">Ideal Use Cases</h2>
          <ul className="mt-4 grid gap-2 text-sm text-emerald-50/85 md:grid-cols-2">
            <li>Academic final-year healthcare software projects</li>
            <li>Portfolio demo for Flutter + Firebase + AI integration</li>
            <li>Prototype deployment for clinics and telehealth pilots</li>
            <li>Offline-capable health assistant in low-connectivity regions</li>
          </ul>
        </section>

        <section className="aura-panel mb-8 rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-black tracking-tight text-[#e9fff9]">Future Enhancements</h2>
          <ul className="mt-4 grid gap-2 text-sm text-emerald-50/85 md:grid-cols-2">
            {auraFutureEnhancements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="aura-panel mb-8 rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-black tracking-tight text-[#e9fff9]">Project Status</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#d5ffef]/85 md:text-base">
            This project is actively structured as a full-featured healthcare platform MVP with integrated AI support and multi-role workflows.
          </p>
        </section>

        <section className="space-y-5">
          <h2 className="text-2xl font-black tracking-tight text-[#e9fff9]">Visual Gallery</h2>
          <AuraLightboxGallery files={auraImages} projectFolder="AuraHealth" />
        </section>
      </div>
    </main>
  );
}

async function QRPage() {
  const [adminFiles, mobileFiles] = await Promise.all([
    getProjectImageList("QR/Admin_images"),
    getProjectImageList("QR/mobile_images"),
  ]);

  return (
    <main className="relative z-[1] min-h-screen overflow-hidden bg-[#030712]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[10%] top-[5%] h-[400px] w-[400px] rounded-full bg-indigo-500/10 blur-[120px]" />
        <div className="absolute right-[10%] bottom-[5%] h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-24 md:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 rounded-lg border border-indigo-200/30 bg-indigo-50/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#d9e4ff] transition-colors hover:bg-indigo-50/20"
          >
            <span>←</span> Back to Projects
          </Link>
          <div className="rounded-full border border-indigo-300/25 bg-black/25 px-3 py-1 text-xs text-[#bdccf2]/90">
            /projects/qr-toll
          </div>
        </div>

        <section className="mb-8 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md md:p-10">
          <div className="max-w-4xl">
            <span className="inline-flex rounded-full border border-indigo-300/35 bg-indigo-400/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9db7f4]">
              QR Toll Plaza System
            </span>
            <h1 className="mt-5 text-4xl font-black tracking-tight text-white md:text-6xl" style={{ fontFamily: "Syne, sans-serif" }}>
              Smart Monitoring & Tracking System
            </h1>
            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#d2dcf9]/85 md:text-base">
              A comprehensive smart toll management system designed to automate toll collection, monitor vehicle movement, and enhance security using QR codes, AI cameras, and real-time tracking. This project integrates ANPR, GPS tracking, and intelligent alert mechanisms.
            </p>
          </div>
        </section>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm">
            <h3 className="text-lg font-black text-indigo-200">Core Features</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              <li className="flex gap-2"><span className="text-indigo-400">●</span> Unique QR assigned to each vehicle</li>
              <li className="flex gap-2"><span className="text-indigo-400">●</span> AI Number Plate Recognition (ANPR)</li>
              <li className="flex gap-2"><span className="text-indigo-400">●</span> Automated Toll Payment deductions</li>
              <li className="flex gap-2"><span className="text-indigo-400">●</span> Real-time GPS-based Live Tracking</li>
              <li className="flex gap-2"><span className="text-indigo-400">●</span> Admin Dashboard for monitoring</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm">
            <h3 className="text-lg font-black text-blue-200">Advanced Features</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              <li className="flex gap-2"><span className="text-blue-400">●</span> Live Speed Detection & Monitoring</li>
              <li className="flex gap-2"><span className="text-blue-400">●</span> Auto Challan & Status Tracking</li>
              <li className="flex gap-2"><span className="text-blue-400">●</span> Simulated Auto FIR for violations</li>
              <li className="flex gap-2"><span className="text-blue-400">●</span> AI Activity & Suspicious Detection</li>
              <li className="flex gap-2"><span className="text-blue-400">●</span> Rest Area Smart Tracking</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm md:col-span-2 lg:col-span-1">
            <h3 className="text-lg font-black text-cyan-200">Mobile Capabilities</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              <li className="flex gap-2"><span className="text-cyan-400">●</span> Vehicle Registration (QR linked)</li>
              <li className="flex gap-2"><span className="text-cyan-400">●</span> Live Speed Check & Travel History</li>
              <li className="flex gap-2"><span className="text-cyan-400">●</span> Toll & Challan Payment History</li>
              <li className="flex gap-2"><span className="text-cyan-400">●</span> Car Ownership Transfer System</li>
            </ul>
          </div>
        </div>

        <section className="mb-8 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm md:p-8">
          <h2 className="text-2xl font-black text-white" style={{ fontFamily: "Syne, sans-serif" }}>System Workflow</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "QR Scanning & ANPR Detection",
              "Data Verification & Auto Toll Deduction",
              "GPS Tracking & Speed Monitoring",
              "Rest Area Entry (Tracking OFF)",
              "Rest Area Exit (Tracking ON)",
              "Violation -> Auto Challan Generation",
              "Next Toll Revalidation",
              "Secure Data Storage & Logging"
            ].map((step, i) => (
              <div key={i} className="rounded-xl border border-indigo-400/20 bg-indigo-400/5 p-4 transition-colors hover:bg-indigo-400/10">
                <span className="text-xs font-bold text-indigo-400 uppercase">Step {i + 1}</span>
                <p className="mt-1 text-sm text-slate-200">{step}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-8 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm md:p-8">
          <h2 className="text-2xl font-black text-white mb-4" style={{ fontFamily: "Syne, sans-serif" }}>Technologies Used</h2>
          <div className="flex flex-wrap gap-3">
            {["React/Flutter", "Node.js/Django", "Firebase/MySQL", "OpenCV", "TensorFlow", "Google Maps API"].map(tech => (
              <span key={tech} className="rounded-lg border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-white">
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black text-white" style={{ fontFamily: "Syne, sans-serif" }}>Visual Gallery</h2>
            {adminFiles.length === 0 && mobileFiles.length === 0 && (
              <span className="text-[10px] uppercase tracking-widest text-red-400 bg-red-400/10 px-2 py-1 rounded border border-red-400/20">
                No local assets found
              </span>
            )}
          </div>
          <QRLightboxGallery adminFiles={adminFiles} mobileFiles={mobileFiles} />
        </section>
      </div>
    </main>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: { id: string };
}) {
  const id = params.id;

  if (id === "mealgo") {
    return <MealGoPage />;
  }

  if (id === "nexus-ai") {
    return <NexusPage />;
  }

  if (id === "aura-health") {
    return <AuraHealthPage />;
  }

  if (id === "qr-toll") {
    return <QRPage />;
  }

  const fileName = projectFileById[id];

  let markdown = "";
  if (fileName) {
    const filePath = path.join(process.cwd(), "assets", fileName);
    try {
      markdown = await fs.readFile(filePath, "utf8");
    } catch {
      markdown = "";
    }
  }

  const html = markdown
    ? marked.parse(markdown, { gfm: true, breaks: true })
    : `<h1>Project Details</h1><p>Details for this project aren’t available yet.</p>`;

  return (
    <main className="relative z-[1] min-h-screen bg-[#03080d]">
      <div className="mx-auto w-full max-w-5xl px-6 pt-24 pb-20">
        <div className="mb-10 flex items-center justify-between gap-4">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white/85 transition-colors hover:bg-white/10"
          >
            <span>←</span>
            Back to Projects
          </Link>

          <div className="text-xs text-white/40">/projects/{id}</div>
        </div>

        <article
          className="prose prose-invert max-w-none prose-headings:font-black prose-headings:tracking-tight prose-headings:text-white prose-p:text-white/70 prose-li:text-white/70 prose-strong:text-white prose-a:text-cyan-300 prose-a:underline prose-a:underline-offset-4 hover:prose-a:text-cyan-200 prose-hr:border-white/10 prose-pre:bg-black/40 prose-pre:border prose-pre:border-white/10"
          style={{ fontFamily: "Syne, sans-serif" }}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </main>
  );
}
