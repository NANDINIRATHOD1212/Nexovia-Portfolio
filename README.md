# Nexovia Technologies website

Marketing website built with Next.js, React, TypeScript, Tailwind CSS and Framer Motion.

## 1. Run it on your computer

You need [Node.js](https://nodejs.org) 22.18 or newer (the LTS version is fine) and [VS Code](https://code.visualstudio.com).

1. Extract the ZIP.
2. In VS Code choose **File > Open Folder** and select the `nexovia-website` folder.
3. Open **Terminal > New Terminal** and run:

```bash
npm install
npm run dev
```

4. Open http://localhost:3000. The page updates as you edit.

The site runs without any settings. Until email is set up, the forms tell visitors that the message was not sent and offer WhatsApp instead.

## 2. Connect email and booking

Make a copy of `.env.example` named `.env.local`, fill it in, then restart `npm run dev`.

| Setting                | What it does                                         |
| ---------------------- | ---------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Your public address, used for SEO and the sitemap    |
| `RESEND_API_KEY`       | Lets the forms send email                            |
| `ENQUIRY_TO`           | Inbox that receives enquiries                        |
| `ENQUIRY_FROM`         | Sender name and address                              |
| `NEXT_PUBLIC_CAL_LINK` | Your Cal.com event, for example `nexovia/intro-call` |

**Email (Resend)**

1. Create an account at https://resend.com **using teams.nexovia@gmail.com**. Before a domain is verified, Resend only delivers to the account owner's address.
2. Create an API key and paste it into `RESEND_API_KEY`.
3. Submit the form on the site and check the inbox, including the spam folder.
4. Once you own nexovia.tech, add it under **Domains** in Resend, add the DNS records it shows, and change `ENQUIRY_FROM` to an address on your domain, such as `Nexovia Website <website@nexovia.tech>`.

**Booking (Cal.com)**

1. Create an account at https://cal.com, connect your Google Calendar and set your working hours.
2. Create a 20-minute event. The address looks like `cal.com/nexovia/intro-call`.
3. Put the part after `cal.com/` into `NEXT_PUBLIC_CAL_LINK`.

While this is empty, "Book a meeting" shows a form that emails you the visitor's suggested time.

## 3. Put it online

Any host that supports Next.js works. With Vercel:

1. Push this folder to a private GitHub repository.
2. At https://vercel.com choose **Add New > Project** and import the repository. No build settings are needed.
3. Add the settings from section 2 under **Settings > Environment Variables**, then redeploy. Values that start with `NEXT_PUBLIC_` only change after a new deployment.
4. After buying the domain, add `nexovia.tech` under **Settings > Domains** and add the DNS records it shows at your domain company.

Vercel's free Hobby plan is for non-commercial use only, so a business site needs its Pro plan or another host.

On your own server: `npm ci`, `npm run build`, then `npm start` (port 3000) behind a web server with HTTPS. That web server must set `X-Forwarded-For` itself, because the spam limit relies on it.

## Sharing this project

Share a clean copy without `node_modules` and `.next`. Gmail blocks ZIP files that contain JavaScript files, and those two folders hold thousands of them. `npm install` creates `node_modules` again. Never share `.env.local`, because it holds your private keys.

## 4. Change the content

Text lives in `src/content`, apart from the headings and short introductions, which sit in `src/components/sections`.

| File                                                               | Contents                               |
| ------------------------------------------------------------------ | -------------------------------------- |
| `site.ts`                                                          | Email, phone, social links, page title |
| `team.ts`                                                          | Founder and team members               |
| `services.ts`, `service-pages/`                                    | The 27 services and their pages        |
| `faq.ts`, `insights.ts`, `industries.ts`, `process.ts`, `stack.ts` | Matching sections                      |
| `legal/`                                                           | Privacy Policy and Terms               |

**Add a team member:** put a square photo in `public/team`, then add a line to `team.ts`:

```ts
{ name: "Full Name", role: "Mobile Developer", photo: "/team/full-name.jpg", linkedin: "https://..." },
```

**Add LinkedIn or Instagram:** paste the URL into `social` in `site.ts`. The footer link appears by itself.

## 5. Commands

| Command         | Purpose                                   |
| --------------- | ----------------------------------------- |
| `npm run dev`   | Development server                        |
| `npm run build` | Production build                          |
| `npm start`     | Run the production build                  |
| `npm run check` | Types, linting, tests and build in one go |

## 6. Project structure

```
src/app          Pages, API route, sitemap, robots
src/components   layout, sections, forms, ui, scenes (illustrations)
src/content      Editable text and data
src/lib          Validation, email, SEO, hooks
src/styles       One stylesheet per section, loaded into Tailwind's components layer
public           Logos and sharing image
tests            Validation and rate-limit tests
```

## 7. Before launch

- [ ] Resend connected and a real test enquiry received
- [ ] Cal.com connected and a test booking made
- [ ] Domain connected and `NEXT_PUBLIC_SITE_URL` set
- [ ] Company details filled in `src/content/legal/details.ts`, and its default periods confirmed
- [ ] Privacy Policy and Terms reviewed by a legal professional, then `legalReviewed: true` in `site.ts`. Until both are done, the two pages ask search engines not to list them
- [ ] Privacy Policy updated before adding analytics, cookies, a chatbot, a newsletter or online payments
- [ ] Technologies in `stack.ts` confirmed by the team
- [ ] Site checked on an iPhone, an Android phone, Safari and Firefox
- [ ] `sitemap.xml` submitted in Google Search Console

Fonts: Sora and Inter, both under the SIL Open Font License. Third-party logos belong to their owners.
