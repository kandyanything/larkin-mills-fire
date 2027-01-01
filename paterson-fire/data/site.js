/* ============================================================================
   SITE DATA — Paterson Fire Department (website concept)

   DESIGN 2 of two. Design 1, one long dark page, is in design-1/.

   A CONCEPT, NOT THE DEPARTMENT'S SITE. It was built to show the Paterson
   Fire Department what a website of its own could do.

   WHERE THE CONTENT COMES FROM
   Real, from Paterson Fire History (patersonfirehistory.com, read December 1,
   2026), a history site kept by retired members and friends of the
   department, not by the department itself: the seven firehouses and what
   runs from each, the companies and special units, the twelve chiefs of the
   paid department, the 37 names on the Memorial Monument, the history from
   1815, the Great Fire of 1902, the recent big fires, the Fire Prevention
   Bureau and headquarters. From news reports: Chief Alejandro Alicea (sworn
   in November 29, 2023) and Deputy Chiefs Michael Hall and Michael Cleenput.
   From the city's site: the headquarters building and City Hall's number.
   From the city code: multi-family registration and false-alarm fees.
   Placeholder, and tagged "Sample" on the page (see `concept.sample` below):
   the call breakdown by type, the hiring steps (a typical New Jersey outline),
   the safety advice (general), the partner program and its prices, the
   sketch map. The department's phone number is from a business listing.
   Photos: the firehouse at the top is the owner's rendering of Fire
   Headquarters. Every other photo loads from Paterson Fire History and
   belongs to the photographer credited there; a grey stand-in shows if one
   cannot load. Ask the department (or the photographers) before the site
   goes live.

   THIS IS A CAREER (PAID) CITY DEPARTMENT, so the volunteer parts of the
   template are switched off: no donations, no volunteer hours, no members
   with day jobs, no juniors. `bays` below decides which sections sit behind
   which door.
   ========================================================================== */
var PFH = "https://www.patersonfirehistory.com/uploads/6/2/4/2/62422807/";

window.SITE = {
  town: "Paterson",
  state: "NJ",
  station: "PFD",
  founded: 1815,
  companyTemplate: "{town} Fire Department",
  shortTemplate: "{town} Fire Department",
  tagline: "Protecting the Silk City since 1815",
  orgWord: "department",

  /* The department's patch, from the owner's photo of it, cut out of its background. */
  emblemImage: "images/brand/emblem.png",
  emblemBottom: "Fire Department",
  shieldMark: "PFD",
  coatTown: "Paterson",
  coatPanel: "shoulders",
  coatLine: "Fire Department",
  mapPin: "HQ",
  parkName: " ",

  /* Paint for anything drawn (the coat, the firehouse, the trucks): red over white, as on the rigs. */
  livery: { body: "#A8141C", upper: "#F5F3EC", stripe: "#F5F3EC", letter: "#E9B949" },
  accent: "#A8141C",

  templateControls: false,
  otherDesign: { label: "See design 1", href: "design-1/" },
  motion: { density: 1 },

  /* A city department takes no donations, so the header button and the phone bar point elsewhere. */
  headerCta: { label: "Find your firehouse", href: "#stations" },
  mobileCta: { label: "Firehouses", href: "#stations", icon: "pin" },
  mobileCall: "Non-emergency",

  /* Concept mode: a label that stays on screen, and a "Sample" tag under the heading of every
     section that holds placeholder content. Remove `concept` and `sampleBanner` only when the
     department has bought the site and supplied its own content. */
  concept: {
    badge: "Website concept",
    badgeNote: "Not the official site of the Paterson Fire Department.",
    sample: {
      calls: "45,223 calls is the department's 2014 total, the latest published. The breakdown by type is a placeholder. The big fires are real, from Paterson Fire History's incident pages.",
      chief: "His career and photos come from Paterson Fire History and the Paterson Firefighters Association. His own message to the city goes here.",
      mayor: "From the city's page for the mayor and news reports. His own words go here.",
      join: "New Jersey cities like Paterson hire firefighters through the Civil Service Commission. The steps and answers are a typical outline, to be confirmed with the department.",
      photos: "Every photo loads from Paterson Fire History and belongs to the photographer credited. The department would use its own, or ask first.",
      safety: "General fire safety advice. The department can put its own here.",
      partners: "A proposal. The businesses are invented, and a city department's sponsorships need the city's legal approval first.",
      "house-hq": "Facts and photos from Paterson Fire History. The Chief's video, the interview and some photos are still to come.",
      "house-madison": "Facts and photos from Paterson Fire History. The shop video, interviews and some photos are still to come from the crews.",
      "house-hillcrest": "Facts and photos from Paterson Fire History. The patch story, interviews and event photos are still to come from the crew.",
      "house-lakeview": "Facts and photos from Paterson Fire History. The highway video, interviews and some photos are still to come from the crew.",
      "house-northside": "Facts and photos from Paterson Fire History. Dispatch dates, construction photos and the newsletter are still to come.",
      "house-riverside": "Facts and photos from Paterson Fire History. The tiller video, interviews and rescue stories are still to come from the crew.",
      "house-southside": "Facts and photos from Paterson Fire History. The training videos and interviews are still to come from the crews.",
      contact: "The department's number is from a business listing: confirm it. The map is a sketch that holds the place of a live map."
    }
  },
  sampleBanner: "Website concept for the {company}. This is not the department's official site, and nothing here takes payments or delivers messages.",

  welcome: {
    on: true, id: "launch",
    title: "Welcome to our new site.",
    text: "Everything about the {company} in one place: seven firehouses, how to become a firefighter, fire safety at home and 211 years of history.",
    links: [{ label: "Become a firefighter", href: "#join" }, { label: "Find your firehouse", href: "#stations" }, { label: "Our history", href: "#history" }],
    button: "Take a look around"
  },

  contact: {
    address: "300 McBride Ave",
    cityLine: "Paterson, NJ 07501",
    nonEmergency: "(973) 321-1401",
    email: "",
    emailLabel: "",
    drill: "",
    meeting: "",
    extra: [
      ["Fire Headquarters", "300 McBride Ave."],
      ["Fire Prevention Bureau", "At headquarters"],
      ["Paterson City Hall", "155 Market St., (973) 321-1600"]
    ],
    mapStreets: ["McBride Ave", "Spruce St", "Market St", "Passaic River"],
    social: [
      { label: "Paterson Fire History", url: "https://www.patersonfirehistory.com/" },
      { label: "The Fire Division on the city's site", url: "https://patersonnj.gov/department/division.php" }
    ]
  },

  signLines: ["Now hiring", "Apply through Civil Service"],

  /* Live weather alerts from the National Weather Service for the city: they appear under the
     top strip by themselves. Add ?alert to the address to see one. */
  weather: { lat: 40.9168, lon: -74.1718, place: "Paterson" },

  /* The guided tour, for showing the site to the department. Start it from the "Website concept"
     label or by adding ?tour to the address.
     SET `offer.price` (your yearly price) and `offer.contact` before you show it. */
  tour: {
    button: "Take the 60-second tour",
    seconds: 7,
    steps: [
      { at: "top", title: "Built for the Paterson Fire Department", text: "Seven firehouses, 37 names on the monument and 211 years of history, in a site of the department's own. Here is what it would do, in about a minute.", action: "welcome", actionLabel: "Play the welcome" },
      { at: "help", title: "Residents find what they need", text: "Type a word and the right answer comes up: smoke alarms, inspections, the fire code, jobs." },
      { at: "stations", title: "Every neighborhood's firehouse", text: "All seven firehouses with their companies and addresses, from Hillcrest to Lakeview." },
      { at: "join", title: "It recruits", text: "A visitor types a last name and sees it on the coat, then learns how Paterson hires through Civil Service.", action: "apply", actionLabel: "Open the interest form" },
      { at: "chief", title: "The chief's own page", text: "Chief Alejandro Alicea, from the department's ambulances in 1995 to the chief's office, with photos from his swearing-in." },
      { at: "history", title: "History, told properly", text: "From Passaic Engine Company No. 1 in 1815 to the Great Fire of 1902 and the twelve chiefs since." },
      { at: "remember", title: "The 37", text: "Every firefighter who made the Supreme Sacrifice, with the monument at headquarters." },
      { at: "safety", title: "Fewer fires", text: "Fire safety at home, the fire code and the Fire Prevention Bureau, written for residents and landlords." },
      { at: "partners", title: "And partners can help pay for it", text: "If the city allows it, local businesses could sponsor fire-safety outreach, and each would get a monthly report.", action: "report", actionLabel: "See a sample report" },
      { end: true, title: "What it costs the department" }
    ],
    offer: {
      price: 1800,      /* PLACEHOLDER: your yearly price */
      lines: [
        "{count} community partners at the prices on this page would bring in {total} a year, with the city's approval.",
        "The site, hosting, updates and support cost {price} a year.",
        "That leaves {left} a year for recruiting and fire-safety outreach."
      ],
      note: "Example figures, to be agreed.",
      qrLabel: "Open it on your own phone",
      qrText: "Point the camera at the code.",
      contact: "",      /* PLACEHOLDER: "Your Name, 973-555-0100, you@example.com" */
      contactBlank: "Your name, phone and email go here."
    }
  },

  /* Site-wide notice under the header. Set active:false to hide it. */
  alert: { active: true, text: "Heating season: keep space heaters three feet from anything that can burn, and plug them straight into the wall.", link: { label: "Fire safety at home", href: "#safety" } },

  /* The front of the firehouse: the owner's rendering of Fire Headquarters (images/firehouse-front-paterson.jpg,
     1672 x 941). Each door's `box` is [left, top, width, height] in percent of the picture, measured on
     this rendering. `lintel: "inside"` puts the door's name inside the top of the door, clear of the
     lights and the lettering above. */
  front: {
    sign: "{company}",
    est: "Since 1815",
    layout: "side",
    photo: "images/firehouse-front-paterson.jpg", width: 1672, height: 941, phoneWidth: 230,
    photoAlt: "Paterson Fire Department headquarters at twilight, in an artist's rendering: red brick with an arched glass entrance, flags out front, an arched clerestory over the apparatus floor, and seven white bay doors under the words Paterson Fire Department, Fire Headquarters",
    hint: "Point at a door to look inside.",
    hintTouch: "Tap a door to look inside. Swipe to see the whole firehouse.",
    doors: [
      { bay: "firehouses", label: "Firehouses", lintel: "inside", href: "#stations", photo: PFH + "2023-photo-of-mcbride-fh-with-companies-1_orig.jpg", line: "Seven firehouses: find yours.", box: [35.35, 55.37, 6.94, 15.41] },
      { bay: "companies", label: "Companies", lintel: "inside", href: "#apparatus", photo: PFH + "published/2025-e1-ferrara-pumper-at-scene.jpg", line: "The engines, ladders, rescue, special operations and EMS.", box: [44.02, 55.37, 6.94, 15.41] },
      { bay: "people", label: "People", lintel: "inside", href: "#chief", photo: PFH + "published/2025-e1-and-l1-bays-from-rear.jpg", line: "Chief Alicea, his deputies and the firefighters.", box: [52.75, 55.37, 6.94, 15.41] },
      { bay: "history", label: "History", lintel: "inside", href: "#history", photo: PFH + "1902-city-hall-colorized.jpg", line: "Since 1815: the volunteers, the Great Fire of 1902 and twelve chiefs.", box: [61.42, 55.37, 6.94, 15.41] },
      { bay: "remember", label: "Remember", lintel: "inside", href: "#remember", photo: PFH + "monument-with-prince-added_orig.jpg", line: "The 37 who made the Supreme Sacrifice.", box: [70.1, 55.37, 6.94, 15.41] },
      { bay: "safety", label: "Safety", lintel: "inside", href: "#safety", photo: PFH + "published/2024-december-fire-prevention-truck-at-hdqts.jpg?1733926553", line: "Fire safety at home, the fire code and inspections.", box: [78.65, 55.37, 6.94, 15.41] },
      { bay: "join", label: "Join", lintel: "inside", href: "#join", photo: PFH + "published/sanchez-ashley-with-mayor-sayegh-2025.jpg?1761826515", line: "Become a Paterson firefighter.", box: [87.38, 55.37, 6.94, 15.41] }
    ]
  },

  /* Which sections sit behind which door. Names are the section builders in js/site.js; a name
     that matches a data block with `facts` (special, ems, prevention, community) becomes a panel. */
  bays: {
    home: ["hero", "leaders", "partnerBanner", "tasks", "calls", "contact"],
    firehouses: ["stations"],
    companies: ["apparatus", "special", "ems"],
    people: ["chiefPage", "officers", "mayor", "year", "gallery"],
    history: ["history"],
    remember: ["tribute", "roll"],
    safety: ["safety", "prevention", "community", "partners"],
    join: ["join"]
  },

  /* The seven firehouses, one page each (design 2). Facts and photos from the firehouse pages of
     Paterson Fire History; each house's plan follows the department's own notes. "todo" lines,
     "Video coming", "Photo coming" and interview questions mark what the crews will supply. */
  housesBack: "All seven firehouses",
  housesCollectTitle: "Still to come from the crew",
  houses: [
    {
      id: "hq", short: "Headquarters", kicker: "Fire Headquarters", name: "300 McBride Avenue", address: "300 McBride Ave.",
      units: ["E7", "BN4", "RAC", "EMS7"],
      lead: "The department's home since April 20, 2015: the Chief's office, the four tour commanders, Engine 7, Battalion 4, EMS 7, the RAC Unit and the Field-Com. Since June 24, 2019 the building has carried the name of Bill Pascrell, Paterson's former mayor and congressman.",
      facts: [["Opened", "April 20, 2015"], ["Cost", "$8.6 million"], ["Named for Bill Pascrell", "June 24, 2019"], ["Out front", "The firefighters' monument, rededicated June 5, 2016"]],
      photo: PFH + "may-2016-l-ponstingel-photo_1_orig.jpg", photoAlt: "Fire Headquarters at 300 McBride Avenue after its signs went up", photoCaption: "Headquarters, May 2016. L. Ponstingel photo",
      signature: {
        kind: "video", kicker: "A word from the Chief", title: "Chief Alicea welcomes you",
        text: "A short, professionally filmed introduction from Chief Alejandro Alicea: who the Paterson Fire Department is, what it does for the city every day, and what it asks of the people it serves.",
        video: { poster: PFH + "2023-photo-of-mcbride-fh-with-companies-1_orig.jpg", caption: "Filmed at headquarters, with captions." },
        outline: { title: "A possible outline, for the Chief to change", items: ["Who we are: seven firehouses, four tours, one city", "What happens when you call 9-1-1", "What I ask of every Paterson family", "Why I joined, in 1995", "An invitation to join us"] },
        todo: "About 90 seconds of the Chief, filmed at headquarters."
      },
      topicsTitle: "Inside headquarters",
      topics: [
        { title: "The Office of the Fire Chief", text: "Chief Alejandro Alicea, sworn in here on November 29, 2023, runs the department from headquarters with his deputy chiefs.", link: ["Meet the Chief", "#chief"] },
        { title: "The tour commanders", text: "Four deputy chiefs, one for each tour, command the city's fire companies around the clock.", tours: true },
        { title: "The command structure", text: "The Chief, nine deputy chiefs, the battalion chiefs of Battalions 1 to 4, the captains and the firefighters.", link: ["See the leadership chart", "#officers"] },
        { title: "The name over the door", text: "The City Council voted unanimously on May 28, 2019 to name headquarters for Bill Pascrell, and fire departments from across New Jersey came to the ceremony on June 24.", photo: PFH + "new-sign_1_orig.jpg", alt: "The new sign at headquarters, June 2019", todo: "Why the name: a few words from the Chief or the Mayor." },
        { title: "The RAC Unit", text: "Rehab, accountability and communications at big fires; it also fills air cylinders for Passaic County towns. In service since April 11, 2022. Its first run: an overheated Tesla battery at a junkyard on Arch Street.", photo: PFH + "2022-april-11-bombaro-photo-1_orig.jpg", alt: "The RAC Unit on its first day in service, April 11, 2022" },
        { title: "The Field-Com", text: "The department's mobile command post, with a telescoping thermal camera, kept at headquarters.", photo: PFH + "2022-july-1-at-mcbride_orig.jpg", alt: "The Field-Com at headquarters, July 2022" },
        { title: "Awards, ceremonies and promotions", text: "Headquarters is where the department gathers: for promotions, for the memorial service at the monument, and for the swearing-in of a new chief.", photo: PFH + "img-0075_1_orig.jpg", alt: "The naming ceremony at headquarters, June 24, 2019", todo: "Photos and names from each promotion and awards night, posted as they happen." }
      ],
      timeline: [
        ["2015", "April 20: headquarters opens. May 18: Engine 7 moves in from the Hillcrest firehouse."],
        ["2016", "June 5: the refurbished firefighters' monument is dedicated out front."],
        ["2019", "June 24: the building is named for Bill Pascrell."],
        ["2021", "July 15: the restored 1930 Ahrens-Fox Engine 9 goes on display. September 1: Hurricane Ida floods the building."],
        ["2022", "April 11: the RAC Unit goes into service. August 3: a new Ferrara pumper becomes Engine 7."],
        ["2023", "November 29: Chief Alejandro Alicea is sworn in here."]
      ],
      photos: [
        { src: PFH + "2019-july-25-e7-at-mcbride_orig.jpg", alt: "Engine 7 at headquarters", caption: "Engine 7 at headquarters, July 2019" },
        { src: PFH + "engine-7-hollritt-photo-2_orig.jpg", alt: "Engine 7 at Garret Mountain", caption: "Engine 7 at Garret Mountain, August 2026. Todd Hollritt photo" },
        { src: PFH + "2021-july-15-e9-at-monument_orig.jpg", alt: "The restored 1930 Engine 9 beside the newest pumpers at the monument", caption: "The restored 1930 Engine 9 at the monument, July 2021. Vincent T. Marchese photo" },
        { src: PFH + "fh-view-2_orig.jpg", alt: "Ladders 1 and 2 raised with an American flag at headquarters", caption: "Ladders 1 and 2 with the flag at headquarters" },
        { src: PFH + "501953_orig.jpg", alt: "Engine 7 at the monument's rededication", caption: "Engine 7 at the monument's rededication, June 5, 2016" },
        { caption: "Engine 7's crews, all four tours" }
      ],
      collect: ["The Chief's video introduction", "A photo of each tour commander", "Photos from promotions, awards and the memorial service", "The story of the name, in the department's words"]
    },
    {
      id: "madison", short: "Madison Avenue", kicker: "Madison Avenue Firehouse", name: "Madison Avenue", address: "850 Madison Ave.",
      units: ["E1", "L1", "EMS1", "CAR9"],
      lead: "Built on the grounds of the old Paterson General Hospital and opened in September 1979, Madison Avenue was the department's headquarters from 1982 to 2015. It is home to Engine 1, Ladder 1, EMS 1, EMS Headquarters (Car 9, the EMS supervisor) and the Apparatus Repair Division: the mechanics who keep the fleet running.",
      facts: [["Opened", "September 1979"], ["Dedicated", "November 21, 1979"], ["Headquarters", "1982 to 2015"], ["Also here", "EMS 9 and spare apparatus"]],
      photo: PFH + "published/2025-e1-and-l1-bays-from-rear.jpg", photoAlt: "Engine 1 and Ladder 1 in their bays at Madison Avenue", photoCaption: "Engine 1 and Ladder 1, 2025. Jostany Acosta photo",
      signature: {
        kind: "video", kicker: "Behind the scenes", title: "Inside the apparatus repair shop",
        text: "Every engine, ladder and ambulance in Paterson comes through the shop at Madison Avenue. A short film of the mechanics at work: a pump test, a brake job, a rig going back in service.",
        video: { poster: PFH + "pfd-december-2016-repair-shop-madison-ave-3_orig.jpg", caption: "The shop in December 2016. Dayspring photo" },
        points: [["The shop", "The Apparatus Repair Division keeps the whole fleet on the road."], ["Since October 2020", "A new office, a small-vehicle shop with lifts in the old ambulance bays, and new diagnostic equipment."]],
        todo: "Video and photos of the mechanics at work."
      },
      topicsTitle: "Inside the house",
      topics: [
        { title: "Engine 1", text: "Madison Avenue's engine company. Its 2023 Ferrara arrived on December 20, 2023 and went into service with Tour 1 on January 11, 2024. Its first second alarm came on Broadway on February 1.", photo: PFH + "2024-february-1-broadway-e1-ferrara_orig.jpg", alt: "Engine 1's new Ferrara at its first second alarm, on Broadway, February 2024" },
        { title: "Ladder 1", text: "A Pierce Arrow XT 100-foot tower ladder, in service here since January 12, 2018. Truck 1 goes back to 1890, when a Babcock truck carried an 85-foot extension ladder.", photo: PFH + "2026-october-15-clifton-l1-at-mutual-aid-2_orig.jpg", alt: "Ladder 1 on mutual aid at a third alarm in Clifton, October 2026" },
        { title: "The EMS Division and Car 9", text: "The department runs its own ambulances. EMS Headquarters is here, with Car 9, the EMS supervisor, and EMS 1 and EMS 9, which replaced Ambulances 91 and 99 in June 2021.", todo: "The EMS supervisor on how Paterson's ambulances run: the crews, the calls, the training." },
        { title: "The mechanics", text: "The people who keep every rig ready, from engines to ambulances.", photo: PFH + "2020-old-ambulance-bay-1_orig.jpg", alt: "The old ambulance bays turned into a small-vehicle shop, October 2020", todo: "Names and photos of the mechanics, and a week in the shop." }
      ],
      interview: { who: "A mechanic from the Apparatus Repair Division", questions: ["What's the hardest repair you've done on a Paterson rig?", "What do you check before a truck goes back in service?", "How did you end up working on fire engines?"] },
      timeline: [
        ["1978", "May 4: ground is broken on the old Paterson General Hospital grounds."],
        ["1979", "September: the firehouse opens with Engine 6; Engine 10 follows in October. November 21: dedication."],
        ["1982", "July 7: Madison Avenue becomes Fire Headquarters. September 3: the companies are renumbered."],
        ["1991", "Ladder 1 gets a 100-foot E-One aerial, and trucks become ladders."],
        ["2020", "March to May: Engine 3 moves in while Lakeview serves as the COVID command center. October: the shop is rebuilt."],
        ["2024", "January 11: Engine 1's new Ferrara goes into service."]
      ],
      photos: [
        { src: PFH + "madison-ave-1-hollritt-photo_orig.jpg", alt: "Engine 1, Ladder 1 and Spare Ladder 1 in their bays", caption: "Engine 1, Ladder 1 and Spare Ladder 1, October 14, 2021. Todd Hollritt photo" },
        { src: PFH + "2024-april-e1-in-bay-at-madison-ave_orig.jpg", alt: "Engine 1 in its bay", caption: "Engine 1 in its bay, April 2024. Courtesy Silk City Buffs" },
        { src: PFH + "published/2025-e1-ferrara-pumper-at-scene.jpg", alt: "Engine 1's Ferrara at a fire", caption: "Engine 1 at a fire, 2025. Ron Bombaro photo" },
        { caption: "The mechanics at work" }
      ],
      collect: ["Video: a day in the apparatus repair shop", "Photos of the mechanics at work", "The EMS supervisor on how the ambulances run", "Engine 1 and Ladder 1 crew photos"]
    },
    {
      id: "hillcrest", short: "Hillcrest", kicker: "Hillcrest Firehouse", name: "Hillcrest", address: "221 Union Ave.",
      units: ["E2", "EMS2"],
      lead: "Opened on July 1, 1971, the last of the four firehouses opened under Chief Harold Kane. Engine 2 has answered from here since 2006, and its number goes back to Neptune Engine 2, a volunteer company organized in 1820.",
      facts: [["Opened", "July 1, 1971"], ["Engine 2 here since", "October 3, 2006"], ["Company patch", "November 2018"]],
      photo: PFH + "2020-july-at-quarters_orig.jpg", photoAlt: "Engine 2 at the Hillcrest firehouse", photoCaption: "Engine 2 at quarters, July 2020. Vincent Marchese photo",
      signature: {
        kind: "patch", kicker: "The company patch", title: "Engine 2's patch",
        text: "The members designed it themselves, and Captain Victor Frierson finished it. It went onto the rig, the decals and the patches in November 2018.",
        patch: { src: PFH + "editor/2018-november-logo.jpg?1542551681", alt: "Engine 2's company logo", caption: "The November 2018 logo. Courtesy Kyle Broadfield" },
        todo: "The crew tells the story behind each part of the patch.",
        rigs: { title: "Engine 2, then and now", items: [
          { year: "1984", src: PFH + "1984-e8-hahn-arbus-nicolazo-cpt-l-mazza_orig.jpeg", alt: "Engine 8's Hahn pumper with its crew", caption: "As Engine 8: the Hahn, with Firefighters Stan Arbus and Tippy Nicolazo and Captain Larry Mazza. Courtesy Ron Johnson" },
          { year: "1998", src: PFH + "published/27675.jpg?1612979874", alt: "An RD Murray pumper", caption: "An RD Murray 1,500-gallon pumper on a Spartan chassis" },
          { year: "2011", src: PFH + "published/engine-2-2002-pierce-btf-photo.jpg?1636159524", alt: "Engine 2's Pierce Saber at a fire", caption: "Engine 2's 2002 Pierce Saber at a fire. Bill Tompkins photo" },
          { year: "2019", src: PFH + "2019-sept-28-bombaro-photo_orig.jpg", alt: "Engine 2's new Ferrara", caption: "A new Ferrara goes into service on September 23. Ron Bombaro photo" },
          { year: "2024", src: PFH + "editor/2024-may-e2-on-union-blvd.jpg?1715525194", alt: "Engine 2 in May 2024", caption: "Since November 2023 Engine 2 runs the 2021 Ferrara that was Squad 6's. Ron Bombaro photo" }
        ] }
      },
      topicsTitle: "Inside the house",
      topics: [
        { title: "The history of Engine 2", text: "The number goes back to Neptune Engine 2, a volunteer company of 1820 with a gooseneck hand engine. On Union Avenue the company began as Engine 8, which moved in from 71 Wayne Avenue the day the house opened and took the number 2 in 2006.", photo: PFH + "neptune-2-gooseneck.jpg", alt: "Neptune Engine 2's gooseneck hand engine", todo: "The crew's own traditions: a new rig, a retirement, the holidays." },
        { title: "A Hillcrest neighbor", text: "The house has served Hillcrest for more than fifty years. During the August 2025 water pressure crisis, tankers from West Milford, Newton and other towns were sent here.", photo: PFH + "hillcrest-fh-1970s-001_orig.jpg", alt: "The Hillcrest firehouse in the 1970s", todo: "What Hillcrest means to the company, in the crew's words." },
        { title: "Community outreach", text: "The firefighters have held firehouse dinners, and Engine 2 took part in a ceremony at the Great Falls on October 5, 2018.", todo: "Neighborhood events, school visits and open houses, with dates and photos." }
      ],
      interview: { who: "The captain and crew of Engine 2", questions: ["What does Hillcrest mean to this company?", "What's the story behind the patch?", "Which call from this house do the old-timers still talk about?"] },
      timeline: [
        ["1968", "January 10: a new firehouse for Hillcrest is announced."],
        ["1970", "February 10: ground is broken."],
        ["1971", "June 30: Ambulance 91 moves in. July 1: the firehouse opens, and Engine 8 moves in from 71 Wayne Avenue."],
        ["1997", "A Soldiers Monument is placed outside."],
        ["2006", "October 3: Engine 8 becomes Engine 2."],
        ["2019", "September 23: a new Ferrara pumper goes into service."],
        ["2023", "November 9: Engine 2 takes over the 2021 Ferrara that Squad 6 had run."]
      ],
      photos: [
        { src: PFH + "hillcrest-fh-opening-with-chiefs_orig.jpg", alt: "Chiefs, the mayor and the chaplain at the Hillcrest opening", caption: "Opening day, 1971: Chief Harold Kane, Assistant Chief Joseph Dayspring, Mayor Kramer, Assistant Chief Willie Comer and Chaplain Michael Hart. F. Malzone photo" },
        { src: PFH + "2020-july-cornerstone_orig.jpg", alt: "The Hillcrest firehouse cornerstone", caption: "The cornerstone, July 2020. Vince Marchese photo" },
        { src: PFH + "published/2025-july-e2-on-w-broadway.jpg?1753888233", alt: "Engine 2 at a building collapse on West Broadway", caption: "Engine 2 at a collapse on West Broadway, July 2025. Ron Bombaro photo" },
        { src: PFH + "soldiers-monument_1_orig.jpg", alt: "The Soldiers Monument outside the firehouse", caption: "The Soldiers Monument, December 2016. Dayspring photo" }
      ],
      collect: ["The story of the patch, told by the crew", "Then-and-now photos the members have kept", "Photos of neighborhood and community events", "A crew photo with the rig"]
    },
    {
      id: "lakeview", short: "Lakeview", kicker: "Lakeview Firehouse", name: "Lakeview", address: "125 Trenton Ave.",
      units: ["E3", "EMS3"],
      lead: "Opened on February 3, 1962, the first of the new firehouses of the 1960s. Engine 3 has run from here since 1982, and a lot of its work is on the highways: Route 80 and the roads around it.",
      facts: [["Opened", "February 3, 1962"], ["Engine 3 here since", "September 3, 1982"], ["Engine 3's rig", "A 2020 Ferrara with a 100-gallon foam system"]],
      photo: PFH + "2023-october_orig.jpg", photoAlt: "Engine 3's 2020 Ferrara pumper", photoCaption: "Engine 3's Ferrara, October 14, 2023",
      signature: {
        kind: "video", kicker: "The highway company", title: "Engine 3 on Route 80",
        text: "Crashes, car fires and spills on Route 80 and the highways around Paterson are a big part of Engine 3's work. When its new pumper was planned in 2020, it was shortened, lowered and given a foam system with the highway in mind. Its first fire, on March 27, 2021, was on McLean Boulevard near Route 46.",
        video: { poster: PFH + "2021-march-rear-view_orig.jpg", caption: "A highway job, from the alarm to an open road." },
        points: [["Foam", "100 gallons on board, for car fires and fuel spills"], ["Built for it", "Shorter and lower than the pumpers before it"]],
        todo: "How many highway calls a year, and what a highway job takes, from the crew."
      },
      topicsTitle: "Inside the house",
      topics: [
        { title: "The history of Engine 3", text: "The number belongs to one of Paterson's oldest companies: Washington Engine 3, organized in 1828, whose Firefighter Patrick Brophy was the city's first Supreme Sacrifice in 1865. The paid Engine 3 opened on Prospect Street in 1890, moved to Tyler Street (now 12th Avenue) and then Riverside, and came to Lakeview in 1982.", photo: PFH + "2026-january-2-pacific-st-2-hollritt_orig.jpg", alt: "Engine 3 at a second alarm on Pacific Street, January 2, 2026" },
        { title: "Specialized training", text: "A highway scene brings dangers a city street doesn't: traffic at speed, fuel, and long stretches of hose.", todo: "The training Engine 3's crews do for highway work, from the captain." },
        { title: "Protective equipment and special vehicles", text: "Engine 3's Ferrara carries its own foam, and it was built shorter and lower for the work it does.", todo: "The gear and tools the company carries for highway work, photographed on the rig." },
        { title: "The COVID command center", text: "From March 2020 Lakeview was the department's COVID command center, a drive-through decontamination station running up to seven COVID ambulances. Engine 3 moved to Madison Avenue until May 30." }
      ],
      interview: { who: "An Engine 3 firefighter", questions: ["What's different about a job on Route 80?", "How does the crew stay safe from traffic?", "What's a highway call you won't forget?"] },
      timeline: [
        ["1962", "February 3: Lakeview opens with Engine 13 and Truck 1, moved from the 23rd Avenue firehouse."],
        ["1982", "September 3: Engine 13 becomes Engine 3."],
        ["2006", "A new red E-One pumper."],
        ["2020", "March: the COVID command center opens here."],
        ["2021", "March 17: the new Ferrara goes on duty. March 27: its first fire, near Route 46."],
        ["2026", "October 15: mutual aid at a third alarm in Clifton."]
      ],
      photos: [
        { src: PFH + "published/lakeview-fh-2017.jpg?1511103554", alt: "The Lakeview firehouse", caption: "The Lakeview firehouse, 2017" },
        { src: PFH + "building-plaque_orig.jpg", alt: "The Lakeview building plaque", caption: "The building plaque, 2016. Dayspring photo" },
        { src: PFH + "2025-july-6-passaic-mutual-aid_orig.jpg", alt: "Engine 3 on mutual aid in Passaic", caption: "Engine 3 on mutual aid in Passaic, July 5, 2025. Bill Tompkins photo" },
        { src: PFH + "2026-october-15-clifton-mutual-aid-1_orig.jpg", alt: "Engine 3 at a third alarm in Clifton", caption: "Engine 3 in Clifton, October 15, 2026. Todd Hollritt photo" },
        { caption: "Engine 3 at a highway job" }
      ],
      collect: ["Video or photos of a highway response, taken safely and with the department's OK", "A year of highway call numbers", "The crew on the gear they carry", "A crew photo at Lakeview"]
    },
    {
      id: "northside", short: "Northside", kicker: "Northside Firehouse", name: "Northside", address: "48 Temple St.",
      units: ["E4", "L2", "BN3", "EMS4"],
      lead: "A three-bay firehouse that opened in January 1987, home to Engine 4, Ladder 2, Battalion 3 and EMS 4. Its emblem carries Smokey the dog and the number 326: the badge of Firefighter John Nicosia, who died on Engine 4 in 1991.",
      facts: [["Opened", "January 1987"], ["Built for", "$824,000"], ["Emblem", "May 13, 2022"]],
      photo: PFH + "northside-october-2018_orig.jpg", photoAlt: "Engine 4 and Ladder 2 in their bays at Northside", photoCaption: "Engine 4 and Ladder 2, October 2018. Todd Hollritt photo",
      signature: {
        kind: "dispatch", kicker: "Central Dispatch", title: "The voice behind the response",
        text: "Every fire call in Paterson starts with a dispatcher. Central Dispatch works from 111 Broadway today, and is moving to a new communications center on Pennsylvania Avenue.",
        dispatch: {
          places: [
            { when: "Today", address: "111 Broadway", text: "Where Paterson's fire calls are dispatched now." },
            { when: "Coming", address: "163\u2013177 Pennsylvania Ave.", text: "The future communications center." }
          ],
          progressTitle: "Building the new center",
          steps: [["Plans", "Drawings and dates to come"], ["Construction", "Photos from the site as it goes up"], ["Move-in", "Date to come"], ["Open", "The first call from the new center"]],
          progressTodo: "Dates and construction photos from the department or the city.",
          newsletter: { kicker: "Central Dispatch newsletter", title: "The Voice Behind the Response", text: "A regular newsletter from the dispatchers: the people who answer first.", items: ["Meet a dispatcher", "One call, start to finish", "News from Pennsylvania Avenue"], todo: "The first issue, written with Central Dispatch." }
        }
      },
      topicsTitle: "Inside the house",
      topics: [
        { title: "Engine 4", text: "Engine 4 has been here since the house opened: it was Engine 9 until it moved from 77 Highland Street on January 6, 1987. A 2023 Ferrara went into service in January 2024.", photo: PFH + "published/2024-january-e4-pulling-out-on-first-day.jpg?1705965709", alt: "Engine 4's new Ferrara pulling out on its first day, January 2024" },
        { title: "Ladder 2", text: "Ladder 2 moved here in 1987. In August 2022 it brought a patient down from a roof on Van Houten Street.", photo: PFH + "2024-december-31-l2-at-historic-district_orig.jpg", alt: "Ladder 2 at the Mill Street fire in the Historic District, December 31, 2024" },
        { title: "The history of the Northside Firehouse", text: "Dedicated in 1987 by Mayor Frank X. Graves and Chief William Comer. A memorial tree was planted for Firefighter John Nicosia on June 23, 1991, and in November 2023 the city announced money to renovate the house.", photo: PFH + "northside-fh-2022_orig.jpg", alt: "The Northside emblem, adopted May 13, 2022" },
        { title: "Battalion 3 and EMS 4", text: "Battalion 3's chief and EMS 4 also work from Northside.", todo: "The Battalion 3 chief and the EMS 4 crew on their calls." }
      ],
      interview: { who: "A Paterson fire dispatcher", questions: ["What goes through your head when a fire call comes in?", "What should a caller tell you first?", "What will the new center change?"] },
      timeline: [
        ["1987", "January: the firehouse opens. Engine 9 moves in from 77 Highland Street and becomes Engine 4; Truck 2 follows."],
        ["1991", "January 17: Firefighter John Nicosia dies on Engine 4 at the Meyer Brothers general alarm."],
        ["2005", "February 17: an upstairs addition is built for the Communications Center."],
        ["2022", "May 13: the new emblem, with Smokey and badge 326."],
        ["2024", "January: Engine 4's new Ferrara goes into service."],
        ["2026", "March: Israel Montes Jr., once a Ladder 2 firefighter, is promoted to captain here."]
      ],
      photos: [
        { src: PFH + "2026-jan-13-grand-st-hollritt-photo-e4_orig.jpg", alt: "Engine 4 at a fire at Grand and Morris Streets", caption: "Engine 4 on Grand Street, January 13, 2026. Todd Hollritt photo" },
        { src: PFH + "2025-e4-on-river-street_orig.jpg", alt: "Engine 4 responding on River Street", caption: "Engine 4 on River Street, November 16, 2025. Ron Bombaro photo" },
        { src: PFH + "2005-february-17-herald-m-fao-office-at-northside_orig.jpg", alt: "The communications office addition at Northside in the newspaper", caption: "The new communications office, February 2005. The Herald" },
        { src: PFH + "published/2026-march-israel-montez-jr-promotion-to-captain-at-northside.jpg?1773404517", alt: "Captain Israel Montes Jr.'s promotion at Northside", caption: "Captain Israel Montes Jr.'s promotion, March 2026" }
      ],
      collect: ["Photos and updates from the Pennsylvania Avenue construction", "The first issue of The Voice Behind the Response", "An interview with a dispatcher", "Engine 4 and Ladder 2 crew photos"]
    },
    {
      id: "riverside", short: "Riverside", kicker: "Riverside Firehouse", name: "Riverside", address: "236 Lafayette St.",
      units: ["E5", "L3", "BN2", "EMS5"],
      lead: "The Riverside, or Eastside, firehouse opened on August 29, 1962. It is home to Engine 5, Ladder 3, Battalion 2 and EMS 5, and Ladder 3 is Paterson's tiller: a 100-foot aerial with a second driver steering from the back.",
      facts: [["Opened", "August 29, 1962"], ["Dedicated", "September 8, 1962"], ["Ladder 3's rig", "A Pierce Arrow XT 100-foot tiller, in service June 30, 2017"], ["Emblem", "After El Sapo Azul, the house's blue ceramic frog, 2018"]],
      photo: PFH + "2021-photo-of-firehouse-with-side-area_orig.jpg", photoAlt: "The Riverside firehouse on Lafayette Street", photoCaption: "The Riverside firehouse, 2021",
      signature: {
        kind: "video", kicker: "The tiller", title: "Ladder 3, the truck with two drivers",
        text: "A tiller is a ladder truck with a steering wheel at each end. The driver up front steers the tractor; the tiller operator, in a seat at the back, steers the rear wheels, so a long aerial can swing around tight corners and set up close to a building.",
        video: { poster: PFH + "published/img-0057.jpeg?1514817277", caption: "Riding Ladder 3, from the tiller seat." },
        points: [["Ladder 3's tillers", "An E-One with a Stuphen tiller in 1994, a red E-One tiller in 2005, and the Pierce since 2017"], ["Delivered", "May 25, 2017"]],
        todo: "Film Ladder 3 taking a tight corner, and the tiller operator explaining the job."
      },
      topicsTitle: "Inside the house",
      topics: [
        { title: "What a ladder company does", text: "Engines put water on the fire. The ladder company does the rest: search and rescue, ventilation, forcible entry, and getting firefighters onto roofs and people out of windows with the aerial and ground ladders." },
        { title: "Ladder 3 over the years", text: "Truck 3 came here in 1962 with a 1931 Ahrens-Fox aerial rebuilt on a 1954 tractor. It was destroyed at the Franklin Street Finishing fire in October 1963, and a 90-foot snorkel took its place in 1965.", photo: PFH + "2049939.jpg", alt: "The red E-One tiller that became Ladder 3 in 2005" },
        { title: "Memorable rescues and accomplishments", text: "Engine 5 went to the World Trade Center in September 2001. In November 2022, Engine 5, Ladder 3, Rescue 2 and Battalion 2 answered a call at the Route 20 and Broadway overpass.", todo: "The company's own list of rescues and awards, with the crews' names." },
        { title: "Engine 5", text: "Engine 10 moved in from Madison Avenue in 1982 and became Engine 5 on December 3, 1984. Since December 2015 it has run a Pierce Arrow XT pumper.", photo: PFH + "dec-2016-in-bay_orig.jpg", alt: "Engine 5 in its bay, December 2016" }
      ],
      interview: { who: "Ladder 3's tiller operator", questions: ["What's the hardest turn in Paterson?", "How do you and the driver work together?", "What does a ladder company do first at a fire?"] },
      timeline: [
        ["1961", "July 14: the Paterson Evening News announces a firehouse at Lafayette and York (East 16th) Streets."],
        ["1962", "February 1: ground is broken. August 29: Engine 3 and Truck 3 move in, with the Third Battalion."],
        ["1982", "Engine 3 moves to Lakeview, and Engine 10 comes from Madison Avenue."],
        ["1984", "December 3: Engine 10 becomes Engine 5."],
        ["2017", "June 30: the Pierce tiller goes into service as Ladder 3."],
        ["2018", "September: the new emblem, after El Sapo Azul."],
        ["2021", "November: a line-of-duty memorial wall goes up."]
      ],
      photosTitle: "Photos, then and now",
      photos: [
        { src: PFH + "riverside-eastsie-fh-1970s-001_1_orig.jpg", alt: "The Riverside firehouse in the 1970s", caption: "Riverside in the 1970s" },
        { src: PFH + "t3-emer-one-stuphen-95-parade_orig.jpg", alt: "Ladder 3's tiller in a parade", caption: "Ladder 3's tiller in the 100th anniversary parade, 1995" },
        { src: PFH + "published/2018-l3-tiller-steps.jpg?1546392465", alt: "The steps up to Ladder 3's tiller seat", caption: "The steps to the tiller seat, December 2018. Dayspring photo" },
        { src: PFH + "2025-february-16-washington-street-13-l3_orig.jpg", alt: "Ladder 3 at the Washington Street third alarm", caption: "Ladder 3 on Washington Street, February 2025. BTF photo" },
        { src: PFH + "2021-memorial-wall-at-riverside-2_orig.jpg", alt: "The memorial wall at Riverside", caption: "The memorial wall, 2021" },
        { src: PFH + "riverside-fh-2018_orig.jpg", alt: "The Riverside emblem", caption: "The Riverside emblem, 2018" }
      ],
      collect: ["Video: Ladder 3 on the road, from the tiller seat", "The company's memorable rescues, in their words", "Historical photos the members have kept", "A crew photo with the tiller"]
    },
    {
      id: "southside", short: "Southside", kicker: "Southside Firehouse", name: "Southside", address: "136 Getty Ave.",
      units: ["SQ6", "R2", "R1", "BN1", "EMS6"],
      lead: "Opened on January 27, 1964 with Paterson's first drill tower since the early 1900s, Southside is the home of Special Operations: Rescue 2, Squad 6, Rescue 1 (the Urban Search and Rescue truck) and Squad 6A, the high-water truck. Battalion 1 and EMS 6 work from here too.",
      facts: [["Opened", "January 27, 1964"], ["Rescue 2", "Full time since September 18, 2006"], ["Squad 6", "Engine 6, renamed in 2022"]],
      photo: PFH + "2026-may-8-southside-with-rescue-1-hollritt-photo-2_orig.jpg", photoAlt: "Rescue 1 at the Southside firehouse", photoCaption: "Rescue 1 at Southside, May 2026. Todd Hollritt photo",
      signature: {
        kind: "videos", kicker: "Special Operations", title: "Training for the hardest calls",
        text: "Rescue 2 and Squad 6 train for technical rescue, collapsed buildings, water and ice. A gallery of short videos from their drills.",
        todo: "Video and photos of the firefighters training, as the crews share them.",
        videos: [
          { poster: PFH + "2019-drill-of-r2-at-garrett-mtn-6_orig.jpg", caption: "Ice rescue: Rescue 2 at Barbour's Pond, Garret Mountain, January 2019" },
          { poster: PFH + "7806228_orig.jpg", caption: "Structural collapse: the USAR Metro Strike drill in Newark, 2016" },
          { poster: PFH + "training-tower-circa-1981-001_orig.jpg", caption: "The drill tower, now used by Special Operations (about 1981)" },
          { poster: PFH + "special-ops-truck-july-2020-at-southside_orig.jpg", caption: "The Special Operations truck, dedicated to Firefighter Louis Vega" },
          { poster: PFH + "2019-july-17-rescue-2-crew_orig.jpg", caption: "Rescue 2's crew, July 2019" },
          { poster: PFH + "michael-saggau-jr-photo-june-4-2022_orig.jpg", caption: "Squad 6, June 2022. Michael Saggau Jr. photo" }
        ]
      },
      topicsTitle: "Inside the house",
      topics: [
        { title: "The Special Operations Division", text: "Rescue 2, Squad 6 and Rescue 1 work together on technical rescues. Rescue 2 runs with a captain and five firefighters on every shift.", todo: "What Special Operations covers and how a firefighter joins it." },
        { title: "Urban Search and Rescue", text: "Rescue 1 has been the USAR truck since 2006, staffed by Rescue 2. It is kept in the Special Operations building at Southside.", todo: "What's on the USAR truck, photographed piece by piece." },
        { title: "Technical rescue and structural collapse", text: "Shoring, lifting and cutting to reach people trapped in collapsed buildings, trenches and wrecks.", todo: "Photos from collapse and rope drills." },
        { title: "Water rescue and floods", text: "Squad 6A, a Ferrara high-water truck, reaches people in flooded streets. Rescue 2 trains on ice, and the company at Southside made a flood rescue as far back as April 6, 1984." },
        { title: "Training and equipment", text: "The drill tower that opened with the house in 1964 is still in use. Rescue 2's Ferrara rescue went into service on July 17, 2019.", photo: PFH + "2019-april-30-arrival_orig.jpg", alt: "The new Rescue 2 truck arriving, April 30, 2019" }
      ],
      interview: { who: "A Rescue 2 firefighter", questions: ["What's the toughest rescue you've trained for?", "What does it take to make Rescue 2?", "How do Rescue 2 and Squad 6 split the work at a collapse?"] },
      timeline: [
        ["1963", "April 15: ground is broken on Getty Avenue."],
        ["1964", "January 27: Southside opens, with Engines 7 and 9 and a drill tower."],
        ["1985", "April 19: a new Saulsbury rescue truck goes into service."],
        ["2006", "September 18: Rescue 2 becomes a full-time company, and Rescue 1 becomes the USAR truck."],
        ["2019", "July 17: Rescue 2's new Ferrara goes into service."],
        ["2022", "Engine 6, a company since 1867, becomes Squad 6."],
        ["2026", "September 18: Rescue 2 turns 20."]
      ],
      photos: [
        { src: PFH + "2026-may-8-southside-with-rescue-truck-hollritt-photo-1_orig.jpg", alt: "The rescue trucks at the Southside firehouse", caption: "Southside, May 2026. Todd Hollritt photo" },
        { src: PFH + "published/2026-september-r2-anniversary.jpg?1790079786", alt: "Rescue 2 marking its 20th anniversary", caption: "Rescue 2 turns 20, September 18, 2026" },
        { src: PFH + "2025-august-tender-1-at-southside_orig.jpg", alt: "Tender 1 in the Southside garage", caption: "Tender 1, during the August 2025 water crisis" },
        { caption: "Firefighters training at the drill tower" }
      ],
      collect: ["Video and photos from Special Operations training", "The USAR truck's equipment, photographed", "The crews' own accounts of technical and water rescues", "A photo of each shift of Rescue 2"]
    }
  ],

  hero: {
    photo: "",
    title: "Seven firehouses. One city. Since 1815.",
    text: "The {company} protects about 150,000 people in just under nine square miles: one of the most crowded cities in America, built of frame houses, narrow streets and the old mills by the Great Falls.",
    primary: { label: "Become a firefighter", href: "#join" },
    secondary: { label: "Find your firehouse", href: "#stations" }
  },

  tasks: {
    title: "What do you need from us?",
    placeholder: "Try smoke alarm, inspection or exam",
    items: [
      { icon: "phone", title: "Emergency?", text: "Fire, smoke, a medical emergency or a dangerous condition: call 911 first.", action: "Call 911", href: "tel:911", words: "fire smoke ambulance ems gas leak emergency hurt" },
      { icon: "ladder", title: "Become a Paterson firefighter", text: "Paterson hires through the New Jersey Civil Service Commission.", action: "How hiring works", href: "#join", words: "job career hire hiring apply exam test civil service recruit salary" },
      { icon: "pin", title: "Find your firehouse", text: "Seven firehouses, from Hillcrest to Lakeview.", action: "See all seven", href: "#stations", words: "station firehouse engine ladder rescue company address neighborhood" },
      { icon: "alarm", title: "Smoke and CO alarms", text: "Where they go, when to test them and when to replace them.", action: "Fire safety at home", href: "#safety", words: "smoke detector carbon monoxide co battery alarm" },
      { icon: "report", title: "Inspections and the fire code", text: "The Fire Prevention Bureau at headquarters: inspections, the fire code and fire investigations.", action: "About the bureau", href: "#prevention", words: "inspection inspector permit code violation business certificate arson investigation" },
      { icon: "key", title: "Own a building with three or more apartments?", text: "It registers with the Bureau of Fire Prevention every year.", action: "What landlords need to know", href: "#prevention", words: "landlord multi family multiple dwelling apartment registration fee false alarm" },
      { icon: "clock", title: "The department's history", text: "From Passaic Engine Company No. 1 in 1815 to today.", action: "See the timeline", href: "#history", words: "history past old chiefs 1902 conflagration great fire volunteers museum" },
      { icon: "mail", title: "Honor the fallen", text: "The 37 names on the Memorial Monument at Fire Headquarters.", action: "We remember", href: "#remember", words: "memorial monument supreme sacrifice line of duty fallen service" }
    ]
  },

  /* The firehouses in service, from Paterson Fire History's firehouse pages (each lists its
     current occupants). Shown as a searchable list of cards. */
  stations: {
    title: "Seven firehouses",
    text: "Every neighborhood has one. Find yours.",
    placeholder: "Try Hillcrest or Rescue 2",
    items: [
      { number: "HQ", page: "hq", units: ["E7", "BN4", "RAC", "EMS7"], photo: PFH + "2023-photo-of-mcbride-fh-with-companies-1_orig.jpg", photoAlt: "Paterson apparatus lined up on the apron at Fire Headquarters, April 2023", name: "Fire Headquarters: Engine 7", address: "300 McBride Ave.", area: "Headquarters, opened 2015" },
      { number: "1", page: "madison", units: ["E1", "L1", "EMS1", "CAR9"], photo: PFH + "published/2025-e1-and-l1-bays-from-rear.jpg", photoAlt: "Engine 1 and Ladder 1 in their bays at Madison Avenue, 2025 (Jostany Acosta photo)", name: "Engine 1 and Ladder 1", address: "850 Madison Ave.", area: "Madison Avenue, Eastside" },
      { number: "2", page: "hillcrest", units: ["E2", "EMS2"], photo: PFH + "2020-july-at-quarters_orig.jpg", photoAlt: "Engine 2 at the Hillcrest firehouse, July 2020 (Vincent Marchese photo)", name: "Engine 2", address: "221 Union Ave.", area: "Hillcrest" },
      { number: "3", page: "lakeview", units: ["E3", "EMS3"], photo: PFH + "published/lakeview-fh-2017.jpg?1511103554", photoAlt: "The Lakeview firehouse, 2017", name: "Engine 3", address: "125 Trenton Ave.", area: "Lakeview" },
      { number: "4", page: "northside", units: ["E4", "L2", "BN3", "EMS4"], photo: PFH + "2020-november-1st-res-news-e4-l1_orig.jpg", photoAlt: "Engine 4 and Ladder 2 at the Northside firehouse, 2020", name: "Engine 4 and Ladder 2", address: "48 Temple St.", area: "Northside" },
      { number: "5", page: "riverside", units: ["E5", "L3", "BN2", "EMS5"], photo: PFH + "2021-feb_orig.jpg", photoAlt: "The Riverside firehouse on Lafayette Street, February 2021", name: "Engine 5 and Ladder 3", address: "236 Lafayette St.", area: "Riverside" },
      { number: "6", page: "southside", units: ["SQ6", "R2", "R1", "BN1", "EMS6"], photo: PFH + "2026-may-8-southside-with-rescue-1-hollritt-photo-2_orig.jpg", photoAlt: "Rescue 1 at the Southside firehouse, May 2026 (Todd Hollritt photo)", name: "Squad 6, Rescue 2 and Rescue 1", address: "136 Getty Ave.", area: "Southside" }
    ],
    officesTitle: "Headquarters and offices",
    offices: [
      ["Fire Headquarters", "300 McBride Ave.: the Chief, the tour commanders and Battalion 4"],
      ["Fire Prevention Bureau", "At headquarters: inspections, arson investigations, public education"],
      ["Office of Emergency Management", "At headquarters, with the emergency operations center"],
      ["EMS Headquarters", "850 Madison Ave. (Car 9), with the apparatus repair shop"],
      ["Central Dispatch", "111 Broadway; moving to a new communications center at 163\u2013177 Pennsylvania Ave."]
    ],
    foot: "Seven firehouses in four battalions, each tour led by a deputy chief tour commander."
  },

  year: {
    title: "The department, by the numbers",
    text: "What it takes to protect one of America's most crowded cities around the clock.",
    stats: [
      { n: 7, label: "firehouses in four battalions" },
      { n: 1461, label: "firefighters served from 1890 to 2024" },
      { n: 12, label: "chiefs of the paid department since 1890" },
      { n: 211, label: "years since the first company, in 1815" }
    ]
  },

  calls: {
    year: 2014,
    total: 45223,
    label: "calls for service in 2014, the latest published count",
    note: "Fires, rescues, medical emergencies and hazardous conditions, in a city of frame houses and old mills.",
    byType: [
      { label: "Medical emergencies", n: 21800 }, { label: "Fire alarms", n: 6100 }, { label: "Hazardous conditions", n: 3900 }, { label: "Car accidents", n: 2700 },
      { label: "Building fires", n: 1350 }, { label: "Vehicle and outside fires", n: 1300 }, { label: "Rescues", n: 900 }, { label: "Other", n: 7173 }
    ],
    recentTitle: "Recent big fires",
    recent: [
      { when: "Mar 1, 2026", type: "3rd alarm: two apartment buildings, 24 displaced", where: "Getty Ave. at Thomas St.", units: [] },
      { when: "Sep 10, 2025", type: "3rd alarm: two frame homes, 39 displaced", where: "Elm St.", units: ["E2", "E4", "SQ6", "E7", "L1", "L2", "R2"] },
      { when: "Aug 2025", type: "Water main break: tender task force", where: "Citywide", units: ["T1", "E8"] },
      { when: "Apr 13, 2025", type: "5th alarm: a former bank", where: "Market St.", units: ["E4", "E7", "E1", "SQ6", "L2", "L1", "R2"] },
      { when: "Feb 23, 2025", type: "5th alarm: frame buildings, 40 displaced", where: "Totowa Ave.", units: ["E4", "E2", "E7", "SQ6", "L2", "L3", "R2"] },
      { when: "Feb 16, 2025", type: "3rd alarm: commercial building", where: "Washington St.", units: ["E4", "E2", "E7", "SQ6", "L2", "L3", "R2"] }
    ],
    foot: "First-alarm companies, from Paterson Fire History's incident pages; streets only. On a live site this table shows the latest calls, fed from dispatch."
  },

  join: {
    title: "There's a coat with your name on it.",
    text: "Paterson hires its firefighters through the New Jersey Civil Service Commission. They work in engine, ladder, rescue and EMS companies out of seven firehouses.",
    coatLabel: "See it. Type your last name:",
    coatDefault: "Your name",
    cta: { label: "Ask a recruitment question", topic: "Becoming a firefighter" },
    apply: {
      button: "Tell us you're interested",
      title: "Tell us you're interested",
      text: "This lets the department's recruiters know you're coming. It is not an application: that goes through the Civil Service Commission.",
      interests: ["I have applied for the Civil Service firefighter exam", "I have a date for the written exam", "Not yet: tell me when the next exam opens"],
      submit: "Send it",
      done: "Demo only: nothing was sent. On a live site this goes straight to the department's recruiters."
    },
    perks: ["A full-time career", "Fire, rescue and EMS work", "A department with 211 years of history"],
    steps: [
      { title: "Apply for the exam", text: "File for the firefighter entrance exam with the New Jersey Civil Service Commission when it opens." },
      { title: "Tell Paterson you're interested", text: "Send the interest form on this page so the department's recruiters know you." },
      { title: "Watch your email", text: "The Commission emails test scheduling and results. Check its website for updates." },
      { title: "Train at the academy", text: "Candidates hired from the list train at the fire academy, then join a company on one of the four tours." }
    ],
    rolesTitle: "Where a Paterson career can go",
    roles: [
      { label: "Firefighter", color: "#A8141C", title: "Engine and ladder companies", text: "Fire suppression, rescue and medical calls, in one of seven firehouses." },
      { label: "Rescue", color: "#14161B", title: "Special operations", text: "Rescue 2, Squad 6, Urban Search and Rescue, hazardous materials and water rescue." },
      { label: "EMS", color: "#1D4E89", title: "Emergency medical services", text: "The department's own ambulances, run from its firehouses." },
      { label: "Officer", color: "#F4F4F0", title: "Fire officers", text: "Captain, Battalion Chief and Deputy Chief, by promotion." }
    ],
    faq: [
      { q: "How do I apply?", a: "Through the New Jersey Civil Service Commission. The form on this page tells the department you're interested, but it does not apply for you." },
      { q: "Where do I find out about the test?", a: "On the Civil Service Commission's site (nj.gov/csc). Test scheduling comes by email, and applicants are responsible for checking the Commission's website." },
      { q: "What does a Paterson firefighter do?", a: "Fights fires, makes rescues and answers medical emergencies in a city of about 150,000 people, from seven firehouses." },
      { q: "Are there special teams?", a: "Yes: Rescue 2, a full-time heavy rescue company; Squad 6, an engine company trained in technical rescue; Rescue 1, the Urban Search and Rescue truck; and Marine 5 for the Passaic River." },
      { q: "Who can answer my questions?", a: "Send a question with the form on this page, and the department's recruiters will answer." }
    ]
  },

  apparatus: {
    title: "The companies",
    text: "Seven engine companies (one of them Squad 6), three ladder companies, two rescue companies and the department's own ambulances.",
    fleet: "Also in the department: Squad 6A (the high-water truck), Marine 5 for the Passaic River, the Field-Com mobile command post, the canteen unit and numbered spare engines and ladders.",
    rigs: [
      { type: "engine", code: "E", plate: "E1", photo: PFH + "published/2025-e1-ferrara-pumper-at-scene.jpg", name: "Engine companies", tab: "Engines", kind: "Engines 1, 2, 3, 4, 5 and 7, and Squad 6", text: "Ferrara pumpers now lead the fleet: Engine 2 (2019), Engine 3 (2020, with foam), Squad 6 (2022), and Engines 1 and 4 (in service January 2024).", specs: [["Newest", "Engine 1: a 2023 Ferrara heavy-duty side-mount, 1,500 gallons a minute, 500-gallon tank, in service January 11, 2024"], ["Before them", "Five Pierce Arrow XT 1,500-gallon pumpers, December 2015"], ["The first motor engine", "Engine 10's Howe, at 17th Avenue in 1910"]] },
      { type: "tower", code: "L", plate: "L1", photo: PFH + "2026-october-15-l1-at-clifton-mutual-aid-1_orig.jpg", name: "Ladder companies", tab: "Ladders", kind: "Ladders 1, 2 and 3", text: "Ladder 1 at Madison Avenue, Ladder 2 at Northside and Ladder 3 at Riverside: search, ventilation, forcible entry and the aerials.", specs: [["Ladder 1", "Pierce Arrow XT 100-foot tower ladder, from the factory in December 2017"], ["Ladder 3", "A tiller: a second firefighter steers the back of the truck, so the long aerial can take Paterson's tight corners"], ["Truck 1 in 1890", "A Babcock truck carrying an 85-foot extension ladder"]] },
      { type: "rescue", code: "R", plate: "R2", photo: PFH + "published/2026-september-r2-anniversary.jpg?1790079786", name: "Rescue 2", tab: "Rescue", kind: "Heavy rescue, full time since 2006", text: "Rescue 2 opened on September 18, 2006 and turned 20 this September. Blue and black are its colors.", specs: [["Truck", "Ferrara rescue, in service July 17, 2019"], ["Crew", "A captain and five firefighters on every shift"], ["Works with", "Rescue 1 and Squad 6"]] },
      { type: "rescue", code: "EMS", plate: "EMS6", photo: PFH + "ems-6-at-southside_orig.jpg", name: "EMS", tab: "EMS", kind: "The department's own ambulances", text: "Nine EMS units run from the firehouses, with EMS Headquarters (Car 9) at Madison Avenue.", specs: [["Units", "Nine"], ["Level", "Basic life support"], ["Started", "The ambulance division, under Chief Harold Kane (1960 to 1984)"]] },
      { type: "tanker", code: "RAC", plate: "RAC", photo: PFH + "2026-october-15-mutual-aid-clifton-fire-rac-unit_orig.jpg", name: "Support units", tab: "Support", kind: "RAC Unit, Field-Com and Tender 1", text: "The RAC Unit handles rehab, accountability and communications at big fires, and fills air cylinders for Passaic County towns.", specs: [["Field-Com", "Mobile command post with a telescoping thermal camera"], ["Tender 1", "Formed in the August 2025 water crisis, with a loaned 3,000-gallon tender"], ["Fire Prevention", "A 2024 Ford F-150 inspection truck, paid for with fire-code penalties"]] }
    ]
  },

  /* From Paterson Fire History's Special Operations and Southside pages. */
  special: {
    title: "Special operations",
    text: "Rescue, hazardous materials and water rescue, run mostly from the Southside firehouse on Getty Avenue.",
    facts: [
      ["Rescue 2", "Full-time heavy rescue since September 18, 2006. In September 2025 Firefighter Ashley Sanchez became the first woman on the rescue unit."],
      ["Rescue 1", "The Urban Search and Rescue truck since 2006, with the Metro USAR Strike Team of North Jersey departments. Paterson's first rescue company began on December 1, 1954."],
      ["Squad 6", "Engine 6, a company since 1867, became Squad 6 in May 2022: an engine company cross-trained in technical rescue. It also runs Squad 6A, the high-water truck."],
      ["Marine 5", "Water rescue on the Passaic River, from headquarters."]
    ],
    cta: { label: "Ask about special operations", topic: "General question" },
    photos: [
      { src: PFH + "2026-august-14-r1-at-passaic-county-fair-hollritt-photo_orig.jpg", alt: "Rescue 1 standing by at the Passaic County Fair on Garret Mountain", caption: "Rescue 1 at the county fair, August 2026. Todd Hollritt photo" },
      { src: PFH + "squad-6-bombaro-june-4-photo-1_orig.jpg", alt: "Squad 6's Ferrara pumper at headquarters", caption: "Squad 6, June 2022. Ron Bombaro photo" },
      { src: PFH + "2026-january-ice-storm-prep-1_orig.jpg", alt: "Paterson firefighters preparing for the January 2026 winter storm", caption: "Ready for the storm, January 24, 2026" }
    ]
  },

  ems: {
    title: "Emergency medical services",
    text: "Paterson's ambulances belong to the fire department: nine EMS units, run from the firehouses.",
    facts: [
      ["EMS Headquarters", "Car 9, at the Madison Avenue firehouse, 850 Madison Ave."],
      ["Ambulances", "EMS 1 and EMS 9 at Madison Avenue, EMS 2 at Hillcrest, EMS 3 at Lakeview, EMS 5 at Riverside, EMS 6 at Southside and EMS 7 at headquarters"],
      ["Since", "The ambulance division began under Chief Harold Kane, 1960 to 1984"]
    ],
    cta: { label: "Ask about EMS", topic: "General question" }
  },

  /* Chief Alejandro Alicea's own page, from Paterson Fire History's list of chiefs (his career, his
     swearing-in and its captioned photos, read December 1, 2026) and the Paterson Firefighters
     Association's story of his swearing-in (patersonfmba.org, November 2023). */
  chiefPage: {
    profile: true,
    id: "chief",
    kicker: "Chief",
    name: "Alejandro \u201cAlex\u201d Alicea",
    title: "Paterson's 12th Chief, sworn in November 29, 2023",
    lead: "Born and educated in Paterson, he joined the department as a civilian EMT in 1995 and rose through every rank to lead it: the first Hispanic Chief in the history of the paid Paterson Fire Department.",
    portrait: PFH + "alicea-alejandro-2024-oficial-photo_orig.jpg",
    portraitAlt: "Chief Alejandro Alicea, official photo, 2024",
    badges: ["First Hispanic Chief", "Born and educated in Paterson", "Military veteran", "With the department since 1995"],
    note: "The Paterson Firefighters Association calls him \u201ca charismatic leader\u201d: humble and quick with a laugh day to day, focused and determined when the work has to get done.",
    placeholder: "The chief's own message to the city goes here, in his words.",
    ladderTitle: "From the ambulance to the chief's office",
    ladder: [
      { year: "1995", title: "EMT", text: "June 22: a civilian EMT on the department's ambulances" },
      { year: "2001", title: "Firefighter", text: "September 10, the day before 9/11. Engine 6, Rescues 1 and 2, Engine 7" },
      { year: "2007", title: "Captain", text: "December 6. Engines 3 and 4" },
      { year: "2018", title: "Battalion Chief", text: "June 21" },
      { year: "2020", title: "Deputy Chief", text: "July 2. Training Chief, then Chief of Operations" },
      { year: "2023", title: "Assistant Chief", text: "March 28, the department's 26th. Acting Chief from August 1" },
      { year: "2023", title: "Chief", text: "Sworn in November 29 at headquarters" }
    ],
    galleries: [
      { title: "Sworn in at headquarters, November 29, 2023", photos: [
        { src: PFH + "oath-of-office_orig.jpg", caption: "Taking the oath with his family" },
        { src: PFH + "mayor-presentuing-chief-shield_orig.jpg", caption: "Mayor Sayegh presents the Chief Engineer's helmet shield" },
        { src: PFH + "acceptance-speech_orig.jpg", caption: "The acceptance speech" },
        { src: PFH + "honor-guard-at-alicea-ceremony-2_orig.jpg", caption: "The Honor Guard, led by retired Captain Scott Parkin" },
        { src: PFH + "chief-alicea-and-ffs_orig.jpg", caption: "With the firefighters of Tour 1 at Northside, his last command as a captain" },
        { src: PFH + "crowd-ay-ceremony_orig.jpg", caption: "An overflow crowd" }
      ] },
      { title: "Through the ranks", photos: [
        { src: PFH + "published/2005-bb-as-ff.jpg?1700928875", caption: "Firefighter, Tour 2: the 2005 ball book" },
        { src: PFH + "alicea-lopez-alejandro-or-alex_orig.jpg", caption: "Captain of Engine 3: the 2011 ball book" }
      ] }
    ],
    credit: "His career: Paterson Fire History and the Paterson Firefighters Association. Photos and captions: Paterson Fire History (patersonfirehistory.com)."
  },

  /* Mayor Andr\u00e9 Sayegh's page, from the city's page for the mayor (patersonnj.gov) and news reports of the
     2018, 2022 and 2026 elections. The portrait (images/people/mayor-sayegh.jpg) is the photo of him the owner sent. */
  mayor: {
    profile: true,
    id: "mayor",
    kicker: "Mayor of Paterson",
    name: "Andr\u00e9 Sayegh",
    title: "Mayor since July 1, 2018, elected to a third term on May 12, 2026",
    lead: "Born and raised in Paterson, he served on the Board of Education and the City Council before becoming mayor, and is the first Paterson mayor to win three four-year terms in a row.",
    portrait: "images/people/mayor-sayegh.jpg",
    portraitAlt: "Mayor Andr\u00e9 Sayegh",
    badges: ["Paterson's first Arab-American mayor", "Born and raised in Paterson", "Third term, 2026", "City Council, 2008 to 2018"],
    placeholder: "A word from the mayor about the fire department goes here.",
    ladderTitle: "In public service",
    ladder: [
      { year: "Before 2008", title: "Board of Education", text: "Also chief of staff to State Senator John A. Girgenti and a field representative for Congressman Bill Pascrell" },
      { year: "2008", title: "City Council", text: "Ten years on the council" },
      { year: "2018", title: "Mayor", text: "Took office July 1" },
      { year: "2022", title: "Second term" },
      { year: "2026", title: "Third term", text: "Won May 12" }
    ],
    facts: [
      ["Education", "A bachelor's degree in history from Seton Hall University, with highest honors, and a master's in public policy and administration from Columbia University"],
      ["Also", "An adjunct professor at Passaic County Community College"],
      ["His priorities", "Stable property taxes, public safety, economic development, and the Paterson Great Falls National Historical Park"],
      ["At home", "Lives in Paterson with his wife, Farhanna, and their three children"]
    ],
    photos: [
      { src: PFH + "published/sanchez-ashley-with-mayor-sayegh-2025.jpg?1761826515", alt: "Mayor Sayegh with Firefighter Ashley Sanchez", caption: "With Firefighter Ashley Sanchez, the first woman on the department's rescue unit, September 2025" }
    ],
    credit: "From the City of Paterson's page for the mayor and news reports of his elections."
  },

  /* The two cards on the home page that lead to those pages. */
  leaders: {
    title: "Leadership",
    items: [
      { ref: "chiefPage", line: "From the ambulance in 1995 to the chief's office.", link: "Meet the chief" },
      { ref: "mayor", line: "Mayor since 2018, now in his third term.", link: "Meet the mayor" }
    ]
  },

  officers: {
    title: "Who leads the department",
    text: "Chief Alicea, the deputy chiefs who run each part of the department, and the four who command the tours.",
    portraits: "initials",
    chart: {
      chief: { rank: "Chief", name: "Alejandro Alicea", photo: PFH + "alicea-alejandro-2024-oficial-photo_orig.jpg", href: "#chief" },
      left: [
        { rank: "Deputy Chief", name: "Jason Macones", role: "Executive Officer", photo: "images/people/jason-macones.jpg" },
        { rank: "Deputy Chief", name: "Jose Molina", role: "Communications", photo: "images/people/jose-molina.jpg" },
        { rank: "Deputy Chief", name: "Jose Castro", role: "Training and EMS", photo: "images/people/jose-castro.jpg" },
        { rank: "Deputy Chief", name: "Ryan Shouldis", role: "Fire Bureau", photo: "images/people/ryan-shouldis.jpg" },
        { rank: "Deputy Chief", name: "Santino Falcone", role: "Fleet and Facilities", photo: "images/people/santino-falcone.jpg" }
      ],
      right: [
        { rank: "Deputy Chief", name: "Michael Hall", role: "Tour 1", photo: "images/people/michael-hall.jpg" },
        { rank: "Deputy Chief", name: "William Bucher", role: "Tour 2", photo: "images/people/william-bucher.jpg" },
        { rank: "Deputy Chief", name: "AJ Woods", role: "Tour 3", photo: "images/people/aj-woods.jpg" },
        { rank: "Deputy Chief", name: "Michael Cleenput", role: "Tour 4", photo: "images/people/michael-cleenput.jpg" }
      ]
    },
    chief: {
      rank: "Chief", name: "Alejandro Alicea",
      portrait: "", uniform: "",
      placeholder: "The chief's message to the city goes here, in his own words.",
      facts: [["Chief", "Since November 29, 2023, the 12th of the career department"], ["A first", "The department's first chief of Hispanic descent"], ["Before that", "Assistant Chief from March 28, 2023; Acting Chief from August 2023"], ["With the department", "Since 1995"], ["From", "Born and educated in Paterson"]]
    },
    line: [
      { rank: "Deputy Chief", name: "Michael Hall", photo: "images/people/michael-hall.jpg", note: "Sworn in January 16, 2024, Paterson's first African-American deputy chief; a Paterson firefighter since 2001" },
      { rank: "Deputy Chief", name: "Michael Cleenput", photo: "images/people/michael-cleenput.jpg", note: "Spoke for the department at the five-alarm chemical factory fire, April 2026" },
      { rank: "Deputy Chief", name: "Jose Molina", photo: "images/people/jose-molina.jpg", note: "At the Market Street fifth alarm, April 2025" },
      { rank: "Deputy Chief", name: "Jason Macones", photo: "images/people/jason-macones.jpg", note: "Captain of Engine 4 at Northside until 2019" },
      { rank: "Deputy Chief", name: "AJ Woods", photo: "images/people/aj-woods.jpg", note: "At the Blue Mass with the chief, May 2024" },
      { rank: "Public Safety Director", name: "Jerry Speziale", photo: "images/people/jerry-speziale.jpg", note: "The city's Public Safety Director" }
    ],
    captains: [],
    admin: []
  },

  /* The Memorial Monument at Fire Headquarters. */
  tribute: {
    id: "remember",
    photo: PFH + "monument-with-prince-added_orig.jpg",
    alt: "The Paterson firefighters' Memorial Monument outside Fire Headquarters, with flags",
    title: "We remember.",
    text: "The Memorial Monument was dedicated at Post Office Plaza on March 12, 1941, three years to the day after five firefighters died at the Quackenbush warehouse. It moved to the Hillcrest firehouse in 1982 and to Fire Headquarters in 2016, where the department holds its memorial service every spring.",
    caption: "After Captain Cornelius Prince's name was added, June 5, 2022. Vincent Zito photo"
  },

  /* Every name on the monument, from Paterson Fire History's Supreme Sacrifice page. */
  roll: {
    title: "The Supreme Sacrifice",
    text: "Thirty-seven Paterson firefighters have died in the line of duty. Volunteers and call men were added to the monument as research found them.",
    groups: [
      { title: "The volunteers, 1865 to 1884", names: ["Firefighter Patrick Brophy, Washington Engine 3, 1865", "Firefighter James Johnson, Protection Engine 5, 1866", "Firefighter John Powers, Jackson Engine 4, 1876", "Firefighter Robert Gedney, Cataract Hose 2, 1884"] },
      { title: "1891 to 1934", names: ["Firefighter James H. Moser, Engine 1, 1891", "Firefighter Richard Duffy, Truck 1, 1891", "Firefighter Christopher Murphy, Truck 3, 1893", "Firefighter John C. Lair, Engine 2, 1901", "Firefighter Harry Kelley, Engine 7, 1904", "Firefighter Daniel Leonard, Truck 3, 1906", "Captain William Cook, Chemical Engine 1, 1908", "Captain Cornelius Prince, Engine 12, 1923", "Captain Josiah Barton, Engine 8, 1928", "Firefighter Edward Tribe, Engine 4, 1928", "Engineer Marinus Baker, Engine 1, 1928", "Firefighter David Johnstone, Engine 8, 1931", "Firefighter John P. O'Neill, Engine 9, 1934", "Firefighter Allen Saal, Truck 3, 1934"] },
      { title: "The Quackenbush warehouse, March 12, 1938", names: ["Deputy Chief James Sweeney", "Captain John Devenport, Engine 5", "Firefighter William Lynch, Engine 5", "Firefighter Matthew O'Neill, Engine 5", "Firefighter Louis Rodesky, Engine 5"] },
      { title: "1938 to 2012", names: ["Firefighter Edward J. Moore, Engine 7, 1938", "Firefighter Charles A. McBennett, Engine 1, 1941", "Firefighter Leo A. Walsh, Truck 3, 1941", "Firefighter William Conklin, Engine 4, 1942", "Firefighter August Schneider, Engine 4, 1942", "Chief's Aide Walter Pitkethly, 2nd Battalion, 1950", "Chief's Aide Joseph F. Dow, 1951", "Captain Lester Reiche, Engine 3, 1961", "Captain Frank Mancinelli, Truck 3, 1973", "Captain Fred Armona, Engine 11, 1975", "Firefighter Thomas J. Calamita, Engine 2, 1978", "Firefighter John Nicosia, Engine 4, 1991", "Firefighter Walter Bitner, Engine 5, 1998", "Firefighter Scott Rogow, Rescue 2, 2012"] }
    ],
    foot: "Names, companies and years as Paterson Fire History gives them."
  },

  safety: {
    title: "Most fires are preventable.",
    seasonal: { label: "Heating season", text: "Keep anything that can burn at least three feet from space heaters and other heat sources, and plug heaters straight into the wall. Never run a generator, grill or other fuel-burning device indoors." },
    items: [
      { icon: "alarm", title: "Smoke alarms", text: "On every level, inside every bedroom and outside sleeping areas. Test them monthly, replace them every 10 years, and never disable one." },
      { icon: "co", title: "Carbon monoxide", text: "CO alarms on every level and outside sleeping areas. If one sounds, get to fresh air and call 911." },
      { icon: "door", title: "Two ways out", text: "Know two exits from every room and a meeting place outside. Practice twice a year, at different times of day." },
      { icon: "burn", title: "In the kitchen", text: "Stay in the kitchen when you fry, grill or broil, and keep anything that burns away from the stove. No smoking in bed." },
      { icon: "hydrant", title: "Fire extinguishers", text: "Only for a small, contained fire, once everyone is out and 911 has been called: Pull, Aim, Squeeze, Sweep." },
      { icon: "check", title: "After a fire", text: "Get injuries treated, and check with the fire department before you go back inside." }
    ],
    cta: { label: "Ask a fire safety question", topic: "Fire safety question" }
  },

  /* From Paterson Fire History's headquarters page and the city code (Chapter on fire prevention). */
  prevention: {
    title: "Prevention and investigation",
    text: "Behind the fire companies are the people who keep fires from starting and find out why they did, all at Fire Headquarters on McBride Avenue.",
    facts: [
      ["Fire Prevention Bureau", "The Fire Official and the inspectors, arson investigations and public education."],
      ["Buildings with three or more apartments", "Owners register with the Bureau of Fire Prevention and pay a yearly fee set by city ordinance."],
      ["False alarms", "The first three false fire alarms at a property in a calendar year bring a warning. From the fourth, there is a fee."],
      ["Office of Emergency Management", "Also at headquarters, with the city's emergency operations center."]
    ],
    cta: { label: "Ask about the fire code", topic: "Fire code or inspections" }
  },

  community: {
    title: "The department's family",
    navLabel: "The department's family",
    text: "Two centuries of Paterson firefighters, and the people who keep their story.",
    facts: [
      ["Paterson Fire History", "Retired members and friends keep the record of every company, firehouse, chief and big fire since 1815, at patersonfirehistory.com."],
      ["Paterson Fire Association", "The firefighters' association (the FMBA until 1993), whose annual ball books go back to 1909."],
      ["Bronze Heat", "The local chapter of Black firefighters, started by Henry Harris, the department's first Black firefighter."],
      ["The Honor Guard", "Leads the procession at the annual memorial service."]
    ],
    cta: { label: "Share a photo or a story", topic: "Paterson fire history" }
  },

  /* Sponsors. A PROPOSAL with invented businesses: a city department's sponsorships need the
     approval of the city's attorneys before anything like this goes live. */
  partners: {
    title: "Local businesses could back Paterson's firefighters.",
    text: "Partners could sponsor fire-safety outreach and recruiting, and see exactly what they got for it.",
    disclosure: "A proposal: these businesses are invented, and no partner program is in place. A city department's sponsorships need the approval of the city's attorneys first. A listing here would not be an endorsement by the {company}.",
    rotateSeconds: 7,
    utm: { source: "patersonfire", medium: "partner" },
    tiers: [
      { name: "Engine partner", price: "$2,500 a year", items: ["Banner on the home page, shared among three partners", "Logo on the partner wall", "Named on a fire-safety campaign", "A thank-you post every quarter"] },
      { name: "Truck partner", price: "$1,000 a year", items: ["Logo on the partner wall", "Named on a fire-safety campaign", "One thank-you post"] },
      { name: "Hose partner", price: "$350 a year", items: ["Name on the partner wall"] }
    ],
    cta: { label: "Ask about partnering", topic: "Community partnership" },
    report: {
      button: "See a sample partner report", kicker: "Partner report", month: "November 2026",
      note: "Invented businesses and invented figures, to show what each partner would receive.",
      views: { Engine: 7000, Truck: 3000, Hose: 1500 }, events: "2",
      allTitle: "Every partner this month",
      foot: "Each partner gets its own report by email on the first of the month."
    },
    top: [
      { id: "example-hardware", active: true, name: "Example Hardware", mark: ["Example", "Hardware"], headline: "A free smoke alarm check for every customer this month", sub: "Proud partner of Paterson fire safety.", cta: "See the partner program", url: "#partners", theme: { from: "#14161B", to: "#3A3D42", accent: "#FFD21F" } },
      { id: "example-bank", active: true, name: "Example Bank", mark: ["Example", "Bank"], headline: "Backing the next class of Paterson firefighters", sub: "Proud partner of Paterson fire safety.", cta: "See the partner program", url: "#partners", theme: { from: "#10233F", to: "#1F4E8C", accent: "#FFFFFF" } },
      { id: "example-market", active: true, name: "Example Market", mark: ["Example", "Market"], headline: "Fire Prevention Week starts at our checkout", sub: "Proud partner of Paterson fire safety.", cta: "See the partner program", url: "#partners", theme: { from: "#12372A", to: "#1F6B4C", accent: "#F2C14E" } }
    ],
    wallTitle: "What the partner wall would look like",
    wall: [
      { name: "Example Hardware", tier: "Engine" }, { name: "Example Bank", tier: "Engine" }, { name: "Example Market", tier: "Engine" },
      { name: "Example Insurance", tier: "Truck" }, { name: "Example Auto Body", tier: "Truck" }, { name: "Example Bakery", tier: "Truck" },
      { name: "Example Pizza", tier: "Hose" }, { name: "Example Dental", tier: "Hose" }, { name: "Example Heating & Air", tier: "Hose" }
    ]
  },

  /* All load from Paterson Fire History; each photographer is credited in the caption. */
  gallery: {
    title: "Paterson firefighters",
    items: [
      { src: PFH + "published/2025-e1-ferrara-pumper-at-scene.jpg", alt: "Engine 1's Ferrara pumper at a fire scene, 2025", caption: "Engine 1 at work, 2025. Ron Bombaro photo" },
      { src: PFH + "2025-february-16-washington-street-13-l3_orig.jpg", alt: "Ladder 3 at the Washington Street third alarm, February 2025", caption: "Ladder 3, Washington Street, February 2025. BTF photo" },
      { src: PFH + "published/2026-september-r2-anniversary.jpg?1790079786", alt: "Rescue 2 marking its 20th anniversary, September 2026", caption: "Rescue 2 turns 20, September 18, 2026" },
      { src: PFH + "engine-7-hollritt-photo-2_orig.jpg", alt: "Engine 7 standing by at Garret Mountain during the Passaic County Fair", caption: "Engine 7 at Garret Mountain, August 2026. Todd Hollritt photo" },
      { src: PFH + "2024-february-1-broadway-e1-ferrara_orig.jpg", alt: "Engine 1's new Ferrara at its first second alarm, on Broadway", caption: "Engine 1's first second alarm, February 1, 2024. BTF photo" },
      { src: PFH + "2026-may-8-southside-with-rescue-truck-hollritt-photo-1_orig.jpg", alt: "The rescue trucks at the Southside firehouse", caption: "Southside, May 2026. Todd Hollritt photo" },
      { src: PFH + "published/sanchez-ashley-with-mayor-sayegh-2025.jpg?1761826515", alt: "Firefighter Ashley Sanchez with Mayor Andre Sayegh", caption: "Firefighter Ashley Sanchez, the first woman on the rescue unit, with Mayor Sayegh, 2025" },
      { src: PFH + "2025-august-tender-1-at-southside_orig.jpg", alt: "Tender 1 in the Southside garage, August 2025", caption: "Tender 1, during the August 2025 water crisis" },
      { src: PFH + "2026-october-15-clifton-l1-at-mutual-aid-2_orig.jpg", alt: "Ladder 1 on mutual aid at a third alarm in Clifton", caption: "Ladder 1 in Clifton, October 15, 2026. Todd Hollritt photo" },
      { src: PFH + "2024-memorial-service-btf-photo-2_orig.jpg", alt: "The Honor Guard leading the procession at the 2024 memorial service", caption: "The Honor Guard at the memorial service, 2024. BTF photo" },
      { src: PFH + "2021-july-15-e9-at-monument_orig.jpg", alt: "The restored 1930 Engine 9 Ahrens-Fox beside the department's newest pumpers at the monument", caption: "The restored 1930 Engine 9 with the new Ferraras, July 2021. Vincent T. Marchese photo" },
      { src: PFH + "fh-view-2_orig.jpg", alt: "Ladders 1 and 2 raised with an American flag at headquarters", caption: "Ladders 1 and 2 with the flag at headquarters" },
      { src: PFH + "editor/2024-april-1st-res-news-e-4-at-falls.jpg?1711904208", alt: "Engine 4 at the Great Falls of the Passaic", caption: "Engine 4 at the Great Falls, April 2024 (1st Responder News)" },
      { src: PFH + "2026-jan-13-grand-st-hollritt-photo-e4_orig.jpg", alt: "Engine 4 at a fire at Grand and Morris Streets, January 2026", caption: "Engine 4 on Grand Street, January 13, 2026. Todd Hollritt photo" },
      { src: PFH + "2024-december-31-l2-at-historic-district_orig.jpg", alt: "Ladder 2 at the Mill Street fire in the Historic District", caption: "Ladder 2 in the Historic District, December 31, 2024" },
      { src: PFH + "2022-august-30-van-houten-st-roof-evacuation_orig.jpg", alt: "Ladder 2 bringing a patient down from a roof on Van Houten Street", caption: "Ladder 2 brings a patient down from a roof, August 2022. Ron Bombaro photo" },
      { src: PFH + "published/2025-july-e2-on-w-broadway.jpg?1753888233", alt: "Engine 2 at a building collapse on West Broadway", caption: "Engine 2 at a building collapse on West Broadway, July 2025. Ron Bombaro photo" },
      { src: PFH + "2026-october-15-clifton-mutual-aid-1_orig.jpg", alt: "Engine 3 on mutual aid at a third alarm in Clifton", caption: "Engine 3 in Clifton, October 15, 2026. Todd Hollritt photo" },
      { src: PFH + "2025-august-west-milford-water-tanker-mutual-aide-during-water-pressure-crisis-northside-fh_orig.jpg", alt: "A West Milford water tanker at the Northside firehouse during the August 2025 water crisis", caption: "West Milford's tanker at Northside in the August 2025 water crisis" },
      { src: PFH + "2020-november-1st-res-news-e4-l1_orig.jpg", alt: "Engine 4 and Ladder 2 at the Northside firehouse", caption: "Engine 4 and Ladder 2 at Northside, 2020" }
    ]
  },

  /* From Paterson Fire History: the overview, the volunteer history, the events pages, the Great
     Fire of 1902 page and the list of paid chiefs. */
  history: {
    title: "Since 1815",
    items: [
      { year: "1815", title: "Passaic Engine Company No. 1", text: "Paterson's first fire company is organized on July 4, named for the river that powered the city's mills." },
      { year: "1820s", title: "The volunteers", text: "Neptune Engine 2 (1820), Washington Engine 3 and Phoenix Engine 4 (1828), Protection Engine 5 (1832), Eagle Hook and Ladder 1 (1839). At their peak, nine engine, three truck and three hose companies." },
      { year: "1865", title: "The first Supreme Sacrifice", text: "Firefighter Patrick Brophy of Washington Engine 3 dies on November 12 at the Allen, Reynolds & Company tobacco factory on Van Houten Street." },
      { year: "1890", title: "Paid men", text: "On March 20 the volunteers give way to a call system: four permanent men in each of nine engine and three hook and ladder companies. 77 Highland Street becomes the first firehouse built for the paid department." },
      { year: "1895", title: "Fully paid", text: "Paterson's fire department becomes fully paid." },
      { year: "1902", title: "The Great Fire", text: "Just before midnight on February 8, fire breaks out in the trolley barns on Broadway. Driven by 50 mph winds it burns for 13 hours and destroys 459 buildings across 26 blocks, City Hall, five churches and the library among them. Help comes from Passaic, Newark, Jersey City and New York." },
      { year: "1910", title: "The first motor engine", text: "Engine 10 opens at 198 17th Avenue on October 25 with a Howe motor fire engine. By 1920 the horses are gone." },
      { year: "1912", title: "Chief Thomas Coyle", text: "The youngest chief in the department's history becomes its longest-serving: 34 years." },
      { year: "1938", title: "The Quackenbush warehouse", text: "On March 12 a wall collapses at a four-alarm fire on Prospect Street and kills five firefighters, Deputy Chief James Sweeney among them." },
      { year: "1941", title: "The Memorial Monument", text: "Dedicated at Post Office Plaza on March 12, three years after Quackenbush." },
      { year: "1960s", title: "New firehouses", text: "Chief Harold Kane opens Lakeview and Riverside (1962), Southside (1964) and Hillcrest (1971), brings in snorkels and telesquirts, and starts the Squad and the ambulance division." },
      { year: "1984", title: "The Alexander Hamilton Hotel", text: "On October 18, more than 100 people are rescued by aerial and portable ladders at a three-alarm hotel fire." },
      { year: "2006", title: "Rescue 2", text: "A full-time heavy rescue company opens on September 18." },
      { year: "2015", title: "200 years, and a new headquarters", text: "The department marks its bicentennial, and the $8.6 million headquarters at 300 McBride Avenue opens on April 20." },
      { year: "2022", title: "Squad 6", text: "Engine 6, a company since 1867, becomes Squad 6, cross-trained in technical rescue." },
      { year: "2023", title: "Chief Alejandro Alicea", text: "Sworn in on November 29, Paterson's first Hispanic American fire chief. In January 2024 Michael Hall becomes its first African-American deputy chief." },
      { year: "2025", title: "The water crisis", text: "During August's water crisis the department forms a tender task force with mutual aid tankers and puts Engine 8 back in service." }
    ],
    photos: [
      { src: PFH + "1902-city-hall-colorized.jpg", alt: "City Hall burning in the Great Fire of 1902, colorized", caption: "City Hall in the Great Fire of 1902. Colorized by Richard Walter" },
      { src: PFH + "chief-john-stagg-1909-ball-book-colorized_orig.jpg", alt: "Chief John Stagg, colorized portrait", caption: "Chief John Stagg, 1891 to 1912, president of the International Association of Fire Chiefs" },
      { src: PFH + "2497498.jpg", alt: "Engine 1's 1930 Ahrens-Fox pumper", caption: "Engine 1's 1930 Ahrens-Fox" },
      { src: PFH + "5720442.jpg", alt: "Engine 5 at the Franklin Finishing fire, 1963", caption: "Engine 5 at Franklin Finishing, 1963: Captain Charles S. Walker, Henry Harris and Thomas Alala" },
      { src: PFH + "neptune-2-gooseneck.jpg", alt: "Neptune Engine 2's gooseneck hand engine", caption: "Neptune Engine 2's gooseneck, from the volunteer years" },
      { src: PFH + "apparatus.jpg", alt: "Liberty Engine 7's Amoskeag steam fire engine", caption: "Liberty Engine 7's Amoskeag steamer" },
      { src: PFH + "1622961.jpg", alt: "The 1953 general alarm at a wire factory on 21st Avenue", caption: "General alarm at the 21st Avenue wire factory, 1953, with Engine 1's Captain Joseph Dayspring" },
      { src: PFH + "7161314.jpg", alt: "The cover of the 1970 FMBA ball book, showing a rescue", caption: "The 1970 ball book: Chief's Aide Tom Watterson making a rescue" }
    ],
    chiefsTitle: "Chiefs of the paid department",
    chiefs: [
      ["David I. Turnbull", "1890, the last volunteer chief"], ["John Stagg", "1891 to 1912"], ["Thomas L. Coyle", "1912 to 1946"],
      ["James J. Troy", "1946 to 1951"], ["G. Hobart Strathearn", "1952 to 1959"], ["Harold J. Kane", "1960 to 1984"],
      ["William J. Comer", "1985 to 1990"], ["John A. Mauro", "1990 to 1996"], ["James Pasquariello", "1998 to 2004"],
      ["Michael Postorino", "2005 to 2017"], ["Brian J. McDermott", "2018 to 2023"], ["Alejandro Alicea", "Since 2023"]
    ]
  },

  contactForm: {
    title: "Reach the department.",
    stationLabel: "Headquarters",
    topics: ["General question", "Becoming a firefighter", "Fire safety question", "Fire code or inspections", "Paterson fire history", "Community partnership"]
  },

  footer: {
    builtBy: "",
    status: "",
    followTitle: "Elsewhere",
    sample: "Website concept prepared for the Paterson Fire Department. This is not the department's official website. The firehouses, companies, chiefs, history and the names on the monument come from Paterson Fire History (patersonfirehistory.com), which is kept by retired members and friends of the department; the chief and deputy chiefs from news reports. Every photo loads from Paterson Fire History and belongs to the photographer credited. Anything tagged Sample is a placeholder."
  }
};
