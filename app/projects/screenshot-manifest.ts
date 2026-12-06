import manifest from "../../public/project-screenshots/manifest.json";
export type Capture = {
  project: string; id: string; file: string; title: string; caption: string;
  url: string; capturedAt: string; width: number; height: number;
};
export const captures: Capture[] = manifest.captures;
export const hasPairedOverviews = ["fleetiq", "ghost-warehouse"].every(
  project => captures.some(item => item.project === project && item.id === "overview")
);
