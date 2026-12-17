// Info page: About and Experience.
//   In text: *words* = italic, [title](slug) = link to a work, \n = new line.

const INFO = {
  about: {
    title: "About",
    note: "",
    rows: [
      {
        label: "About",

        intro: {
          heading: "",
          text: "Born in 2005 in Thailand, raised in Phuket and based in Bangkok. Kajonkiet Khamsuk is a designer working across printed matter, publications, photography and curatorial practice. Since 2024, Khamsuk has studied Communication Design at Chulalongkorn University. The practice begins with observing and collecting, an inquiry into the contexts and relationships between images, materials and information, which are then brought together to reveal and extend the stories they hold. Moving between independent publications, site-specific installations and community-based projects, the work emerges from a balance between careful arrangement and an openness to what each encounter and collaboration brings, drawn to subtle and poetic forms that create new meanings and ways of seeing.",

          invite: "If you are interested in collaborating or commissioning, you can contact me directly through the options below. See you along the way.",
        },
      },

      {
        label: "Education",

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
            venue: "English Programme\n(Phuket, Thailand)",
          },
        ],
      },
      {
        label: "Scopes",
        entries: [
          { label: "Across", lines: ["Creative / Art Direction", "Printed Matter", "Publication Design","Graphic Design", "Display Design"] },
          { label: "Software", lines: ["Adobe Illustrator", "Adobe InDesign", "Adobe Photoshop", "TouchDesigner", "Hands-on Skills"] },
          { label: "Languages", lines: ["ENG (IELTS: 7.5)", "TH (Native)"] },
        ],
      },
      {
        label: "Based in",
        full: true,

        entries: [
          { heading: "Bangkok, Thailand (Current)", venue: "Phuket, Thailand" },
        ],
      },
    ],
  },

  experience: {
    title: "Experience",
    note: "© 2026 Kajonkiet Khamsuk, All Rights Reserved.",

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
            heading: "Diage Festival (electronic music festival)",
            venue: "at Cloud 11, Bangkok",
            text: ["*Visual design* for two DJ stages ([S.U.P](diage-sup), [Civic Boys](diage-civic-boys))"],
          },
          {
            heading: "Bangkok Book District Design Lab",
            venue: "at Ruamsarn Bookshop, Wang Burapha, Bangkok",
            text: ["*Exhibited* and *published* [Passage of Ruamsarn](passage-of-ruamsarn)"],
          },
          {
            heading: "Community Design Project (Bangkok Noi)",
            venue: "at Baan Nang Sukanya Itsarangkura na Ayutthaya Library, Bangkok",
            text: [
              "*Field research* and *community engagement*",
              "*Published* [A Little World](a-little-world)",
            ],
          },
          {
            heading: "Route of Roots (Exhibition)",
            venue: "at Living Plant Museum, Chulalongkorn University",
            text: ["*Exhibited* [Prélude pour une Canopée No.3](prelude-pour-une-canopee)"],
          },
          {
            heading: "Graphic Unfolds (Exhibition)",
            venue: "at Design Center, Lert Urasayanandana Building, Chulalongkorn University",
            text: ["*Head of Space Design & Exhibitor*"],
          },
          {
            heading: "Bio / rama (Exhibition)",
            venue: "at Lert Urasayanandana Building, Chulalongkorn University",
            text: ["*Exhibited* [A Cave Within a Cave](a-cave-within-a-cave)"],
          },
        ],
      },
      {
        label: "2025",
        entries: [
          {
            heading: "Chula Glocal Cultural Innovation: Japan Exchange 2025 (Award)",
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
            text: ["*Exhibitor*, CommDe 16 Prepcourse Exhibition"],
          },
        ],
      },
    ],
  },
};
