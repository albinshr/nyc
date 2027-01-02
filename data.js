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
      theme: "Arrive & New Year's Eve",
      notes: "Skip locked-down Times Square pens. Eat on 9th Ave (Hell's Kitchen), then catch free midnight fireworks in Central Park or skyline views in LIC.",
      checklist: [
        { t: "06:00", task: "Depart SEA on UA1900.", must: true },
        { t: "14:18", task: "Arrive at EWR and drop bags." },
        { t: "16:30", task: "Browse Columbus Circle Holiday Market (59th St & CPW — final day is Dec 31, ends 8 PM)." },
        { t: "20:30", task: "Dinner & drinks on 9th Ave (Hell's Kitchen — e.g. Rudy's or Blue Ruin)." },
        { t: "23:15", task: "Head to Central Park (Cherry Hill / 72nd St) for free midnight fireworks.", must: true }
      ],
      suggestions: [
        "Prospect Park New Year's Eve Fireworks — free live entertainment at Grand Army Plaza from 10 PM, midnight fireworks",
        "Gantry Plaza State Park (LIC) — 15 min on the 7 train for Midtown skyline views",
        "Pier 1 (DUMBO) — Lower Manhattan skyline views"
      ]
    },
    {
      iso: "2027-01-01",
      date: "Jan 1",
      day: "Friday",
      base: "New York",
      stay: "Matthew's place (likely, not confirmed)",
      theme: "Warby Parker in SoHo, Tsumo omakase & UWS night",
      notes: "Live rebuild: you are in SoHo doing Warby Parker now, group omakase at Tsumo UWS (782 Amsterdam Ave at 98th St) after, then hanging around the Upper West Side. Literatureland closes at 6 PM — go now. Both sample sales reopen Sat Jan 2 at 11 AM.",
      checklist: [
        { t: "17:10", task: "Warby Parker Literatureland (666 Broadway, NoHo) — closes at 6 PM, walk-ins welcome.", must: true },
        { t: "18:15", task: "Browse SoHo on the way out (Greene/Prince/Mulberry) or head up early." },
        { t: "18:45", task: "Subway up to the UWS — B/C to 96th St or 1 train, ~20-25 min." },
        { t: "19:15", task: "Group omakase at Tsumo UWS (782 Amsterdam Ave). You hang in the area meanwhile: Dive Bar (732 Amsterdam, 3 blocks south) or The Dead Poet (450 Amsterdam at 82nd).", must: true },
        { t: "21:00", task: "Rejoin the group — keep the night going at UWS bars or ride back downtown." }
      ],
      suggestions: [
        "Shops at Columbus Circle — warm indoor mall, open until 9 PM tonight if you want to wander downhill while the group eats",
        "Edge night view moved — open until 11 PM daily; clearest remaining nights are Sun Jan 4/Tue Jan 5 (Sat is rain/snow)",
        "Bryant Park Winter Village moved — shops close Jan 3; best fit Sat Jan 2 evening (open until 9 PM, rink until midnight)",
        "Koreatown dinner moved — fits any Midtown evening Sat-Tue",
        "Herald Holiday Fair — right at Herald Square next to Macy's, runs through Jan 2",
        "Nepali Bhanchha Ghar moved — fits Sat Jan 2 or Sun Jan 3 since you're already in Queens for MoMI/AMNH (Jackson Heights is 15 min from both)",
        "9/11 Memorial, The Oculus & Tom Sachs statues moved — already built into Sun Jan 3's FiDi afternoon",
        "New Year's Day Super Hike — free NYC Parks urban ranger hikes in city parks",
        "American Museum of Natural History is open 10 AM-5:30 PM on Jan 1 if you want an early indoor museum",
        "NYPL Stephen A. Schwarzman Building (476 5th Ave) — free holiday tours + Astor Hall tree up through Jan 4",
        "Coney Island Frost Fest at Luna Park — final day Jan 1, sideshow + retro arcade (far out in Brooklyn)",
        "Coney Island Polar Bear Plunge (Jan 1 afternoon)",
        "Louis Armstrong House Museum (34-56 107th St, Corona — ~15 min from the restaurant; check holiday hours)",
        "Himalayan momo crawl right on Roosevelt Ave — Phayul, Lhasa Fast Food, and momo carts all within a few blocks of lunch",
        "Pizza: grab a slice at Joe's Pizza (7 Carmine St, open daily) or Prince Street Pizza on the way to the High Line — Ceres is closed Jan 1"
      ]
    },
    {
      iso: "2027-01-02",
      date: "Jan 2",
      day: "Saturday",
      base: "New York",
      stay: "Matthew's place (likely, not confirmed)",
      theme: "Ceres lunch, SoHo design loop, Chinatown dinner & Empire State at night",
      notes: "Live rebuild: sample sales, Jackson Heights, momo crawl and the Nepali dinner are all already done. Everything left today is within walking distance of SoHo — no more Queens trips. Rain/snow all day, so picks are indoor or covered.",
      checklist: [
        { t: "13:15", task: "Lunch at Ceres (164 Mott St, Little Italy — walk-in whole pies, nduja+burrata or vodka).", must: true },
        { t: "14:30", task: "SoHo/NoLita design loop: Blue in Green (8 Greene St), Aimé Leon Dore + Café Leon Dore (224 Mulberry), Roman and Williams Guild (53 Howard St)." },
        { t: "16:00", task: "Genesis House First Snow (Meatpacking, 15 min walk NW) — free immersive snowfall installation, indoor, open until 5 PM." },
        { t: "17:30", task: "Chinatown food crawl dinner — 10 min south of SoHo, grazable: hand-pulled noodles, dumplings, roast meats (bring small cash).", must: true },
        { t: "20:00", task: "Empire State Building 86th floor at night — 20 min walk north from Chinatown, open late. Book a timed slot ahead (or it is covered by CityPASS with same-night re-entry).", must: true },
        { t: "22:00", task: "Optional backup: Bryant Park Winter Village shops until 9 PM (final day tomorrow Jan 3) or rink until midnight — only if you skip ESB." }
      ],
      suggestions: [
        "Museum of the Moving Image — squeezed out today; only remaining slot is Sun Jan 3 at 11 AM (open 11-6) if you swap out Grand Bazaar, otherwise it drops this trip",
        "L'Industrie Pizzeria (Williamsburg) moved — you already had pizza at lunch; keep as backup dinner if plans change",
        "Artists & Fleas Williamsburg + Kubus Photo moved — indoor 11 AM-7 PM, fits any Brooklyn gap Sun-Tue",
        "Genesis House First Snow Exhibition — free immersive winter art installation with real-time snowfall & Korean cultural programming (Meatpacking, Tue-Sun 10 AM-5 PM, closed Mon; runs through Feb 2027)",
        "Grand Central Holiday Train Show — free model trains in the Main Concourse, open until 1 AM",
        "50 Norman (Greenpoint) — Japanese design, ceramics & coffee hangout",
        "AMNH has extended Saturday hours until 8 PM tonight (great rainy-day backup)",
        "Bathhouse Williamsburg if you want an indoor rain-day spa instead of Tue",
      ]
    },
    {
      iso: "2027-01-03",
      date: "Jan 3",
      day: "Sunday",
      base: "New York",
      stay: "Matthew's place (likely, not confirmed)",
      theme: "Flea market cameras, AMNH, The Met & Dune night at Derek\u2019s",
      notes: "Sunny 40°F. Grand Bazaar NYC (Sun 10 AM-5 PM) is 2 blocks from AMNH (10 AM-5:30 PM), then walk straight across Central Park via Belvedere Castle (10 AM-5 PM) to The Met (10 AM-5 PM).",
      checklist: [
        { t: "10:00", task: "Grand Bazaar NYC (100 W 77th St, Sun 10 AM-5 PM) for vintage/disposable cameras." },
        { t: "11:00", task: "American Museum of Natural History (CPW & 79th St, open 10 AM-5:30 PM)." },
        { t: "13:00", task: "Walk Central Park via Belvedere Castle (free view) — grab slices first at Mama's Too (2750 Broadway, near AMNH; the pepperoni square is a must)." },
        { t: "14:00", task: "The Met (Fifth Ave, open 10 AM-5 PM)." },
        { t: "16:30", task: "Quick early dinner near Columbus Circle (shorten or skip MO Lounge)." },
        { t: "18:30", task: "Machine God — Dune watch night at Derek's place with Albin, Ehsan, Faisal & Derek (6:30-10:30 PM, invites sent).", must: true }
      ],
      suggestions: [
        "Bother Will (friend) and use his sauna — moved here since Sunday night is now Dune at Derek's; best fit Mon Jan 4 or Tue Jan 5 evening",
        "Chelsea Flea (29 W 25th St, Sun 8 AM-5 PM) as an alternative camera flea market",
        "Uncle Sam's Pizza (Manhattan) if you'd rather keep the original pizza plan — Mama's Too is the closer must-go pick near AMNH",
        "Mercer Labs (21 Dey St, open Sun 10 AM-8 PM) — pinned; best fit is squeezing it between The Met and Dune or swapping it in for the FiDi block",
        "Top of the Rock (70th fl) if you want a paid open-air Central Park deck",
        "Note: Columbus Circle Holiday Market already closed Dec 31 (Bryant Park Winter Village shops close tonight Jan 3)",
        "Pizza upgrade: Ceres (164 Mott St, Little Italy — nduja+burrata or vodka slice, open Sun 11 AM-9 PM) is open Sundays and closer to your FiDi evening plan if you skip Mama's Too",
        "Hugo Boss Sample Sale (261 Fifth Ave, NoMad) — FINAL DAY Sun Jan 3, 11 AM-5 PM; 260 Edit (260 Fifth Ave) also open 11 AM-7 PM. 15 min from Grand Bazaar/AMNH by subway"
      ]
    },
    {
      iso: "2027-01-04",
      date: "Jan 4",
      day: "Monday",
      base: "New York",
      stay: "Matthew's place (likely, not confirmed)",
      theme: "Brooklyn Bridge, DUMBO & calisthenics",
      notes: "Sunny 40°F. City/Brooklyn plan is default. Note: NYPL & Morgan Library are closed Mondays. BAPS Akshardham (open Mon 9 AM-7:30 PM, closed Tue) or Niagara are optional swaps below.",
      checklist: [
        { t: "09:30", task: "Walk Brooklyn Bridge into DUMBO (Pier 1 / Pebble Beach photo ops)." },
        { t: "12:00", task: "Mosaic Turkish lamp workshop in DUMBO (195 Plymouth St, if booked)." },
        { t: "14:30", task: "Area 53 DUMBO (laser tag & mini bowling)." },
        { t: "16:30", task: "Wingate Park calisthenics with Everett & Sam (flexible time)." },
        { t: "18:30", task: "Coal-fired pizza dinner at Ignazio's or Juliana's in DUMBO (right under the Brooklyn Bridge)." }
      ],
      suggestions: [
        "Swap whole day: BAPS Akshardham in NJ (open 9 AM-7:30 PM Mon, ~2-2.5 hr each way)",
        "Swap Mon-Tue: Niagara Falls flight/overnight (conflicts with BAPS & Tue city plan)",
        "9/11 Museum free Monday evening tickets (5:30-7 PM, released Mon 7 AM)",
        "Brooklyn Cat Cafe (76 Montague St, Brooklyn Heights) — near DUMBO",
        "Backup pizza: L'Industrie West Village (104 Christopher St) if you end up on the Manhattan side"
      ]
    },
    {
      iso: "2027-01-05",
      date: "Jan 5",
      day: "Tuesday",
      base: "New York",
      stay: "Matthew's place (likely, not confirmed)",
      theme: "Spa, SoHo design loop, Little Island sunset & Edge",
      notes: "Sunny 42°F. Warby Parker already done on Jan 1, so the evening is now a west-side golden-hour run: Little Island at sunset (~4:40 PM), High Line north, Edge night skyline. Times are tight but every leg is a short walk — tap a time to shift the cascade if you run late.",
      checklist: [
        { t: "10:00", task: "Spa slot at Bathhouse (Flatiron/Williamsburg) or AIRE (88 Franklin St)." },
        { t: "13:00", task: "Lunch near the spa." },
        { t: "14:00", task: "Meow Parlour (43 Essex St, if reserved — cat cafes close early, so it goes first)." },
        { t: "15:00", task: "SoHo/NoLita loop: Blue in Green (8 Greene St), Thirteen Crosby (4A Prince St), Aimé Leon Dore (224 Mulberry St)." },
        { t: "16:15", task: "Little Island (Pier 55, free) for golden hour — sunset over the Hudson ~4:40 PM.", must: true },
        { t: "16:50", task: "Walk the High Line north to Hudson Yards (~30-40 min, closes 10 PM)." },
        { t: "17:45", task: "Edge Observation Deck night skyline (open until 11 PM)." },
        { t: "19:15", task: "Pizza at Scarr's (35 Orchard St, LES — open daily til 9:30 PM)." },
        { t: "20:45", task: "Pack for early flight; keep rest of night simple." }
      ],
      suggestions: [
        "Roman and Williams Guild (53 Howard St) — design showroom, Japanese ceramics & café",
        "NYPL Rose Main Reading Room (476 5th Ave, free) or Morgan Library (225 Madison Ave)",
        "B&H Photo (420 9th Ave) for film/disposables if you still need any",
        "Bother Will (friend) and use his sauna if missed on Sunday",
        "Note: Ceres is closed Tuesdays — Scarr's is your pizza pick today"
      ]
    },
    {
      iso: "2027-01-06",
      date: "Jan 6",
      day: "Wednesday",
      base: "New York",
      stay: "None — flying home",
      theme: "Fly home",
      notes: "Keep the morning clear; adjust departure time once lodging neighborhood is confirmed.",
      checklist: [
        { t: "04:45", task: "Leave for EWR." },
        { t: "07:45", task: "Depart EWR on UA1330.", must: true },
        { t: "11:06", task: "Arrive at SEA." }
      ],
      suggestions: []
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
      bucket: "must",
      note: "Metropolitan Museum of Art on Fifth Ave. Planned for Sunday Jan 3 across Central Park from AMNH and Belvedere Castle.",
      url: "https://www.metmuseum.org/visit",
      reservation: false
    },
    {
      id: "amnh",
      title: "American Museum of Natural History",
      area: "Upper West Side, Manhattan",
      bucket: "must",
      note: "Central Park West & 79th St. Open daily 10 AM-5:30 PM (including Jan 1) and open late until 8 PM on Sat Jan 2. Pairs directly with Grand Bazaar NYC (2 blocks away) and a walk across Central Park to The Met on Sun Jan 3. Note: Butterfly Vivarium closes starting Tue Jan 5.",
      url: "https://www.amnh.org/plan-your-visit/hours",
      reservation: true
    },
    {
      id: "edge-nyc",
      title: "Edge Observation Deck",
      area: "Hudson Yards, Manhattan",
      bucket: "must",
      note: "30 Hudson Yards outdoor 360° sky deck + indoor experience; timed tickets from $44. Best on a clear sunny afternoon (Fri Jan 1 at sunset) paired with a walk up the High Line.",
      url: "https://www.edgenyc.com/get-tickets/",
      reservation: true
    },
    {
      id: "grand-bazaar-nyc",
      title: "Grand Bazaar NYC & disposable/vintage film cameras",
      area: "Upper West Side / Williamsburg / Midtown West",
      bucket: "must",
      note: "Brooklyn Flea DUMBO outdoor season ended Dec 21. Best January spots for disposable & vintage film cameras: Grand Bazaar NYC (100 W 77th St, Sundays 10 AM-5 PM, indoor/outdoor, 2 blocks from AMNH), Chelsea Flea (29 W 25th St, Sat/Sun), Kubus Photo (Williamsburg), Photodom (Brooklyn), or B&H Photo (420 9th Ave, closed Sat).",
      url: "https://grandbazaarnyc.org/",
      reservation: false
    },
    {
      id: "soho-design-denim-loop",
      title: "SoHo/NoLita design, ceramics & Japanese denim loop",
      area: "SoHo / NoLita, Manhattan",
      bucket: "want",
      note: "All within 5-8 min of Warby Parker (666 Broadway / 121 Greene St) and Thirteen Crosby: Blue in Green (8 Greene St, iconic Japanese selvedge denim & Kapital), Roman and Williams Guild (53 Howard St, soaring design showroom & Japanese ceramics), and Aimé Leon Dore / Café Leon Dore (224 Mulberry St, menswear clubhouse & Greek coffee).",
      url: "https://www.blueingreensoho.com/",
      reservation: false
    },
    {
      id: "genesis-house-first-snow",
      title: "Genesis House First Snow Exhibition",
      area: "Meatpacking District, Manhattan",
      bucket: "want",
      note: "Free immersive winter art installation with real-time snowfall and Korean cultural programming. Open Tue-Sun 10 AM-5 PM, closed Mondays; runs through February 2027.",
      url: "https://www.genesishouse.com/events/detail/first-snow-at-genesis-house",
      reservation: false
    },
    {
      id: "grand-central-train-show",
      title: "Grand Central Holiday Train Show",
      area: "Midtown, Manhattan",
      bucket: "want",
      note: "Free model train display in the Main Concourse of Grand Central Terminal (89 E 42nd St), running through Feb 27, 2027. Terminal is open 5:15 AM-2 AM.",
      url: null,
      reservation: false
    },
    {
      id: "bryant-park-winter-village",
      title: "Bryant Park Winter Village",
      area: "Midtown, Manhattan",
      bucket: "want",
      note: "Holiday Shops close Jan 3, 2027 (Sat/Sun 10 AM-8 PM, New Year's Day 10 AM-9 PM). Free-admission ice-skating rink stays open through Feb 28 (until midnight on Jan 1-3 if you bring or rent skates).",
      url: "https://bryantpark.org/activities/bank-of-america-winter-village-at-bryant-park",
      reservation: false
    },
    {
      id: "nypl-holiday-tours",
      title: "NYPL Rose Main Reading Room, holiday tours & Morgan Library",
      area: "Midtown, Manhattan",
      bucket: "want",
      note: "Free warm indoor architectural hangouts: NYPL Stephen A. Schwarzman Building (476 5th Ave — free historic building tours, Beaux-Arts Rose Main Reading Room, Astor Hall holiday tree up through Jan 4) and Morgan Library & Museum (225 Madison Ave). Both closed Mondays.",
      url: "https://www.nypl.org/locations/schwarzman",
      reservation: false
    },
    {
      id: "dumbo-bridge-walk",
      title: "Brooklyn Bridge walk & DUMBO waterfront (Pier 1 / Pebble Beach)",
      area: "DUMBO, Brooklyn",
      bucket: "want",
      note: "Free iconic winter skyline views and classic disposable-camera frames (Manhattan Bridge archway + Lower Manhattan from Pier 1 / Pebble Beach). Pairs naturally with Monday Jan 4 DUMBO activities.",
      url: null,
      reservation: false
    },
    {
      id: "central-park-view",
      title: "Central Park viewpoint (Belvedere Castle / MO Lounge / Top of the Rock)",
      area: "Central Park / Columbus Circle, Manhattan",
      bucket: "must",
      note: "Best winter value picks (Met Roof Garden is closed in winter): Belvedere Castle (free, 6-min walk from The Met, daily 10 AM-5 PM, closed Jan 1); MO Lounge at Mandarin Oriental 35th fl (80 Columbus Circle — floor-to-ceiling panoramic park + skyline view for the price of a coffee or cocktail); or Top of the Rock (70th fl open-air 360° deck if paying for the full aerial wow view).",
      url: "https://www.centralparknyc.org/locations/belvedere-castle",
      reservation: false
    },
    {
      id: "empire-state-building",
      title: "Empire State Building Observation Deck",
      area: "Midtown, Manhattan",
      bucket: "must",
      note: "Pinned by Albin. 86th floor open-air deck at 350 Fifth Ave — open late (until ~11 PM-midnight), so it works as a night view any evening. Included in CityPASS as the AM/PM experience (day + same-night re-entry).",
      url: "https://www.esbnyc.com/tickets",
      reservation: true
    },
    {
      id: "mercer-labs",
      title: "Mercer Labs",
      area: "FiDi, Manhattan",
      bucket: "must",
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
      bucket: "must",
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
      bucket: "must",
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
      id: "hugo-boss-sample-sale",
      title: "Hugo Boss New York Sample Sale",
      area: "NoMad, Manhattan",
      bucket: "must",
      note: "260 Sample Sale flagship at 261 Fifth Ave. Runs through Sun Jan 3 — FINAL DAY then. Hours: Sat Jan 2 11 AM-7 PM, Sun Jan 3 11 AM-5 PM, closed Jan 1.",
      url: "https://260samplesale.com/",
      reservation: false
    },
    {
      id: "260-edit-sample-sale",
      title: "260 Edit New York Sample Sale",
      area: "NoMad, Manhattan",
      bucket: "must",
      note: "NoMad store at 260 Fifth Ave, right across from the Hugo Boss sale. Runs through Sun Jan 10. Hours: Jan 2-9 11 AM-7 PM, Jan 10 11 AM-5 PM, closed Jan 1.",
      url: "https://260samplesale.com/",
      reservation: false
    },
    {
      id: "nepali-bhanchha-ghar",
      title: "Nepali Bhanchha Ghar",
      area: "Jackson Heights, Queens",
      bucket: "food",
      note: "DONE Jan 2 — visited in person. 74-15 Roosevelt Ave. Beloved Nepali kitchen — momo, thali, sel roti. Planned for lunch Fri Jan 1; small family spot, so confirm holiday hours before heading out.",
      url: "https://maps.app.goo.gl/Eb9SBWBty9QaZh7o7",
      reservation: false
    },
    {
      id: "ceres-pizza",
      title: "Ceres",
      area: "Little Italy, Manhattan",
      bucket: "food",
      note: "164 Mott St. Hype pizzeria with cracker-thin pies; must-orders are the nduja + burrata and vodka slices. Whole pies only, walk-in, order online for pickup. Closed Mondays-Tuesdays. Best fit: Sun Jan 3 or Mon Jan 4 evening.",
      url: "https://www.ceresnyc.com/",
      reservation: false
    },
    {
      id: "lindustrie-pizza",
      title: "L'Industrie Pizzeria",
      area: "Williamsburg, Brooklyn",
      bucket: "food",
      note: "254 S 2nd St. Must-go NYC slice shop; burrata slice and fig jam + bacon are the signature orders. Perfect fit for Sat Jan 2 dinner in Williamsburg.",
      url: null,
      reservation: false
    },
    {
      id: "mamas-too",
      title: "Mama's Too!",
      area: "Upper West Side, Manhattan",
      bucket: "food",
      note: "2750 Broadway near 106th St. Cult-favorite square slices (pepperoni cup slice is the one). Right by AMNH and Grand Bazaar on Sun Jan 3.",
      url: null,
      reservation: false
    },
    {
      id: "scarrs-pizza",
      title: "Scarr's Pizza",
      area: "Lower East Side, Manhattan",
      bucket: "food",
      note: "35 Orchard St. Classic NYC slice counter, open daily until 9:30 PM. One block from Meow Parlour — perfect for Tue Jan 5.",
      url: null,
      reservation: false
    },
    {
      id: "dumbo-coal-pizza",
      title: "Ignazio's / Juliana's",
      area: "DUMBO, Brooklyn",
      bucket: "food",
      note: "Coal-fired pizza right under the Brooklyn Bridge — either spot works for Mon Jan 4 dinner after the bridge walk. Juliana's has the bigger name; Ignazio's usually has the shorter line.",
      url: null,
      reservation: false
    },
    {
      id: "uncle-sams-pizza",
      title: "Uncle Sam's Pizza",
      area: "Manhattan",
      bucket: "food",
      note: "Original pizza pick for Sunday Jan 3. Exact location unverified — Mama's Too (near AMNH) or Ceres (Little Italy) are the closer must-go alternatives on the same day.",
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
      id: "little-island",
      title: "Little Island (Pier 55)",
      area: "Hudson River Park at W 13th St, Manhattan",
      bucket: "must",
      note: "Free floating park on the Hudson, open daily year-round. Best at sunset (~4:40 PM in early Jan) over the river, then walk the High Line north to Hudson Yards. Planned for Tue Jan 5 late afternoon.",
      url: "https://littleisland.org/",
      reservation: false
    },
    {
      id: "warby-parker-literatureland",
      title: "Literatureland by Warby Parker",
      area: "NoHo, Manhattan",
      bucket: "want",
      note: "DONE Jan 1 — visited in person. Free immersive literary/storybook pop-up at 666 Broadway (Broadway & Bond St) with supersized books, literary dioramas, and free book-inspired snacks/souvenirs while demoing Google/Samsung Intelligent Eyewear. Open daily 10 AM-6 PM through spring 2027, closed on major holidays (skip Jan 1). Demo booking encouraged, walk-ins welcome. Full regular prescription glasses lineup and eye exams are a 6-minute walk away at 121 Greene St (SoHo).",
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
