// ============================================================
//  LIST OF WORKS — edit your projects here.
//  Each project appears in the list (in this order) and, when
//  selected, fills the middle and right columns.
//
//  slug        short id used in the page address (works.html#slug)
//  title       project name             year   shown after the title
//  categories  one or more of the CATEGORIES below (for the "Works" filter)
//  details     line under the name (discipline / format)
//  intro / concept / reflect   the three text blocks ("" = not shown;
//              concept is the indented one)
//  notes       footnotes at the bottom of the middle column, one line each
//              (credits / collaborators, where it was exhibited)
//  images      src = path to the photo ("" shows the grey placeholder)
//              size = "full" (whole column width) or "half" (two side by side)
//              caption = small text under the photo when it is opened large
//              space: true = extra room under this photo (sets it apart from the rest)
//              mat: "black" = black backdrop around the photo (for book spreads)
//              mat: "grey"  = soft light-grey backdrop, photo small and centred
//              mat: "white" = plain white backdrop
//  process     optional list of process slides ("assets/works/…/process/01.jpg", …)
//              shown as an archive grid under the gallery + a link in the text
//              photos keep their own proportions; add ratio: "16 / 9" etc.
//              only if you want to force a shape (it will crop to fit)
// ============================================================

// the filter in the "Works" dropdown, in this order
const CATEGORIES = ["Printed Matters", "Visual Design", "Display Design", "Collaborated Projects"];

// placeholder gallery until the photos are curated
const PLACEHOLDER_IMAGES = [
  { src: "", alt: "", size: "full" },
  { src: "", alt: "", size: "half" },
  { src: "", alt: "", size: "half" },
];

const WORKS = [
  {
    slug: "weightless-moments",
    title: "W.M. Weightless Moments",
    year: 2026,
    categories: ["Printed Matters"],
    details: "Publication Design",
    intro: "A publication exploring the sensation of freedom through moments in which the body defies gravity, detaching itself from the ground that typically defines its presence.",
    concept: "Sourced from public domain photography, the images are carefully selected and sequenced to reconstruct a visual narrative. The project explores curatorial decisions, image sequencing, and the translation of digital compositions into a physical publication through print and material production.",
    reflect: "On this project I trained myself in curating photographs into a meaningful order, along with what to consider during the production process of making one publication.",
    notes: [
      "Under an elective publication course constructed by Pianpian He",
    ],
    images: [
      { src: "assets/works/weightless-moments/01.jpg", alt: "The closed publication with W M on its dark grey cover and a small floating figure", size: "full" },
      { src: "assets/works/weightless-moments/02.jpg", alt: "The inside cover printed with “A collection of moments against gravity”", size: "half" },
      { src: "assets/works/weightless-moments/03.jpg", alt: "The introduction text printed on the dark grey cover", size: "half" },
      { src: "assets/works/weightless-moments/04.jpg", alt: "The dark cover folded back to reveal an upside-down diver", size: "full" },
      { src: "assets/works/weightless-moments/05.jpg", alt: "Spread pairing a leaping dancer with a figure in white mid-air", size: "full" },
      { src: "assets/works/weightless-moments/06.jpg", alt: "A dancer in a white dress spinning on a black page", size: "full" },
      { src: "assets/works/weightless-moments/07.jpg", alt: "Spread of divers leaping into the sea above a seated figure", size: "half" },
      { src: "assets/works/weightless-moments/08.jpg", alt: "The unfolded sheet with the diving photographs along the top", size: "half" },
      { src: "assets/works/weightless-moments/09.jpg", alt: "Spread of horses and riders clearing a fence in sequence", size: "full" },
    ],
  },
  {
    slug: "a-cave-within-a-cave",
    title: "A Cave Within a Cave",
    year: 2026,
    categories: ["Display Design", "Collaborated Projects"],
    details: "Installation Art",
    intro: "A museum display imagining the habitat of a fictional organism discovered within the Mponeng Gold Mine. The central thorn serves as a protective habitat for its offspring, with gold deposits embedded within its internal structure.",
    concept: "Arranged as a natural history specimen, the display combines thorn structures, wood planks, and metal mesh to evoke the geological environment of a gold mine. Specimen labels guide viewers through the creature’s imagined biology and habitat.",
    reflect: "A group project in the Display Design class, Year 2, continued from SP3-677 of the [SP3 Program](sp3). On this project I focused on exhibition design, spatial composition, and speculative worldbuilding.",
    notes: [
      "Collaborators: Chayapa Aparprasith, Nathas Charoenchai, Prim Boon-long, Siranarin Athinantanakorn and Silawat Satameth",
      "Exhibited in Bio / rama, Lert Urasayanandana Building, Chulalongkorn University, 2026",
    ],
    images: [
      { src: "assets/works/a-cave-within-a-cave/02.jpg", alt: "Two black thorn sculptures rising from a plinth on a metal mesh base", size: "half" },
      { src: "assets/works/a-cave-within-a-cave/03.jpg", alt: "Close-up of a thorn with its opened side showing gold strands inside", size: "half" },
      { src: "assets/works/a-cave-within-a-cave/01.jpg", alt: "Overhead view of the installation: black thorns on plywood plinths, with two visitors", size: "full" },
      { src: "assets/works/a-cave-within-a-cave/06.jpg", alt: "Close-up of gold strands crossing the thorn's black texture", size: "full" },
      { src: "assets/works/a-cave-within-a-cave/07.jpg", alt: "Glossy black surface of a thorn tip", size: "full" },
      { src: "assets/works/a-cave-within-a-cave/09.jpg", alt: "Metal mesh layers receding into darkness", size: "full" },
      { src: "assets/works/a-cave-within-a-cave/12.jpg", alt: "The team seated among the thorns in the installation", size: "full" },
    ],
  },
  {
    slug: "prelude-pour-une-canopee",
    title: "Prélude pour une Canopée, No.3",
    year: 2026,
    categories: ["Display Design"],
    details: "Site-specific Installation",
    intro: "A site-specific kinetic installation exploring the relationship between light and the vertical layers of plant life.",
    concept: "A system of small, light-reflective sculptures is distributed throughout the plant museum, their movement catching and shifting light across different heights of vegetation. The installation creates a visual rhythm that connects the surrounding plants through light and motion.",
    reflect: "",
    notes: [
      "Collaborators: Tanruetai Luengsuree, Prada Sampatchalit",
      "Exhibited in Route of Roots, Living Plant Museum, Chulalongkorn University, 2026",
    
    ],
    images: [
      { src: "assets/works/prelude-pour-une-canopee/01.jpg", alt: "Light-reflective sculptures among the plants of the Living Plant Museum, by day", size: "full" },
      { src: "assets/works/prelude-pour-une-canopee/02.jpg", alt: "Close-up: thin reflective rods catching light between palm leaves", size: "full" },
      { src: "assets/works/prelude-pour-une-canopee/03.jpg", alt: "Rods suspended at different heights in the canopy", size: "half" },
      { src: "assets/works/prelude-pour-une-canopee/04.jpg", alt: "The work's label among the leaves", size: "half" },
      { src: "assets/works/prelude-pour-une-canopee/05.jpg", alt: "A visitor reaching toward the installation", size: "full" },
      { src: "assets/works/prelude-pour-une-canopee/06.jpg", alt: "A sculpture catching light above the path through the vegetation", size: "full" },
      { src: "assets/works/prelude-pour-une-canopee/07.jpg", alt: "The installation at night, rods glinting in the dark", size: "full" },
      { src: "assets/works/prelude-pour-une-canopee/08.jpg", alt: "Night: points of light scattered through the foliage", size: "half" },
      { src: "assets/works/prelude-pour-une-canopee/09.jpg", alt: "Night: reflections layered through the canopy", size: "half" },
      { src: "assets/works/prelude-pour-une-canopee/10.jpg", alt: "Night: a rod lit up close against the leaves", size: "full" },
      { src: "assets/works/prelude-pour-une-canopee/11.jpg", alt: "Night: a single rod crossing the dark greenery", size: "full" },
    ],
  },
  {
    slug: "passage-of-ruamsarn",
    title: "Passage of Ruamsarn",
    year: 2026,
    categories: ["Collaborated Projects", "Printed Matters"],
    details: "Community Design Project / Publication",
    intro: "A publication project developed through conversations with the owners of Ruamsarn, a long-established bookstore and publisher shaped by a shared knowledge and love of books.",
    concept: "Their stories, perspectives, and approach to book curation are reinterpreted into a series of bookmark-format printed materials, gifted to readers who purchased books at the event as a way to extend the reading experience beyond the books themselves.",
    reflect: "My contributions included interviewing, concept development, parts of the bookmark design and collaterals.",
    notes: [
      "Collaborators: Gulisara Touranachun, Kajonkiet Khamsuk, Pawarisa Naphanuruk, Woramet Harilertrat and Nuné Machamnean",
      "Part of Wang Burapha Design Lab, Bangkok Book District, 2nd Edition, 2026",
      
    ],
    images: [
      { src: "assets/works/passage-of-ruamsarn/01.jpg", alt: "A bookmark held over a book", size: "full" },
      { src: "assets/works/passage-of-ruamsarn/02.jpg", alt: "A folded bookmark being opened", size: "full" },
      { src: "assets/works/passage-of-ruamsarn/03.jpg", alt: "The set of bookmark-format prints laid out", size: "half" },
      { src: "assets/works/passage-of-ruamsarn/04.jpg", alt: "Leaf-shaped collaterals and printed materials", size: "half" },
      { src: "assets/works/passage-of-ruamsarn/05.jpg", alt: "Bookmarks displayed at the Ruamsarn event", size: "full" },
      { src: "assets/works/passage-of-ruamsarn/06.jpg", alt: "A bookmark placed on the bookstore shelves", size: "full" },
      { src: "assets/works/passage-of-ruamsarn/07.jpg", alt: "The team with the owners of Ruamsarn", size: "full" },
    ],
  },
  {
    slug: "a-little-world",
    title: "A Little World",
    year: 2026,
    categories: ["Printed Matters", "Collaborated Projects"],
    details: "Picture Book / Community Design Project",
    intro: "A Little World is a storybook inspired by the everyday lives of children at Ban Nangsue Sukanya, a small community library in Bangkok Noi. Through spending time with the children and observing their everyday routines, we began to discover how they experienced the world around them. Although their daily lives often revolved around a few familiar places within the community, they found endless ways to turn ordinary spaces into places of adventure and imagination.",
    concept: "This became the inspiration behind the project: the idea that a small world can hold something incredibly big. Rather than introducing something new into their lives, we wanted to celebrate what was already there.",
    reflect: "The book is designed to be read on two levels. The main text presents a playful, fictional story about a day in the children’s lives, written for children to enjoy and read on their own. At the bottom of each spread, a documentary-style section provides a more factual account of the children, the places they visit, and the moments captured during our time with them, offering an additional layer for adult readers.",
    notes: [
      "Book design and story by Kajonkiet Khamsuk", "illustration by Siranarin Athinanthanakorn",
      "With thanks to Pa Tuk and P’Wut, who look after the library, and to all the children",
    ],
    // mat: "black" = shown on a black backdrop, like a book spread
    images: [
      { src: "assets/works/a-little-world/01.jpg", alt: "Front cover: a circle of children's faces", size: "full", mat: "black" },
      { src: "assets/works/a-little-world/02.jpg", alt: "Back cover: a football on a green field", size: "full", mat: "black" },
      { src: "assets/works/a-little-world/03.jpg", alt: "Spread: arriving at the library", size: "full", mat: "black" },
      { src: "assets/works/a-little-world/04.jpg", alt: "Spread: drawing self-portraits around the table", size: "full", mat: "black" },
      { src: "assets/works/a-little-world/05.jpg", alt: "Spread: checkers, cards and drawing together", size: "full", mat: "black" },
      { src: "assets/works/a-little-world/06.jpg", alt: "Spread: \"Let's go play at Paed Rai\"", size: "full", mat: "black" },
      { src: "assets/works/a-little-world/07.jpg", alt: "Spread: the secret shortcut along the canal", size: "full", mat: "black" },
      { src: "assets/works/a-little-world/08.jpg", alt: "Spread: things left in our care before the game", size: "full", mat: "black" },
      { src: "assets/works/a-little-world/09.jpg", alt: "Spread: sunset at the field", size: "full", mat: "black" },
      { src: "assets/works/a-little-world/10.jpg", alt: "The narrow canal path in Bangkok Noi", size: "half" },
      { src: "assets/works/a-little-world/11.jpg", alt: "The group reflected in a street mirror", size: "half" },
      { src: "assets/works/a-little-world/12.jpg", alt: "Children playing football at Paed Rai", size: "full" },
    ],
  },
  {
    slug: "what-remains-on-the-table",
    title: "WROTT",
    year: 2026,
    categories: ["Printed Matters"],
    details: "Independent Magazine / Editorial Design",
    intro: "WROTT (What Remains on the Table) is a research-led independent annual magazine on the politics of eating. It treats the dining table not only as a place of nourishment but as a stage where history, power and social order play out: once everyone has gone, the table is left with the story of who we really are.",
    concept: "On this issue (Issue 01, Stains) we looks at what food systems overlook or deliberately erase. It moves through three sections: a curation of four artists (Han Kang, Mona Hatoum, Hayv Kahraman and Kara Walker) who read food as a site of memory, identity and power; a constructed interview with Pierre Bourdieu on taste as a social classifier; and a photo essay on the hidden labour behind every plate.",
    reflect: "",
    notes: [,
    ],
    images: [
      { src: "assets/works/what-remains-on-the-table/01.jpg", alt: "Front cover of WROTT 01: a plate with cutlery left after a meal", size: "full", mat: "black" },
      { src: "assets/works/what-remains-on-the-table/02.jpg", alt: "Back cover: the magazine's statement on the dining table", size: "full", mat: "black" },
      { src: "assets/works/what-remains-on-the-table/03.jpg", alt: "Spread: Political Narrative behind Food, and Han Kang's The Vegetarian", size: "full", mat: "black" },
      { src: "assets/works/what-remains-on-the-table/04.jpg", alt: "Spread: Mona Hatoum's Deep Throat and Hayv Kahraman's Gut Series", size: "full", mat: "black" },
      { src: "assets/works/what-remains-on-the-table/05.jpg", alt: "Spread: Kara Walker's A Subtlety and the section's closing text", size: "full", mat: "black" },
      { src: "assets/works/what-remains-on-the-table/06.jpg", alt: "Spread: Taste Distinction and the Social Order of Food, an interview with Pierre Bourdieu", size: "full", mat: "black" },
      { src: "assets/works/what-remains-on-the-table/07.jpg", alt: "Spread: Scenes Behind the Plates", size: "full", mat: "black" },
      { src: "assets/works/what-remains-on-the-table/08.jpg", alt: "Spread: food workers in an industrial kitchen", size: "full", mat: "black" },
    ],
  },
  {
    // placeholder: fill in when the photos and texts are ready
    slug: "ror-loy-long-loy",
    title: "ร่องลอย ล่องลอย",
    year: 2026,
    categories: ["Visual Design"],
    details: "audio visual",
    intro: "Originating from the Thai notions of จิตหลุด and ขวัญหาย, this project explores an existential state between the body and consciousness, where the body remains physically present while the mind loses its sense of belonging.",
    concept: "Through a sequence of forest landscapes and close-up footage of a sleeping body, the visuals construct a journey between unfamiliar surroundings and familiar bodily sensations. Moving between wandering and interruption, the imagery reflects the mind's attempt to locate itself, while the body instinctively responds to its surroundings.",
    reflect: "The work interprets the uncertain process of a consciousness searching for its way back to the body, questioning where the self might exist when it can no longer be found within its own physical form. \n \nOn this project I took part in the concept ideation and direction, cinematography, and curated all of the footages.",
    notes: ["VJ Visuals for Jay V. — Sound Performance.", "Collaborators: Kajonkiet Khamsuk, Yachapha Serivichayaswadi, Taechathorn Mahanukul, Paponpat Pinsrisirirath, Pemika Sirirat, Pakaporn Suwannapruk, Phurichaya Saengjan, Woramet Harilertrat"],
    images: [
      { youtube: "usiaUsRjGWo", alt: "ร่องลอย ล่องลอย, VJ visuals for Jay V.'s sound performance", size: "full" },
    ],
  },
  {
    // placeholder: fill in when the photos and texts are ready
    slug: "diage-sup",
    title: "DIAGE, S.U.P",
    year: 2026,
    categories: ["Visual Design"],
    details: "audio-visual",
    intro: "Visual design and Performed at Diage Festival 2026, DJ stage (for S.U.P)",
    concept: "",
    reflect: "",
    notes: ["Diage Festival 2026 - Bangkok Calling / Sat 31 Oct"],
    images: [
      { src: "assets/works/diage-sup/01.jpg", alt: "Branching white projections across a dark stage under red lights", size: "full" },
      { src: "assets/works/diage-sup/02.jpg", alt: "Branching projections dimmed under red stage lights", size: "full" },
      { src: "assets/works/diage-sup/03.jpg", alt: "Branching projections with a red light at the centre", size: "full" },
      { src: "assets/works/diage-sup/04.jpg", alt: "A symmetrical white winged form projected on black", size: "full" },
      { src: "assets/works/diage-sup/05.jpg", alt: "Diagonal white line patterns across the dark", size: "full" },
      { src: "assets/works/diage-sup/06.jpg", alt: "Scattered white line fragments across the dark", size: "full" },
    ],
  },
  {
    // placeholder: fill in when the photos and texts are ready
    slug: "diage-civic-boys",
    title: "DIAGE, CIVIC BOYS",
    year: 2026,
    categories: ["Visual Design"],
    details: "audio-visual",
    intro: "Visual design and Performed at Diage Festival 2026, DJ stage (for Civic Boys)",
    concept: "",
    reflect: "",
    notes: ["Diage Festival 2026 - Bangkok Calling / Sun 01 Nov"],
    images: [
      { src: "assets/works/diage-civic-boys/01.jpg", alt: "DIAGE stage with purple outlined shapes and red lights", size: "full" },
      { src: "assets/works/diage-civic-boys/02.jpg", alt: "DIAGE stage in red light", size: "full" },
    ],
  },
  {
    // placeholder: fill in when the photos and texts are ready
    slug: "sp3",
    title: "SP3 Program",
    year: 2026,
    categories: ["Display Design"],
    details: "Sculpture / Speculative Specimen",
    intro: "SP3 (Specimen Program 3) imagines a laboratory experiment that engineers hybrid bio-creatures for covert surveillance and defensive combat. Each specimen grows from a dominant “spine-DNA” inspired by sea urchins, hedgehogs and thorned plants, so its body is covered in spikes that act as both armour and weapon.",
    concept: "The program has three units, each specialised for a different behaviour. SP3-862 (Parasite) is plant-like: a flexible, thorned tendril that moves quickly, wraps around its host and silently takes over its movement. SP3-677 (Clams) is fungi-like: shell-like units that interlock into a spiked colony, weak alone but a living barricade together. SP3-068 (Dog) is animal-like: an armoured, eight-eyed scout on jointed legs, with a scorpion-like tail for emergencies.",
    reflect: "The specimens are built from plastic anti-animal thorns found near Chatuchak market, bent, folded, cut and drilled, then joined with steel wire. I tried nylon string first, but its transparency softened the aggressive character of the material, so steel wire became the main connector.",
    notes: [],
    images: [
      { src: "assets/works/sp3/01.jpg", alt: "A spiked dark wooden sculpture stretched across a table", size: "full" },
      { src: "assets/works/sp3/02.jpg", alt: "A compact spiked sculpture on a table", size: "full" },
      { src: "assets/works/sp3/03.jpg", alt: "A spiked sculpture rising in an arc", size: "full" },
    ],
  },
  {
    slug: "out-of-sight-out-of-mind",
    title: "Out of Sight, Out of Mind",
    year: 2025,
    categories: ["Display Design"],
    details: "Photography / Display",
    intro: "A series of photographs exploring the space between remembering and forgetting. As the details of a person or an experience become harder to recall, a feeling of their presence remains.",
    concept: "",
    reflect: "The work uses intentional white space and cropped frames to evoke the incompleteness of memory and the feeling of something gradually slipping away.",
    notes: [
      "Exhibited in The Abandoned Project, CommDe, Chulalongkorn University, 2025",
    ],
    images: [
      { src: "assets/works/out-of-sight-out-of-mind/01.jpg", alt: "The series mounted on a white wall at Commde", size: "full" },
      { src: "assets/works/out-of-sight-out-of-mind/02.jpg", alt: "An unmade bed by a curtained window", size: "full", fit: true, mat:"white"},
      { src: "assets/works/out-of-sight-out-of-mind/03.jpg", alt: "A figure sitting on the edge of a bed", size: "half", mat:"white" },
      { src: "assets/works/out-of-sight-out-of-mind/04.jpg", alt: "A figure looking out through a curtain", size: "half" },
      { src: "assets/works/out-of-sight-out-of-mind/05.jpg", alt: "A figure lying face up on white sheets", size: "full", mat:"white" },
      { src: "assets/works/out-of-sight-out-of-mind/06.jpg", alt: "A figure seated by the window, turned away", size: "half" },
      { src: "assets/works/out-of-sight-out-of-mind/07.jpg", alt: "A figure in profile by a window", size: "half", mat:"white" },
      { src: "assets/works/out-of-sight-out-of-mind/08.jpg", alt: "A hand resting on white sheets", size: "full", mat:"white" },
      { src: "assets/works/out-of-sight-out-of-mind/09.jpg", alt: "A blurred figure behind a sheer curtain", size: "half", mat:"" },
      { src: "assets/works/out-of-sight-out-of-mind/10.jpg", alt: "Sheer curtains in soft light", size: "full", fit: true, mat:"white" },
      { src: "assets/works/out-of-sight-out-of-mind/11.jpg", alt: "Exhibition layout plan for the series", size: "full" },
    ],
  },
  {
    slug: "the-woody-blueprint",
    title: "The Woody Blueprint",
    year: 2025,
    categories: ["Printed Matters"],
    details: "Data Visualization Pamphlet",
    intro: "An infographic pamphlet inspired by my personal interest in perfumery and olfactory experiences.",
    concept: "The publication visualizes statistics on woody fragrance notes within Thailand’s perfume and wellness industry, accompanied by introductory knowledge and practical tips on perfumery.",
    reflect: "",
    notes: [],
    images: [
      { src: "assets/works/the-woody-blueprint/01.jpg", alt: "Cover: the title over a pale print of tree rings", size: "full", mat:"white" },
      { src: "assets/works/the-woody-blueprint/03.jpg", alt: "One fold opened out: types of perfumes, perfume anatomy, scent families and how scent changes over time", size: "full", mat:"white"  },
      { src: "assets/works/the-woody-blueprint/02.jpg", alt: "The poster side: six woody ingredients, their sources and frequencies, mapped onto a tree", size: "full", mat:"white" },
      { src: "assets/works/the-woody-blueprint/04.jpg", alt: "Where to apply, and tips on wearing perfume", size: "full", mat:"white" },
      { src: "assets/works/the-woody-blueprint/02.jpg", alt: "The poster side: six woody ingredients, their sources and frequencies, mapped onto a tree", size: "half", mat:"white"},
      { src: "assets/works/the-woody-blueprint/05.jpg", alt: "The folded side of the sheet, with all the panels laid out", size: "half", mat:"white" },
    ],
  },
  {
    slug: "eulm-tea-atelier",
    title: "eulm. (읆) tea atelier",
    year: 2025,
    categories: ["Printed Matters", "Visual Design"],
    details: "Identity / Typography based practice",
    intro: "A sensorial tea atelier that reimagines tea drinking as an emotional and experimental ritual.",
    concept: "The name eulm represents a sequence of sensations throughout the tea-drinking experience, from the initial breath to the lingering aftereffect.",
    reflect: "Developed as a self-initiated branding project, the identity explores typography through a system of collaterals designed to accompany each stage of the store experience.",
    notes: ["Tycodec, Final Project, 2025"],
    images: [
      { src: "assets/works/eulm-tea-atelier/01.jpg", alt: "A tea cup resting on a folded eulm. card, 036. pyinn", size: "full" },
      { src: "assets/works/eulm-tea-atelier/10.jpg", alt: "Cup, clipped card, letter and postcard laid out on a table", size: "full" },
      { src: "assets/works/eulm-tea-atelier/07.jpg", alt: "Tea blend samples in glass dishes on top of printed blend cards", size: "full" },
      { src: "assets/works/eulm-tea-atelier/02.jpg", alt: "The folded eulm. menu, cover with opening hours", size: "half" },
      { src: "assets/works/eulm-tea-atelier/03.jpg", alt: "Business cards, front and back", size: "half" },
      { src: "assets/works/eulm-tea-atelier/04.jpg", alt: "The menu opened flat: afternoon tea sets and classics", size: "full" },
      { src: "assets/works/eulm-tea-atelier/05.jpg", alt: "Seasonal blends page, 011. filoggi", size: "half" },
      { src: "assets/works/eulm-tea-atelier/06.jpg", alt: "Blend card 013. ylang beside a dish of tea", size: "half" },
      { src: "assets/works/eulm-tea-atelier/11.jpg", alt: "A set of black and white eulm. postcards", size: "full" },
      { src: "assets/works/eulm-tea-atelier/12.jpg", alt: "Translucent tea pouch for 013. ylang", size: "half" },
      { src: "assets/works/eulm-tea-atelier/13.jpg", alt: "A folded sleeve with a window photograph", size: "half" },
      { src: "assets/works/eulm-tea-atelier/14.jpg", alt: "The full set of eulm. collaterals laid out together", size: "full" },
      { src: "assets/works/eulm-tea-atelier/08.jpg", alt: "A cup of tea resting on a eulm. card", size: "half" },
      { src: "assets/works/eulm-tea-atelier/09.jpg", alt: "Membership stamp card, dated and numbered", size: "half" },
    ],
  },
  {
    slug: "loud-and-proud",
    title: "Loud and Proud?",
    year: 2025,
    categories: ["Printed Matters", "Visual Design"],
    details: "Poster",
    intro: "A poster initiated from noise pollution problems in Bangkok, specifically the trend of modified motorbikes.",
    concept: "",
    reflect: "",
    notes: [],
    images: [
      { src: "assets/works/loud-and-proud/01.jpg", alt: "Poster: a looping black exhaust pipe with scattered type", size: "full", fit: true, mat: "black" },
    ],
  },
  {
    slug: "crowded-clown",
    title: "Crowded Clown",
    year: 2025,
    categories: ["Printed Matters"],
    details: "Illustrated Booklet / Visual Storytelling",
    intro: "How To Survive Crowd Crush: a guide for clowns. A wordless illustrated booklet that follows a clown swallowed by a festival crowd, turning a frightening situation into a playful, step-by-step survival guide.",
    concept: "Each spread is a numbered sequence of four panels: lost in the crowd, spotting a way out, the trick, and the escape. A balloon, a unicycle, juggling and more become the clown's tools for rising above the crush. Drawn in a limited palette of orange, brown and yellow with halftone crowds, the story is told through image alone.",
    reflect: "",
    notes: [],
    // mat: "grey" = soft light-grey backdrop
    images: [
      { src: "assets/works/crowded-clown/01.jpg", alt: "Cover: How To Survive Crowd Crush, a guide for clowns", size: "half", mat: "black" },
      { src: "assets/works/crowded-clown/02.jpg", alt: "Back cover: the clown's face in white on orange", size: "half", mat: "black" },
      { src: "assets/works/crowded-clown/03.jpg", alt: "Opening spread: an alarm burst over the crowd, the clown caught inside it", size: "full", mat: "black" },
      { src: "assets/works/crowded-clown/04.jpg", alt: "Spread: the clown spots a balloon and floats out of the crowd", size: "full", mat: "black" },
      { src: "assets/works/crowded-clown/06.jpg", alt: "Spread: the clown escapes on a unicycle along the bunting", size: "full", mat: "black" },
      { src: "assets/works/crowded-clown/07.jpg", alt: "Spread: juggling clears a way through the crowd", size: "full", mat: "black" },
      { src: "assets/works/crowded-clown/09.jpg", alt: "Closing spread: the clown leaps free above the crowd", size: "full", mat: "black" },
    ],
  },
  {
    // placeholder: fill in when the photos and texts are ready
    slug: "kjon-identity",
    title: "kjon",
    year: 2025,
    categories: ["Visual Design"],
    details: "print making / blind emboss",
    intro: "Taking inspiration from the meaning of my Thai name, Kajonkiet (ขจรเกียรติ), which refers to spreading and expansion, I explore identity as something that is not confined to a single form, but continues to expand, transform, and take on different expressions.",
    concept: "Through the abstraction of Thai letterforms, I use circles as points of origin, while curves and lines extend and disperse from them. By fragmenting and rearranging these elements, I explore how different forms can emerge from a shared beginning, creating new relationships through movement, rhythm, and space.",
    reflect: "This identity reflects my understanding of self as something that is never fixed, but constantly evolving through exploration, movement, and the possibilities of expression.",
    notes: ["Lorem ipsum dolor sit amet, consectetuer adipiscing elit"],
    images: [
      { src: "assets/works/kjon/01.jpg", alt: "A blind-embossed sheet with the abstracted Thai letterforms, held up over a rooftop", size: "full" },
    ],
  },
  {
    slug: "maa-la",
    title: "Maa-la",
    year: 2025,
    categories: ["Collaborated Projects"],
    details: "Product Design",
    intro: "Massage in your pocket, calmness in your palm. Maa-la is a portable flower charm inspired by the beauty and delicateness of Thai flowers: a key chain that adds a graceful touch to a bag, and a mini massage tool for moments of calm on the go. Its name comes from the Thai-Pali word for “flower”.",
    concept: "The signature line has three charms, each pairing a flower's symbolism with a massage function. Bua, the lotus, stands for purity and strength and gives deep point pressure. Charmchuri, the rain tree flower, stands for gentleness and balance, for squeezing and kneading. Rak, the crown flower, stands for devotion and continuity, for long rolling strokes.",
    reflect: "Designed as a lifestyle companion for university students, busy professionals, travellers and visitors looking for a Thai keepsake, the charms are made from rubberwood and rain tree wood, hung on unused flat leather cord, and sourced and made locally.",
    notes: [
      "Collaborators: Tanrutai Luangsuree and Nantagarn Aumphin",
      "Final selection, Signature Product category, Chula Glocal Cultural Innovation: Japan Exchange 2025",
    ],
    images: [
      { src: "assets/works/maa-la/01.jpg", alt: "The three charms side by side: Charmchuri, Bua and Rak", size: "full" },
      { src: "assets/works/maa-la/02.jpg", alt: "The three charms floating against a light grey background", size: "half" },
      { src: "assets/works/maa-la/03.jpg", alt: "The three charms hanging on green cords with wooden beads", size: "half" },
    ],
  },
  {
    slug: "kept-behind-the-windows",
    title: "Kept Behind the Windows",
    year: 2024,
    categories: ["Visual Design"],
    details: "Album cover / Illustration",
    intro: "An illustrated playlist cover inspired by the experience of holding onto feelings that were never fully expressed, and memories of people who have gradually drifted out of reach.",
    concept: "Through fragmented scenes and recurring window motifs, each illustration captures a fleeting moment, like a memory recalled in fragments, preserving the emotions and words left behind long after the moment has passed.",
    reflect: "",
    notes: [],
    images: [
      { src: "assets/works/kept-behind-the-windows/01.jpg", alt: "Vinyl record mock-up with the Side 2 cover illustration", size: "full" },
      { src: "assets/works/kept-behind-the-windows/02.jpg", alt: "Side 1 cover: scattered framed watercolour fragments of figures behind curtains", size: "half" },
      { src: "assets/works/kept-behind-the-windows/03.jpg", alt: "Side 2 cover: a figure seen through a curtained window, with hands and feet drifting around it", size: "half" },
      { src: "assets/works/kept-behind-the-windows/04.jpg", alt: "Vinyl record mock-up with the Side 1 cover illustration", size: "full" },
      { src: "assets/works/kept-behind-the-windows/05.jpg", alt: "The playlist vid fönstret using the cover, with its track list", size: "full" },
    ],
  },
  {
    slug: "locked-in",
    title: "Locked-in",
    year: 2024,
    categories: ["Visual Design"],
    details: "Installation / Poster Format",
    intro: "The state of being trapped inside. An A1 poster exploring the feeling of being trapped within oneself.",
    concept: "Using contrasting scale and placement, the work draws on the door peephole as a metaphor for perceiving the outside world from within a confined space, reflecting the distance between one's inner self and the world beyond.",
    reflect: "Exhibited in the classroom, letting people come closer and interact.",
    notes: [],
    images: [
      { src: "assets/works/locked-in/01.jpg", alt: "The A1 poster: a black sheet with a single small door peephole near the top", size: "full" },
      { src: "assets/works/locked-in/02.jpg", alt: "A visitor leaning close to look through the peephole on the poster", size: "full", mat:"black"},
    ],
  },
  {
    slug: "expression-of-a-circle",
    title: "Expression of a Circle (π)",
    year: 2024,
    categories: ["Printed Matters", "Visual Design"],
    details: "Graphic Design",
    intro: "A set of playing cards that can be built into a house, designed around the number π. The infinite, non-repeating digits of pi become a visual language of dots, lines, grids, and binary code.",
    concept: "Each card plays with a different way of drawing a circle, from a bold orange gradient and fine intersecting arcs to scattered points and dense line patterns.",
    reflect: "",
    notes: [],
    images: [
      { src: "assets/works/expression-of-a-circle/01.jpg", alt: "The slotted cards assembled as a house, with 3.14 printed on one card", size: "full", space: true },
      { src: "assets/works/expression-of-a-circle/02.jpg", alt: "All fourteen cards laid out in staggered rows over a large grey π, with 3.14 in the corner", size: "full" },
    ],
  },
  {
    slug: "suffering-in-happiness",
    title: "Suffering in Happiness",
    year: 2023,
    categories: ["Visual Design"],
    details: "Visual Design / ทุกข์ ใน สุข",
    intro: "A visual design developed from my personal notes.",
    concept: "If we had never known suffering, how could we identify happiness? Both are the roots and branches of each other.",
    reflect: "",
    notes: ["from my personal sketches"],
    images: [
      { src: "assets/works/suffering-in-happiness/01.jpg", alt: "Tangled roots and branches in grey tones", size:"full", fit: true, mat: "black"  },
    ],
  },
  {
    slug: "rotten-from-the-inside",
    title: "Rotten from the Inside",
    year: 2023,
    categories: ["Visual Design"],
    details: "Visual Narrative",
    intro: "A visual narrative inspired by how unresolved problems accumulate within the mind, gradually taking shape like mould that spreads before it can be seen from the outside.",
    concept: "",
    reflect: "I took the inspiration of how molds are visually formed. Until the outershell are visible the mold has already spreads throughout the insides",
    notes: ["from my personal sketches"],
    images: [
      { src: "assets/works/rotten-from-the-inside/01.jpg", alt: "A profile silhouette filled with spreading ink blots and bursts", size:"full", fit: true, mat: "black" },
    ],
  },
];
