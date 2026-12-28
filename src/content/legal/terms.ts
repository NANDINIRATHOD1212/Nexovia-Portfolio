import type { LegalDocument } from "./types";

/** Draft for review by an advocate qualified in India. See details.ts for the blanks to fill in. */
export const terms: LegalDocument = {
  title: "Terms and Conditions",
  description:
    "The terms for using the Nexovia Technologies website and for our software, website, app, automation and support services.",
  path: "/terms",
  intro:
    "These terms explain how you may use our website, and the basis on which we agree, deliver and support paid work.",
  related: { label: "Privacy Policy", href: "/privacy-policy" },
  sections: [
    {
      id: "acceptance",
      title: "Introduction and Acceptance",
      clauses: [
        "These Terms and Conditions (**Terms**) are issued by {{legalName}}, which carries on business as Nexovia Technologies (**Nexovia**, **we**, **us** or **our**). Our contact details are in [[contact]].",
        {
          text: "The Terms apply to two groups of people:",
          items: [
            "**Visitors**, who browse this website, contact us or ask for a free review; and",
            "**Clients**, who engage us for paid work.",
          ],
        },
        "Sections that deal with projects, fees, deliverables, support and similar matters apply only to Clients. Visiting this website, sending an enquiry or receiving a free review does not make you a Client and does not oblige you to buy anything.",
        "By using this website, you agree to the parts of these Terms that apply to Visitors. If you do not agree with them, please do not use the website.",
        "A Client accepts these Terms by signing, or confirming in writing, a Proposal or other agreement that refers to them.",
        "If you act for a company or another organisation, you confirm that you have authority to bind it. If you engage us as an individual, you confirm that you are at least 18 years old and able to enter into a contract.",
      ],
    },
    {
      id: "definitions",
      title: "Definitions and Interpretation",
      clauses: [
        {
          text: "In these Terms:",
          items: [
            "**Applicable Law** means any law, rule, regulation or binding order that applies to the party or activity concerned.",
            "**Client Materials** means content, data, branding, designs, software, credentials and other material that a Client provides or asks us to use.",
            "**Custom Deliverables** means the Deliverables, or parts of them, that we create specifically for a Client under a Project Agreement. Background Materials and Third-party Components are not Custom Deliverables.",
            "**Background Materials** means code, libraries, templates, components, tools, methods and know-how that we owned or developed before a project, or develop outside it or for general reuse.",
            "**Deliverables** means the items we agree to provide under a Project Agreement, such as a website, app, integration, design or document.",
            "**Fees** means the amounts payable for the Services.",
            "**Project Agreement** means a Proposal accepted by both parties, together with any statement of work, support plan, Change Request or other signed document that forms part of it.",
            "**Proposal** means our written offer describing the scope, price, timeline, ownership and support for a piece of work.",
            "**Change Request** means a written request to alter an agreed scope, timeline or price.",
            "**Services** means the services described in [[services]] that we agree to provide.",
            "**Third-party Components** means software, services, content, fonts, plug-ins, models, interfaces or platforms owned by someone else, including open-source software.",
          ],
        },
        "“In writing” includes email. “Including” means including without limitation. Headings are for convenience and do not affect meaning.",
        {
          text: "If documents conflict, they apply in this order:",
          items: [
            "a separately signed master services or similar agreement;",
            "the accepted Proposal and its later Change Requests, the most recent first; and",
            "these Terms.",
          ],
        },
        "A business day is a day other than a Saturday, a Sunday or a public holiday at our registered office.",
      ],
    },
    {
      id: "services",
      title: "Description and Scope of Services",
      clauses: [
        {
          text: "We provide information technology and software development services, which may include:",
          items: [
            "**Website development:** business websites, landing pages, corporate websites and e-commerce websites.",
            "**Mobile app development:** applications for Android and iOS.",
            "**SaaS development:** subscription-based and multi-user software products.",
            "**AI automation:** chatbots, workflow automation and AI integrations.",
            "**Custom software:** enterprise resource planning (ERP) systems, customer relationship management (CRM) systems and other internal business systems.",
            "**UI/UX design:** user research, wireframes, prototypes and interface design.",
            "**Software maintenance and support:** updates, fixes, monitoring and improvements.",
            "**API development and integration:** custom interfaces, third-party services and payment gateway connections.",
          ],
        },
        "This list, our [service pages](/services) and other website content are general information. They are not an offer that can be accepted to form a contract, and they do not promise that a service will suit a particular need.",
        "The Services we must provide to a Client are only those written in the Project Agreement. Anything not listed there is outside the scope.",
        "A free review is an opinion based on a short look at what you share. It is not a full technical, security, accessibility or legal audit, and it does not guarantee any result. Please submit only a website or app that you own or are authorised to have reviewed.",
        "We work with clients in India and in other countries. We may use employees and suitable contractors to perform the Services, and we remain responsible to the Client for work we subcontract.",
      ],
    },
    {
      id: "client-duties",
      title: "Client Responsibilities and Obligations",
      clauses: [
        {
          text: "The Client will:",
          items: [
            "give accurate and complete information about its needs, systems and any legal or industry rules that affect the project;",
            "provide content, access, credentials and decisions when they are reasonably needed;",
            "name a contact person who can give instructions and approvals;",
            "review and test the Deliverables with reasonable care;",
            "keep its own copies of Client Materials and important business data; and",
            "pay the Fees on time.",
          ],
        },
        "The Client is responsible for the lawfulness and accuracy of Client Materials, and confirms that it has the rights, licences and permissions needed for us to use them for the project.",
        "The Client is responsible for its own business, including product descriptions, prices, customer terms, privacy notices, tax settings and any licences or registrations its business needs. We can build these into a Deliverable, but we do not provide legal, tax or regulatory advice.",
        "Credentials should be shared through a secure method agreed with us and limited to the access we need. The Client should change or withdraw them when the work ends.",
        "We may rely on instructions and approvals from the Client’s named contact without checking the Client’s internal authority.",
      ],
    },
    {
      id: "scope",
      title: "Project Proposal, Scope of Work and Change Requests",
      clauses: [
        "Paid work begins only after both parties accept a written Proposal and any advance payment stated in it has been received.",
        "A Proposal is based on the information available when it is prepared. It stays open for the period it states and may be withdrawn or revised before it is accepted.",
        "The Proposal describes the scope, assumptions, exclusions, price, payment stages, timeline, ownership and support that apply to the project.",
        "Either party may ask for a change. We will describe the effect of a Change Request on scope, price and timeline, and will start it only after both parties approve it in writing.",
        "New features, additional pages or screens, extra revision rounds, new integrations and changes to work already approved will normally be treated as Change Requests. Correcting our failure to meet the agreed scope is not a Change Request.",
        {
          heading: "Review and acceptance",
        },
        "The Client will review each Deliverable within the period stated in the Proposal or, if none is stated, within {{acceptancePeriod}} of receiving it. The Client may accept it or describe in writing where it does not meet the agreed scope.",
        "We will correct any such points and submit the Deliverable again for review.",
        "If we receive no response, we will send a written reminder. A Deliverable is treated as accepted if the Client does not respond within a further five business days of that reminder, or if the Client uses it in live business operations other than for testing.",
      ],
    },
    {
      id: "timeline",
      title: "Project Timeline and Delivery Commitments",
      clauses: [
        "We will work with reasonable skill and care to meet the dates in the Project Agreement. Dates are estimates made in good faith unless the Project Agreement expressly describes them as fixed.",
        {
          text: "Delivery dates depend on matters that may be outside our control, including:",
          items: [
            "timely feedback, approvals and decisions from the Client;",
            "receipt of complete content, data and branding;",
            "access to accounts, systems and working credentials;",
            "the performance, review processes and policies of third parties, such as app stores, hosting companies and payment gateways;",
            "approved changes to scope; and",
            "payment of each milestone when it falls due.",
          ],
        },
        "If one of these matters causes a delay, the timeline will be extended by a reasonable period that reflects the delay and the time needed to reschedule the work. We will tell the Client promptly when we become aware of a delay and its likely effect.",
        "If we are responsible for a delay, we will explain the cause and agree a revised plan. This does not remove any right the Client has under [[cancellation]] or Applicable Law.",
        "If a project is inactive for more than {{inactivePeriod}} because we are waiting for the Client, we may pause it after giving written notice. We may need to agree a new start date and any reasonable cost of restarting before work continues.",
      ],
    },
    {
      id: "payments",
      title: "Pricing, Payments, Advance Payments and Invoicing",
      clauses: [
        "The Fees, currency and payment stages are set out in the Project Agreement. Prices apply only to the scope described there.",
        "**Advance payment.** We may ask for an advance to reserve time and begin work. The amount is stated in the Proposal and is credited towards the total Fees.",
        "**Milestones.** Larger projects may be divided into stages with a payment due at each. We may wait to begin the next stage until the payment for the previous stage has been received.",
        "**Ongoing services.** Support plans and other recurring services are invoiced for the period stated in the Project Agreement.",
        "**Due date.** Invoices are payable by the date shown on them or, if no date is shown or agreed, within {{invoiceDue}} of the invoice date.",
        "**Third-party costs.** Domains, hosting, app store fees, licences, usage-based AI or messaging charges and similar costs are not included in our Fees unless the Proposal says so. We will ask for approval before buying anything on the Client’s behalf.",
        "**Queries.** The Client should tell us about a disputed invoice promptly, and before its due date where possible, giving reasons. The undisputed part remains payable while both parties work in good faith to resolve the rest.",
        "**Late payment.** If an undisputed amount is overdue, we will send a reminder. If it remains unpaid, we may charge interest at the reasonable rate stated in the Proposal, if one is stated, and may suspend work under [[suspension]]. This does not limit any right to interest given by Applicable Law.",
        "The Client is responsible for its own bank and transfer charges, and for currency conversion costs on its side, so that we receive the full invoiced amount.",
      ],
    },
    {
      id: "taxes",
      title: "Taxes, Including Applicable GST",
      clauses: [
        "Unless a Proposal says otherwise, the Fees do not include taxes. Goods and Services Tax (GST) and other taxes will be added only where Applicable Law requires or permits us to charge them, at the rate in force at the time of supply.",
        "Where we are registered for GST, our tax invoice will show our registration number and the other particulars the law requires.",
        "The tax treatment of services supplied to a client outside India depends on the conditions in Indian GST law being met. The Client will provide information and documents we reasonably need to establish that treatment.",
        "If the Client must deduct tax at source from a payment, it may do so at the rate required by law. It must deposit the tax on time and give us the certificate or other evidence that allows us to claim credit.",
        "If tax must be withheld outside India, the Client will tell us before the Proposal is accepted so that both parties can agree how it will be treated. We will provide reasonable documents to support any treaty relief available.",
        "Each party is responsible for its own income taxes and for import, sales, value added or similar taxes that the law places on it.",
      ],
    },
    {
      id: "cancellation",
      title: "Cancellation, Termination and Refund Policy",
      clauses: [
        "We want this policy to be fair to both sides: we are paid for work properly done and costs properly incurred, and the Client receives back money that has not been earned.",
        { heading: "Ending a project" },
        "Either party may end a Project Agreement by giving {{cancelNotice}} written notice, unless the Project Agreement sets a different period or a minimum term.",
        "Either party may end it immediately by written notice if the other commits a serious breach that cannot be put right, or does not put right a serious breach within {{curePeriod}} of being asked in writing.",
        { heading: "What is payable" },
        {
          text: "If a project ends before completion, the Client will pay for the following, unless the next clause applies:",
          items: [
            "stages completed and Deliverables accepted;",
            "work in progress up to the end date, in fair proportion to the agreed Fees; and",
            "approved third-party costs that we have paid or committed to and cannot recover.",
          ],
        },
        "If we end the project without a breach by the Client, or the Client ends it because of our serious breach, the Client will pay only for completed work that it can use and for approved third-party costs that it keeps the benefit of.",
        "We will provide a written statement showing the work done, the costs included and the payments received. If payments received are more than the total due, we will refund the difference. If they are less, the Client will pay the balance.",
        { heading: "Refund eligibility" },
        "The table below shows how these rules apply in common situations and forms part of this section.",
        {
          table: {
            caption: "How refunds normally work",
            columns: ["Situation", "What happens"],
            rows: [
              [
                "The Client cancels before work begins",
                "We refund the advance, less approved third-party costs that cannot be recovered.",
              ],
              [
                "The Client cancels after work begins",
                "We refund any part of the advance or prepaid Fees that is more than the value of the work done and the costs described above.",
              ],
              [
                "We cancel without a breach by the Client, or the Client cancels because of our serious breach",
                "We refund Fees paid beyond the value of completed work that the Client can use, and approved third-party costs it keeps the benefit of.",
              ],
              [
                "A Deliverable does not meet the agreed scope",
                "We correct it first. If we cannot do so within a reasonable time, we refund a fair part of the Fees paid for it.",
              ],
              [
                "Work is completed and accepted",
                "Fees are not normally refundable because of a change of mind or business plans. Defects are covered by our warranty.",
              ],
              [
                "Domains, licences, app store fees and similar costs",
                "These depend on the supplier’s own refund rules. We pass on any refund we receive for the Client.",
              ],
              [
                "Support plans",
                "On valid cancellation, we refund prepaid Fees for full service periods that have not started.",
              ],
            ],
          },
        },
        "To ask for a refund, write to us with the project name, the invoice concerned and the reason. We will acknowledge the request and may ask for more information.",
        "We will pay an agreed refund within {{refundTime}} of confirming the amount, to the original payment method where possible. Bank, tax or gateway rules may affect the time it takes to arrive. Any GST already charged will be adjusted as the law allows.",
        "Nothing in this section removes a refund, remedy or right that cannot be excluded under Applicable Law, including consumer protection law where it applies.",
        { heading: "After a project ends" },
        "Once amounts due have been paid, we will hand over the Custom Deliverables that have been paid for, including unfinished work where payment for it has been made. We will also return or delete Client Materials as described in [[confidentiality]].",
      ],
    },
    {
      id: "ip",
      title: "Intellectual Property Rights",
      clauses: [
        {
          heading: "This website",
        },
        "The text, design, graphics, logos and code of this website belong to us or our licensors and are protected by laws including the Copyright Act, 1957 and the Trade Marks Act, 1999. You may view and share links to the website. You may not copy, republish or exploit its content commercially without written permission, except as the law allows.",
        "The names and logos of other companies belong to their owners. We use them only to identify technologies and services, and their use does not mean that those companies endorse or partner with us.",
        { heading: "Client Materials" },
        "The Client keeps all rights in Client Materials. It gives us a limited, non-exclusive licence to use, copy and adapt them only as needed to provide the Services.",
        { heading: "Project work" },
        {
          text: "Project work can contain material with different owners. These Terms treat each kind separately:",
          items: [
            "Custom Deliverables and their source code: [[ownership]].",
            "Background Materials, reusable components and Third-party Components: [[components]].",
            "Permission to use anything that is not transferred: [[licences]].",
          ],
        },
        "Suggestions and feedback about our general services may be used by us without payment, provided that we do not disclose the Client’s confidential information.",
        "We will name the Client, show its logo or describe its project publicly only with its prior written consent.",
      ],
    },
    {
      id: "ownership",
      title: "Ownership of Source Code and Deliverables",
      clauses: [
        "The Project Agreement will state what the Client will own. Unless it says otherwise, the remaining clauses in this section apply.",
        "When we have received full and final payment of the Fees due for a project, we assign to the Client all copyright in the Custom Deliverables, including their custom source code. The assignment is worldwide and lasts for the full term of copyright, including any renewal or extension.",
        "The assignment covers the rights to reproduce, use, adapt, publish, distribute, sell and license the Custom Deliverables in any medium. The Fees are the full consideration, and no royalty is payable.",
        "The parties agree that the assignment will not lapse because the Client does not use the assigned rights within any particular period, including the period in section 19(4) of the Copyright Act, 1957.",
        "Copyright law requires an assignment to be in writing, signed by or for the owner, and to identify the work. Each party will sign any short document reasonably needed to record or confirm the assignment. We will also ensure that our employees and contractors have given us the rights we need to make it.",
        "Before full and final payment, we keep ownership of the Custom Deliverables. During that time the Client may use them only to review and test the project, unless we agree to an earlier launch in writing.",
        "If a project ends early, the assignment covers the Custom Deliverables, including unfinished work, for which the Client has paid the amounts due under [[cancellation]].",
        "After transfer, we will provide the custom source code in its usual editable form through a repository or another agreed method. Unless agreed otherwise, we may keep a secure copy for our records, support and legal needs, subject to [[confidentiality]].",
      ],
    },
    {
      id: "components",
      title: "Pre-existing Code, Libraries, Frameworks and Third-party Components",
      clauses: [
        "Software is rarely written entirely from the beginning. We may use the following kinds of material when this is suitable for a project.",
        {
          table: {
            caption: "Who owns each part of a project",
            columns: ["Material", "Who owns it", "What the Client receives"],
            rows: [
              [
                "Custom Deliverables and custom source code",
                "The Client, after full and final payment",
                "Ownership, by written assignment",
              ],
              [
                "Our Background Materials and reusable components",
                "Nexovia",
                "A lasting licence to use them as part of the Deliverables",
              ],
              [
                "Our proprietary internal tools and methods",
                "Nexovia",
                "The results they produce, not the tools themselves",
              ],
              ["Open-source software", "Its authors", "The rights given by the open-source licence"],
              [
                "Commercial third-party software, APIs and services",
                "Their providers",
                "Access under the provider’s own terms, usually through the Client’s account",
              ],
            ],
          },
        },
        "We keep ownership of Background Materials, including improvements to them that do not contain the Client’s confidential information. Using them in a project does not transfer them.",
        "Open-source software is supplied under its own licence, which applies instead of these Terms where they conflict. On request, we will provide a list of the main open-source components used in the Deliverables.",
        "We will not knowingly include open-source software whose licence would require the Client to publish its custom source code, unless the Client has agreed in writing.",
        "If a project depends on a paid Third-party Component, we will identify it before or during the project so that the Client can review its cost and terms.",
        "General skills, ideas, methods and experience gained during a project remain free for us to use, provided that we do not use or disclose the Client’s confidential information.",
      ],
    },
    {
      id: "licences",
      title: "Software Licences and Usage Rights",
      clauses: [
        "On full and final payment, we give the Client a non-exclusive, worldwide, royalty-free licence to use, copy and adapt the Background Materials contained in the Deliverables. The licence lasts for the full term of copyright in those materials.",
        "The Client may use this licence for its own business and that of its group companies. It may allow contractors to work on the Deliverables for it, and may transfer the licence to a person who acquires the Deliverables or the related business.",
        "The licence does not allow the Client to extract Background Materials and sell or license them as a separate product.",
        "If we provide access to a hosted product or service that we own, instead of building a Custom Deliverable, the Client receives a right to use it for the subscription period and on the terms in the Project Agreement. It does not receive ownership or source code.",
        "The licence may be withdrawn only for a serious breach of its terms that is not put right within {{curePeriod}} of written notice.",
      ],
    },
    {
      id: "confidentiality",
      title: "Confidentiality and Non-Disclosure",
      clauses: [
        "Confidential information means non-public information that is marked confidential or that a reasonable person would understand to be confidential. It includes business plans, prices, source code, credentials, customer data and unreleased products.",
        {
          text: "Each party will:",
          items: [
            "use the other’s confidential information only for the project or for discussions about it;",
            "protect it with reasonable care; and",
            "share it only with employees, advisers and contractors who need it and are bound to keep it confidential.",
          ],
        },
        "These duties do not apply to information that is or becomes public without a breach, was already lawfully known, was received lawfully from someone else, or was developed independently.",
        "A party may disclose confidential information when the law, a court or a public authority requires it. Where legally permitted, it will first tell the other party.",
        "These duties continue for {{confidentialityPeriod}} after the project or discussions end. Trade secrets remain protected for as long as they are trade secrets, and personal data for as long as we hold it.",
        "On written request at the end of a project, each party will return or delete the other’s confidential information. It may keep copies that the law requires, or that remain in routine backups until they are overwritten, and these duties will continue to apply to them.",
        "We can sign a separate non-disclosure agreement before confidential details are shared. If we do, that agreement applies in place of this section where the two conflict. Please do not send confidential information through a website form.",
      ],
    },
    {
      id: "hosting",
      title: "Website Hosting, Domains and Third-party Services",
      clauses: [
        "Domains, hosting, cloud services, email, app store accounts and similar services are supplied by third parties under their own terms, prices and policies.",
        "We recommend that these accounts are opened in the Client’s name and paid for by the Client. We can help set them up and will work through the access the Client gives us.",
        "If we agree to hold an account or domain for a Client, we hold it for the Client’s benefit. We will transfer it on request once amounts due for that account or domain have been paid.",
        "Unless a support plan says otherwise, the Client is responsible for renewals, payment details, backups and security settings on its accounts.",
        "We do not control third-party services and are not responsible for their outages, price changes, policy decisions or withdrawal of features. If such a change affects a Deliverable, we can propose a solution as separate work or under a support plan.",
      ],
    },
    {
      id: "support",
      title: "Maintenance, Technical Support and Service Level Expectations",
      clauses: [
        "After the correction period in [[warranties]], ongoing maintenance and support are provided only under an agreed support plan or a separate Project Agreement.",
        "The support plan will state what is covered, how to contact us, support hours, the Fees and any target response times.",
        "Unless a support plan expressly describes a time as a guaranteed service level, response and resolution times are targets. We do not promise uninterrupted availability or that every issue can be resolved within a fixed time.",
        {
          text: "Unless the plan includes them, support does not cover:",
          items: [
            "new features or design changes;",
            "problems caused by changes made by the Client or someone else without our agreement;",
            "faults in third-party services, devices or networks; or",
            "recovery of data that was not included in an agreed backup service.",
          ],
        },
        "We will give reasonable notice of planned maintenance that may interrupt a live service. Urgent security work may need to happen with shorter notice.",
      ],
    },
    {
      id: "warranties",
      title: "Warranties and Disclaimers",
      clauses: [
        {
          text: "For paid work, we confirm that:",
          items: [
            "we will provide the Services with reasonable skill and care;",
            "the Deliverables will materially match the agreed scope when they are delivered; and",
            "to our knowledge, the Custom Deliverables, used as agreed, will not infringe another person’s copyright.",
          ],
        },
        "If the Client reports a defect in a Custom Deliverable within {{defectPeriod}} of its delivery, or another period stated in the Project Agreement, we will correct it without further charge. A defect is a failure to work materially as agreed.",
        "This correction does not cover problems caused by Client Materials, misuse, unapproved changes, Third-party Components or an environment different from the one agreed.",
        {
          text: "We do not guarantee:",
          items: [
            "that software will be completely free of errors or interruptions, or secure against every attack;",
            "search rankings, traffic, sales, savings, funding or any other business result;",
            "approval by an app store, payment gateway or other third party; or",
            "that a Deliverable makes the Client compliant with every law that applies to its business.",
          ],
        },
        "This website is provided for general information. We take reasonable care with it, but we do not promise that it will always be available, complete or current. Please do not treat it as legal, financial or technical advice for your situation.",
        "Except as stated in these Terms or the Project Agreement, and as far as the law allows, we give no other warranty, whether express or implied.",
      ],
    },
    {
      id: "liability",
      title: "Limitation of Liability",
      clauses: [
        {
          text: "Nothing in these Terms limits or excludes liability for:",
          items: [
            "death or personal injury caused by negligence;",
            "fraud, fraudulent misrepresentation or wilful misconduct; or",
            "anything else for which liability cannot lawfully be limited or excluded, including rights under consumer protection law where it applies.",
          ],
        },
        "Subject to the clause above, neither party is liable to the other for indirect or consequential loss, or for loss of profit, revenue, goodwill or anticipated savings, that arises from a Project Agreement. This does not reduce the Client’s duty to pay the Fees.",
        "Subject to the first clause of this section, each party’s total liability arising from a Project Agreement is limited to the total Fees paid and payable under it in the 12 months before the event that gave rise to the claim. Amounts the Client owes as Fees are separate from this limit.",
        "We are not responsible for loss to the extent that it is caused by Client Materials, instructions we were asked to follow, unapproved changes, Third-party Components, or a failure to keep reasonable backups where backups are the Client’s responsibility.",
        "As far as the law allows, we are not liable to Visitors for loss caused by relying on general information on this website or by the website being unavailable.",
        "Each party must take reasonable steps to reduce its loss. The parties agree that the Fees reflect this sharing of risk.",
      ],
    },
    {
      id: "indemnity",
      title: "Indemnification",
      clauses: [
        {
          text: "The Client will compensate us for reasonable losses and costs arising from a third-party claim to the extent that it results from:",
          items: [
            "Client Materials that infringe someone’s rights or break the law;",
            "the Client’s unlawful use of the Deliverables; or",
            "the Client’s products, services or dealings with its own customers.",
          ],
        },
        "We will compensate the Client for reasonable losses and costs arising from a third-party claim that Custom Deliverables, used as agreed, infringe that person’s copyright. This does not apply to the extent that the claim arises from Client Materials, Third-party Components, changes made by others or combination with items we did not supply.",
        "If such an infringement claim is made or appears likely, we may obtain the right for the Client to continue using the item, change or replace it, or, if neither is reasonably possible, refund a fair part of the Fees paid for it.",
        "The party seeking compensation must tell the other promptly, allow it to manage the defence, give reasonable help and take reasonable steps to reduce the loss. Neither party may settle a claim in a way that admits fault by the other without its written consent.",
        "The limits in [[liability]] apply to this section, unless the Project Agreement states otherwise.",
      ],
    },
    {
      id: "data",
      title: "Data Protection and Privacy",
      clauses: [
        "Our [Privacy Policy](/privacy-policy) explains how we handle personal data from Visitors and business contacts. It forms part of our relationship with you but is not a waiver of any right you have under data protection law.",
        "Each party will follow the data protection laws that apply to it. Depending on the circumstances, these may include the Information Technology Act, 2000 and its rules, the Digital Personal Data Protection Act, 2023 as its provisions come into force, and laws of other countries such as the General Data Protection Regulation (GDPR).",
        "The Client normally decides why and how its customers’ and users’ personal data is used in a Deliverable. When we handle that data for the Client, we act on its instructions and only for the agreed Services.",
        "If the project involves personal data that we will handle for the Client, the parties will agree any written data processing terms that the law requires before that work begins.",
        "The Client should avoid sending us live personal data for development or testing. Where possible, it should provide sample or anonymised data.",
        "Each party will tell the other without undue delay after confirming a personal data breach that affects the other’s project data. See [[privacy:breach]].",
      ],
    },
    {
      id: "acceptable-use",
      title: "Acceptable Use Policy",
      clauses: [
        {
          text: "When you use this website or a service that we operate, you agree to:",
          items: [
            "use it lawfully and for its intended purpose;",
            "give accurate information and contact us in good faith;",
            "respect the privacy, intellectual property and other rights of other people; and",
            "keep any login details we give you secure and tell us promptly about suspected misuse.",
          ],
        },
        "Clients are responsible for how their staff, customers and users use a Deliverable, and for setting suitable rules for them.",
        "If a Client hosts content supplied by its users, the Client is responsible for any duties the law places on it as the operator of that service, including handling complaints and lawful removal requests.",
      ],
    },
    {
      id: "prohibited",
      title: "Prohibited Activities and Misuse",
      clauses: [
        {
          text: "You must not use this website, our Services or a system we operate to:",
          items: [
            "break any law, or promote or assist unlawful activity;",
            "commit fraud, impersonate another person or mislead people;",
            "publish or send material that is unlawful, defamatory, obscene, hateful or harmful to children;",
            "infringe copyright, trade marks, privacy or other rights;",
            "introduce malware, or gain or attempt to gain unauthorised access to a system or data;",
            "send spam, or overload or disrupt a service;",
            "test the security of our systems without written permission; or",
            "collect data from this website by automated means in a way that harms it or breaks the law.",
          ],
        },
        "We may refuse work that we reasonably believe is unlawful, deceptive or unsafe.",
        "We may block access, stop work or report misuse to the authorities where it is reasonable or legally required. Where possible, we will first explain our concern and give an opportunity to respond.",
      ],
    },
    {
      id: "integrations",
      title: "Third-party Integrations and Payment Gateways",
      clauses: [
        "If a project connects to a third-party service, the Client must have a valid account with that provider and must accept and follow its terms.",
        "Integrations depend on the provider’s interfaces, limits and rules, which may change. Work needed after such a change is covered only if a support plan includes it.",
        "A payment gateway agreement is made between the Client and the gateway provider. The provider decides on approval, fees, settlement times, holds, chargebacks and identity checks.",
        "Unless a Project Agreement clearly says otherwise, we do not collect, hold or settle payments from the Client’s customers. We will use the provider’s recommended method so that card details are entered with the provider and are not stored in the Deliverable.",
        "The Client is responsible for its customer pricing, tax, cancellation and refund rules, and for meeting any payment security, consumer protection or e-commerce requirements that apply to its business.",
        "The Client must test payments and other important integrations with us before launch, and should check its settlements and records regularly afterwards.",
      ],
    },
    {
      id: "ai",
      title: "AI Tools, Automation and AI-generated Outputs",
      clauses: [
        "Some Services use artificial intelligence (AI) or automated workflows. AI output is based on probability. It can be wrong, incomplete, out of date or biased, and may differ each time, even when a system works as designed.",
        "We will test an AI Deliverable against the examples and measures agreed in the Project Agreement. We do not guarantee that every output will be accurate or suitable.",
        "AI features often rely on third-party providers. Their models, prices, limits, availability and terms may change. We will identify the main AI providers used in a Deliverable, and the Client is responsible for following their terms when using it.",
        "The Client must arrange suitable human checks before relying on AI output. This is especially important for decisions about health, safety, employment, credit, insurance, legal rights or money.",
        "The Client is responsible for decisions and actions it takes using AI output, and for telling its users that they are dealing with AI where the law or good practice requires it. We remain responsible for providing our Services as agreed.",
        "AI Deliverables must not be used as the only basis for a decision that has a legal or similarly serious effect on a person, unless Applicable Law allows it and suitable safeguards are in place.",
        "We may use AI tools to help with design, development or testing, and remain responsible for reviewing work we deliver. We will not put a Client’s confidential information or personal data into a third-party AI tool unless the Client has agreed to the use of that tool.",
        "The law on ownership of AI-generated material is still developing. We assign the rights we hold in such output within Custom Deliverables, but we cannot promise that it is protected by copyright or is unique.",
        "Automated workflows act on the rules, data and access they are given. The Client should review important workflows regularly and tell us when a connected system or business rule changes.",
      ],
    },
    {
      id: "force-majeure",
      title: "Force Majeure",
      clauses: [
        "Neither party is responsible for delay or failure caused by an event beyond its reasonable control that it could not reasonably have prevented. Examples include natural disaster, epidemic, war, civil disorder, government action, and widespread failure of power, internet or cloud services.",
        "The affected party must tell the other promptly, take reasonable steps to limit the effect and continue as soon as it can.",
        "Payment for work already completed remains due, although a reasonable extension applies if the event prevents payment from being made.",
        "If the event prevents a substantial part of the work for more than 60 consecutive days, either party may end the Project Agreement by written notice. The payment and refund rules in [[cancellation]] will then apply.",
      ],
    },
    {
      id: "suspension",
      title: "Suspension and Termination of Services",
      clauses: [
        {
          text: "We may suspend all or part of the Services if:",
          items: [
            "an undisputed invoice remains unpaid seven days after a written reminder;",
            "the Client’s use creates a serious security or legal risk; or",
            "a third party or public authority requires it.",
          ],
        },
        "We will give reasonable written notice before suspending, unless an urgent risk or the law prevents it. We will limit the suspension to what is necessary and resume when the cause has been resolved.",
        "We will not disable or damage a Deliverable that belongs to the Client, or withhold the Client’s own data, to force payment. This does not affect our right to stop providing Services, or to keep Deliverables that have not been transferred.",
        "Either party may end a Project Agreement as described in [[cancellation]].",
        "Ending a Project Agreement does not affect rights that have already arisen. Sections on payment, intellectual property, confidentiality, liability, indemnity, data protection and disputes continue for as long as they are needed.",
        "We may change, suspend or withdraw any part of this website, or restrict access to it where there is misuse.",
      ],
    },
    {
      id: "disputes",
      title: "Dispute Resolution and Arbitration",
      clauses: [
        "If you have a concern, please contact us first. Most problems can be solved by a clear conversation.",
        "**Negotiation.** A party with a dispute will send the other a written notice describing it. Senior representatives of both parties will try in good faith to resolve it within {{negotiationPeriod}}. They may agree to use a mediator.",
        "**Arbitration.** If a dispute about a Project Agreement is not resolved in that time, it will be finally settled by arbitration under the Arbitration and Conciliation Act, 1996.",
        {
          text: "For the arbitration:",
          items: [
            "there will be one arbitrator, appointed by agreement of both parties or, if they cannot agree, in the manner set out in that Act;",
            "the seat will be {{jurisdiction}};",
            "the language will be English; and",
            "hearings may be held online if both parties agree or the arbitrator so directs.",
          ],
        },
        "Either party may ask a court for urgent temporary relief, including to protect confidential information or intellectual property.",
        "This section does not prevent a consumer from approaching a consumer commission or another authority, and does not affect any other legal remedy that cannot be excluded by contract.",
        "Both parties will continue to perform undisputed obligations while a dispute is being resolved, where it is reasonable to do so.",
      ],
    },
    {
      id: "law",
      title: "Governing Law and Jurisdiction",
      clauses: [
        "These Terms and each Project Agreement are governed by the laws of India, without regard to conflict of law rules.",
        "Subject to [[disputes]], the courts at {{jurisdiction}} have exclusive jurisdiction.",
        "Clients and Visitors outside India may have mandatory protections under the laws of the place where they live. Nothing in this section removes protections that cannot be excluded by agreement.",
        "A signed Project Agreement with a client outside India may specify a different governing law, seat or forum.",
      ],
    },
    {
      id: "changes",
      title: "Modifications to Terms",
      clauses: [
        "We may update these Terms when our services, website or the law changes. We will publish the new version on this page and change the date at the top.",
        "A new version applies to use of this website after it is published. It does not apply to earlier events.",
        "A Project Agreement continues under the version of these Terms in force when it was accepted, unless both parties agree in writing to use a newer version or a change in the law requires it.",
        "For ongoing services, we will tell the Client in writing about an important change before it applies to a renewal period.",
      ],
    },
    {
      id: "general",
      title: "Severability and Entire Agreement",
      clauses: [
        "**Severability.** If a court or arbitrator finds part of these Terms invalid or unenforceable, that part will be limited or removed only as far as necessary. The rest will continue to apply.",
        "**Entire agreement.** For Clients, the Project Agreement, these Terms and any signed non-disclosure or data processing agreement form the entire agreement about the project. They replace earlier discussions on the same subject. This does not exclude liability for fraud.",
        "**No waiver.** A delay in using a right does not mean that the right has been given up.",
        "**Transfer.** Neither party may transfer a Project Agreement without the other’s written consent, which must not be unreasonably withheld. Either may transfer it to a successor to its whole business by giving notice.",
        "**Independent parties.** Nothing in these Terms creates a partnership, employment or agency relationship.",
        "**Notices.** Formal notices must be in writing and sent to the email or postal address stated in the Project Agreement or, for us, in [[contact]].",
        "**Electronic acceptance.** The parties may accept documents electronically, where the law allows it. A document that the law requires to be signed in a particular way must be signed in that way.",
      ],
    },
    {
      id: "contact",
      title: "Contact Information",
      clauses: [
        "Questions about these Terms, a Proposal or a refund can be sent to us using the details below.",
        {
          details: [
            "legalName",
            "registeredOffice",
            "corporateOffice",
            "officialEmail",
            "email",
            "phone",
            "effectiveDate",
          ],
        },
        "For questions about personal data, please use the contact details in [[privacy:grievance]].",
      ],
    },
  ],
};
