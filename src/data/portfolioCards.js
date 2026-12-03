// Edit this file to change the project cards under "UX Research Projects".
// - title: the project name (big text at the top of the card)
// - description: one short sentence about the project
// - tags: the small labels under the description
// - image: filename of a picture in the "public/images" folder (no leading
//   slash), e.g. "images/my-project.jpg". Leave as "" to show the
//   small "Add image" box
// - link: where "Read more" goes. Leave as "" if there's no page yet.
//   "TTRWebsite/" and "DriverVehicles/" are the case-study pages in this site
//   (their placeholder text lives in src/data/projectPages.js)
// - smallTitle: (optional) set to true to shrink a long title so it fits on one line
export const portfolioCards = [
  {
    title: "Toontown Rewritten Website",
    description: "Restructuring the Toontown Rewritten website for a new wave of players",
    tags: ["UX research", "Usability Testing", "Interviews", "Surveys"],
    image: "images/ttr-header.png",
    link: "TTRWebsite/",
  },
  {
    title: "Driver Behaviors in Automated Vehicles",
    smallTitle: true,
    description: "Investigation into driver reactions during silent failures in automated vehicles",
    tags: ["UX research", "Usability Testing", "A/B Testing"],
    image: "images/auto-driving-screenshot.png",
    link: "DriverVehicles/",
  },
];
