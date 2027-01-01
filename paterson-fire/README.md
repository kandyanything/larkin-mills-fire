# Paterson Fire Department, website concept

A pitch for the Paterson Fire Department (Paterson, NJ), a career city department, in two designs
with the same content. Neither is the department's site: every page says so, search engines are
kept out, and no form sends anything.

- **Design 2, the firehouse** (this folder): the owner's rendering of Fire Headquarters
  (`images/firehouse-front-paterson.jpg`, 1672 x 941), with the words beside it. Its seven bay
  doors open Firehouses, Companies, People, History, Remember, Safety and Join, each a short page.
- **Design 1, one long page** (`design-1/`): dark navy and gold with drifting sparks, the same
  rendering beside the headline, and everything on one scrolling page.

Each design is self-contained, with its own `data/site.js`. A change to the content goes in both.

## The chief's and the mayor's pages

- **Chief Alejandro "Alex" Alicea** (`chiefPage` in the data, id `chief`): a dark page of his own, from
  his entry on Paterson Fire History's list of chiefs (career dates and companies, the swearing-in at
  headquarters) and the Paterson Firefighters Association's story of his swearing-in (November 2023): the
  12th chief and the first Hispanic Chief of Department of the paid department, born and educated in
  Paterson, a military veteran, his career from civilian EMT in 1995 to chief. The portrait is his "2024
  Official Photo"; six photos of the swearing-in and four from his career, all with Paterson Fire
  History's own captions, load from that site (not seen here). His own message to the city is a
  placeholder.
- **Mayor André Sayegh** (`mayor`, id `mayor`): from the city's page for the mayor and news reports of
  his elections (mayor since July 1, 2018; third term won May 12, 2026, the first Paterson mayor to win
  three in a row; the city's first Arab-American mayor). His portrait (`images/people/mayor-sayegh.jpg`) is
  the photo of him the owner sent. One photo: with Firefighter Ashley Sanchez, 2025.
- Design 2: two cards on the home page (`leaders`) lead to them; both are behind the People door, the
  chief first. Design 1: the chief's page follows the "What do you need" finder, the mayor's follows the
  deputies, and "Chief" is in the menu. The deputies' section no longer repeats the chief.
- Code (both designs): any data block with `profile: true` becomes such a page (`profile()` in
  `js/site.js`); `leaders()` draws the cards.

## Leadership chart

The leadership section is a chart (`officers.chart` in the data): Chief Alicea on top; below him in one row,
five deputy chiefs on the left (Macones, Executive Officer; Molina, Communications; Castro, Training and EMS;
Shouldis, Fire Bureau; Falcone, Fleet and Facilities), a gap under the chief, and the four tour commanders on
the right (Hall, Tour 1; Bucher, Tour 2; Woods, Tour 3; Cleenput, Tour 4), as the owner laid it out. Photos
are the owner's, in `images/people/`; On a narrower
screen the boxes wrap under the chief without the lines. (`officers.line` is kept but not shown while a
chart is set.)

## Firehouse pages (design 2, version 2)

Each of the seven firehouses has its own page, behind the Firehouses door: its card on the Firehouses
page opens it (`#house-hq`, `#house-madison`, `#house-hillcrest`, `#house-lakeview`, `#house-northside`,
`#house-riverside`, `#house-southside`), and Previous / Next walk from house to house. The content is in
`houses` in `data/site.js`; the builder is `house()` in `js/site.js`. Each page has the house's facts and
photos from its Paterson Fire History page, then one signature story, following the department's notes:

- Headquarters: a frame for the Chief's video introduction (with a possible outline), the tour commanders,
  the name, the RAC Unit, the Field-Com, ceremonies.
- Madison Avenue: a frame for a video of the apparatus repair shop; Engine 1, Ladder 1, EMS and Car 9.
- Hillcrest: Engine 2's patch, and Engine 2 then and now in five photos from 1984 to 2024.
- Lakeview: Engine 3 on Route 80 and the highways; no HazMat (the department no longer uses it).
- Northside: Central Dispatch, at 111 Broadway and moving to 163–177 Pennsylvania Ave., with a
  progress tracker and the newsletter "The Voice Behind the Response".
- Riverside: a frame for a video on Ladder 3, the tiller; what a ladder company does.
- Southside: six frames for Special Operations training videos; USAR, collapse, water rescue.

What the crews still supply is marked on the page: "Video coming", "Photo coming", "Answer coming" under
interview questions, "To gather" notes, and a "Still to come from the crew" list on each page. Each page
also carries a Sample tag. Drop in a video or photo by adding it to that house's data.

## Where the content comes from

Paterson Fire History (patersonfirehistory.com), read December 1, 2026. It is kept by retired
members and friends of the department, not by the department ("the City of Paterson Fire
Department does not own or operate the website"). From it:

- the seven firehouses in service and what runs from each (each firehouse page lists its current
  occupants), with the headquarters offices;
- the companies and rigs: the Ferrara pumpers, Ladder 1's Pierce Arrow tower, Rescue 2, Rescue 1,
  Squad 6 and 6A, Marine 5, the RAC Unit, Field-Com, Tender 1, the EMS units;
- the twelve chiefs of the paid department, 1890 to today;
- the history from Passaic Engine Company No. 1 (July 4, 1815), the Great Fire of 1902, the
  Quackenbush warehouse (1938), the Alexander Hamilton Hotel (1984) and the rest;
- the 37 names on the Memorial Monument, and the monument's own story;
- the recent big fires (2025 and 2026 incident pages) and the special operations entries;
- the 1,461 firefighters who served from 1890 to 2024;
- every photo (see below).

From news reports: Chief Alejandro Alicea (sworn in November 29, 2023, the first Hispanic American
chief; News 12, CBS, Firehouse.com), Deputy Chief Michael Hall (first African-American deputy chief,
January 2024), Deputy Chief Michael Cleenput (ABC 7, April 2026), Public Safety Director Jerry
Speziale (1st Responder News, 2026). From the city's site: the 27,000-square-foot headquarters at
300 McBride Avenue; City Hall, 155 Market St., (973) 321-1600. From the city code: multi-family
registration and the false-alarm warnings and fees. From Wikipedia: 45,223 calls in 2014, the
latest published count.

## Placeholders (tagged "Sample" on the page)

- The call breakdown by type (the total is the real 2014 figure).
- The hiring steps and answers: a typical New Jersey Civil Service outline, to confirm.
- The safety advice: general advice, not the department's own.
- The partner program, its prices and its "Example" businesses (a city department needs its
  attorneys' approval for sponsors).
- The sketch map.
- The non-emergency number, (973) 321-1401, comes from a business listing. **Confirm it.**

## Photos

The Chief's portrait is stored with the site (`images/people/chief-alicea.jpg`): his 2024 official photo from the owner, lightly retouched (face slimmed slightly) at the owner's request.

The rendering of headquarters at the top and the department's patch (`images/brand/emblem.png`, from
the owner's photo, cut out of its background and enlarged; the site icons are made from it) are the
only pictures stored with the site. The other 42
photos load from Paterson Fire History's own server, with the
photographer credited in the caption where the site gives one (Ron Bombaro, Todd Hollritt, Vincent
Marchese, BTF and others). If one cannot load, a grey stand-in shows. A Claude workspace cannot
reach that server, so the photos were never seen while building and the checks run with the
stand-in: look through both designs in a browser.

Before this goes live, the department should use its own photos or get permission from the
photographers. Copies stored with the site (the owner downloads them and sends them) would also
stop them breaking if Paterson Fire History moves things.

Wanted from the owner:
- the department's Facebook and Instagram addresses, if it has its own.

## To confirm with the department

- Deputy Chief "AJ" Woods: his full first name.
- Lakeview: the page says 125 Trenton Avenue, other lists 127. The site uses 125 (the department's call).
- Riverside: the page says 236 Lafayette Street, the firehouse list 237. The site uses 236. A 2021
  entry mentions plans to rebuild it; is it still in service as listed?
- Firefighter James Johnson: 1866 in the text, 1869 in the table. The site uses 1866 (the fire
  was July 8, 1866).
- Firefighter Thomas J. Calamita: May 8, 1978 on the fires page (84 Lyon Street); check the
  Supreme Sacrifice page, which may show 1975. The site uses 1978.
- Ladder 2: which rig it runs now. (Ladder 3 is the tiller.)
- Central Dispatch: dates and progress for the new center at 163–177 Pennsylvania Ave.
- The EMS units and the ambulance count (the overview says nine).
- The memorial service date each year (the site says "every spring").

## Data switches used

`front` with `layout: "side"`, the rendering, and a measured `box` and `lintel: "inside"` on each of
the seven doors (design 2; the door names sit inside the doors, clear of the lights and the
lettering above), `orgWord`, `headerCta`, `mobileCta`, `mobileCall` (no donations), `bays` (design 2), `sections` and
`nav` (design 1), `special`, `ems`, `prevention` and `community` (panels from `facts`, `special`
with three photos), `tribute` (the monument, id `remember`), `roll` (the 37), `officers.portraits:
"initials"`, `stations.placeholder` and `community.navLabel` (new: the firehouse search hint and the
footer link's name), `hero.split` with the rendering (design 1), `weather` (Paterson).

Code changes for this build (this folder's `js/` and `design-1/js/` only): the firehouse search
hint comes from `stations.placeholder` (it said "Ironbound"); the footer's community link uses
`community.navLabel`; the call bars print numbers with commas; design 1's finder has `id="help"`
so the tour can stop there; a tribute photo keeps room for its words before it loads (CSS); and a
picture wider than 3:2 in design 1's split hero gets `hero--wide`, which shows the whole picture
(never cropped) with the words in a narrower column beside it.

Checks: `tools/tests/pat_b.py` (design 2, 28 checks) and `tools/tests/pat1_b.py` (design 1, 14
checks), both with the text-contrast check.
