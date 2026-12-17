/**
 * Seeded DEMO veterinary partners (WF04 partner onboarding not shipped).
 * Every row is `demo: true` and rendered with a visible "Demo listing" chip —
 * no real partner is claimed, contracted, or paid by this build.
 */

export type DemoVet = {
  id: string;
  name: string;
  credentials: string;
  clinic: string;
  area: string;
  modes: ("clinic" | "home")[];
  feeInr: number;
  demo: true;
  /** Set only after real credential verification — none today (honest empty state). */
  verified?: true;
};

export const demoVets: DemoVet[] = [
  {
    id: "vet_demo_1",
    name: "Dr. Anjali Verma",
    credentials: "BVSc & AH",
    clinic: "Saraidhela Pet Clinic",
    area: "Saraidhela",
    modes: ["clinic", "home"],
    feeInr: 450,
    demo: true,
  },
  {
    id: "vet_demo_2",
    name: "Dr. Rohit Prasad",
    credentials: "BVSc & AH, MVSc",
    clinic: "Hirapur Animal Care",
    area: "Hirapur",
    modes: ["clinic"],
    feeInr: 500,
    demo: true,
  },
  {
    id: "vet_demo_3",
    name: "Dr. Neha Singh",
    credentials: "BVSc & AH",
    clinic: "Home visits — Nawadih & Dhaiya",
    area: "Nawadih",
    modes: ["home"],
    feeInr: 600,
    demo: true,
  },
  {
    id: "vet_demo_4",
    name: "Dr. Amit Karn",
    credentials: "BVSc & AH",
    clinic: "Dhaiya Pet Hospital",
    area: "Dhaiya",
    modes: ["clinic", "home"],
    feeInr: 400,
    demo: true,
  },
];

export function findDemoVet(id: string): DemoVet | null {
  return demoVets.find((v) => v.id === id) ?? null;
}
