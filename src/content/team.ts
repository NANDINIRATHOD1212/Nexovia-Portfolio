export type TeamMember = {
  name: string;
  role: string;
  /** Optional one-line introduction */
  bio?: string;
  /** Optional photo: put a square image in /public/team and write e.g. "/team/prashant.jpg" */
  photo?: string;
  linkedin?: string;
};

/** Add more people here. The About section lays them out automatically. */
export const team: TeamMember[] = [{ name: "Prashant Singh Rathod", role: "Founder" }];
