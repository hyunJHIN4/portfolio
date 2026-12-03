// The text on each project's case-study page.
// The title, short description, tags and picture at the top come from the
// matching card in portfolioCards.js, so they only need changing there.
//
// - facts: the small labels in the summary box (Role, Timeline, ...);
//   use items: ["...", "..."] instead of (or under) value for a bulleted list
// - cards: (optional) set to true to show each section in its own card
// - sections: each has a heading, then either
//     paragraphs: ["...", "..."]                  (simple text), or
//     blocks: [ ... ]                              (richer content, one of each kind below)
//       { subheading: "..." }                      small heading inside the section
//       { text: "..." }                            a paragraph
//       { list: [ "...", { title: "...", tag: "...", text: "...", details: [{ label, text }] } ] }
//       { table: { columns: [...], rows: [[...], ...] }, note: "..." }
//       { figure: { image: "images/file.png", caption: "..." } }
//         → leave image as "" to show a "Screenshot coming soon" box;
//           put the picture in public/images/ and write its name to show it
//       { quote: "..." }                           highlighted callout (e.g. the research question)
//       { gallery: { title, addresses, images: [{ image, caption }] } }
//                                                  grid of screens; click one to open it full size
//       { note: "..." }                            small side note
// - menuLabel: (optional, on a section) shorter name for the side menu
const PLACEHOLDER = "Placeholder text — this part of the case study is coming soon.";

export const projectPages = {
  "TTRWebsite/": {
    cards: true,
    facts: [
      { label: "Role", value: "Lead UX Researcher" },
      { label: "Timeline", value: "5 months" },
      { label: "Team", value: "Team of 4" },
      {
        label: "Methods",
        items: ["Survey (n = 609)", "Interviews (n = 9)", "Competitive Analysis", "Website Breakdown", "Google Analytics"],
      },
    ],
    sections: [
      {
        heading: "Background and Problem",
        menuLabel: "Background",
        blocks: [
          { subheading: "The Experience Being Studied" },
          {
            text: "Toontown Rewritten (TTR) is a free-to-play, fan-created revival of Disney’s classic MMORPG Toontown Online, where players customize cartoon characters (“Toons”) to battle corporate robots (“Cogs”). Currently, the official TTR website functions primarily as a functional utility for veteran players—handling launcher downloads, account management, community rules, and news updates—rather than an engaging discovery hub.",
          },
          { subheading: "What Is Already Known & Why It Matters Now" },
          {
            text: "While TTR thrives on a dedicated, nostalgia-driven community (with 86.1% of surveyed users citing nostalgia as a primary motivation), its long-term sustainability depends on welcoming a new generation of players and reassuring their parents/guardians. However, the live website suffers from three critical gaps:",
          },
          {
            list: [
              {
                title: "No New-Player Onboarding",
                text: "It assumes visitors already understand Toontown Online, offering virtually no explanation of core gameplay mechanics or what a first playthrough looks like.",
              },
              {
                title: "Disconnected Community Ecosystem",
                text: "Essential third-party tools that active players rely on daily (such as ToonHQ for group tracking, the TTR Wiki, and partner expansions) are completely absent from the main navigation.",
              },
              {
                title: "Missing Guardian Safety Information",
                text: "Parents evaluating whether the game is safe and age-appropriate have to dig through buried FAQ pages to find details on moderation or SpeedChat restrictions.",
              },
            ],
          },
          { subheading: "Problem Statement & Decision to Inform" },
          {
            list: [
              {
                title: "Problem Statement",
                text: "The current TTR website falls short of the development team’s standards by catering exclusively to nostalgic veterans, failing to explain the game to newcomers, burying critical safety information for guardians, and isolating essential community resources outside the site’s navigation.",
              },
              {
                title: "Decision to Inform",
                text: "This foundational study directly informs how the Toontown Rewritten team should restructure the website’s Information Architecture (IA)—specifically determining which new features, navigation pathways, and content hubs to prioritize in the upcoming site redesign to serve existing veterans while lowering friction for newcomers and parents.",
              },
            ],
          },
        ],
      },
      {
        heading: "Objectives and Research Questions",
        menuLabel: "Objectives",
        blocks: [
          { subheading: "Research Objectives" },
          {
            list: [
              {
                title: "Audit Actual vs. Perceived Behavior",
                text: "Compare self-reported user needs against live web traffic to identify navigation bottlenecks and high-bounce pages.",
              },
              {
                title: "Identify IA & Content Gaps",
                text: "Uncover what structural changes and new content hubs (e.g., beginner guides, searchable archives, partner directories) will provide the highest value across distinct player segments.",
              },
              {
                title: "Evaluate Guardian Trust Needs",
                text: "Understand what safety and moderation cues parents require at a glance to approve the game for their children.",
              },
            ],
          },
          { subheading: "Core Research Question" },
          {
            quote:
              "How do we restructure and add to the Toontown Rewritten website to better serve current users and welcome a new generation of players to promote longevity?",
          },
        ],
      },
      {
        heading: "Scope and Participants",
        menuLabel: "Participants",
        blocks: [
          { subheading: "Project Scope" },
          {
            text: "The study focused strictly on the information architecture, navigation flows, and content offerings of the official TTR website (excluding in-game mechanics or client UI changes).",
          },
          { subheading: "Target User Groups & Sample Breakdown" },
          {
            text: "We segmented the audience into four distinct groups across our quantitative survey (n = 609) and qualitative semi-structured interviews (n = 9):",
          },
          {
            table: {
              columns: ["User Group", "Description"],
              rows: [
                [
                  "Active, Existing Players",
                  "Current regular players who use the site for updates, account management, and community news.",
                ],
                [
                  "Returning Players",
                  "Lapsed players drawn back by nostalgia who need to catch up on major game updates.",
                ],
                [
                  "New Players",
                  "Visitors unfamiliar with Toontown who need an overview of gameplay and onboarding guidance.",
                ],
                [
                  "Parents / Guardians",
                  "Adults evaluating the game’s safety, chat restrictions, and age-appropriateness for a child.",
                ],
              ],
            },
          },
          {
            note: "All interview participants underwent moderator background checks via the TTR team to ensure clean account standing prior to scheduling.",
          },
        ],
      },
      {
        heading: "Methods and Procedures",
        menuLabel: "Methods",
        blocks: [
          {
            text: "To triangulate behavioral analytics, attitudinal scale, and deep qualitative context, we executed a five-method mixed-methods research plan:",
          },
          {
            list: [
              {
                title: "Community-Wide Survey",
                details: [
                  {
                    label: "Procedure",
                    text: "Built a branching logic survey in Google Forms (combining Likert scales, multi-select, multiple-choice, and open-ended prompts) distributed via TTR’s official blog and Discord. Cleaned and analyzed 609 responses using Google Sheets and R Studio.",
                  },
                ],
              },
              {
                title: "Semi-Structured User Interviews",
                details: [
                  {
                    label: "Procedure",
                    text: "Recruited 9 participants from survey opt-ins via Calendly for 30-minute recorded Google Meet sessions transcribed with Otter.ai. Synthesized findings via collaborative affinity mapping in Miro.",
                  },
                ],
              },
              {
                title: "Website Teardown",
                details: [
                  {
                    label: "Procedure",
                    text: "Isolated, annotated, and mapped seven core live user flows in Figma (Homepage, Sign-Up, Log-In, Launcher Download, Blog Posts, Help/FAQ, and Footer) to identify dead ends, confusing button placements, and broken/outdated links.",
                  },
                ],
              },
              {
                title: "Competitive Analysis",
                details: [
                  {
                    label: "Procedure",
                    text: "Evaluated public onboarding, download, update, and help flows across three peer fan-run MMOs—VMK Legacy, Legend of Pirates Online, and Toontown: Corporate Clash—tracking step counts, entry-point clarity, and on-site vs. external resource integration.",
                  },
                ],
              },
              {
                title: "Google Analytics Investigation",
                details: [
                  {
                    label: "Procedure",
                    text: "Analyzed September report snapshots and reverse-path explorations across daily active users, top viewed pages, bounce rates, and post-landing clickstreams, cross-referenced with internal daily player counts via Kibana.",
                  },
                  {
                    label: "Key Finding",
                    text: "The Homepage (65K views) and Play page (27K views) drove primary traffic, while Terms of Service (72.6% bounce rate) and My Account (75.0% bounce rate) showed steep drop-offs. Reverse-path flows confirmed that Release Notes and News posts were top destinations.",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        heading: "Analysis of Methods",
        menuLabel: "Analysis",
        blocks: [
          {
            text: "Evaluating our methodology reveals how each tool complemented the others—and where recruitment constraints shaped our approach:",
          },
          {
            list: [
              {
                title: "Quantitative Triangulation (Google Analytics + Survey)",
                text: "Pairing Google Analytics with a 609-person survey allowed us to separate perceived behavior from actual traffic. While the survey delivered fast, scalable quantification and acted as our interview recruiting engine, Analytics provided an objective baseline of bounce rates and pathing that self-reports couldn’t capture.",
              },
              {
                title: "Qualitative Depth (Interviews + Teardown + Competitive Audit)",
                text: "The website teardown and competitive analysis exposed structural friction (e.g., TTR hiding only 4 of 1,000+ news posts per view without search/filters, whereas VMK Legacy surfaces live events and searchable databases upfront). Meanwhile, interviews uncovered why those gaps mattered—such as players dropping off around 50–60 Laff due to a lack of mid-game guidance.",
              },
              {
                title: "Key Limitation & Pivot (Recruitment Bias)",
                text: "Because we distributed the survey through TTR’s own blog and Discord, our sample skewed heavily toward active veterans (473/609), yielding only 2 newcomers and 1 parent interview. Rather than treating this as a dead end, we explicitly pivoted our scope checkpoint to anchor recommendations in veteran pain points while translating parent/newcomer insights into targeted IA safeguards—and documented dual-channel external recruitment (parenting/general gaming forums) as a primary methodological takeaway.",
              },
            ],
          },
        ],
      },
      {
        heading: "Design Implications",
        blocks: [
          {
            text: "Synthesizing cross-method findings produced six actionable IA and design requirements for the TTR redesign:",
          },
          {
            table: {
              columns: ["Theme", "Research Evidence", "Design Implication"],
              rows: [
                [
                  "News & Update Discovery",
                  "Only 4 of 1,000+ blog posts appear at once; interviewees rated news ease-of-use 2/7 on average.",
                  "Implement a searchable News Archive with date/tag filters and clear labels distinguishing patch notes from community blog posts.",
                ],
                [
                  "Community & Partner Hub",
                  "50% of interviewees rely on ToonHQ; third-party tools were a top survey write-in.",
                  "Add a visible Community Hub in the main top navigation featuring vetted partners (ToonHQ, TTR Wiki, expansion sites) and social channels.",
                ],
                [
                  "New & Returning Onboarding",
                  "Beginners want skimmable, non-video guides; returning players struggle to see what changed.",
                  "Create a skimmable “What is TTR?” overview, a beginner’s guide, and a chronological “What’s New?” update timeline with an event calendar.",
                ],
                [
                  "Guardian Safety Visibility",
                  "Parents prioritize chat moderation and age-appropriateness but miss buried FAQ links.",
                  "Surface a prominent “Parents & Safety” entry point in the top navigation detailing SpeedChat filters, moderation, and account controls.",
                ],
                [
                  "Optional Lore & Comics",
                  "Strong demand for TTR comics and Toontown Online archives, provided it doesn’t overwhelm newcomers.",
                  "Build a dedicated Lore & Comics Library accessible via navigation without cluttering the primary new-player onboarding path.",
                ],
                [
                  "Navigation & Accessibility",
                  "Users missed footer links, requested dark mode, and noted inconsistent button placement.",
                  "Elevate key utility pages from the footer to the top nav, standardize CTA hierarchy, review contrast, and introduce a Dark Mode toggle.",
                ],
              ],
            },
          },
        ],
      },
      {
        heading: "Deliverables",
        blocks: [
          {
            text: "Our findings were translated into redesigned screens for four areas of the TTR website. Click any screen to see it full size.",
          },
          {
            gallery: {
              title: "1. Blog Post Filter",
              addresses: "News & Update Discovery",
              images: [
                { image: "images/ttr/blog-1-all-news.webp", caption: "All news" },
                { image: "images/ttr/blog-2-sort.webp", caption: "Sort menu open" },
                { image: "images/ttr/blog-3-filters.webp", caption: "Filters open" },
                { image: "images/ttr/blog-4-keyword-filter.webp", caption: "Keyword filter" },
                { image: "images/ttr/blog-5-search-results.webp", caption: "Search results" },
              ],
            },
          },
          {
            gallery: {
              title: "2. Player Guide",
              addresses: "New & Returning Onboarding",
              images: [
                { image: "images/ttr/guide-1-home.webp", caption: "Homepage" },
                { image: "images/ttr/guide-2-player-guide.webp", caption: "How to play guide" },
              ],
            },
          },
          {
            gallery: {
              title: "3. Parent Section",
              addresses: "Guardian Safety Visibility",
              images: [
                { image: "images/ttr/parents-1.webp", caption: "Parent of a Toon? page" },
                { image: "images/ttr/parents-2.webp", caption: "Parent of a Toon? page (alternate image)" },
              ],
            },
          },
          {
            gallery: {
              title: "4. Lore Library",
              addresses: "Optional Lore & Comics",
              images: [
                { image: "images/ttr/lore-1-home-menu.webp", caption: "Homepage with the Lore menu" },
                { image: "images/ttr/lore-2-lore-page.webp", caption: "Lore page: timeline, characters & past ARGs" },
                { image: "images/ttr/lore-3-comics.webp", caption: "Comics library" },
              ],
            },
          },
        ],
      },
    ],
  },
  "DriverVehicles/": {
    facts: [
      { label: "Role", value: "UX Researcher" },
      { label: "Timeline", value: "TBD" },
      { label: "Team", value: "TBD" },
      { label: "Methods", value: "Usability testing, A/B testing" },
    ],
    sections: [
      { heading: "Overview", paragraphs: [PLACEHOLDER] },
      { heading: "Research question", paragraphs: [PLACEHOLDER] },
      { heading: "Study design", paragraphs: [PLACEHOLDER, PLACEHOLDER] },
      { heading: "Key findings", paragraphs: [PLACEHOLDER] },
      { heading: "Takeaways", paragraphs: [PLACEHOLDER] },
    ],
  },
};
