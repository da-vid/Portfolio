// Edit the portfolio’s wording here. Sections follow the order of the site.
export const site = {
  name: "David Wong",
  header: {
    wordmark: "David Wong",
    wordmarkAccent: ".",
    homeLabel: "David Wong, home",
    skipLink: "Skip to content",
    navigationLabel: "Main navigation",
    projects: "Projects",
    experience: "Experience",
    contact: "Get in touch",
  },
  home: {
    pageTitle: "David Wong — Custom software",
    description: "I build custom software for the people doing the work. Explore Lineup Helper, qList, The Recipe Box, and my background in enterprise IT and application development.",
    intro: "I build custom software for businesses and professionals. I start with the people doing the work and the tools they wish they had.",
    projectsHeading: "Selected projects",
    storyLink: "Read project story",
  },
  experience: {
    heading: "Experience",
    intro: "At Intel, I built security apps used daily by 100k+ employees. At home, we wanted a better grocery list. Both projects started with listening.",
    entries: [
      {
        title: "Intel",
        text: "I developed apps enabling access to 100s of internal systems, led a team through major releases, and trained users and support teams worldwide. I also partnered with our largest customers to conceive of and build valuable features in their software using our APIs and hardware.",
      },
      {
        title: "NASA",
        text: "I wrote software that helped aeronautics researchers make new discoveries on magnetic bearing rigs.",
      },
      {
        title: "Softball coach",
        text: "I built tools to help my daughter's coaching staff manage game day substitutions and scout upcoming opponents.",
      },
      {
        title: "At home",
        text: "Building tools to help our family and families like ours, including the qList app for quick shared lists.",
      },
      {
        title: "Education",
        text: "B.S. Computer Science Engineering, University of Michigan\nMBA, Drexel University",
      },
    ],
  },
  projectPage: {
    allProjects: "All projects",
    nextProject: "Next project",
  },
  footer: {
    heading: "What can software do \nfor your business?",
    invitation: "Tell me about a task you'd rather not do by hand or a software experience you know should be better. I’d like to hear how it works today.",
    contactLabel: "Get in touch on LinkedIn",
    contactUrl: "https://www.linkedin.com/in/wongd/",
    profileLabel: "GitHub",
    profileUrl: "https://github.com/da-vid",
  },
} as const;

export const projects = [
  {
    slug: "lineup-helper",
    title: "Lineup Helper",
    pageTitle: "Lineup Helper — David Wong",
    storyLinkLabel: "Read the Lineup Helper story",
    openButton: "Open Lineup Helper",
    url: "https://lineuphelper.com/",
    headline: "Getting more girls into the game.",
    intro: "A lineup and substitution tool for fastpitch coaches who want to give more players time on the field.",
    story: "On my daughter’s coaching staff, we were always thinking: who can we get into the game this inning? A substitution now could change our options later. I built Lineup Helper so we could spend less time working that out in the dugout.",
    approach: "With Lineup Helper, we can start with the players available that day, build the batting order and defense, and check our substitutions against the rules. If you’d like to try it, load a sample roster and put together a starting lineup.",
    cover: "/images/pitcher.webp",
    image: "/images/live-game.webp",
    imageAlt: "Lineup Helper in the top of the second inning. Olivia is in left field, and Amelia has just replaced Lily in center field and the eighth batting slot.",
    caption: "Players come off the bench in the second inning of a sample game. Lineup Helper tracks player availability and usage and keeps the batting order and defense in sync.",
    tint: "#42336d",
  },
  {
    slug: "qlist",
    title: "qList",
    pageTitle: "qList — David Wong",
    storyLinkLabel: "Read the qList story",
    openButton: "Open qList",
    url: "https://qlist.cc/",
    headline: "From sticky notes to one shared list.",
    intro: "A grocery list for our shopping trips that anyone in the family can update, even after someone has left for the grocery run.",
    story: "Our grocery list lived on sticky notes. I wanted anyone to be able to add what we needed and whoever went shopping to have the same list in hand.",
    approach: "I built qList to make errands and updates easy. Just send the link, and everyone can work from the same list. Anyone can add one more thing while someone in the grocery aisle checks off what they’ve picked up.",
    cover: "/images/groceries.webp",
    image: "/images/grocery-run.webp",
    imageAlt: "A qList titled Saturday grocery run. Milk, eggs, and brown sugar are checked off. Coffee beans, lemons, rolled oats, and cinnamon sticks are still on the list.",
    caption: "Partway through a Saturday grocery run.",
    tint: "#33492f",
  },
  {
    slug: "the-recipe-box",
    title: "The Recipe Box",
    pageTitle: "The Recipe Box — David Wong",
    storyLinkLabel: "Read the story behind The Recipe Box",
    openButton: "Hungry? Browse the recipes",
    url: "/recipes/",
    headline: "From Google Docs to my glasses.",
    intro: "An app for my AI glasses that lets me follow a recipe, check ingredients, and start a timer without touching my phone.",
    story: "I had a folder full of ragtag copied-and-pasted recipes in Google Docs. With the advent of glasses with displays, I wanted my recipes in front of me in real time. So I converted the recipes to Cooklang, a machine-readable format that tells my glasses app which ingredients, quantities, and timers go with each step.",
    approach: "Take the turkey chili. The recipe calls for four tablespoons of olive oil. How much goes in now? My glasses show me three tablespoons for the onion. I say “Start timer” and get a reminder to check it in five minutes. When the onion is soft and golden, I say “Next step” and there’s the last tablespoon, along with the garlic and spices.",
    imageAlt: "A hand stirs chopped red onion in a Dutch oven. Step 2 of Shawarma-Spiced Turkey Chili shows three tablespoons of olive oil and 3 minutes 42 seconds left on the onion timer.",
    caption: "AI-simulated view through my glasses.",
    cover: "/images/recipe-box-kitchen.webp",
    tint: "#85361e",
  },
] as const;

export type Project = (typeof projects)[number];
