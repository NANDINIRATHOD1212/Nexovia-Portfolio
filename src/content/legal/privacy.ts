import type { LegalDocument } from "./types";

/**
 * Draft for review by an advocate qualified in India. See details.ts for the blanks to fill in.
 *
 * This describes what the website does today: three forms emailed through Resend to a Google inbox,
 * an optional Cal.com calendar, WhatsApp links, a short-lived IP check, and no cookies or analytics.
 * Update it BEFORE adding analytics, cookies, a chatbot, a CRM, a newsletter, accounts or online payments.
 */
export const privacy: LegalDocument = {
  title: "Privacy Policy",
  description:
    "What personal data Nexovia Technologies collects through its website and projects, why we use it, who receives it, and how to make a privacy request.",
  path: "/privacy-policy",
  intro:
    "This policy explains what personal data we collect, why we need it, who receives it and the choices you have.",
  related: { label: "Terms and Conditions", href: "/terms" },
  sections: [
    {
      id: "introduction",
      title: "Introduction",
      clauses: [
        "This Privacy Policy is issued by {{legalName}}, which carries on business as Nexovia Technologies (**Nexovia**, **we**, **us** or **our**). We provide website, app, software, automation and related technology services.",
        "**Personal data** means information about a person who can be identified by it, directly or together with other information.",
        {
          text: "In short:",
          items: [
            "we collect the details you choose to send us, and limited technical data needed to run and protect this website;",
            "we use them to reply to you, provide our services and meet our legal duties;",
            "this website does not set advertising or analytics cookies; and",
            "we do not sell personal data.",
          ],
        },
        {
          text: "We have written this policy with these laws in mind, each to the extent that it applies to us:",
          items: [
            "the Information Technology Act, 2000 and the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011;",
            "the Digital Personal Data Protection Act, 2023 (**DPDP Act**) and the Digital Personal Data Protection Rules, 2025, whose provisions come into force in stages; and",
            "data protection laws of other places, such as the General Data Protection Regulation (**GDPR**) in the European Union and its equivalent in the United Kingdom.",
          ],
        },
        "Mentioning a law here does not mean that every part of it applies to every person or activity.",
      ],
    },
    {
      id: "scope",
      title: "Scope of This Policy",
      clauses: [
        {
          text: "This policy applies to personal data about:",
          items: [
            "visitors to this website;",
            "people who contact us, request a free review or book a meeting;",
            "clients and their staff who work with us; and",
            "suppliers and other business contacts.",
          ],
        },
        "For the activities above, we decide why and how personal data is used. The DPDP Act calls this role a data fiduciary, and the GDPR calls it a controller.",
        "When we build or support a system for a client, that system may contain data about the client’s own customers or staff. The client normally decides how that data is used, and we act on its instructions. If you are a customer of one of our clients, please read that client’s privacy notice and contact it first.",
        "This policy does not cover websites, apps and services run by other organisations. See [[links]].",
        "Our [Terms and Conditions](/terms) cover the use of this website and our services.",
      ],
    },
    {
      id: "types",
      title: "Types of Information We Collect",
      clauses: [
        "The information we hold depends on how you deal with us.",
        {
          table: {
            caption: "Information we may collect",
            columns: ["Type", "Examples", "When we collect it"],
            rows: [
              [
                "Contact details",
                "Name, email address, phone number, company",
                "When you contact us or become a client",
              ],
              [
                "Enquiry details",
                "Service needed, industry, goals, budget range, stage, website or app link",
                "When you complete a form or write to us",
              ],
              ["Meeting details", "Preferred time and topic", "When you ask for or book a meeting"],
              ["Project details", "Requirements, approvals, files, account access", "When we work together"],
              [
                "Billing details",
                "Billing name, address, tax details, invoices, payment records",
                "When you buy paid services",
              ],
              [
                "Technical data",
                "IP address and basic request information",
                "When your browser connects to this website",
              ],
            ],
          },
        },
        "We do not ask for sensitive details, such as passwords, bank or card details, health information, biometric data or government identity numbers, through this website. Please do not include them in a form or message.",
      ],
    },
    {
      id: "provided",
      title: "Information Provided Directly by Users",
      clauses: [
        {
          text: "This website has three forms. They ask for:",
          items: [
            "**Project enquiry:** your name, email address, the service you need and a description of your goals. You may also add your company, phone number, industry, budget and project stage.",
            "**Free review:** your name, email address, a link to your website or app, and the main problem you want us to look at.",
            "**Meeting request:** your name, email address and a suggested time.",
          ],
        },
        "Required fields are the information we need to answer you. If you leave them out, the form cannot be sent. You can still contact us by email, phone or WhatsApp.",
        "We also receive what you choose to tell us by email, phone, WhatsApp or in a meeting.",
        "If you give us information about someone else, please make sure that you are allowed to share it and that the person knows.",
      ],
    },
    {
      id: "automatic",
      title: "Automatically Collected Information",
      clauses: [
        "Like any website, ours receives your IP address and basic request information, such as the page requested and browser type, so that it can send pages to your device.",
        "When you submit a form, our server uses your IP address to limit repeated submissions. It holds the address and the time in temporary memory for this check. We do not add them to your enquiry or save them in a database.",
        "The forms also contain a hidden field and measure how long the form was open. These checks help us block automated spam and are not used to profile you.",
        "Our hosting provider may keep server and security logs that include IP addresses, for its own retention period. If a form cannot be delivered, a technical error may also be recorded.",
        "We do not use this information to identify you personally unless it is necessary to investigate misuse or a security incident.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies and Similar Technologies",
      clauses: [
        "Cookies are small files that a website stores on your device. The pages of this website do not currently set cookies of our own, and do not use advertising, analytics or social media tracking cookies.",
        "Our fonts and images are served from this website, so viewing its pages does not send a request to an outside font provider.",
        "Our booking page may show an online calendar provided by Cal.com. If it does, it loads only when you open the booking screen. Cal.com may then receive your IP address and use its own cookies or similar technologies under its own policy. If no calendar is shown, the page uses our own meeting request form.",
        "Other websites may set cookies after you follow a link to them.",
        "You can block or delete cookies in your browser settings. This website will continue to work without them.",
        "If we later introduce cookies that are not strictly necessary, we will update this policy and ask for consent first where the law requires it.",
      ],
    },
    {
      id: "use",
      title: "How We Use Personal Information",
      clauses: [
        {
          text: "We use personal data to:",
          items: [
            "reply to enquiries and prepare free reviews;",
            "arrange meetings and prepare quotations and proposals;",
            "plan, deliver and support projects;",
            "manage client relationships, invoices and payments;",
            "protect this website and our systems from misuse;",
            "improve our website and services, using feedback and general information where possible;",
            "send service messages and relevant business communications; and",
            "meet legal duties and deal with claims.",
          ],
        },
        "We do not sell or rent personal data, and we do not use enquiry details for third-party advertising.",
        "We do not use personal data from this website to make decisions by automated means alone that have a legal or similarly serious effect on you.",
        "If we need to use personal data for a new purpose that is not compatible with the reason we collected it, we will tell you and obtain consent where the law requires it.",
      ],
    },
    {
      id: "basis",
      title: "Purpose and Legal Basis of Processing",
      clauses: [
        "The law that applies to you determines the legal basis we need. The table shows the basis we expect to rely on.",
        {
          table: {
            caption: "Why we use personal data and on what basis",
            columns: ["Purpose", "In India", "Where the GDPR applies"],
            rows: [
              [
                "Answering enquiries and preparing reviews or quotations",
                "Consent, or details you voluntarily give us for that purpose",
                "Steps you ask for before a contract, or our legitimate interest in replying",
              ],
              [
                "Delivering and supporting projects",
                "Consent or another use the law permits",
                "Performance of a contract, or our legitimate interest in working with a client’s staff",
              ],
              [
                "Invoices, tax and accounting",
                "Compliance with legal duties",
                "Legal obligation and performance of a contract",
              ],
              [
                "Security and prevention of misuse",
                "Uses the law permits, including reasonable security duties",
                "Our legitimate interest in keeping our systems safe",
              ],
              [
                "Optional marketing messages",
                "Consent",
                "Consent, or legitimate interest where the law allows",
              ],
              [
                "Legal claims and official requests",
                "Compliance with law and protection of legal rights",
                "Legal obligation, or our legitimate interest in handling claims",
              ],
            ],
          },
        },
        "Where we rely on consent, you may withdraw it at any time by writing to us. This does not affect anything done lawfully before you withdrew it. We may then be unable to continue with a request that depends on that information.",
        "Where we rely on legitimate interests, we consider whether your interests and rights outweigh ours.",
      ],
    },
    {
      id: "enquiries",
      title: "Contact Forms and Business Enquiries",
      clauses: [
        "When you send a form, our server checks it and passes it to an email delivery service, Resend, which sends it to our business inbox provided by Google. This website does not store form submissions in a database of its own.",
        "We use the details to answer you, ask relevant questions and, where suitable, prepare a review, quotation or proposal.",
        "For a free review, we look at the public pages of the website or app you share. We will not try to enter private areas unless you have authorised us and given us access.",
        "If a form cannot be delivered, the page tells you. It then offers a way to copy your message or send it through WhatsApp. Nothing is sent by those routes until you choose to send it.",
        "If you contact us on WhatsApp, your messages and phone number are also handled by WhatsApp under its own terms and privacy policy. Please use email if you prefer not to use it.",
      ],
    },
    {
      id: "projects",
      title: "Client and Project Information",
      clauses: [
        "For paid work, we collect the information needed to agree, manage and support the project. This may include contact details of your team, requirements, meeting notes, approvals, content, technical records and support requests.",
        "If we need access to your accounts or systems, we ask for only the access the work requires. We will agree a secure way to share credentials and ask you to remove our access when it is no longer needed.",
        "We ask clients to use sample or anonymised data for development and testing where possible.",
        "If we handle personal data for a client, we do so under the client’s instructions and the agreement between us. That agreement may include separate data processing terms. See [[terms:data]].",
        "Confidential project information is also protected by [[terms:confidentiality]].",
      ],
    },
    {
      id: "billing",
      title: "Payment and Billing Information",
      clauses: [
        "This website does not take payments, and we do not collect card or bank details through it.",
        "For paid work, we keep billing names and addresses, tax details, invoices, payment dates, amounts and transaction references.",
        "If we offer an online payment method in the future or for a particular invoice, the bank or payment provider will handle your payment details under its own policy. We would normally receive only confirmation of the payment and limited reference details.",
        "Billing records may be shared with our accountants, banks and tax authorities where needed.",
      ],
    },
    {
      id: "analytics",
      title: "Website Analytics and Performance Monitoring",
      clauses: [
        "This website does not currently use an analytics or visitor tracking service.",
        "We may use server information and error records to find faults and protect the website. We do not use them to build a profile of you.",
        "If we introduce analytics, we will first update this policy to explain what is collected, who receives it, how long it is kept and how to refuse it. We will ask for consent where required.",
      ],
    },
    {
      id: "third-parties",
      title: "Third-party Services and Integrations",
      clauses: [
        "We use a small number of outside services to run this website and communicate with you.",
        {
          table: {
            caption: "Outside services connected with this website",
            columns: ["Service", "What it does", "Information involved"],
            rows: [
              ["Resend", "Delivers form submissions to us by email", "Everything you enter in the form"],
              ["Google", "Provides our email inbox", "Form submissions and emails with us"],
              [
                "Website hosting provider",
                "Runs this website and processes requests",
                "IP address, request information and forms as they pass through",
              ],
              [
                "Cal.com",
                "Provides the online calendar, when one is shown on the booking page",
                "Booking details and technical data",
              ],
              [
                "WhatsApp",
                "Carries messages, only if you choose to contact us there",
                "Phone number, profile name and messages",
              ],
            ],
          },
        },
        "These providers handle information under their own terms and security arrangements. We share only what is reasonably needed for the purpose.",
        "Services used in a client’s project, such as cloud hosting, payment gateways or messaging tools, are agreed with that client and are not part of this website.",
      ],
    },
    {
      id: "ai",
      title: "AI Tools and Third-party AI Providers",
      clauses: [
        "This website does not have an AI chatbot and does not send form submissions to an AI model provider.",
        "Some client projects include AI features supplied by third-party providers. We agree the provider, the data it will receive and the available data settings with the client before using its data.",
        "We will not put a client’s confidential information or personal data into a third-party AI tool unless the client has agreed to the use of that tool.",
        "Client data is not used by us to train AI models for other clients. If a provider offers a choice about using data for training, we will discuss the setting with the client.",
        "AI output can be wrong. Our approach to human checks and responsibility is explained in [[terms:ai]].",
      ],
    },
    {
      id: "sharing",
      title: "Data Sharing and Disclosure",
      clauses: [
        {
          text: "We may share personal data only as reasonably necessary with:",
          items: [
            "our team and contractors who need it for their work and must keep it confidential;",
            "the service providers described in [[third-parties]];",
            "professional advisers, such as accountants, auditors, lawyers and insurers;",
            "courts, regulators, tax authorities or law enforcement where the law requires or permits it;",
            "a buyer or successor if all or part of our business is reorganised or transferred, subject to suitable protection; and",
            "anyone else where you have asked us to share it or have agreed.",
          ],
        },
        "Before disclosing information in response to an official request, we will consider whether the request appears valid and limit the disclosure to what is required.",
        "We do not sell personal data or share it with data brokers.",
      ],
    },
    {
      id: "retention",
      title: "Data Storage and Retention",
      clauses: [
        "We keep personal data only for as long as it is needed for the purpose for which it was collected, or for as long as the law requires.",
        {
          table: {
            caption: "How long we keep information",
            columns: ["Information", "How we decide"],
            rows: [
              [
                "Enquiries that do not lead to work",
                "Until the discussion has ended, and then for the limited period stated below",
              ],
              [
                "Client and project records",
                "For the project and support period, then for as long as needed to deal with questions or legal claims",
              ],
              [
                "Invoices and accounting records",
                "For the period required by tax, accounting and company law",
              ],
              [
                "IP addresses used for the form limit",
                "In temporary server memory only, until it is cleared or the server restarts",
              ],
              ["Hosting provider logs", "For the provider’s own retention period"],
              ["Opt-out records", "For as long as needed to make sure that we respect your choice"],
            ],
          },
        },
        "We will delete enquiries that do not lead to work within {{enquiryRetention}} of our last contact, unless we need to keep them for a legal reason.",
        "Deleted information may remain in routine backups for a limited time until it is overwritten. When data is no longer needed, we delete it or make it anonymous.",
      ],
    },
    {
      id: "security",
      title: "Data Security Measures",
      clauses: [
        "We take reasonable technical and organisational steps to protect personal data from loss, misuse and unauthorised access. They are chosen according to the nature of the information and the risk.",
        {
          text: "For this website, these steps include:",
          items: [
            "collecting only the details needed for each form;",
            "checking and limiting form submissions to reduce spam and abuse;",
            "keeping service keys on the server, not in the public pages; and",
            "not storing form submissions in a website database.",
          ],
        },
        "Access to enquiries and project information is meant only for people who need it for their work.",
        "No website, email or storage system is completely secure, so we cannot guarantee absolute security. If you believe that information you sent us is at risk, please tell us straight away using the details in [[grievance]].",
      ],
    },
    {
      id: "transfers",
      title: "International Data Transfers",
      clauses: [
        "We are based in India and work with people in other countries. Some of our service providers also operate outside India. Your information may therefore be handled in India, the United States and other countries where those providers operate.",
        "Data protection laws differ between countries. When we transfer personal data, we will follow any restrictions that apply, including restrictions notified under Indian law.",
        "If the GDPR or United Kingdom law applies to a transfer, we will use a recognised legal basis for it, such as an adequacy decision or approved contractual clauses, where one is required.",
        "You may contact us to ask about the arrangements that apply to your information.",
      ],
    },
    {
      id: "rights",
      title: "User Privacy Rights",
      clauses: [
        "You may contact us at any time about your personal data. We will consider reasonable requests even where a law does not strictly require us to.",
        {
          text: "Depending on the law that applies and the provisions in force, you may have the right to:",
          items: [
            "receive information about the personal data we hold and how we use it;",
            "have inaccurate or incomplete data corrected or updated;",
            "have data erased when there is no longer a lawful reason to keep it;",
            "withdraw consent;",
            "raise a grievance and receive a response; and",
            "under the DPDP Act, nominate someone to exercise your rights if you die or are unable to do so.",
          ],
        },
        "The rights in the DPDP Act and its rules take effect when the relevant provisions come into force.",
        "If the GDPR or United Kingdom law applies, you may also have the right to restrict or object to certain uses, to receive data in a portable form, and to complain to your local data protection authority.",
        "These rights are not absolute. For example, we may need to keep an invoice for tax purposes even if you ask us to delete it. If we cannot meet a request, we will explain why unless the law prevents us.",
      ],
    },
    {
      id: "requests",
      title: "Access, Correction and Erasure Requests",
      clauses: [
        {
          text: "To make a request, write to the privacy contact in [[grievance]] and include:",
          items: [
            "your name and the email address or phone number you used with us;",
            "what you would like us to do, such as send, correct or delete your information; and",
            "any details that will help us find it, such as the date of your enquiry.",
          ],
        },
        "We may ask for reasonable information to confirm your identity. Please do not send an identity document unless we ask for it and agree a secure method.",
        "If someone makes a request for you, we may ask for evidence of their authority.",
        "We aim to respond within {{requestTime}}, or sooner if the law requires it. If a request is complex and the law allows more time, we will tell you.",
        "We do not normally charge for a request. If the law allows a reasonable charge for an excessive or repeated request, we will tell you before continuing.",
        "If your request concerns a system we built or support for a client, we may need to pass it to that client.",
      ],
    },
    {
      id: "children",
      title: "Children’s Privacy",
      clauses: [
        "This website and our services are intended for businesses and for adults aged 18 or over. We do not knowingly collect personal data from children through this website.",
        "If you believe that a child has sent us personal data, please contact us. We will check and delete it unless the law requires us to keep it.",
        "If a client’s project is intended for children or may handle their data, the client must tell us so that suitable legal and design requirements can be considered before work begins.",
      ],
    },
    {
      id: "marketing",
      title: "Marketing Communications and Opt-out",
      clauses: [
        "Sending an enquiry does not add you to a newsletter or marketing list.",
        "We may reply to your enquiry, follow up on a proposal or send messages needed for a project. These are not marketing messages.",
        "We will send optional marketing messages only where you have agreed or the law otherwise permits it.",
        "You can opt out at any time by replying to the message or contacting us. We will stop sending marketing messages and keep only enough information to respect your choice.",
        "We may still send messages needed for an active project, invoice, security matter or legal duty.",
      ],
    },
    {
      id: "breach",
      title: "Data Breach and Incident Management",
      clauses: [
        "If we become aware of a suspected personal data breach, we will take prompt steps to contain it, find out what happened, assess the likely effect and reduce the risk of harm.",
        "We will notify affected people, clients and authorities where the law requires it, in the form and within the time the law sets.",
        "Where we notify you, we will explain in clear language what is known, the likely effect, the steps taken and what you can do to protect yourself.",
        "If a breach affects data we handle for a client, we will tell that client without undue delay after confirming it and give reasonable help.",
        "We will keep a suitable record of the incident and use what we learn to reduce the chance of it happening again.",
      ],
    },
    {
      id: "links",
      title: "Third-party Website Links",
      clauses: [
        "This website contains links to other websites, such as sources in our articles, WhatsApp and Cal.com.",
        "Those websites are run by other organisations. We do not control their content, security or privacy practices, and a link does not mean that we endorse everything on them.",
        "Please read the privacy policy of any website you visit before giving it personal data.",
      ],
    },
    {
      id: "updates",
      title: "Updates to This Privacy Policy",
      clauses: [
        "We may update this policy when our website, services, providers or legal duties change. The date at the top shows when it was last updated.",
        "If a change significantly affects how we use personal data we already hold, we will take reasonable steps to tell the people affected. We will ask for consent again where the law requires it.",
        "You may contact us for an earlier version of this policy.",
      ],
    },
    {
      id: "grievance",
      title: "Grievance Redressal and Contact Information",
      clauses: [
        "For a privacy question, request or complaint, please use the details below. Adding “Privacy request” to the subject line will help us direct it quickly.",
        {
          details: [
            "legalName",
            "grievanceOfficer",
            "privacyEmail",
            "email",
            "phone",
            "registeredOffice",
            "corporateOffice",
            "effectiveDate",
          ],
        },
        "Please describe your concern and how you would like it resolved. We will review it fairly and aim to respond within {{requestTime}}, or sooner if the law requires it.",
        "If you are not satisfied, please tell us so that we can review the matter again. You may also approach the authority or court that has power to deal with it, including the Data Protection Board of India once the relevant provisions apply.",
      ],
    },
  ],
};
