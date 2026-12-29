// The projects page. Groups appear in this order, so new work goes at the top.
// Each project has a title, a detail and an image; href, linkLabel and tall
// (for phone screenshots) are optional.
import monas from "./assets/monas.webp";
import pinon from "./assets/pinon.webp";
import weenjoy from "./assets/weenjoy.webp";
import win from "./assets/win.webp";

export const projectGroups = [
  {
    title: "Frontend work, 2016 to 2019",
    intro: "Web and mobile projects from before I moved to data engineering.",
    projects: [
      {
        title: "Weenjoy site",
        image: weenjoy,
        detail: "Promotional site in Vue and Nuxt, with server-side rendering and SEO. Team project.",
      },
      {
        title: "WIN platform",
        image: win,
        detail: "Web app for Weenjoy's partners in React and Node.js, connected to its API. Team project.",
      },
      {
        title: "Piñon 360",
        image: pinon,
        detail: "Responsive interface for managing health care information in US hospitals. HTML, CSS and JavaScript.",
        href: "https://demo.ricardochcz.com/pinon360",
        linkLabel: "Open the Piñon 360 demo",
      },
      {
        title: "Monas Fun & Food",
        image: monas,
        tall: true,
        detail: "React Native app for iOS and Android to contact the restaurant's branches and book by email.",
      },
    ],
  },
];
