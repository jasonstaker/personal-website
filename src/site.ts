// Identity and contact, from info-doc 01_CANONICAL_FACTS.md.
const email = "jason.staker@yahoo.com";

export const site = {
  name: "Jason Staker",
  url: "https://jasonstaker.dev",
  email,
  mailto: `mailto:${email}`,
  linkedin: "https://www.linkedin.com/in/jstaker/",
  github: "https://github.com/jasonstaker",
  resumePdf: "/resume/Staker_Jason_Resume.pdf",
  // Off-cycle graduation date (Fall 2027 / Spring 2028 target). Never show April 2028 alongside it.
  education: "B.Sc. Computer Science, University of British Columbia, expected December 2028",
  certification: "Transport Canada Advanced RPAS certificate, March 2026",
} as const;
