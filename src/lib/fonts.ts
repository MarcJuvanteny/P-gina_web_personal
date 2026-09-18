import localFont from "next/font/local";

// TRT Pachel (demo) — used for the hero headline only. The uploaded files
// are demo weights; swap for the licensed files before shipping publicly.
export const pachel = localFont({
  src: [
    { path: "../fonts/TRTPachelDemo-Thin.ttf", weight: "100", style: "normal" },
    { path: "../fonts/TRTPachelDemo-ExtraLight.ttf", weight: "200", style: "normal" },
    { path: "../fonts/TRTPachelDemo-Light.ttf", weight: "300", style: "normal" },
    { path: "../fonts/TRTPachelDemo-Regular.ttf", weight: "400", style: "normal" },
    { path: "../fonts/TRTPachelDemo-Medium.ttf", weight: "500", style: "normal" },
    { path: "../fonts/TRTPachelDemo-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../fonts/TRTPachelDemo-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-pachel",
  display: "swap",
});
