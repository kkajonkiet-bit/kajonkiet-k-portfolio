// ============================================================
//  INVENTORY — the things that shape you. Add, remove or move
//  items here; visitors can drag every item around the board.
//
//  Where an item starts on the board:
//    x, y   distance from the board's left / top edge, in % of the board
//    w      width, in % of the board's width
//
//  Item types:
//    image   a photo or picture   src, alt, caption (optional)
//            leave src "" for a grey placeholder (set its shape with ratio: "4 / 3")
//    cutout  a picture with a transparent background, shown without a frame
//    quote   text: the quote, source: book / author (optional)
//    video   a short silent clip that loops: src (.mp4), alt
//
//  Any item can also have   link: "https://..."
//  → a click (not a drag) opens it in a new tab, e.g. a film poster
//    linking to its Letterboxd page, or a cover linking to a playlist.
// ============================================================

const INVENTORY = {
  notes: [
    "© 2026 Kajonkiet Khamsuk, All Rights Reserved.",
  ],

  items: [
    // ---- top ----
    { type: "image", src: "assets/inventory/window-condensation.jpg", alt: "Condensation running down a window, with a light behind it", x: 22, y: 0.0, w: 15 },
    { type: "video", src: "assets/inventory/oranges.mp4", alt: "Orange balls rolling through a mirrored corridor", x: 40, y: 2.8, w: 30 },
    { type: "image", src: "assets/inventory/seal-fabric.jpg", alt: "A printed oval seal on white fabric", x: 74, y: 0.0, w: 15 },
    { type: "image", src: "assets/inventory/paper-rooftop.jpg", alt: "A hand holding up an embossed white sheet on a rooftop", x: 44, y: 11.2, w: 12 },
    { type: "image", src: "assets/inventory/light-blur.jpg", alt: "Soft streaks of blurred light", x: 60, y: 12.3, w: 15 },

    // ---- middle ----
    { type: "image", src: "assets/inventory/book-thai.jpg", alt: "A page of Thai text from a book", x: 0, y: 13.4, w: 40 },
    { type: "image", src: "assets/inventory/letter-green.jpg", alt: "A green cut-out letterform on concrete", x: 4, y: 21.2, w: 15 },
    { type: "video", src: "assets/inventory/canopy.mp4", alt: "A walkway under a garden canopy", x: 24, y: 23.4, w: 12 },
    
    { type: "image", src: "assets/inventory/butterfly.jpg", alt: "A white butterfly resting on a leaf", x: 79, y: 10.0, w: 21 },

    // ---- bottom ----
    { type: "image", src: "assets/inventory/lights-fog.jpg", alt: "A row of green lights glowing through night fog", x: 0, y: 36.8, w: 21 },
    { type: "image", src: "assets/inventory/paper-scattered.jpg", alt: "A sheet of paper with small scattered marks", x: 26, y: 33.5, w: 15 },
    { type: "image", src: "assets/inventory/letter-workshop.jpg", alt: "A green letterform leaning on a sawhorse among wood boards", x: 46, y: 39.0, w: 21 },
    { type: "image", src: "assets/inventory/resin-bark.jpg", alt: "A drop of hardened resin on tree bark", x: 72, y: 22.3, w: 19 },
    { type: "cutout", src: "assets/inventory/hanuman.png", alt: "Bronze figure of Hanuman", x: 86, y: 34.6, w: 11 },
    // ---- lot 2 ----
    { type: "image", src: "assets/inventory/dust-print.jpg", alt: "A grainy print of dark marks across a pale ground", x: 2, y: 50, w: 20 },
    { type: "image", src: "assets/inventory/handmade-paper.jpg", alt: "A hand holding a sheet of handmade paper with a deckled edge", x: 26, y: 48, w: 14 },
    { type: "image", src: "assets/inventory/soft-light.jpg", alt: "Soft, blurred light falling through", x: 45, y: 52, w: 22 },
    { type: "image", src: "assets/inventory/newspaper.jpg", alt: "An old newspaper page, Presenting Asha Puthli", x: 72, y: 48, w: 13 },
    { type: "image", src: "assets/inventory/glass-bowl.jpg", alt: "Water drops inside a ribbed glass bowl", x: 87, y: 56, w: 13 },
    { type: "image", src: "assets/inventory/eclipse.jpg", alt: "A solar eclipse, a ring of light in the dark", x: 6, y: 62, w: 20 },
    { type: "image", src: "assets/inventory/photobook.jpg", alt: "A hand turning the pages of a photobook", x: 31, y: 63, w: 12 },
    { type: "image", src: "assets/inventory/sloth-coin.jpg", alt: "A coin engraved with a sleeping sloth", x: 49, y: 65, w: 10 },
    { type: "image", src: "assets/inventory/water-drops.jpg", alt: "Drops of water on a dark, reflective surface", x: 64, y: 62, w: 20 },
    { type: "image", src: "assets/inventory/stage-projection.jpg", alt: "A large projection of soft shapes on a stage", x: 0, y: 76, w: 26 },
    { type: "image", src: "assets/inventory/corridor.jpg", alt: "A long, dim corridor ending at a window with blinds", x: 30, y: 75, w: 12 },
    { type: "video", src: "assets/inventory/projection.mp4", alt: "A projection of branching lines filling a dark hall", x: 46, y: 76, w: 24 },
    { type: "video", src: "assets/inventory/paper-stack.mp4", alt: "The edges of a stack of paper", x: 76, y: 72, w: 13 },
    { type: "video", src: "assets/inventory/blinds.mp4", alt: "Light moving across window blinds", x: 8, y: 88, w: 18 },
    { type: "video", src: "assets/inventory/clay-hands.mp4", alt: "Hands kneading a ball of clay", x: 56, y: 88, w: 22 },
  ],
};
