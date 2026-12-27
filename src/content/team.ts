export type TeamMember = {
  name: string;
  role: string;
  /** Optional one-line introduction */
  bio?: string;
  /** Optional photo: put a square image in /public/team and write e.g. "/team/prashant.jpg" */
  photo?: string;
  linkedin?: string;
};

/**
 * Add more people here. The About section lays them out automatically.
 * TODO: add the founder's LinkedIn URL.
 * Until then the card shows no LinkedIn button.
 */
export const team: TeamMember[] = [
  { name: "Prashant Singh Rathod", role: "Founder", photo: "/team/prashant.jpg" },
];

/**
 * Demo or sample projects shown under the founder story. Leave empty to hide the list.
 * TODO: add 2–3 real demo builds, e.g. { title: "Clinic booking demo", href: "https://…" }.
 */
export const demoProjects: { title: string; href: string }[] = [];
