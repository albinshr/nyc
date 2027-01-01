const TRIP = {
  title: "New York — New Year's Trip",
  dates: {
    startISO: "2026-12-31",
    endISO: "2027-01-06",
    label: "Dec 31 — Jan 6",
    nights: 6,
    countdownTarget: "2027-01-01T00:00:00-05:00"
  },
  route: "SEA → EWR → SEA",
  confirmation: "M9FTJJ",
  lodging: {
    name: "Matthew's place",
    status: "likely",
    area: null,
    note: "Not confirmed; neighborhood unknown."
  },
  flights: [
    {
      id: "ua1900",
      number: "UA1900",
      dateISO: "2026-12-31",
      day: "Thursday",
      from: "Seattle, WA (SEA)",
      to: "Newark, NJ / New York, NY (EWR)",
      depart: "6:00 AM",
      arrive: "2:18 PM",
      duration: "5 hr 18 min",
      className: "United Economy (N)",
      stops: "Nonstop"
    },
    {
      id: "ua1330",
      number: "UA1330",
      dateISO: "2027-01-06",
      day: "Wednesday",
      from: "Newark, NJ / New York, NY (EWR)",
      to: "Seattle, WA (SEA)",
      depart: "7:45 AM",
      arrive: "11:06 AM",
      duration: "6 hr 21 min",
      className: "United Economy (N)",
      stops: "Nonstop"
    }
  ],
  cost: {
    perPerson: 303.05,
    travelers: 2,
    total: 606.1,
    currency: "USD"
  },
  days: [
    {
      iso: "2026-12-31",
      date: "Dec 31",
      day: "Thursday",
      base: "New York",
      stay: "Matthew's place (likely, not confirmed)",
      theme: "Arrive and reach midnight",
      notes: "Official ball-drop pens are unrealistic after the 2:18 PM arrival. Choose a distant view or ticketed venue before the trip; no venue is selected.",
      checklist: [
        { t: "06:00", task: "Depart SEA on UA1900.", must: true },
        { t: "14:18", task: "Arrive at EWR and travel toward lodging." },
        { t: "16:00", task: "Drop bags and reset; exact timing depends on the lodging neighborhood." },
        { t: "17:30", task: "Eat early near the chosen midnight plan." },
        { t: "20:00", task: "Go to the selected distant-view spot or ticketed venue." },
        { t: "23:30", task: "Be in place for midnight in New York.", must: true }
      ]
    },
    {
      iso: "2027-01-01",
      date: "Jan 1",
      day: "Friday",
      base: "New York",
      stay: "Matthew's place (likely, not confirmed)",
      theme: "Flexible holiday downtown",
      notes: "New Year's Day hours for 2026/27 are not published yet. Many museums close or reduce hours, so outdoor stops and neighborhood walks are safer.",
      checklist: [
        { t: "10:00", task: "Late breakfast near lodging." },
        { t: "11:00", task: "Walk Chinatown and stop for lunch when ready." },
        { t: "13:30", task: "Walk NoLita/SoHo; check whether Thirteen Crosby is open (note: Literatureland by Warby Parker is closed on major holidays, so plan it for Tue Jan 5 instead)." },
        { t: "15:00", task: "Visit the outdoor 9/11 Memorial plaza." },
        { t: "16:00", task: "Check the Tom Sachs statues at 17 State St; verify the installation before the trip." },
        { t: "16:30", task: "Walk Battery Park." },
        { t: "18:30", task: "Dinner in Chinatown or near lodging." }
      ]
    },
    {
      iso: "2027-01-02",
      date: "Jan 2",
      day: "Saturday",
      base: "New York",
      stay: "Matthew's place (likely, not confirmed)",
      theme: "Astoria museum and indoor market",
      notes: "Museum of the Moving Image normally opens Saturday 11 AM-6 PM, but holiday hours for this trip week are not published yet. Artists & Fleas is the indoor substitute for Brooklyn Flea; Chelsea Flea is the outdoor substitute.",
      checklist: [
        { t: "09:45", task: "Head to Astoria." },
        { t: "11:00", task: "Visit the Museum of the Moving Image; confirm holiday hours before going." },
        { t: "13:30", task: "Lunch in Astoria." },
        { t: "15:00", task: "Browse Artists & Fleas in Williamsburg; verify the weekend schedule." },
        { t: "18:00", task: "Dinner in Williamsburg or near lodging." }
      ]
    },
    {
      iso: "2027-01-03",
      date: "Jan 3",
      day: "Sunday",
      base: "New York",
      stay: "Matthew's place (likely, not confirmed)",
      theme: "Flea market, Uncle Sam's Pizza, The Met, and FiDi",
      notes: "Sunday morning starts with a Manhattan flea market, Uncle Sam's Pizza, and The Met. Mercer Labs and the 9/11 Museum are close together in FiDi for the afternoon if timed tickets are booked; confirm exact holiday hours before going.",
      checklist: [
        { t: "09:30", task: "Browse a Manhattan flea market (Chelsea Flea or Sunday flea market)." },
        { t: "11:30", task: "Stop for a slice or early lunch at Uncle Sam's Pizza in Manhattan." },
        { t: "12:30", task: "Visit The Met (Metropolitan Museum of Art, Upper East Side)." },
        { t: "14:30", task: "Central Park viewpoint: walk 6 min from The Met to Belvedere Castle (free, open until 5 PM) — or grab a drink/coffee at MO Lounge (Mandarin Oriental 35th fl, 80 Columbus Circle) for a warm panoramic view." },
        { t: "15:30", task: "Head downtown to FiDi for the 9/11 Museum or Mercer Labs at 21 Dey St if timed tickets are booked, or walk the outdoor 9/11 Memorial plaza." },
        { t: "17:00", task: "Walk toward Battery Park; use the statues as a backup if they were missed on Jan 1." },
        { t: "18:30", task: "Dinner in FiDi, Chinatown, or near lodging — or meet up to bother Will (friend) and use his sauna." }
      ]
    },
    {
      iso: "2027-01-04",
      date: "Jan 4",
      day: "Monday",
      base: "New York",
      stay: "Matthew's place (likely, not confirmed)",
      theme: "Choose city, BAPS, or Niagara",
      notes: "City remains the primary plan. BAPS is easiest today if Niagara is skipped. Niagara only fits as a flight-based day trip or a Jan 4-5 overnight, and that overnight conflicts with BAPS. Niagara transport needs advance booking. Wingate Park calisthenics with Everett and Sam has no fixed time.",
      checklist: [
        { t: "08:00", task: "Start the pre-chosen module: city, BAPS, or Niagara." },
        { t: "08:30", task: "City plan: confirm timed tickets and head toward Brooklyn.", choice: "city" },
        { t: "08:30", task: "BAPS plan: leave for Robbinsville; allow roughly 2-2.5 hours door-to-door each way.", choice: "baps" },
        { t: "08:30", task: "Niagara plan: use a flight-based module or start the overnight; land travel is too slow for a day trip.", choice: "niagara" },
        { t: "11:00", task: "Visit BAPS Akshardham; it is open 9 AM-7:30 PM and closed Tuesdays.", choice: "baps" },
        { t: "12:00", task: "City plan: mosaic lamp workshop in DUMBO if booked.", choice: "city" },
        { t: "13:30", task: "BAPS plan: begin the return to New York.", choice: "baps" },
        { t: "14:30", task: "City plan: Area 53 DUMBO nearby.", choice: "city" },
        { t: "16:00", task: "BAPS plan: arrive back in New York, depending on transport.", choice: "baps" },
        { t: "17:00", task: "Niagara plan: see winter viewpoints, then overnight in Niagara Falls or Buffalo if booked.", choice: "niagara" },
        { t: "18:30", task: "City plan: dinner in Brooklyn or near lodging.", choice: "city" }
      ]
    },
    {
      iso: "2027-01-05",
      date: "Jan 5",
      day: "Tuesday",
      base: "New York",
      stay: "Matthew's place (likely, not confirmed)",
      theme: "Flexible city day or Niagara return",
      notes: "In the city-first plan, this is the open day for a spa, shopping, and a cat cafe. City items also apply after a BAPS day; only a Niagara overnight displaces them. BAPS is closed on Tuesdays.",
      checklist: [
        { t: "08:30", task: "Niagara plan: see winter viewpoints; boat attractions are closed.", choice: "niagara" },
        { t: "10:00", task: "City plan: use a booked spa slot at Bathhouse or AIRE.", choice: "city" },
        { t: "11:00", task: "Niagara plan: begin the return through Buffalo or the chosen transport.", choice: "niagara" },
        { t: "13:30", task: "City plan: lunch near the spa location.", choice: "city" },
        { t: "14:15", task: "City plan: visit Literatureland by Warby Parker at 666 Broadway (NoHo, open until 6 PM) — plus Warby Parker Greene St (121 Greene St, 6 min walk) if shopping regular prescription frames.", choice: "city" },
        { t: "15:30", task: "City plan: browse Thirteen Crosby at 4A Prince St (5 min walk from 666 Broadway).", choice: "city" },
        { t: "16:30", task: "City plan: visit Meow Parlour if reserved.", choice: "city" },
        { t: "18:00", task: "Niagara plan: be back in New York; no transport is booked.", choice: "niagara" },
        { t: "19:00", task: "Pack for the early flight and keep dinner simple." }
      ]
    },
    {
      iso: "2027-01-06",
      date: "Jan 6",
      day: "Wednesday",
      base: "New York",
      stay: "None — flying home",
      theme: "Fly home",
      notes: "Exact departure time for EWR depends on the lodging neighborhood, which is still unknown. Keep the morning clear.",
      checklist: [
        { t: "04:45", task: "Leave for EWR; adjust after lodging is confirmed." },
        { t: "07:45", task: "Depart EWR on UA1330.", must: true },
        { t: "11:06", task: "Arrive at SEA." }
      ]
    }
  ],
  ideas: [
    {
      id: "midnight-in-nyc",
      title: "Be in New York at midnight",
      area: "New York",
      bucket: "must",
      note: "The main trip goal. Official ball-drop pens are unrealistic after a 2:18 PM arrival; choose a distant view or ticketed venue. No venue is selected; book ahead if the choice is ticketed.",
      url: null,
      reservation: false
    },
    {
      id: "museum-of-the-moving-image",
      title: "Museum of the Moving Image",
      area: "Astoria, Queens",
      bucket: "want",
      note: "Normal hours are Thu 2-6, Fri 2-8, and Sat-Sun 11-6; closed Mon-Wed. Jan 2 or Jan 3 are the safe trip days, subject to holiday hours.",
      url: "https://movingimage.org/visit/",
      reservation: false
    },
    {
      id: "the-met",
      title: "The Met",
      area: "Upper East Side, Manhattan",
      bucket: "want",
      note: "Metropolitan Museum of Art on Fifth Ave. Planned for Sunday Jan 3 after the flea market and Uncle Sam's Pizza.",
      url: "https://www.metmuseum.org/visit",
      reservation: false
    },
    {
      id: "central-park-view",
      title: "Central Park viewpoint (Belvedere Castle / MO Lounge / Top of the Rock)",
      area: "Central Park / Columbus Circle, Manhattan",
      bucket: "want",
      note: "Best winter value picks (Met Roof Garden is closed in winter): Belvedere Castle (free, 6-min walk from The Met, daily 10 AM-5 PM, closed Jan 1); MO Lounge at Mandarin Oriental 35th fl (80 Columbus Circle — floor-to-ceiling panoramic park + skyline view for the price of a coffee or cocktail); or Top of the Rock (70th fl open-air 360° deck if paying for the full aerial wow view).",
      url: "https://www.centralparknyc.org/locations/belvedere-castle",
      reservation: false
    },
    {
      id: "mercer-labs",
      title: "Mercer Labs",
      area: "FiDi, Manhattan",
      bucket: "want",
      note: "Correct location is 21 Dey St in FiDi, not Brooklyn. Sun-Thu 10-8, Fri-Sat 10-10; timed tickets.",
      url: "https://mercerlabs.com/",
      reservation: true
    },
    {
      id: "mosaic-lamp-workshop",
      title: "Mosaic Turkish lamp workshop",
      area: "DUMBO, Brooklyn",
      bucket: "want",
      note: "Mosaic Art Studio at 195 Plymouth St is a good fit. Book a timed workshop; it pairs with Area 53 DUMBO. Another lamp workshop and Area 53 Adventure Park pair in East Williamsburg.",
      url: "https://mosaicartstudio.us/products/mosaic-workshops-in-brooklyn-ny",
      reservation: true
    },
    {
      id: "area-53",
      title: "Area 53",
      area: "DUMBO or East Williamsburg, Brooklyn",
      bucket: "want",
      note: "DUMBO is laser tag and mini bowling; it pairs with the Plymouth St lamp workshop. East Williamsburg is the Adventure Park and pairs with the other lamp workshop. Exact venue depends on the booking.",
      url: "https://area53nyc.com/",
      reservation: true
    },
    {
      id: "september-11-museum",
      title: "9/11 Museum",
      area: "World Trade Center, Manhattan",
      bucket: "want",
      note: "Generally open Wed-Mon plus select Tuesdays and often closed Tuesdays. Free Monday 5:30-7 PM tickets are released Monday at 7 AM, first come.",
      url: "https://www.911memorial.org/visit/visit-museum-1",
      reservation: true
    },
    {
      id: "shop-wrecked",
      title: "Shop Wrecked",
      area: null,
      bucket: "maybe",
      note: "Unresolved. Probably The Wrecking Club, but that is not confirmed; verify what was meant before planning.",
      url: null,
      reservation: false
    },
    {
      id: "brooklyn-flea",
      title: "Brooklyn Flea Market",
      area: "DUMBO, Brooklyn",
      bucket: "maybe",
      note: "The DUMBO season ended before the trip. Do not plan around it; use Chelsea Flea or Artists & Fleas instead.",
      url: "https://www.brooklynflea.com/",
      reservation: false
    },
    {
      id: "chelsea-flea",
      title: "Chelsea Flea",
      area: "Chelsea, Manhattan",
      bucket: "want",
      note: "Year-round weekend substitute at 29 W 25th St. It is outdoors, so check the exact schedule and weather before going.",
      url: "https://www.chelseaflea.com/",
      reservation: false
    },
    {
      id: "artists-and-fleas",
      title: "Artists & Fleas Williamsburg",
      area: "Williamsburg, Brooklyn",
      bucket: "want",
      note: "Indoor weekend substitute at 70 N 7th St. Verify the holiday schedule before going.",
      url: "https://www.artistsandfleas.com/williamsburg/",
      reservation: false
    },
    {
      id: "wingate-park-calisthenics",
      title: "Wingate Park calisthenics with Everett and Sam",
      area: "East Flatbush, Brooklyn",
      bucket: "want",
      note: "With Everett and Sam. Flexible day and time. Well known in NYC street-workout culture; Team Wingate trained here. NYC Parks lists fitness equipment at Brooklyn Ave & Rutland Rd. Outdoor and weather dependent.",
      url: "https://www.nycgovparks.org/parks/wingate-park",
      reservation: false
    },
    {
      id: "bother-will",
      title: "Bother Will (friend) — use his sauna",
      area: "New York",
      bucket: "want",
      note: "Meet up with Will and use his sauna. Flexible day and time; easy to slot into Sunday Jan 3 evening or another open window.",
      url: null,
      reservation: false
    },
    {
      id: "battery-park-statues",
      title: "Miffy and Hello Kitty statues",
      area: "Battery Park, Manhattan",
      bucket: "want",
      note: "Tom Sachs statues at 17 State St near Battery Park. Outdoor and free; the installation end is unannounced, so verify before the trip.",
      url: null,
      reservation: false
    },
    {
      id: "bathhouse",
      title: "Bathhouse",
      area: "Williamsburg, Brooklyn / Flatiron, Manhattan",
      bucket: "want",
      note: "One spa option. Williamsburg and Flatiron locations; book a day-pass check-in or treatment. Choose one spa, not both.",
      url: "https://bathhouse.com/",
      reservation: true
    },
    {
      id: "aire-ancient-baths",
      title: "AIRE Ancient Baths",
      area: "Tribeca, Manhattan",
      bucket: "want",
      note: "Alternative spa option at 88 Franklin St. Advance booking is required. Choose one spa, not both.",
      url: "https://beaire.com/en/aire-ancient-baths-newyork-tribeca",
      reservation: true
    },
    {
      id: "chinatown",
      title: "Chinatown food crawl",
      area: "Chinatown, Manhattan",
      bucket: "food",
      note: "Flexible neighborhood walk and meal stop. Safer Jan 1 option because it does not depend on a museum holiday schedule.",
      url: null,
      reservation: false
    },
    {
      id: "uncle-sams-pizza",
      title: "Uncle Sam's Pizza",
      area: "Manhattan",
      bucket: "food",
      note: "Planned for Sunday Jan 3 between the flea market and The Met.",
      url: null,
      reservation: false
    },
    {
      id: "thirteen-crosby",
      title: "Thirteen Crosby",
      area: "NoLita/SoHo, Manhattan",
      bucket: "want",
      note: "4A Prince St on the NoLita/SoHo border. Generally daily 11:30 AM-7:30 PM; check holiday hours.",
      url: "https://thirteen-crosby.com/",
      reservation: false
    },
    {
      id: "warby-parker-literatureland",
      title: "Literatureland by Warby Parker",
      area: "NoHo, Manhattan",
      bucket: "want",
      note: "Free immersive literary/storybook pop-up at 666 Broadway (Broadway & Bond St) with supersized books, literary dioramas, and free book-inspired snacks/souvenirs while demoing Google/Samsung Intelligent Eyewear. Open daily 10 AM-6 PM through spring 2027, closed on major holidays (skip Jan 1). Demo booking encouraged, walk-ins welcome. Full regular prescription glasses lineup and eye exams are a 6-minute walk away at 121 Greene St (SoHo).",
      url: "https://stores.warbyparker.com/ny/new-york-city/666-broadway",
      reservation: false
    },
    {
      id: "meow-parlour",
      title: "Meow Parlour",
      area: "Lower East Side, Manhattan",
      bucket: "want",
      note: "Cat cafe at 43 Essex St. Reservations are the reliable way to guarantee entry. Choose one cat cafe unless both are wanted.",
      url: "https://www.meowparlour.com/",
      reservation: true
    },
    {
      id: "brooklyn-cat-cafe",
      title: "Brooklyn Cat Cafe",
      area: "Brooklyn Heights, Brooklyn",
      bucket: "want",
      note: "Cat cafe at 76 Montague St. Reservations are needed; check current weekly hours. Choose one cat cafe unless both are wanted.",
      url: "https://catcafebk.com/",
      reservation: true
    }
  ],
  booking: {
    apiBase: "https://nyc-trip-booking.howmanyprompts.workers.dev",
    timezone: "New York time",
    slots: [
      {
        id: "jan1-evening",
        date: "Jan 1",
        day: "Friday",
        time: "8:00–10:00 PM",
        area: "Lower Manhattan or near lodging"
      },
      {
        id: "jan2-evening",
        date: "Jan 2",
        day: "Saturday",
        time: "7:00–9:30 PM",
        area: "Williamsburg or near lodging"
      },
      {
        id: "jan3-evening",
        date: "Jan 3",
        day: "Sunday",
        time: "7:00–9:30 PM",
        area: "FiDi, Chinatown, or near lodging"
      },
      {
        id: "jan4-evening",
        date: "Jan 4",
        day: "Monday",
        time: "7:00–9:30 PM",
        area: "Depends on the city, BAPS, or Niagara choice"
      },
      {
        id: "jan5-afternoon",
        date: "Jan 5",
        day: "Tuesday",
        time: "2:00–5:00 PM",
        area: "Flexible city afternoon"
      },
      {
        id: "jan5-evening",
        date: "Jan 5",
        day: "Tuesday",
        time: "6:00–8:00 PM",
        area: "Near lodging; early night before the flight"
      }
    ]
  },
  sideTrips: [
    {
      id: "baps",
      title: "BAPS Swaminarayan Akshardham",
      fit: "Easiest on Mon Jan 4 if Niagara is skipped. Closed Tuesdays, so Jan 5 does not fit.",
      transport: "Roughly 2-2.5 hours door-to-door each way from NYC. Public transit usually means NJ Transit to Princeton Junction or Hamilton plus rideshare, or Suburban Transit 300 to Hightstown plus rideshare; verify exact schedules.",
      tradeoff: "Consumes most of Jan 4 and replaces the city/Brooklyn plan that day. It conflicts with a Jan 4-5 Niagara overnight.",
      note: "Open 9 AM-7:30 PM, closed Tuesdays. Free timed reservations may be required on weekends or federal holidays; verify current rules before leaving.",
      url: "https://usa.akshardham.org/visit"
    },
    {
      id: "niagara",
      title: "Niagara Falls",
      fit: "Not practical as a land day trip. It fits only as a long flight-based day trip or an overnight via Buffalo; Jan 4-5 is the natural overnight slot.",
      transport: "Train, bus, or driving is roughly 8-11 hours each way. Flights use Buffalo Niagara International Airport, about 25 miles from the falls, plus a separate transfer.",
      tradeoff: "An overnight uses both flexible days, conflicts with BAPS on Jan 4, and adds a second flight module before the fixed Jan 6 departure.",
      note: "Winter boat attractions are closed. No flight, hotel, or ground transport is booked.",
      url: "https://www.niagarafallsusa.com/planning-tools/transportation/"
    }
  ],
  packing: {
    bag: {
      name: "Able Carry Daily Plus",
      volume: "21L",
      dimensions: "9 in × 14 in × 22 in max",
      note: "5-day one-bag winter NYC list (~16.5L packed, ~4.5L spare). Wear shoes, pants, midlayer, and shell on the flight; pack the Uniqlo packable down jacket in its pouch and clothes in one compression cube."
    },
    weather: {
      summary: "32–45°F · Sunny most days, Sat Jan 2 light rain/snow, 10–16 mph N wind",
      note: "NYE midnight ~35°F (clear). Sat Jan 2 has rain/snow (34–43°F, 13–16 mph N wind) — Uniqlo down is not waterproof, so bring a rain shell or compact umbrella and water-resistant shoes. Sun–Tue 32–42°F and sunny."
    },
    groups: [
      {
        id: "wear",
        label: "Wear on the plane",
        note: "Keeps bulky winter gear out of the 21L pack. Only 1 pair of shoes for the whole trip.",
        items: [
          { id: "plane-shell", item: "Waterproof wind/rain shell", qty: "1", note: "Essential over Uniqlo down for Sat Jan 2 rain/snow and 15 mph N wind.", wear: true },
          { id: "plane-midlayer", item: "Warm midlayer (hoodie, fleece, or sweater)", qty: "1", note: "Wear over a base tee on the flight; layers under the Uniqlo down.", wear: true },
          { id: "plane-pants", item: "Everyday travel pants or dark jeans", qty: "1", note: "Re-wear across city days.", wear: true },
          { id: "winter-shoes", item: "Water-resistant walking shoes or boots (only pair)", qty: "1 pair", note: "Broken-in for 15k+ steps/day and Sat Jan 2 wet streets/slush.", wear: true },
          { id: "beanie-gloves", item: "Beanie and windproof gloves", qty: "1 set", note: "Keep in pockets for 35°F NYE midnight and 32°F Sun night.", wear: true }
        ]
      },
      {
        id: "clothes",
        label: "Clothes (1 compression cube + down pouch)",
        note: "5-day winter capsule for 32–45°F weather (~9L total).",
        items: [
          { id: "uniqlo-down", item: "Uniqlo packable down jacket", qty: "1", note: "Compressed in its stuff sack (~1.2L); layer under shell on windy/wet days." },
          { id: "extra-pants", item: "Second pair of versatile pants", qty: "1", note: "2 pairs total including the pair worn on the flight." },
          { id: "thermals", item: "Thermal base layer (top + bottom)", qty: "1 set", note: "Uniqlo Heattech or merino for 35°F NYE midnight and 32°F Sun night." },
          { id: "tops", item: "Breathable tees or long-sleeves", qty: "3", note: "Plus 1 worn on the flight (4 total); merino or quick-dry." },
          { id: "dinner-layer", item: "Second midlayer, overshirt, or button-down", qty: "1", note: "For dinners or going out." },
          { id: "underwear", item: "Underwear", qty: "5", note: "Plus 1 worn on the flight (6 total)." },
          { id: "wool-socks", item: "Warm merino wool socks", qty: "4 pairs", note: "Plus 1 pair worn on the flight; wool stays warm if shoes get damp Sat." },
          { id: "neck-gaiter", item: "Thin scarf or neck gaiter", qty: "1", note: "Packs flat; blocks 10–16 mph N wind." },
          { id: "sleepwear", item: "Compact sleepwear (tee + shorts/joggers)", qty: "1 set", note: "Doubles as indoor loungewear at Matthew's place." }
        ]
      },
      {
        id: "activities",
        label: "Weather & trip gear",
        note: "Compact gear for Sat rain/snow and planned NYC stops.",
        items: [
          { id: "umbrella", item: "Compact travel umbrella", qty: "1", note: "Backup for Sat Jan 2 rain/snow to keep Uniqlo down dry.", optional: true },
          { id: "swimsuit", item: "Quick-dry swim trunks", qty: "1", note: "For Bathhouse or AIRE Ancient Baths." },
          { id: "workout-kit", item: "Athletic layer for calisthenics", qty: "1 set", note: "For Wingate Park with Everett and Sam (40°F — layer over thermals)." },
          { id: "grip-gloves", item: "Thin workout / grip gloves", qty: "1 pair", note: "Cold metal bars at Wingate Park.", optional: true },
          { id: "hand-warmers", item: "Disposable hand warmers", qty: "3 pairs", note: "Pack flat; helpful for 35°F midnight outdoors on Dec 31." },
          { id: "packable-tote", item: "Foldable tote bag", qty: "1", note: "For Thirteen Crosby, Artists & Fleas, or Chinatown pickups." },
          { id: "wet-dry-bag", item: "Zip bag / small laundry bag", qty: "2", note: "For dirty clothes and wet swim trunks after the spa." }
        ]
      },
      {
        id: "toiletries",
        label: "Toiletries & grooming (TSA 3-1-1 quart bag)",
        note: "All liquids 3.4 oz / 100 mL or under.",
        items: [
          { id: "dental", item: "Toothbrush, travel toothpaste, and floss", qty: "1 set", note: null },
          { id: "deodorant", item: "Travel deodorant", qty: "1", note: null },
          { id: "shave-kit", item: "Travel razor or compact trimmer + mini shave gel", qty: "1 set", note: "Keep blades TSA-compliant (cartridge razor or electric trimmer)." },
          { id: "lip-lotion", item: "Lip balm and travel face/hand moisturizer", qty: "1 set", note: "Cold wind and dry NYC radiator heat." },
          { id: "skincare", item: "Face wash / daily skincare (travel size)", qty: "1 set", note: "Decant into mini tubes to save space." },
          { id: "hair-product", item: "Travel hair product + comb", qty: "1 set", note: "Under 3.4 oz.", optional: true },
          { id: "meds", item: "Meds, ibuprofen, bandages, nail clippers, sanitizer", qty: "1 pouch", note: "Include a pocket pack of tissues for cold-wind sniffles." },
          { id: "laundry-sheets", item: "Dry laundry detergent sheets", qty: "3 sheets", note: "Flat, zero liquid; backup for a mid-trip sink wash." },
          { id: "eyewear", item: "Contacts + travel solution / glasses", qty: "1 set", note: null, optional: true }
        ]
      },
      {
        id: "tech",
        label: "Tech & flight",
        note: "Fits the Able Carry front organizer and laptop sleeve.",
        items: [
          { id: "phone-cable", item: "Phone and charging cable", qty: "1 set", note: null },
          { id: "gan-charger", item: "Compact multi-port GaN wall charger", qty: "1", note: "One brick for phone, earbuds, and power bank." },
          { id: "power-bank", item: "Power bank (10,000 mAh)", qty: "1", note: "Cold weather drains phone batteries fast on NYE." },
          { id: "earbuds", item: "Earbuds or compact headphones", qty: "1", note: "For the 5–6 hr SEA ↔ EWR flights." },
          { id: "sunglasses", item: "Sunglasses", qty: "1", note: "Sunny winter days forecast Thu, Fri, Sun, Mon, and Tue." },
          { id: "laptop", item: "Laptop + charger", qty: "1", note: "Only if needed; takes weight in a 21L bag.", optional: true }
        ]
      },
      {
        id: "essentials",
        label: "Documents & pocket essentials",
        note: "Keep in the top quick-access pocket.",
        items: [
          { id: "photo-id", item: "REAL ID / driver's license or passport", qty: "1", note: "Required for TSA at SEA and EWR." },
          { id: "cards-cash", item: "Tap-to-pay cards + small cash", qty: "1 wallet", note: "Tap card/phone for OMNY subway; cash for Chinatown spots." },
          { id: "boarding-pass", item: "United boarding pass (conf. M9FTJJ)", qty: "1", note: "Save offline screenshot on phone." },
          { id: "water-bottle", item: "Slim reusable water bottle", qty: "1", note: "Empty through TSA; fits Able Carry's internal bottle sleeve." }
        ]
      }
    ]
  }
};
