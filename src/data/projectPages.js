// The text on each project's case-study page.
// The title, short description, tags and picture at the top come from the
// matching card in portfolioCards.js, so they only need changing there.
//
// - facts: the small labels in the summary box (Role, Timeline, ...);
//   use items: ["...", "..."] instead of (or under) value for a bulleted list;
//   put \n in a value to start a new line, e.g. "Research Assistant\nCo-author";
//   add link: { text: "...", href: "https://..." } to show a link under the value
// - cards: (optional) set to true to show each section in its own card
// - sections: each has a heading, then either
//     paragraphs: ["...", "..."]                  (simple text), or
//     blocks: [ ... ]                              (richer content, one of each kind below)
//       { subheading: "..." }                      small heading inside the section
//       { text: "..." }                            a paragraph
//       { list: [ "...", { title: "...", tag: "...", text: "...", details: [{ label, text }] } ] }
//       { table: { columns: [...], rows: [[...], ...] } }
//         → for a note under a table, add a separate { note: "..." } block after it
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
    cards: true,
    facts: [
      { label: "Role", value: "Research Assistant\nCo-author" },
      { label: "Timeline", value: "10 months" },
      { label: "Team", value: "Team of 5" },
      {
        label: "Methods",
        items: [
          "VR driving-simulator experiment (n = 15)",
          "Within-subjects A/B comparison",
          "Trust & acceptance surveys",
          "Paired t tests",
          "Wilcoxon signed-rank tests",
        ],
      },
      {
        label: "Published",
        link: {
          text: "doi.org/10.1016/j.apergo.2023.104047",
          href: "https://doi.org/10.1016/j.apergo.2023.104047",
        },
      },
    ],
    sections: [
      {
        heading: "Background and Problem",
        menuLabel: "Background",
        blocks: [
          { subheading: "The Experience Being Studied" },
          {
            text: "In a Level-2 automated vehicle (AV), the car steers, brakes and accelerates by itself, but the human driver is still responsible for watching the road and taking over when something goes wrong. The system is supposed to warn the driver with a take-over request when it reaches its limits.",
          },
          { subheading: "Why It Matters" },
          {
            text: "People are poor monitors of automated systems, and the warning doesn’t always come. In a silent failure, the car drifts toward an obstacle with no alert at all, and the driver has to notice the danger on their own, in seconds.",
          },
          {
            list: [
              {
                title: "Invisible intent",
                text: "Drivers can see what the car is doing now, but not what it is about to do. Nothing makes the system’s plan visible, which breaks one of the most basic usability principles: visibility of system status.",
              },
              {
                title: "A gap in the research",
                text: "Earlier studies of planned-trajectory displays mostly measured whether they increased drivers’ trust, not whether they helped drivers actually avoid a crash. The one study that did measure take-over performance changed the display’s design and its timing at the same time, used a HUD that wasn’t aligned with the road, and gave each driver only one failure.",
              },
            ],
          },
        ],
      },
      {
        heading: "Design Concept and Research Question",
        menuLabel: "Research Question",
        blocks: [
          { subheading: "The Concept" },
          {
            text: "Show the car’s planned path directly on the road ahead: a purple augmented-reality line in the windshield, about 20 m (roughly 3 seconds) long. If the line runs into an obstacle, the car will hit it in about 3 seconds, so the driver can see a crash coming before the car starts to swerve.",
          },
          {
            text: "We chose a solid line because it is a widely understood way to show a path, and purple because it rarely appears in the city scene, so the line stands out against the road.",
          },
          { subheading: "Core Research Question" },
          {
            quote:
              "When a Level-2 automated vehicle fails silently, does showing its planned trajectory as an AR line in the windshield help drivers take over in time?",
          },
          {
            text: "Hypothesis: with the line visible, drivers would foresee the collision, crash less often and react faster than without it.",
          },
        ],
      },
      {
        heading: "Study Design",
        menuLabel: "Study Design",
        blocks: [
          { subheading: "Participants" },
          {
            text: "15 undergraduate drivers (7 men, 8 women, ages 18–30, mean 4.3 years of driving experience). Their own cars ranged from no automation to Level-2 driver assistance.",
          },
          { subheading: "Simulator Setup" },
          {
            text: "A fixed-base driving simulator with a steering wheel and pedals, and an HTC Vive Pro Eye VR headset showing a city built in Unity. Drivers engaged automated driving with a button on the wheel and could take control at any moment by steering, braking or accelerating.",
          },
          { subheading: "Procedure" },
          {
            list: [
              {
                title: "Familiarization",
                text: "2 minutes of manual driving, a short automated-driving practice run, then a 5-minute video explaining the AV, the trajectory line, and what it means when the line hits an obstacle.",
              },
              {
                title: "Eight silent-failure drives",
                text: "Each driver completed 4 drives with the trajectory line and 4 without it. The order of the two conditions was counterbalanced across drivers.",
              },
              {
                title: "Surveys",
                text: "After each condition, drivers rated their trust in and acceptance of AVs. After the drive with the line, they also rated the line itself.",
              },
            ],
          },
          { subheading: "Keeping Failures Unpredictable" },
          {
            text: "To stop drivers from guessing when or how the car would fail, drives lasted either 2 or 5 minutes, and the car failed in different ways. The hardest pattern, where the car stays centered in its lane but fails to turn, always came last in each condition.",
          },
          {
            table: {
              columns: ["Drive", "Failure pattern"],
              rows: [
                ["1–3", "On a straight road, the car suddenly veers about 45° to the left or right (direction chosen at random)."],
                ["4", "At a T-intersection, the car goes straight instead of turning."],
              ],
            },
          },
          {
            note: "Driving speed was kept low (about 7 m/s) to reduce VR motion sickness and to give drivers a realistic chance to react, based on a pilot study.",
          },
          { subheading: "What We Measured" },
          {
            list: [
              { title: "Crash rate", text: "How often the driver failed to take over before the collision." },
              { title: "Reaction time", text: "Time from the start of the failure to the driver’s first steering or pedal input." },
              { title: "False alarms", text: "Taking over while the car was still driving correctly." },
              { title: "Perception", text: "Trust and acceptance of AVs (Choi & Ji, 2015) and usefulness and satisfaction of the line (Van Der Laan et al., 1997), on 7-point scales." },
            ],
          },
        ],
      },
      {
        heading: "Key Findings",
        menuLabel: "Findings",
        blocks: [
          {
            table: {
              columns: ["", "Without the line", "With the line"],
              rows: [
                ["Crash rate", "13%", "3% (significant, p = .028)"],
                ["Mean reaction time", "2604 ms", "1179 ms (significant, p = .003)"],
                ["False-alarm rate", "17%", "7% (not significant)"],
              ],
            },
          },
          {
            list: [
              {
                title: "Fewer crashes",
                text: "Showing the planned path cut the crash rate from 13% to 3%, a 10-percentage-point drop.",
              },
              {
                title: "Faster take-overs",
                text: "When drivers avoided the crash, they reacted much sooner with the line than without it.",
              },
              {
                title: "Drivers liked it",
                text: "Drivers rated the line 6 or higher out of 7 for being useful, pleasant, effective, assisting and desirable (useful: 6.9/7).",
              },
              {
                title: "But it didn’t keep them alert",
                text: "The one weak score was “raising alertness vs. sleep-inducing” (4.2/7). The line helped drivers understand the car, but it did not keep them engaged.",
              },
              {
                title: "A small shift in trust",
                text: "Of 24 trust and acceptance questions, only one changed significantly. After driving with the line, drivers agreed more that the AV “will provide adequate, effective, and responsive help.”",
              },
            ],
          },
        ],
      },
      {
        heading: "Takeaways and Next Steps",
        menuLabel: "Takeaways",
        blocks: [
          { subheading: "Design Implications" },
          {
            list: [
              {
                title: "Make the system’s intent visible",
                text: "Showing what the car plans to do, aligned with the real road, lets drivers spot a failure before it happens instead of reacting after the car has already swerved.",
              },
              {
                title: "A sellable safety feature",
                text: "Drivers both performed better and liked the feature, which makes a planned-trajectory display a strong candidate for automakers already moving to AR head-up displays.",
              },
              {
                title: "Design for long, boring drives",
                text: "A constant line can fade into the background. Future designs should explore ways to keep it noticeable over hours of monitoring, not just minutes.",
              },
            ],
          },
          { subheading: "Limitations & Future Research" },
          {
            list: [
              "Short drives (2–5 minutes) at low speed may have kept drivers more alert than real-world driving would.",
              "Study whether the line still helps when the car does give a take-over warning.",
              "Use eye tracking to see exactly when drivers notice the line hitting an obstacle.",
              "Compare other line designs (color, shape, chevrons) to find the most effective one.",
            ],
          },
          {
            note: "Jung, K. H., Labriola, J. T., & Baek, H. (2023). Projecting the planned trajectory of a Level-2 automated vehicle in the windshield: Effects on human drivers’ take-over response to silent failures. Applied Ergonomics, 111, 104047. doi.org/10.1016/j.apergo.2023.104047",
          },
        ],
      },
    ],
  },
};
