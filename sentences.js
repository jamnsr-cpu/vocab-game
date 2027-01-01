// Sentences for "Fill the gap" and "Right or wrong?".
// The word must match its entry in index.html exactly. A word with no entry here only appears in multiple choice.
//   gap:   6 sentences, with ___ where the word goes
//   right: 3 sentences that use the word correctly
//   wrong: 3 sentences that misuse it. s = sentence, why = what's wrong, fit = a word that would work instead
// Add new sentences to the end of a list: the game remembers which ones you've seen by their position.
const SENTENCES = {

"Interminable": {
  gap: [
    "The Monday budget meeting felt ___; by the third hour, two people had stopped pretending to take notes.",
    "After an ___ wait on the tarmac in Dubai, even the cabin crew had run out of apologies.",
    "The inquiry has been ___, with a fifth extension announced this week and still no report in sight.",
    "I sat through ___ hold music before the bank told me I'd rung the wrong department.",
    "That last over seemed ___: two no-balls, three reviews and a batter who kept retying his shoelaces.",
    "Putting the bunk bed together turned into an ___ hunt for one missing screw."
  ],
  right: [
    "The best man's speech was so interminable that the caterers started clearing the tables around him.",
    "The exams were bearable, but the interminable wait for results nearly finished me.",
    "Recovering from the knee operation meant interminable afternoons of stretching and daytime TV."
  ],
  wrong: [
    {s: "The vet said the rescue dog's age was interminable, but guessed somewhere between four and seven.", why: "Interminable means it seems to go on forever. Here, the age just can't be worked out.", fit: "indeterminable"},
    {s: "We had such an interminable dinner at the new Thai place that we've booked the same table for next month.", why: "Interminable is a complaint that something dragged on, and these people loved it.", fit: "unforgettable"},
    {s: "The gym sold me an interminable membership, so it rolls over every month until I cancel.", why: "Interminable means it feels endless, not that it has no set end date.", fit: "open-ended"}
  ]
},

"Languid": {
  gap: [
    "By mid-afternoon the heat in Broome had made everyone ___, and even the dogs barely lifted their heads as we passed.",
    "Her run-up looks almost ___, so batters are always shocked by how fast the ball arrives.",
    "Priya gave us a ___ wave from the hammock and made no attempt to get up.",
    "The singer slowed the old disco hit right down and turned it into a ___, late-night ballad.",
    "It was one of those ___ Sundays when breakfast drifts into lunch and nobody gets dressed.",
    "A ___ mood settles over the office the week before Christmas, when emails take three days and lunches take three hours."
  ],
  right: [
    "She was still languid a week after the flu, and had to rest halfway up the stairs.",
    "A languid ceiling fan stirred the air above the hotel reception without cooling anyone.",
    "The film moves at a languid pace, lingering on empty beaches and long silences."
  ],
  wrong: [
    {s: "The water in the bay was so languid that we could count the shells on the bottom.", why: "Languid is about slow, low energy, not how clear something is.", fit: "limpid"},
    {s: "The housing bill has been languid in committee since March, waiting for someone to bring it to a vote.", why: "Languid describes a slow, relaxed manner. This bill is stuck and being neglected.", fit: "languishing"},
    {s: "Her texts are famously languid: 'ok', 'yep', and 'there in 5' if she's feeling chatty.", why: "Languid means slow and lacking energy. Using very few words is a different quality.", fit: "laconic"}
  ]
},

"Lugubrious": {
  gap: [
    "Our basset hound has such a ___ face that strangers stop to ask whether he's all right.",
    "Greg announced the new parking policy in such a ___ voice that half the office thought someone had died.",
    "The pub's piano player kept choosing ___ ballads until someone begged for a bit of ABBA.",
    "After a ninth straight loss, the coach gave a ___ press conference that sounded more like a eulogy.",
    "The treasurer's ___ speech about the economy left even her own side reaching for a stiff drink.",
    "Our guide at the old prison had a ___ manner, sighing before every date as if he'd known the inmates personally."
  ],
  right: [
    "He played the undertaker with a lugubrious drawl that somehow got the biggest laughs of the night.",
    "'I suppose we'll just have toast, then,' Dad said in a lugubrious tone when the barbecue ran out of gas.",
    "The waiter's lugubrious expression didn't change, even when we ordered the most expensive thing on the menu."
  ],
  wrong: [
    {s: "They've moved to a more lugubrious suburb, with leafy streets and a good school around the corner.", why: "Lugubrious means mournful and gloomy, and this suburb sounds lovely.", fit: "salubrious"},
    {s: "The family released a lugubrious statement thanking the hospital and asking for privacy.", why: "Lugubrious hints at overdone, almost comical gloom, so it sounds like mocking their grief.", fit: "sombre"},
    {s: "Moving ten years of files to the new system was a lugubrious job that took most of March.", why: "Lugubrious means mournful, not slow and tiring.", fit: "laborious"}
  ]
},

"Bereft": {
  gap: [
    "When the final episode ended I felt oddly ___, as if a group of friends had moved overseas.",
    "With the bank, the bakery and the post office all gone, the main street looks ___ of life.",
    "Down by 40 at half-time, the team looked ___ of ideas and kept kicking the ball straight back.",
    "Mum was ___ when the last of us left home, and rang every night for a month.",
    "Losing Anika to a rival firm left the design team ___, and nobody has the heart to clear her desk.",
    "We reached the campsite after dark and found it ___ of showers, signal and any sign of other people."
  ],
  right: [
    "The old dog seemed bereft after his companion died, and slept beside the empty basket.",
    "The sequel is beautifully shot but completely bereft of humour.",
    "Fans were left bereft when the band cancelled its farewell tour."
  ],
  wrong: [
    {s: "The airline offers discounted fares to bereft passengers travelling to a funeral.", why: "Bereft describes a feeling of loss or lack. There's a separate word for people whose relative has died.", fit: "bereaved"},
    {s: "We're a bit bereft of milk, so could you grab some on your way home?", why: "Bereft means completely without something that matters. It's far too dramatic for milk.", fit: "short"},
    {s: "The magistrate ruled that he should be bereft of his licence for six months.", why: "Bereft describes how someone is left after a loss. It isn't used for officially taking something away.", fit: "stripped"}
  ]
},

"Ineffable": {
  gap: [
    "Standing beside Milford Sound at dawn, I felt an ___ calm that none of my photos come close to capturing.",
    "There's an ___ joy in hearing your baby laugh for the first time, and most parents give up trying to explain it.",
    "Critics have spent decades trying to pin down the ___ quality in her voice that makes a room go silent.",
    "Ask any fan about that penalty shoot-out and they'll start a sentence, then shake their head, because the relief was ___.",
    "Nonna's ragu has some ___ magic to it; we've copied the recipe exactly and can't say what's missing.",
    "Some workplaces have an ___ sense of ease about them, and no consultant has ever managed to put it in a report."
  ],
  right: [
    "He stood at the graveside, full of an ineffable sadness.",
    "Astronauts often speak of an ineffable sense of awe on seeing Earth from orbit.",
    "There was something ineffable about that old house, and none of us could explain why we cried when it sold."
  ],
  wrong: [
    {s: "Her memory for names is ineffable; in ten years I've never known her to get one wrong.", why: "Ineffable means beyond words, not never mistaken.", fit: "infallible"},
    {s: "The report details the ineffable cruelty the animals suffered at the farm.", why: "Ineffable is for things too profound or beautiful for words, not things too awful.", fit: "unspeakable"},
    {s: "The terms of the settlement are ineffable, so neither side can comment until June.", why: "Ineffable means words can't capture it, not that you aren't allowed to discuss it.", fit: "confidential"}
  ]
},

"Exultant": {
  gap: [
    "The ___ crowd poured onto the field at full-time, and someone made off with a corner flag.",
    "Mei came out of the client pitch ___, punched the air in the lift and rang her mum from the foyer.",
    "The independent gave an ___ victory speech to a hall full of volunteers in tears and party hats.",
    "My daughter let out an ___ shriek when she finally rode to the end of the driveway without wobbling.",
    "We were sweaty, blistered and ___ when we reached the summit and saw the whole coast laid out below.",
    "After six years of coming last, our trivia team was ___, and we carried the meat tray home like the World Cup."
  ],
  right: [
    "'I passed!' came the exultant text, followed by about forty exclamation marks.",
    "Exultant residents hugged outside the court after the judge blocked the new motorway.",
    "The symphony ends with an exultant blast of brass that always gets people to their feet."
  ],
  wrong: [
    {s: "As a High Court judge, he holds an exultant position and is used to people standing when he walks in.", why: "Exultant means thrilled, often in triumph. It has nothing to do with high rank.", fit: "exalted"},
    {s: "Thanks for your email. I'd be exultant to meet on Thursday at 10.", why: "Exultant is for a burst of triumph. It's far too strong for accepting a meeting.", fit: "delighted"},
    {s: "The new puppy is so exultant that we've had to put the good cushions away.", why: "Exultant is joy at a win or success, not general bouncy energy.", fit: "exuberant"}
  ]
},

"Enraptured": {
  gap: [
    "The children sat ___ through the whole puppet show, and not one of them asked for a snack.",
    "We stood ___ as the southern lights rippled overhead, forgetting how cold our feet were.",
    "Nobody touched their phone during her keynote; the whole conference was ___.",
    "Sam has been ___ by the new baby since the first cuddle, and can talk about nothing else.",
    "Visitors have been so ___ by the penguin chicks that the zoo has extended its opening hours.",
    "Even people who can't stand tennis were ___ by that final, which finished at 2 am with half the country still watching."
  ],
  right: [
    "I found Grandad enraptured by a video about restoring old tractors, his tea stone cold beside him.",
    "Enraptured by the first mouthful, she closed her eyes and asked the chef for the recipe.",
    "He stopped to listen to a busker playing the cello, so enraptured that he missed two trains."
  ],
  wrong: [
    {s: "I was so enraptured in my tax return that I forgot to pick up the kids.", why: "Enraptured means filled with delight. Here you only mean fully absorbed.", fit: "engrossed"},
    {s: "The country was enraptured by the search for the missing hikers, fearing the worst as the nights grew colder.", why: "Enraptured means delighted, which is the wrong tone for a frightening story.", fit: "gripped"},
    {s: "The scammers enraptured him with a fake investment site and took most of his savings.", why: "Enraptured means delighted, not caught in a trap.", fit: "ensnared"}
  ]
},

"Malaise": {
  gap: [
    "Economists blame the country's ___ on flat wages, high rents and a general sense that nothing is improving.",
    "It started as a general ___, nothing I could point to, and by Thursday I was in bed with a fever.",
    "Nobody has resigned yet, but there's a ___ in the office that free pizza isn't going to fix.",
    "The club's ___ runs deeper than one bad season: crowds are down, sponsors are drifting and the players look flat.",
    "Three months into backpacking, a strange ___ set in, and not even another waterfall could lift it.",
    "A kind of Sunday-night ___ creeps up on me around six o'clock, before I've even thought about Monday."
  ],
  right: [
    "Her latest novel captures the malaise of young people who did everything right and still can't afford a home.",
    "A mid-year malaise had settled over the students, and attendance at the 9 am lecture had halved.",
    "There was no big argument, just a slow malaise that crept into the marriage."
  ],
  wrong: [
    {s: "There was no malaise in what she said; she honestly thought you'd find it funny.", why: "Malaise is a vague feeling of unease, not a wish to hurt someone.", fit: "malice"},
    {s: "A wave of malaise swept the terminal when the alarm went off and people ran for the exits.", why: "Malaise is vague and lingering. This is sudden and intense.", fit: "panic"},
    {s: "The malaise can be cured with a single course of antibiotics if the vet catches it early.", why: "Malaise is a general feeling of being unwell or uneasy, not a specific illness.", fit: "infection"}
  ]
},

"Consternation": {
  gap: [
    "To our ___, the hotel had no record of the booking and every other room in town was taken.",
    "The email ordering everyone back to the office five days a week caused ___ on every floor.",
    "There was ___ among commuters this morning when the last express ferry left twenty minutes early.",
    "The captain's decision to drop himself for the grand final caused ___ among fans.",
    "Much to the ___ of the bridesmaids, the cake arrived with another couple's names on it.",
    "I watched in ___ as my phone slid off the jetty and sank."
  ],
  right: [
    "The plan to close the local pool was met with consternation, and 300 people turned up to the council meeting.",
    "Dad looked up in consternation when the smoke alarm went off halfway through the roast.",
    "The new exam format caused consternation among students who had spent months practising the old one."
  ],
  wrong: [
    {s: "After much consternation, the judges gave first prize to the smaller sculpture.", why: "Consternation is sudden alarm or dismay, not careful thinking.", fit: "deliberation"},
    {s: "To her consternation, the painting she'd bought for $20 turned out to be worth thousands.", why: "Consternation is always a nasty surprise, and this is a wonderful one.", fit: "astonishment"},
    {s: "He has lived with a low-level consternation about money since his twenties.", why: "Consternation strikes suddenly. This is a worry that has gone on for years.", fit: "anxiety"}
  ]
},

"Ignominy": {
  gap: [
    "The former champions suffered the ___ of losing 6–0 at home to a side that had only just been promoted.",
    "The senator resigned in ___ after the expenses scandal, leaving by the back door to avoid the cameras.",
    "In a single week he went from Employee of the Year to the ___ of being walked out by security.",
    "Nothing compares with the ___ of your suitcase bursting open on the baggage carousel while 200 people watch.",
    "My friends will never let me forget the ___ of being knocked out of the chilli-eating contest by my own grandmother.",
    "I had the ___ of my card being declined for a $4 coffee, with half the street queued up behind me."
  ],
  right: [
    "The tech founder's story ended in ignominy, with the company bankrupt and its name a punchline.",
    "After the ignominy of failing my driving test twice, I told nobody about the third attempt.",
    "The general agreed to leave at night, sparing his troops the ignominy of a public surrender."
  ],
  wrong: [
    {s: "The whistleblower spoke on condition of ignominy, fearing she would lose her job.", why: "Ignominy is public disgrace. She wanted her name kept out of it.", fit: "anonymity"},
    {s: "In my ignominy, I'd assumed the tip was already included in the bill.", why: "Ignominy is public shame, not simply failing to know something.", fit: "ignorance"},
    {s: "She felt a quiet ignominy about forgetting his birthday, though he never mentioned it.", why: "Ignominy is deep, public disgrace. This is a small, private feeling.", fit: "guilt"}
  ]
}

};
