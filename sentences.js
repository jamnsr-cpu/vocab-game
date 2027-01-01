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
},

"Compunction": {
  gap: [
    "He felt no ___ about reading his sister's diary, and even corrected her spelling.",
    "The company cut 200 jobs the week before Christmas without a flicker of ___.",
    "She has no ___ about taking the last slice, even when you're clearly reaching for it.",
    "The striker dived in the box, won the penalty and showed not the slightest ___ in the interview afterwards.",
    "Backpackers on that route will pocket the hostel's cutlery without ___ and call it a souvenir.",
    "I had a twinge of ___ about cancelling on Dave, but it was raining and I was already in my pyjamas."
  ],
  right: [
    "The landlord raised the rent by $150 a week without compunction.",
    "She'd have no compunction about reporting a colleague who fiddled their expenses.",
    "The thief showed enough compunction to post the wallet back, minus the cash."
  ],
  wrong: [
    {s: "He felt a real compunction to check the oven again before leaving the house.", why: "Compunction is guilt or a moral qualm, not an urge you can't resist.", fit: "compulsion"},
    {s: "The nurse gave the test results with great compunction, holding my hand the whole time.", why: "Compunction is guilt about your own actions, not kindness towards someone who is suffering.", fit: "compassion"},
    {s: "I don't want to cause any compunction at dinner, so let's leave politics out of it.", why: "Compunction is private guilt, not conflict between people.", fit: "friction"}
  ]
},

"Insouciance": {
  gap: [
    "He strolled into the exam twenty minutes late with the ___ of someone who'd already seen the answers.",
    "With typical ___, she booked a one-way ticket to Peru and packed the night before.",
    "The teenager batted without a helmet against the quicks, and his ___ drove his mother up the wall.",
    "The minister's breezy ___ about the flood warnings looked terrible once the river broke its banks.",
    "I envy the ___ of cats, who will knock a glass off the bench while looking you in the eye.",
    "The audit was due in an hour, but Theo ate his sandwich with complete ___ while the rest of us panicked."
  ],
  right: [
    "Her insouciance on stage hides the fact that she throws up before every show.",
    "He shrugged off the parking fine with the insouciance of a man who never opens his mail.",
    "There's a certain insouciance to the way Parisians cross the road."
  ],
  wrong: [
    {s: "The surgeon was sued for gross insouciance after a swab was left inside a patient.", why: "Insouciance is a light-hearted lack of worry. Careless harm at work is far more serious.", fit: "negligence"},
    {s: "He was sent off for insouciance after swearing at the referee.", why: "Insouciance is being carefree, not being rude to someone in charge.", fit: "insolence"},
    {s: "The jury was chosen for its insouciance, with no links to either side of the case.", why: "Insouciance is not worrying about things, not being fair to both sides.", fit: "impartiality"}
  ]
},

"Vertiginous": {
  gap: [
    "The cable car climbs at a ___ angle, and half the passengers ride it with their eyes shut.",
    "House prices have risen at such a ___ rate that first-home buyers feel sick just looking at the listings.",
    "She took the stage in ___ heels and somehow danced for two hours without falling off them.",
    "From the back row of the grandstand the drop is so ___ that I gripped the seat in front through every try.",
    "The start-up went from six staff to six hundred in a year, a ___ climb that left everyone's head spinning.",
    "Cleaning the gutters is fine until you look down from that ___ top rung."
  ],
  right: [
    "The path narrows to a vertiginous ledge with the sea crashing 200 metres below.",
    "His vertiginous fall from party leader to game-show contestant took less than a year.",
    "The novel jumps between five timelines at a vertiginous pace."
  ],
  wrong: [
    {s: "The blinds in the lounge room are vertiginous, so they slide to the side instead of pulling up.", why: "Vertiginous means so high or fast it makes you dizzy, not simply running up and down.", fit: "vertical"},
    {s: "He has a vertiginous fear of spiders and won't set foot in the shed.", why: "Vertiginous is about dizzying height or speed, not any strong fear.", fit: "paralysing"},
    {s: "It was a vertiginous decision to sell the car without telling anyone, and she regretted it by dinnertime.", why: "Vertiginous is about dizzying height or speed, not acting without thinking.", fit: "rash"}
  ]
},

"Funereal": {
  gap: [
    "Traffic crawled over the bridge at a ___ pace, as if we were all following a hearse.",
    "The office has been ___ since the redundancies, with everyone dressed in black and nobody saying a word.",
    "She turned up to the baby shower in such ___ black that my aunt quietly asked who had died.",
    "After the cup upset, the home dressing room was ___: heads bowed, no music, just the sound of tape coming off.",
    "Our hotel in Transylvania had heavy purple drapes, lilies and dim lamps, and the whole effect was ___.",
    "The newsreader put on his ___ voice, and we knew before he said it that the Queen was gone."
  ],
  right: [
    "They served the birthday cake in such funereal silence that I nearly offered my condolences.",
    "The ballad is played at a funereal tempo, with a single drum beating like a slow march.",
    "Why does every law firm decorate in such funereal shades of brown and grey?"
  ],
  wrong: [
    {s: "We gathered at the chapel on Friday for Nan's funereal, and the whole street came.", why: "Funereal describes something gloomy enough to suit a burial. It isn't the event itself.", fit: "funeral"},
    {s: "Her funereal wish was to have her ashes scattered off Bondi.", why: "Funereal means gloomy or deathly slow, not the last thing before death.", fit: "final"},
    {s: "It was a funereal mistake to text my ex after midnight.", why: "Funereal means gloomy or deathly slow, not disastrous.", fit: "fatal"}
  ]
},

"Sombre": {
  gap: [
    "The mood in Parliament was ___ as members stood for a minute's silence for the victims.",
    "She wore a ___ navy suit to the hearing and left the bright earrings at home.",
    "The dawn service was a ___ start to the day, with only the bugle breaking the quiet.",
    "It was a ___ team meeting: two projects cancelled, and a reminder that the counselling line is open.",
    "There was a ___ guard of honour before kick-off for the club's former captain, who died on Tuesday.",
    "We laughed all the way through Berlin until the memorial, when the whole bus turned ___ and thoughtful."
  ],
  right: [
    "The doctor's sombre expression told us the news before she sat down.",
    "His later paintings are sombre, all browns and greys, and few of them have people in them.",
    "On a more sombre note, this will be Margaret's last newsletter before her treatment begins."
  ],
  wrong: [
    {s: "He was perfectly sombre when he got behind the wheel, and the breath test proved it.", why: "Sombre means serious and gloomy, not free of alcohol.", fit: "sober"},
    {s: "Sorry to be sombre, but could you turn the music down? I've got an early start.", why: "Sombre is a grave, heavy mood. Wanting an early night isn't that serious.", fit: "boring"},
    {s: "She's very sombre about her career and has already mapped out the next ten years.", why: "Sombre means gloomy and grave. Being committed to something isn't gloomy.", fit: "serious"}
  ]
},

"Macabre": {
  gap: [
    "The museum's most ___ exhibit is a row of shrunken heads, and it's always the busiest.",
    "He has a ___ hobby: he collects old photographs of people posing with their dead relatives.",
    "Police described the scene as ___, with mannequins dressed in the missing man's clothes.",
    "Our ghost tour guide told one ___ story after another about the hangings in the town square.",
    "For her Halloween party she made a ___ cake shaped like a severed hand, and nobody wanted a finger.",
    "The stadium was built over an old plague pit, and that ___ fact comes up every time the home side loses."
  ],
  right: [
    "Her short stories have a macabre streak, and someone usually ends up under the floorboards.",
    "There's something macabre about keeping your tonsils in a jar on the mantelpiece.",
    "Undertakers often have a macabre sense of humour, which helps them get through the day."
  ],
  wrong: [
    {s: "It was a macabre coincidence that we'd both worn the same yellow dress to the wedding.", why: "Macabre involves death or gruesome things. Matching dresses are only odd.", fit: "bizarre"},
    {s: "The weather turned macabre just before the picnic, with low grey clouds and drizzle.", why: "Macabre means gruesome and linked with death. Dull weather is only gloomy.", fit: "dreary"},
    {s: "It was a macabre loss for the home side, who led until the final minute.", why: "Macabre involves death and gore. Losing late is only hard luck.", fit: "cruel"}
  ]
},

"Lurid": {
  gap: [
    "The tabloid ran a ___ account of the affair, complete with hotel receipts and blurry photos.",
    "The paperback had a ___ cover with a screaming woman, a dripping knife and a title in red capitals.",
    "Everyone at the barbecue wanted the ___ details of the divorce, and Trish was happy to supply them.",
    "The trial produced weeks of ___ headlines about drugs, yachts and a missing heiress.",
    "The new away kit is a ___ orange and lime, and you can probably see it from space.",
    "The taxi driver filled the trip from the airport with ___ tales of crimes committed on every corner."
  ],
  right: [
    "The podcast avoids the lurid side of the murders and concentrates on the police failures.",
    "HR asked him to stick to the facts and leave out the more lurid claims about the Christmas party.",
    "The cocktail arrived in a lurid shade of blue that stained our teeth."
  ],
  wrong: [
    {s: "It took a while to adjust to the lurid light in the cave, which was barely enough to read by.", why: "Lurid light is harsh and glaring, not faint.", fit: "dim"},
    {s: "Her explanation of the tax rules was so lurid that even I could follow it.", why: "Lurid means sensational or garish, not easy to understand.", fit: "lucid"},
    {s: "Thank you for your lurid description of the kitchen layout. It will really help our builders.", why: "Lurid suggests something shocking or in bad taste, so it's an odd compliment for useful detail.", fit: "vivid"}
  ]
},

"Saturnine": {
  gap: [
    "The detective is a ___ loner with heavy brows who hasn't smiled since the first season.",
    "Our ___ neighbour answers every cheerful hello with a scowl and goes back to his hedge.",
    "The new coach is a ___ figure on the sideline, arms folded and glowering even when we're winning.",
    "She'd expected a jolly tour guide and got a ___ man in a long coat who stared out the window between stops.",
    "The prime minister's ___ portrait glares down at visitors as if they've tracked mud in.",
    "Our accountant is so ___ that the one time he laughed, somebody put it in the minutes."
  ],
  right: [
    "Actors with saturnine good looks tend to get cast as villains and vampires.",
    "Her brother turned saturnine in his teens, and spent most of them in a dark room with a bass guitar.",
    "Beethoven is usually painted as a saturnine genius with wild hair and a frown."
  ],
  wrong: [
    {s: "The party got pretty saturnine after midnight, with people dancing on tables and swimming in the fountain.", why: "Saturnine means gloomy and brooding, the opposite of a wild party.", fit: "rowdy"},
    {s: "He's feeling a bit saturnine today after losing his keys, but he'll be fine by lunch.", why: "Saturnine describes someone's brooding nature or look, not a small dip in mood.", fit: "grumpy"},
    {s: "The bank's saturnine software update took three weeks to reach all its branches.", why: "Saturnine means sullen and gloomy, not slow to move.", fit: "sluggish"}
  ]
},

"Supine": {
  gap: [
    "The physio had me lie ___ on the mat and lift one knee at a time towards the ceiling.",
    "Critics accused the board of being ___, nodding through every pay rise the chief executive asked for.",
    "I found him ___ on the trampoline at noon, counting clouds and ignoring the lawnmower.",
    "We spent our last day in Fiji ___ on the sand with hats over our faces.",
    "Opposition MPs were so ___ that the bill passed in an afternoon without a single question.",
    "The keeper lay ___ in the goalmouth, staring at the sky while the other side celebrated."
  ],
  right: [
    "Babies should be put to sleep supine, with nothing loose in the cot.",
    "The union has been embarrassingly supine, accepting every cut without so much as a meeting.",
    "The artist painted much of the ceiling supine on a wooden platform, with paint dripping in his eyes."
  ],
  wrong: [
    {s: "She lay supine on the massage table with her face in the hole while he worked on her back.", why: "Supine means lying face up. With her face in the hole, she's lying the other way.", fit: "prone"},
    {s: "Yoga has made me much more supine, and I can finally touch my toes.", why: "Supine means lying on your back, not able to bend easily.", fit: "supple"},
    {s: "It was a supine evening, with good wine, old friends and a view over the harbour.", why: "Supine means flat on your back or feebly passive. It doesn't mean wonderful.", fit: "sublime"}
  ]
},

"Austere": {
  gap: [
    "The monks' rooms are ___: a bed, a chair, a hook on the wall and nothing else.",
    "The government's ___ budget froze wages, cut libraries and cancelled the fireworks.",
    "His office is so ___ that even the single pot plant looks like a guilty indulgence.",
    "Grandpa was an ___ man who wore the same grey suit every Sunday and thought butter was for birthdays.",
    "The training camp was ___, with cold showers, plain rice and lights out at eight.",
    "The mountain hut was ___, but after nine hours in the snow a bare bench and a stove felt like the Ritz."
  ],
  right: [
    "The architect is known for austere concrete houses with no skirting boards and no curtains.",
    "We lived an austere life that year, saving every cent for the deposit.",
    "The headmistress looked austere in her portrait, but former students remember her fondly."
  ],
  wrong: [
    {s: "The storm caused austere damage to the roof, and we can't move back in until spring.", why: "Austere describes a plain, strict style or way of life, not how bad something is.", fit: "severe"},
    {s: "He's austere about food and won't touch onions, mushrooms or anything green.", why: "Austere means strict and bare on principle, not picky.", fit: "fussy"},
    {s: "The ads claim the cream is made from austere ingredients, with no chemicals or perfume.", why: "Austere means severely plain or strict, not free of unwanted extras.", fit: "pure"}
  ]
},

"Squalid": {
  gap: [
    "Inspectors found forty puppies living in ___ sheds, ankle-deep in their own mess.",
    "The hostel was so ___ that we slept in our clothes and wore thongs in the shower.",
    "The report described workers crammed into ___ huts with one blocked toilet between thirty people.",
    "His first share house was a ___ dump with mould on the ceiling and something living behind the fridge.",
    "It was a ___ little scandal involving a married official, a motel and the charity's credit card.",
    "The visitors' dressing room was ___, with blocked drains, rats and a smell nobody could place."
  ],
  right: [
    "Nurses campaigned for years to close the squalid old wards.",
    "The film follows two addicts sharing a squalid flat in Glasgow.",
    "Journalists uncovered a squalid deal to keep the abuse complaints quiet."
  ],
  wrong: [
    {s: "The yacht was caught in a squalid patch of weather and lost its mast.", why: "Squalid means filthy or morally grubby. It has nothing to do with sudden wind and rain.", fit: "squally"},
    {s: "Sorry about the squalid kitchen. I haven't put the breakfast dishes away yet.", why: "Squalid means disgustingly filthy. A few dishes don't come close.", fit: "messy"},
    {s: "They come from a squalid background but worked hard and bought their own home.", why: "Squalid means filthy or sordid, so it insults people who simply had little money.", fit: "poor"}
  ]
},

"Salubrious": {
  gap: [
    "After a year above a kebab shop, we've moved to a more ___ part of town with a park and a bakery.",
    "Doctors used to send patients to the coast for its ___ sea air.",
    "The pub isn't the most ___ venue for a job interview, given the sticky carpet and the fight at the bar.",
    "The old boxing gym was hardly ___, but three world champions learnt their trade among the cockroaches.",
    "The spa town became famous for its ___ springs, and visitors still come to drink the water.",
    "I tried to find a more ___ habit than smoking, and ended up walking five kilometres a day."
  ],
  right: [
    "The agent described the street as salubrious, which was generous given the burnt-out car.",
    "Mountain walks and early nights made it the most salubrious holiday we've had in years.",
    "Staff have asked for somewhere more salubrious than the loading dock to eat their lunch."
  ],
  wrong: [
    {s: "He gets salubrious after three beers and starts hugging strangers.", why: "Salubrious means healthy or wholesome, not overly emotional.", fit: "sentimental"},
    {s: "The magazine was full of salubrious gossip about who was sleeping with whom.", why: "Salubrious means wholesome, which is the opposite of this kind of gossip.", fit: "salacious"},
    {s: "My grandmother is 94 and still remarkably salubrious, apart from a dodgy hip.", why: "Salubrious describes places or things that are good for you, not a person in good shape.", fit: "healthy"}
  ]
},

"Torpor": {
  gap: [
    "A post-lunch ___ settled over the meeting, and by two o'clock even the presenter was yawning.",
    "The bats spend the winter in a state of ___, with their hearts barely beating.",
    "In the January heat the whole town sank into a ___ that not even the ice cream van could break.",
    "The early goal jolted the crowd out of its ___, and suddenly people were on their feet.",
    "Three days of Christmas leftovers had reduced the family to ___, sprawled across every couch in the house.",
    "A shock poll finally shook the government out of its ___ and into actually doing something."
  ],
  right: [
    "It took a cold swim to lift me out of my holiday torpor.",
    "The snake lay in a torpor under the heat lamp, digesting its dinner.",
    "Jet lag left us in such a torpor that we slept through our first day in Rome."
  ],
  wrong: [
    {s: "Mechanics measured the torpor of the new engine at full speed.", why: "Torpor is sluggishness. The turning force of an engine is something else.", fit: "torque"},
    {s: "He's been in a torpor since the accident, and doctors aren't sure he'll ever wake up.", why: "Torpor is sluggishness, not being unconscious from an injury.", fit: "coma"},
    {s: "There was total torpor in the exam hall, so quiet you could hear pencils moving.", why: "Torpor is a lack of energy, not a lack of noise.", fit: "silence"}
  ]
},

"Beleaguered": {
  gap: [
    "The ___ airline faces strikes, lawsuits and a fleet that's been grounded twice this month.",
    "Two sick kids, a broken washing machine and a visiting mother-in-law: no wonder Jo looked ___.",
    "After six losses, the ___ coach faced yet another press conference about his future.",
    "Flood-hit farmers, already ___ by three years of drought, are asking for emergency loans.",
    "The ___ receptionist had four phones ringing, a queue out the door and a man shouting about his parking.",
    "At the border crossing, one ___ official was trying to stamp the passports of six busloads of tourists."
  ],
  right: [
    "The beleaguered minister finally resigned after a week of damaging leaks.",
    "Supplies were dropped by helicopter to the beleaguered town.",
    "Teachers say they feel beleaguered by constant changes to the curriculum."
  ],
  wrong: [
    {s: "The match was beleaguered by an hour because of lightning.", why: "Beleaguered means under constant pressure or attack, not held up.", fit: "delayed"},
    {s: "As a beleaguered member of the bowls club, he gets a free dinner on his thirtieth anniversary.", why: "Beleaguered means worn down by troubles, not there for a long time.", fit: "long-standing"},
    {s: "I was a bit beleaguered after my run, so I had a lie-down.", why: "Beleaguered means worn down by troubles on all sides, not tired from exercise.", fit: "tired"}
  ]
},

"Galvanised": {
  gap: [
    "The closure of the local hospital ___ the town, and 2,000 people marched within a week.",
    "Her half-time speech ___ the side, and they came out and scored three tries in ten minutes.",
    "We'd talked about moving for years, but the rent increase finally ___ us into action.",
    "The near miss at the crossing ___ parents into painting their own signs that same afternoon.",
    "I'd been putting off learning Italian until a trip to Rome ___ me into booking lessons.",
    "Losing its biggest client ___ the agency, and within a month everyone was pitching like mad."
  ],
  right: [
    "The speech galvanised young voters, who turned out in record numbers.",
    "Nothing galvanised him quite like a deadline.",
    "Galvanised by the documentary, she gave up plastic and started a beach clean-up."
  ],
  wrong: [
    {s: "The two companies galvanised in March and now trade under one name.", why: "Galvanised means jolted into action, not joined together.", fit: "merged"},
    {s: "My grandmother's advice galvanised me after the funeral, and I finally slept that night.", why: "Galvanised means stirred into energetic action, not soothed.", fit: "comforted"},
    {s: "Years on the farm had galvanised him, so the city's rudeness never bothered him.", why: "Galvanised means spurred into action, not made tougher over time.", fit: "hardened"}
  ]
},

"Buoyed": {
  gap: [
    "___ by strong Christmas sales, the retailer plans to open ten new stores.",
    "We were tired and lost, but ___ by the sight of a pub at the bottom of the valley.",
    "The team was ___ by the return of its captain and played its best football in months.",
    "She'd been dreading chemo, but felt ___ by the cards and casseroles that kept turning up.",
    "___ by one good review, my flatmate has quit his job to write a second novel.",
    "I felt oddly ___ after the school reunion, having learnt that everyone else was making it up too."
  ],
  right: [
    "Markets were buoyed by news that interest rates would stay on hold.",
    "Buoyed by their applause, he went back out and sang two more songs.",
    "Volunteers were buoyed by a donation of 500 blankets."
  ],
  wrong: [
    {s: "The bridge is buoyed by four steel columns sunk deep into the riverbed.", why: "Buoyed means lifted in spirits, or kept afloat. Columns hold a bridge up in a different way.", fit: "supported"},
    {s: "He was buoyed by guilt after missing the recital, and bought her a bike.", why: "Buoyed means lifted or encouraged. Guilt weighs on people.", fit: "racked"},
    {s: "The factory has buoyed its output this year by adding a night shift.", why: "Something buoyed is given a lift by support or good news. Raising a figure on purpose needs a plainer word.", fit: "boosted"}
  ]
},

"Exuberant": {
  gap: [
    "The kelpie gave us such an ___ welcome that we both ended up sitting in the flower bed.",
    "Her ___ dancing cleared a three-metre circle at every wedding.",
    "The ten-year-olds were so ___ on the last day of school that the bus driver asked for danger money.",
    "Our ___ guide sang, whooped and high-fived her way down the Zambezi.",
    "He's the most ___ goal celebrator in the league: backflips, shirt off, the lot.",
    "The launch was ___, with confetti cannons, a brass band and the chief executive on roller skates."
  ],
  right: [
    "Her exuberant laugh carries right across the open-plan office.",
    "The festival closed with an exuberant street parade.",
    "The mural is an exuberant mix of parrots, mangoes and people dancing."
  ],
  wrong: [
    {s: "The lawyer's fees were so exuberant that we ended up settling out of court.", why: "Exuberant means full of lively energy, not far too expensive.", fit: "exorbitant"},
    {s: "He gave an exuberant sigh of relief when the test came back clear, and quietly closed the folder.", why: "Exuberant joy is loud and lively. A quiet sigh isn't.", fit: "enormous"},
    {s: "The board is exuberant that the targets will be met, based on the latest figures.", why: "Exuberant means bursting with energy, not sure that something will happen.", fit: "confident"}
  ]
},

"Ephemeral": {
  gap: [
    "Sandcastles are ___ by design, and that's half the fun of building one before the tide turns.",
    "Fame on social media is ___: one week you're everywhere, the next nobody remembers your name.",
    "The desert bloom is ___, so you have about ten days to see the flowers before they shrivel.",
    "The artist works in ice, and the ___ sculptures are usually puddles by closing time.",
    "Our summer friendship group proved ___, and by April the chat had gone quiet for good.",
    "Sporting glory is ___, and last month's hero is carrying the drinks today."
  ],
  right: [
    "Snapchat was built on the idea that messages should be ephemeral.",
    "Cherry blossom is loved in Japan partly because it's so ephemeral.",
    "Office fads are ephemeral, and nobody has mentioned the standing meetings since March."
  ],
  wrong: [
    {s: "Her contract is ephemeral: it runs for twelve months, with a chance of renewal.", why: "Ephemeral suggests something fleeting that fades away, not a job with a set end date.", fit: "temporary"},
    {s: "He kept his speech ephemeral, just two minutes, so people could get to the bar.", why: "Ephemeral describes things that quickly vanish, not something kept short on purpose.", fit: "brief"},
    {s: "The symptoms are ephemeral to the skin and don't affect any other organs.", why: "Ephemeral means short-lived. It isn't about being limited to one place.", fit: "confined"}
  ]
},

"Nebulous": {
  gap: [
    "The job ad was so ___ that after reading it twice I still couldn't tell what the company did.",
    "He's got some ___ plan to \"do something with boats\" when he retires.",
    "The treaty contains only a ___ promise to reduce emissions \"where appropriate\" at \"a suitable time\".",
    "Selectors gave a ___ reason for dropping her, something about \"balance\" and \"the right energy\".",
    "I asked about the delay and got a ___ answer about \"operational issues\" from the woman at the gate.",
    "Wellness is such a ___ idea that it can be used to sell anything from candles to knee surgery."
  ],
  right: [
    "The line between work and home became nebulous once the laptop moved onto the kitchen table.",
    "Her role started out fairly nebulous, so she wrote her own job description.",
    "The contract's wording is nebulous, and both sides read it differently."
  ],
  wrong: [
    {s: "The witness was nebulous about going to court, in case the gang found out where she lived.", why: "Nebulous means vague or unclear. It doesn't mean frightened.", fit: "nervous"},
    {s: "The bathroom mirror was too nebulous to shave in after her shower.", why: "Nebulous describes unclear ideas, not glass covered in steam.", fit: "foggy"},
    {s: "I've only got a nebulous amount of cash on me, about five dollars.", why: "Nebulous means vague. Five dollars is perfectly clear, just not much.", fit: "negligible"}
  ]
},

"Placated": {
  gap: [
    "The toddler was only ___ when we turned the car around and went back for the stuffed rabbit.",
    "A free upgrade ___ the honeymooners, whose room had been given to somebody else.",
    "Angry residents were not ___ by the council's offer of a new bench.",
    "Fans were briefly ___ by a big-name signing, but the booing started again a month later.",
    "Karen from accounts was eventually ___ with a written apology and a box of Haigh's chocolates.",
    "My brother had been furious about the car, but a full tank of petrol ___ him."
  ],
  right: [
    "The airline placated stranded passengers with meal vouchers and a hotel.",
    "She wouldn't be placated until the manager himself came out to say sorry.",
    "Investors were placated by a promise to cut costs."
  ],
  wrong: [
    {s: "She placated the rumours by posting a photo of the two of them together.", why: "You placate an angry person, not a rumour.", fit: "quashed"},
    {s: "The vet placated the horse before the operation so it wouldn't feel a thing.", why: "Placated means soothed out of anger, not put to sleep with drugs.", fit: "sedated"},
    {s: "The manager placated the staff into working Sundays by threatening their bonuses.", why: "Placated means calmed by giving something. Threats do the opposite.", fit: "pressured"}
  ]
},

"Propitiate": {
  gap: [
    "Villagers once left rice and flowers at the crater to ___ the volcano's angry god.",
    "He bought his wife tulips to ___ her after forgetting their anniversary for the second year running.",
    "The party dumped its tax plan to ___ furious back-benchers who were threatening to walk.",
    "Sailors would pour a tot of rum over the side to ___ the sea before a long crossing.",
    "I had to ___ the head chef with an apology and two free shifts before she'd let me back in the kitchen.",
    "The club sacked its manager mainly to ___ the fans, who'd been burning their season tickets."
  ],
  right: [
    "In the myth, the king offers his best horse to propitiate Poseidon.",
    "Nothing we do seems to propitiate the cat once she's been to the vet.",
    "The chief executive tried to propitiate angry shareholders by giving up his bonus."
  ],
  wrong: [
    {s: "Eating late and scrolling in bed can propitiate insomnia.", why: "Propitiate means to win back someone's favour, not to bring something on.", fit: "precipitate"},
    {s: "We need to propitiate the new recycling scheme so that more households join in.", why: "Propitiate means to appease someone who is offended, not to spread the word.", fit: "publicise"},
    {s: "I'm trying to propitiate basil from cuttings on the kitchen windowsill.", why: "Propitiate means to appease, not to grow new plants.", fit: "propagate"}
  ]
},

"Prostrated": {
  gap: [
    "The whole family was ___ by grief and had to leave the arrangements to a neighbour.",
    "Three runners were ___ by the heat and had to be carried off the course on stretchers.",
    "A stomach bug ___ half the tour group, and the temple visit went ahead with four people.",
    "Dad was ___ with a migraine, so we crept around the house in our socks.",
    "Staff were so ___ by the flu that the clinic had to shut for a week.",
    "The news ___ her: she took to her bed and didn't get up for days."
  ],
  right: [
    "Prostrated by exhaustion, the rescue crew slept where they fell.",
    "He was prostrated by malaria twice while working in the highlands.",
    "The widow was so prostrated that her doctor visited every morning."
  ],
  wrong: [
    {s: "The trip was prostrated until June because the passports hadn't arrived.", why: "Prostrated means laid low by illness or emotion. It has nothing to do with timing.", fit: "postponed"},
    {s: "I was a bit prostrated by the parking fee, but the concert was worth it.", why: "Prostrated means utterly overwhelmed, which is far too strong for a parking fee.", fit: "annoyed"},
    {s: "Heavy rain prostrated our plans for a beach wedding.", why: "Prostrated means laid low by illness or grief. It's used of people, not plans.", fit: "ruined"}
  ]
},

"Abashed": {
  gap: [
    "He looked thoroughly ___ when his own mother corrected him in front of the whole team.",
    "I felt rather ___ when the \"rude\" waiter turned out to be deaf.",
    "For once the minister seemed ___, going pink and staring at his notes as the recording was played.",
    "The puppy sat there looking ___, with half a cushion still hanging from its mouth.",
    "Caught singing into a hairbrush, my flatmate gave an ___ grin and shut the door.",
    "We were ___ to learn that we'd been photographing a private funeral, not a local festival."
  ],
  right: [
    "She laughed off the mistake, but her assistant looked thoroughly abashed.",
    "The referee was abashed enough to apologise to both captains afterwards.",
    "Somewhat abashed, he admitted he hadn't actually read the book."
  ],
  wrong: [
    {s: "The car's front panel was badly abashed in the accident.", why: "Abashed means embarrassed. It has nothing to do with dents.", fit: "bashed"},
    {s: "He's always been abashed around new people and prefers to stay at home.", why: "Abashed is embarrassment at a particular moment, not a lasting part of someone's nature.", fit: "shy"},
    {s: "The former treasurer was abashed by the association after stealing $80,000.", why: "Abashed means made to feel embarrassed, not publicly condemned.", fit: "denounced"}
  ]
},

"Assuage": {
  gap: [
    "The airline's statement did little to ___ passengers' fears about the faulty engines.",
    "I sent flowers to ___ my guilt about missing her birthday.",
    "Nothing the principal said could ___ parents' worries about the asbestos.",
    "A call from the hospital helped to ___ our anxiety, though nobody slept much that night.",
    "The club doctor tried to ___ concerns about the captain's knee, calling it \"just a knock\".",
    "To ___ his homesickness, he cooked his mum's dumplings every Sunday in a tiny London kitchen."
  ],
  right: [
    "The company hired extra guards to assuage concerns about safety.",
    "Talking to other parents helped assuage my sense that I was getting everything wrong.",
    "A long letter from his brother went some way to assuage his grief."
  ],
  wrong: [
    {s: "His job is to assuage voters to back the plan, one doorstep at a time.", why: "Assuage means to ease a bad feeling, not to win someone over.", fit: "persuade"},
    {s: "The pharmacist gave me a cream to assuage the infection, and it was gone in five days.", why: "Assuage means to ease or soothe. It doesn't mean to cure.", fit: "clear"},
    {s: "Before we bid on the house, an expert will assuage its value.", why: "Assuage means to ease worry or pain, not to work out what something is worth.", fit: "assess"}
  ]
},

"Lament": {
  gap: [
    "Older locals ___ the loss of the village shop, where you could buy a pie and hear all the gossip.",
    "Coaches often ___ that kids don't climb trees any more, and blame it for weak shoulders.",
    "We sat on the veranda to ___ the end of the holidays and finish the last of the cheese.",
    "Economists ___ the lack of investment in rail, and have been saying so for thirty years.",
    "Every time we meet, my friends ___ the closing of the nightclub where we all met.",
    "My manager likes to ___ the death of the long lunch, usually while eating a salad at his desk."
  ],
  right: [
    "Fans still lament the day the stadium's old wooden stand was pulled down.",
    "I lament the fact that I never learnt my grandmother's language.",
    "Many travellers lament how crowded Venice has become."
  ],
  wrong: [
    {s: "I'd like to lament about my meal: the soup was cold and the fish was raw.", why: "Lament means to express sorrow over a loss, not to report a problem you want fixed.", fit: "complain"},
    {s: "The neighbours lament that the fence belongs to them, but the survey says otherwise.", why: "Lament means to mourn or regret, not to argue a claim.", fit: "insist"},
    {s: "I lament to inform you that your library book is two days overdue.", why: "Lament means to mourn. It's far too sorrowful for a late library book.", fit: "regret"}
  ]
}

};
