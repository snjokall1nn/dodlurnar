// ============================================================
//  EFNI — breytið hér! / CONTENT — edit here!
//  Þetta er eina skráin sem þarf að breyta til að uppfæra
//  gigg, plötu, meðlimi, merch o.fl. á vefnum.
// ============================================================

const CONTENT = {
  // Næsta gigg / Next gig
  nextGig: {
    venue: "Græni Hatturinn",
    city: "Akureyri",
    date: "7. janúar",
    time: "21:00",
    withWho: "ásamt Silfur",
    withWhoEn: "with Silfur",
    ticketUrl: "", // ← setjið miðahlekk hér / put ticket link here
  },

  // Platan / The album — setjið dagsetningu til að virkja countdown
  // Dæmi: releaseDate: "2027-03-01T00:00:00"
  album: {
    releaseDate: "",
    presaveUrl: "", // ← pre-save hlekkur / pre-save link
  },

  // Seinasta gigg / Last gig
  lastGig: {
    venue: "Íslenski barinn",
    photos: ["images/hero.jpg"], // ← bætið myndum við hér / add photos here
  },

  // Tónlistarmyndbönd / Music videos (YouTube hlekkir)
  videos: [
    { title: "Gríptu mig", url: "https://youtu.be/194vmb1RgDo" },
    // { title: "Næsta myndband", url: "https://youtu.be/..." },
  ],

  // About the Dates — fyllið inn úr forminu / fill in from the form
  members: [
    { name: "Auður",  instrument: "", superpower: "", favouriteDate: "" },
    { name: "Bára",   instrument: "", superpower: "", favouriteDate: "" },
    { name: "Gugga",  instrument: "", superpower: "", favouriteDate: "" },
    { name: "Helga",  instrument: "", superpower: "", favouriteDate: "" },
    { name: "Hekla",  instrument: "", superpower: "", favouriteDate: "" },
  ],

  // Merch — verð og pöntunarhlekkur (t.d. Shopify) / price + order link
  merch: [
    { name: "Döðlubolurinn", nameEn: "The Date Tee", price: "", url: "" },
    { name: "Döðlutaskan",    nameEn: "The Date Tote", price: "", url: "" },
  ],

  links: {
    spotify: "https://open.spotify.com/artist/1yuxORCDDBa2EqYyQz30Er",
    instagram: "https://www.instagram.com/dora.and.the.dates",
    youtube: "https://www.youtube.com/@Dodlurnar",
    linktree: "https://linktr.ee/dodlurnar",
    booking: "https://outro.is/listamenn/dora-dodlurnar",
  },
};
