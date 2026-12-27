import type { Insight } from "./types";

export const nativeOrCrossPlatform: Insight = {
  slug: "native-or-cross-platform",
  category: "Mobile apps",
  title: "Native or cross-platform for your mobile app?",
  summary:
    "One shared app for Android and iPhone, or a separate app for each? See what the choice means for your budget, launch date, user experience and upkeep.",
  readMore: "See the comparison",
  seo: {
    title: "Native vs Cross-Platform Apps: How to Choose",
    description:
      "Native or cross-platform? Compare cost, speed, device features and upkeep, see where Flutter and React Native fit, and use a simple decision matrix.",
    primaryKeyword: "native vs cross-platform development",
    secondaryKeywords: [
      "Flutter vs React Native",
      "mobile app development strategy",
      "native mobile app development",
    ],
    intent: "Commercial investigation: a founder or product owner planning a first or replacement app.",
  },
  reviewed: "2026-12-27",
  services: ["mobile-apps", "ui-ux-design", "saas-development"],
  end: {
    title: "Planning an app?",
    text: "Tell us who it is for, what it must do and which features worry you. We will suggest an approach, explain the reasoning and say so if a mobile website would serve you better.",
  },
  body: [
    {
      text: "An app is a long commitment. It has to be updated for new phones, new operating systems and new store rules for as long as customers use it. The way it is built decides how many versions you maintain, which developers you need and how quickly an improvement reaches everyone.",
    },
    {
      text: "That is why the choice between native and cross-platform belongs in a business discussion, not only a technical one. Either can produce an excellent app. Either can also be the wrong choice for a particular product. What matters is which compromises you can live with.",
    },
    { heading: "What native development means" },
    {
      text: "A native app is written for one operating system with the tools its maker provides. On Android that usually means Kotlin and Jetpack Compose. On iPhone it means Swift and SwiftUI. To serve both groups of customers, you build and maintain two apps that share a design and a server, but little or no app code.",
    },
    {
      list: [
        "**Platform features.** Native apps can use new operating system features as soon as Apple or Google releases them, without waiting for a framework or plugin.",
        "**Performance.** There is no additional framework between the app and the system, which helps with demanding graphics, audio, video and background work. A badly written native app can still be slow.",
        "**Familiar behaviour.** Navigation, text selection and accessibility settings follow each platform’s conventions with less extra effort.",
        "**Two streams of work.** Each feature is built, tested and released twice. The two apps also drift apart unless someone keeps them in step.",
      ],
    },
    {
      text: "Native does not have to mean both platforms at once. If nearly all your users carry one type of phone, as with a company-issued device, a single native app may be the simplest option of all.",
    },
    { heading: "What cross-platform development means" },
    {
      text: "A cross-platform app uses one main codebase to produce both an Android and an iPhone app. Customers still download it from the usual stores. The two best-known options are React Native and Flutter, and they work in noticeably different ways.",
    },
    { subheading: "React Native" },
    {
      text: "React Native, started by Meta, uses JavaScript or TypeScript and the React approach common in web development. Its core components are turned into the matching Android and iOS views, so much of the interface consists of real platform controls. It is a natural fit for a business that already has a React web team, although mobile work still needs mobile knowledge.",
    },
    { subheading: "Flutter" },
    {
      text: "Flutter, created by Google, uses the Dart language. It draws its own interface instead of relying on the platform’s controls. That makes it easier to give a branded design the same appearance on every phone. The trade-off is that matching each platform’s latest look depends on Flutter’s own components or on extra design work.",
    },
    { subheading: "What shared code does and does not save" },
    {
      text: "Cross-platform development reduces duplicated effort when the two apps do largely the same thing. The saving shrinks when they do not. Payments, notifications, Bluetooth, widgets and background tasks may need separate setup or native code for each platform. Testing is not halved either, because customers will still use both kinds of phone.",
    },
    {
      text: "There is a middle option too. Kotlin Multiplatform lets teams share business rules, such as pricing or offline sync, while keeping fully native screens. It suits teams with strong Android skills that want native interfaces without writing the same logic twice.",
    },
    { heading: "Native and cross-platform side by side" },
    {
      table: {
        caption: "How the two approaches compare for a business",
        columns: ["Factor", "Native", "Cross-platform"],
        rows: [
          [
            "Development cost",
            "Usually higher for two platforms, as most app work is done twice. Competitive if you need only one.",
            "Often lower when features are shared. The gap narrows with heavy custom or device-specific work.",
          ],
          [
            "Timeline",
            "Two teams can work at once, but both must finish. Launching on one platform first is an option.",
            "One team can often reach both stores sooner. Difficult integrations can cancel out the gain.",
          ],
          [
            "Performance",
            "The safest choice for demanding graphics, media and sensors.",
            "Good enough for most business apps when well built. Test the heaviest screen on an older phone.",
          ],
          [
            "Interface flexibility",
            "Closest to each platform’s conventions and newest design features.",
            "Strong for one consistent brand look. Following each platform closely takes more care.",
          ],
          [
            "Device features",
            "Direct access to everything the platform allows.",
            "Common features are covered by plugins. Unusual ones may need native code.",
          ],
          [
            "Maintenance",
            "Two codebases to update, but fewer outside dependencies.",
            "One main codebase, plus framework and plugin updates to keep up with.",
          ],
          [
            "Scalability",
            "Large teams can work separately on each platform.",
            "One team can grow the product on both. Serving more users depends mainly on the server in either case.",
          ],
          [
            "Developer availability",
            "You need both Android and iOS skills.",
            "One team can cover most of the work, but some native knowledge is still needed.",
          ],
          [
            "Long-term ownership",
            "Tied to Apple’s and Google’s own tools.",
            "Also depends on the framework’s future and on plugins staying maintained.",
          ],
        ],
      },
    },
    {
      text: "Notice what the table does not say. Cross-platform is not always cheaper, and native is not always faster. Design quality, the amount of data on screen and the speed of your server often affect how fast an app feels more than the framework does.",
    },
    { heading: "When native is the better investment" },
    {
      list: [
        "**High-performance products.** Video editing, augmented reality or live audio, where a short delay ruins the experience.",
        "**Complex hardware.** A medical or industrial device that must stay connected over Bluetooth for hours, including in the background.",
        "**Platform-led experiences.** Products built around widgets, watches, in-car screens or the newest system features.",
        "**Specialised system access.** Apps that depend on background location, device management or low-level security functions.",
      ],
    },
    {
      text: "The common thread is that the difficult part of the product is the phone itself. If your advantage depends on getting the most from the device, saving on shared code can become a false economy, because the hardest parts are written natively in any case.",
    },
    { heading: "When cross-platform is the better investment" },
    {
      list: [
        "**A startup’s first version.** You need to learn whether people want the product before paying to perfect it twice.",
        "**Business and field apps.** Forms, photos, job lists and approvals behave in much the same way on both platforms.",
        "**Customer apps.** Booking, ordering, loyalty and account management depend on clear screens and a reliable server more than on special hardware.",
        "**Products released together.** Both groups of customers expect the same features on the same day.",
      ],
    },
    {
      text: "Here the value lies in the service behind the app. Shared code lets a small team spend more of its time on that service. It is still wise to keep part of the budget for platform differences and testing on real devices.",
    },
    {
      cta: {
        text: "If one feature could decide the approach, such as Bluetooth or offline use, test that feature first. A small technical trial costs less than changing direction halfway.",
        label: "Explore mobile app development",
        href: "/services/mobile-apps",
      },
    },
    { heading: "Flutter or React Native?" },
    {
      text: "Once cross-platform makes sense, owners often ask which framework is best. Both are mature and used in demanding products, so your circumstances matter more than a general ranking.",
    },
    {
      list: [
        "**Lean towards React Native** if you already have React or TypeScript developers, or want screens made mainly from standard platform controls.",
        "**Lean towards Flutter** if you want a distinctive design that looks the same everywhere, and are comfortable adopting Dart.",
        "**Check the plugins you need** for payments, maps or hardware. One well-maintained plugin can matter more than the framework itself.",
        "**Ask who will maintain it.** The framework your future team knows is usually safer than the one that wins a benchmark.",
      ],
    },
    { heading: "A decision matrix" },
    {
      text: "Read across each row and mark the side that sounds more like your product. Then decide which two or three rows matter most. A strong reason in one of them outweighs several mild preferences elsewhere.",
    },
    {
      table: {
        caption: "Which way does your product point?",
        columns: ["Factor", "Points to native", "Points to cross-platform"],
        rows: [
          [
            "Budget",
            "You can fund two apps, or need only one platform",
            "One budget has to cover both platforms",
          ],
          ["Target users", "Nearly all on one platform", "Spread across Android and iPhone"],
          [
            "Product complexity",
            "The complexity is in the device: sensors, media, background work",
            "The complexity is in the service: bookings, accounts, orders",
          ],
          [
            "Performance needs",
            "Small delays would make the product fail",
            "Smooth lists, forms and maps are enough",
          ],
          ["Time to market", "You can launch on one platform first", "Both platforms are needed at launch"],
          [
            "Long-term maintenance",
            "You can keep Android and iOS skills on hand",
            "One small team will look after everything",
          ],
        ],
      },
    },
    { heading: "Costs that arrive after launch" },
    {
      text: "Whichever approach you choose, the app on the phone is only part of the product. Accounts, data, notifications and the admin area cost about the same either way, and they are easy to leave out of an early estimate.",
    },
    {
      text: "Store rules also change on their own schedule. Since April 2026 Apple has required uploads to be built with Xcode 26 or later. Since 31 August 2026, new apps and updates on Google Play have had to target Android 16. An app that falls too far behind becomes unavailable to new users with newer Android phones. An app left untouched will need work eventually, so agree who will do it and set aside a yearly maintenance budget.",
    },
    { heading: "Mistakes to avoid" },
    {
      list: [
        "**Choosing by hourly rate.** Compare the cost of building and running the app for three years, not only version one.",
        "**Assuming one codebase means one test.** Plan testing on real Android phones and iPhones, including older ones.",
        "**Copying a famous app’s technology.** A company with hundreds of engineers has different limits from yours.",
        "**Building an app when a website would do.** If most people will use it once or twice, a good [mobile website](/services/web-development) removes the download altogether.",
        "**Letting the supplier own the accounts.** The store accounts and source code should be under your company’s control.",
      ],
    },
    { heading: "Our recommendation" },
    {
      text: "For a typical business app needed on both platforms, start by assuming cross-platform and look for a reason not to use it. For a product whose value depends on the device, begin with native and look for parts worth sharing. In both cases, let evidence settle it:",
    },
    {
      steps: [
        "Write down the one task the app must do better than any alternative.",
        "List every phone feature it needs and mark the unusual ones.",
        "Build a small trial of the riskiest feature and run it on an ordinary phone.",
        "Compare three-year costs, including maintenance and the team you would need.",
        "Check the plan against your roadmap. A feature due next year may change today’s answer.",
      ],
    },
    {
      text: "The right decision is the one that fits your product, your people and your next few years. Specialist advice earns its fee when the riskiest feature is unclear, or when you have been given two confident proposals that disagree.",
    },
    {
      sources: [
        {
          title: "Core Components and Native Components",
          publisher: "React Native",
          url: "https://reactnative.dev/docs/intro-react-native-components",
        },
        {
          title: "Platform-Specific Code",
          publisher: "React Native",
          url: "https://reactnative.dev/docs/platform-specific-code",
        },
        {
          title: "Flutter architectural overview",
          publisher: "Flutter",
          url: "https://docs.flutter.dev/resources/architectural-overview",
        },
        { title: "Kotlin Multiplatform", publisher: "Kotlin", url: "https://kotlinlang.org/multiplatform/" },
        {
          title: "Target API level requirement",
          publisher: "Android Developers",
          url: "https://developer.android.com/google/play/requirements/target-sdk",
        },
        {
          title: "Upcoming Requirements",
          publisher: "Apple Developer",
          url: "https://developer.apple.com/news/upcoming-requirements/",
        },
      ],
    },
  ],
};
