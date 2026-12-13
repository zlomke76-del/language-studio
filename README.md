# Jema’s Arabic Studio

A private course starter for everyday Saudi Arabic. The two illustrated missions are **Welcome a guest** and **Order at a café**. They offer eight interactive exercises, an audio-enabled phrasebook, optional pronunciation guides, and hints in English, Russian and Turkmen. Incorrect answers and exercises completed with hints reappear in Practice again. Progress is saved on the current device, including progress from the first release. Microphone recording, local playback, and optional pronunciation assessment are available during each exercise.

## Heads or Tails weekend

The main game begins at King Khalid International Airport. Heads gives Jema 375 simulated Saudi riyals (a fixed game equivalent of US$100); tails gives her an unlimited game card. Transport, accommodation, food, contacts, phone charge, and activity time affect the available branches. The bus rider's tip opens the baker, a low battery forces an Arabic directions question, and a hotel contact can open a fictional desert trip. An ending offers the other side of the coin; progress is stored locally as choices, separately from the Arrival story and lessons. No purchase or location is tracked.

Riyadh's Yellow Line airport connection, Al Masmak and Souq Al Zal in Al Dirah, and At-Turaif in Diriyah are real. The stops are illustrated interpretations; characters, travel and hotel prices, travel times, rooms, links between scenes, and booking limits are fictional game mechanics. See [Riyadh Metro](https://www.riyadh.travel/guides/riyadh-metro-visitor-guide), [Al Dirah](https://www.riyadh.travel/neighbourhoods/al-dirah), and [At-Turaif](https://www.diriyah.sa/en/places-to-go/at-turaif). Native speaker review is pending for the new dialogue.

### Where to stay

Heads can ask a fictional friend about a free couch or book a paid hostel. Phone charge affects immediate confirmation; waiting, tea, a host gift, and the hostel locker can change time, contacts, and charges. Tails can book the Kingdom Suite at Four Seasons, the Royal Suite at The Ritz-Carlton, or the Royal Suite at Mandarin Oriental Al Faisaliah. Suite links show the real properties, while lodging and room-service amounts are fictional game charges. Trip receipts itemize each charge and show cash remaining after each purchase on Heads or the accumulated card total on Tails. Previous routes retain their original choice indices for replay on reload.

### Dining prices

Dinner includes published Saudi dishes in Riyadh. The prices are source snapshots; no booking or order is placed. Menu prices may change. Transport, time, fictitious baker and packed-meal branches, and hotel/room-service charges are game values. The published dish prices are [Najd Village jareesh](https://najdvillage.com/menu/jareesh/?lang=en) 35 SAR, [Najd Village matazeez](https://najdvillage.com/menu/matazeez/?lang=en) 37 SAR, [Al Romansiah chicken mandi branch listing](https://drivethruindex.com/restaurants/sa/01/unknown/al-romansiah-20?lang=en) 24 SAR, [Suhail Hashi steak](https://suhailrestaurant.com/main-menu) 265 SAR, and [Najd Village mufattah](https://najdvillage.com/menu-type/lamb/) 1,700 SAR for the whole order. Choosing dinner records the amount in Trip Receipts.

### City conversations

The old city, Diriyah, and desert routes now continue into activities. Ask for directions around Al Masmak, shop for a fictional souvenir in Souq Al Zal, visit the Arabian Horse Gallery, ask for a map at the Saudi National Museum, or order a karak and keep talking with a fictional table neighbor. Replies have tap-to-hear controls and optional meanings. The closing journal shows the experiences and Arabic replies from that playthrough. Audio depends on an installed Saudi device voice or reviewed clips, and the additional dialogue awaits native speaker review.

[At-Turaif's Arabian Horse Gallery](https://www.diriyah.sa/en/experiences/the-arabian-horse-gallery), the [Saudi National Museum](https://engage.moc.gov.sa/national_museum/book-your-tickets/), and [Urban Grill's 5 SAR karak menu](https://menu.urban-grill.com/beverages-karak-tea) are documented real references. Routes, staff, timings, and other prices are fictional game values. Check the venue's own visitor information for real-world entry.

### Private excursions on the unlimited card

On day two, ask the concierge about private excursions. A fictional Riyadh skyline flight costs 3,800 SAR only after confirmation and can miss its departure window. If you cancel or miss the flight, no flight charge is posted. Alternatives include a 1,650 SAR guided 4×4 story at the Edge of the World, a 2,400 SAR fictional falconry encounter inspired by Malham, or tea back in the city. Each excursion has Saudi Arabic replies and an illustrated scene. The rates, specific outings, availability and timing are fictional game mechanics. The source links provide real-world context for [Saudi helicopter sightseeing](https://www.helicopter.com.sa/about/news/helicopter-company-partners-webookcom-make-saudi-arabias-helicopter-sightseeing-tours), [Jebel Fihrayn](https://www.riyadh.travel/attractions/edge-of-the-world), and [Saudi Falcons Club events](https://sfc.org.sa/sa/en/events/index).

### End-of-trip scrapbook

Each finished weekend builds an illustrated scrapbook from the choices that actually happened. Five adventure stamps recognize navigation, local tastes, exploration, conversation, and an extra stop. Spending and pronunciation scores play no part in the rating. Both sides of the coin can earn all five stamps. The scrapbook rebuilds from the saved route and sits alongside receipts and the phrases used during the trip.

## Arrival in Riyadh

Start at the airport and follow the choices to a taxi, then continue at the house or café. Choices change the next scene or the immediate consequence. The airport route saves on the current device and can be restarted without resetting lesson progress. On each turn, tap Show meanings for guest dialogue and choice translations in the selected help language. Story audio uses the current device playback support when no matching clip is installed.

## Learning flow

Learn first is the default practice style. Each exercise previews what the other person says and what Jema can say back. After the preview, try recalling the answer before opening shuffled choices. Arabic choices include pronunciation guides. Meanings are shown after a correct answer in Learn first, or can be requested before answering as help in either mode. Use Review phrases to revisit the current preview. Arabic-only challenge starts at the exercise and hides those supports, while keeping optional hints and pronunciation available. Guided responses are saved as completed practice and queued for review. The phrasebook includes a short introduction to reading Arabic script.

## Run

Use Node 20 or newer. Run `npm start` and open http://127.0.0.1:4173. No package install is required. Run `npm test` to check lesson data and the optional assessment route.

## Audio and lesson review

For any step in `public/lesson.js`, add reviewed recordings to `public/audio/` with names such as `greeting-prompt.mp3` and `greeting-reply.mp3`. Run `npm run index:audio` after adding clips, then commit the clips and regenerated audio index. The player uses indexed clips first. For steps without clips it starts the device’s Saudi Arabic voice directly from the playback click when one is available. Use Audio settings to test the output or explicitly choose another installed Arabic voice as a preview. The course remains usable from the written material and hints.

Have a Riyadh-area speaker review naturalness, acceptable replies, and reference audio for all eight steps before treating the lesson as a pronunciation model. Have a fluent Turkmen speaker review the hint wording.

## Optional speech feedback

Use `AZURE_SPEECH_KEY`, `AZURE_SPEECH_REGION`, and a private random `STUDIO_SPEECH_CODE` in the server environment. Enter the code beside the speech feedback controls during a visit. Jema must explicitly request feedback to send the current audio take to Azure. Until then, the clip stays in memory in the browser. Progress and hint preference are stored locally independently of audio.

Azure receives only the current clip and a fixed scripted reference phrase for `ar-SA`. The endpoint returns provisional accuracy and fluency scores or leaves the take ungraded. Calibrate results with native Saudi feedback before relying on numerical scores. The mission choices check comprehension. The optional speech assessment covers scripted repetitions rather than free conversation. The result does not gate mission progress.

A Vercel configuration is included. Use a private project and protect the deployment if sharing the course beyond localhost. Keep environment variables server-side. No production deployment is provisioned by this repository.
