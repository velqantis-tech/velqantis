/**
 * Authority dossier data for the DossierSwitcher signature (editorial plan §3.2).
 * Category-level facts only — no fees, durations, or statistics until they are
 * human-verified in src/data/fact-sheets/ (rule 00 §3.9).
 */

export interface AuthorityDossier {
  id: string;
  /** Latin acronym — stays Latin in both locales (editorial plan §6.6). */
  acronym: string;
  name: string;
  jurisdiction: string;
  drawings: string[];
  nocs: string[];
  submission: string;
  inspections: string;
}

export const AUTHORITIES: AuthorityDossier[] = [
  {
    id: "dm",
    acronym: "DM",
    name: "Dubai Municipality",
    jurisdiction: "Mainland Dubai — building and fitout permits",
    drawings: [
      "Architectural floor plans and elevations",
      "Reflected ceiling and lighting layout",
      "MEP layouts (electrical, AC, plumbing)",
    ],
    nocs: ["Owner or landlord NOC", "Dubai Civil Defence fire safety approval"],
    submission:
      "Permit application filed with the drawing set through the authority's permitting process, with fees assessed at submission.",
    inspections:
      "Site inspections during and after the works confirm the build matches the approved drawings.",
  },
  {
    id: "dcd",
    acronym: "DCD",
    name: "Dubai Civil Defence",
    jurisdiction: "Fire and life safety — all Dubai",
    drawings: [
      "Fire alarm and fire-fighting system layouts",
      "Materials and finishes compliance schedule",
      "Emergency escape route plans",
    ],
    nocs: ["Consultant-signed fire safety drawings", "Contractor license for fire works"],
    submission:
      "Fire safety drawings are submitted for review and approval before fitout works covering fire systems proceed.",
    inspections:
      "Civil Defence inspections verify fire systems installation before the completion certificate is issued.",
  },
  {
    id: "dda",
    acronym: "DDA",
    name: "Dubai Development Authority",
    jurisdiction: "DDA-communities (e.g., JLT, Business Bay)",
    drawings: [
      "Fitout plans aligned to developer guidelines",
      "Sections showing structural and services impact",
      "Finishes schedule",
    ],
    nocs: ["Developer or community management NOC", "Owner NOC"],
    submission:
      "Applications run through the DDA-community approval flow in coordination with the developer.",
    inspections:
      "Developer and authority inspections confirm compliance with community fitout rules.",
  },
  {
    id: "trakhees",
    acronym: "Trakhees",
    name: "Ports, Customs and Free Zone Corporation",
    jurisdiction: "Trakhees-jurisdiction areas (e.g., Jafza, PCFC)",
    drawings: [
      "Fitout drawings per Trakhees technical regulations",
      "MEP and fire strategy drawings",
      "Structural statements where applicable",
    ],
    nocs: ["Free zone establishment documents", "Owner or landlord NOC"],
    submission:
      "Applications are filed through the Trakhees permitting system for its jurisdiction areas.",
    inspections:
      "Trakhees inspections verify the works against the approved drawings and regulations.",
  },
  {
    id: "emaar",
    acronym: "Emaar",
    name: "Emaar Community Management",
    jurisdiction: "Emaar-developed communities",
    drawings: [
      "Fitout drawings per Emaar community guidelines",
      "Work methodology and site protection plan",
      "Contractor insurance documents",
    ],
    nocs: ["Emaar community NOC", "Owner NOC"],
    submission:
      "Community NOC applications follow the Emaar community management process before municipal permits.",
    inspections:
      "Community inspections cover site conduct, protection of common areas, and handover conditions.",
  },
  {
    id: "nakheel",
    acronym: "Nakheel",
    name: "Nakheel Communities",
    jurisdiction: "Nakheel-developed communities",
    drawings: [
      "Fitout drawings per Nakheel community guidelines",
      "Work methodology and site protection plan",
      "Contractor insurance documents",
    ],
    nocs: ["Nakheel community NOC", "Owner NOC"],
    submission:
      "Community NOC applications follow the Nakheel communities process before municipal permits.",
    inspections:
      "Community inspections cover site conduct, protection of common areas, and handover conditions.",
  },
];
