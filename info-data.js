// ============================================================
//  INFO — edit the About and Experience content here.
//
//  The page shows "Info" on the left, then every row of both parts
//  in order. Each row's label goes in the middle column (About,
//  Education …); on Experience the middle column says "Experience"
//  and the row labels (years) go in the small column on the right.
//  An entry's `label` (a year, Scope …) also goes in that small column.
//
//  Each part has:
//    note  the footnote at the bottom left (what the part contains)
//    rows  one row per label in the middle column
//
//  A row has a `label` (middle column) and `entries` (right column).
//  An entry has a `heading` and indented `lines` underneath
//  Experience entries use `venue` and `text` instead (see below).
// ============================================================

const INFO = {
  about: {
    title: "About",
    note: "",
    rows: [
      {
        label: "About",
        // the introduction is a paragraph instead of entries
        intro: {
          heading: "",
          text: "My name is Kajonkiet Khamsuk. I am a designer interested in subtle and poetic forms of visual communication. My practice begins with observing, collecting, and exploring the contexts, meanings and relationships between images, materials, and information. Through printed matters, publications, photography, and curatorial practices, I bring these elements together to reveal and extend the stories they hold. I am interested in how their arrangement and interaction can create new meanings and ways of seeing.",
          // its own paragraph under the introduction, on the website only (not in the CV)
          invite: "If you are interested in collaborating or commissioning, you can contact me directly through the options below. See you along the way.",
        },
      },
      
      {
        label: "Education",
        // label = small column on the left (years); heading in black, venue in grey
        entries: [
          {
            label: "2024 – 2027",
            heading: "Chulalongkorn University",
            venue: "Communication Design,\n Faculty of Architecture,\nInternational Programme\n(Bangkok, Thailand)",
          },
          {
            label: "2021 – 2024",
            heading: "Triamudomsuksa School",
            venue: "High School Diploma,\n Arts-Korean Programme \n(Bangkok, Thailand)",
          },
          {
            label: "Previous",
            heading: "Kajonkietsuksa School",
            venue: "English Programme,\n(Phuket, Thailand)",
          },
        ],
      },
      {
        label: "Scopes",
        entries: [
          { label: "Across", lines: ["Creative / Art Direction", "Printed Matters", "Publication Design","Graphic Design", "Display Design"] },
          { label: "Software", lines: ["Adobe Illustrator", "Adobe Indesign", "Adobe Photoshop", "Touch Designer", "Hands-on Skills"] },
          { label: "Languages", lines: ["ENG (IELTS: 7.5)", "TH (Native)"] },
        ],
      },
      {
        label: "Based in",
        full: true, // starts at the same edge as the About text
        // heading = where you live now; venue (grey) = earlier places, one per line.
        // When you move: put the new city in heading and add the old one to the top of venue,
        // e.g. heading: "Antwerp, Belgium (Current)", venue: "Bangkok, Thailand\nPhuket, Thailand"
        entries: [
          { heading: "Bangkok, Thailand (Current)", venue: "Phuket, Thailand" },
        ],
      },
    ],
  },

  experience: {
    title: "Experience",
    note: "© 2026 Kajonkiet Khamsuk, All Rights Reserved.",
    // each entry: heading, venue (grey, under it), text (indented lines).
    // In text: *words* = italic, [title](slug) = link to that work.
    rows: [
      {
        label: "2026",
        entries: [
          {
            heading: "นฤมิตคาบสมุทร, The Passage Upon The Sea",
            venue: "at Kukrit Institute, Bangkok",
            text: ["*Event Management Team*, Reimagine Khon Performance Stage"],
          },
          {
            heading: "Diage Festival, (electronic music festival)",
            venue: "at Cloud 11, Bangkok",
            text: ["*Visual design* for two DJ stages ([S.U.P](diage-sup), [Civic Boys](diage-civic-boys))"],
          },
          {
            heading: "Bangkok Book District Design Lab",
            venue: "at Ruamsarn Bookshop, Wang Burapha, Bangkok",
            text: ["*Exhibited* and *published* [Passage of Ruamsarn](passage-of-ruamsarn)"],
          },
          {
            heading: "Community Design Project, (Bangkok Noi)",
            venue: "at Baan Nang Sukanya Itsarangkura na Ayutthaya Library, Bangkok",
            text: [
              "*Field research* and *community engagement*",
              "*Published* [A Little World](a-little-world)",
            ],
          },
          {
            heading: "Route of Roots, (Exhibition)",
            venue: "at Living Plant Museum, Chulalongkorn University",
            text: ["*Exhibited* [Prélude pour une Canopée No.3](prelude-pour-une-canopee)"],
          },
          {
            heading: "Graphic Unfolds, (Exhibition)",
            venue: "at Design Center, Lert Urasayanandana Building, Chulalongkorn University",
            text: ["*Head of Space Design & Exhibitor*"],
          },
          {
            heading: "Bio / rama, (Exhibition)",
            venue: "at Lert Urasayanandana Building, Chulalongkorn University",
            text: ["*Exhibited* [A Cave Within a Cave](a-cave-within-a-cave)"],
          },
        ],
      },
      {
        label: "2025",
        entries: [
          {
            heading: "Chula Glocal Cultural Innovation: Japan Exchange 2025, (Award)",
            venue: "at Chulalongkorn University",
            text: ["*Final selection*, Signature Product category, for [Maa-la](maa-la)"],
          },
          {
            heading: "The Abandoned Project (Exhibition)",
            venue: "at Lert Urasayanandana Building, Chulalongkorn University",
            text: ["*Concept Development & Exhibitor* [Out of Sight, Out of Mind](out-of-sight-out-of-mind)"],
          },
          {
            heading: "Commbain (Exhibition)",
            venue: "at Design Center, Lert Urasayanandana Building, Chulalongkorn University",
            text: ["*Creative Director*, following a design field trip to Seoul, South Korea"],
          },
          {
            heading: "คอมดี ทะลุจอ",
            venue: "at Design Center, Lert Urasayanandana Building, Chulalongkorn University",
            text: ["*Exhibitor*, Commde 16 Prepcourse Exhibition"],
          },
        ],
      },
    ],
  },
};
