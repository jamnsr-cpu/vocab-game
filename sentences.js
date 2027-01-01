// Sentences for each word, used by "Right or wrong?" and as examples after you answer.
// The word must match its entry in index.html exactly. A word with no entry here isn't used in Right or wrong?.
//   examples: 6 sentences that use the word correctly, only ever shown as examples
//   right:    3 sentences that use the word correctly
//   wrong:    3 sentences that misuse it. s = sentence, why = what's wrong, fit = a word that would work instead
// Add new sentences to the end of a list: the game remembers which ones you've seen by their position.
const SENTENCES = {

"Interminable": {
  examples: [
    "The Monday budget meeting felt interminable; by the third hour, two people had stopped pretending to take notes.",
    "After an interminable wait on the tarmac in Dubai, even the cabin crew had run out of apologies.",
    "The inquiry has been interminable, with a fifth extension announced this week and still no report in sight.",
    "I sat through interminable hold music before the bank told me I'd rung the wrong department.",
    "That last over seemed interminable: two no-balls, three reviews and a batter who kept retying his shoelaces.",
    "Putting the bunk bed together turned into an interminable hunt for one missing screw."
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
  examples: [
    "By mid-afternoon the heat in Broome had made everyone languid, and even the dogs barely lifted their heads as we passed.",
    "Her run-up looks almost languid, so batters are always shocked by how fast the ball arrives.",
    "Priya gave us a languid wave from the hammock and made no attempt to get up.",
    "The singer slowed the old disco hit right down and turned it into a languid, late-night ballad.",
    "It was one of those languid Sundays when breakfast drifts into lunch and nobody gets dressed.",
    "A languid mood settles over the office the week before Christmas, when emails take three days and lunches take three hours."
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
  examples: [
    "Our basset hound has such a lugubrious face that strangers stop to ask whether he's all right.",
    "Greg announced the new parking policy in such a lugubrious voice that half the office thought someone had died.",
    "The pub's piano player kept choosing lugubrious ballads until someone begged for a bit of ABBA.",
    "After a ninth straight loss, the coach gave a lugubrious press conference that sounded more like a eulogy.",
    "The treasurer's lugubrious speech about the economy left even her own side reaching for a stiff drink.",
    "Our guide at the old prison had a lugubrious manner, sighing before every date as if he'd known the inmates personally."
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
  examples: [
    "When the final episode ended I felt oddly bereft, as if a group of friends had moved overseas.",
    "With the bank, the bakery and the post office all gone, the main street looks bereft of life.",
    "Down by 40 at half-time, the team looked bereft of ideas and kept kicking the ball straight back.",
    "Mum was bereft when the last of us left home, and rang every night for a month.",
    "Losing Anika to a rival firm left the design team bereft, and nobody has the heart to clear her desk.",
    "We reached the campsite after dark and found it bereft of showers, signal and any sign of other people."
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
  examples: [
    "Standing beside Milford Sound at dawn, I felt an ineffable calm that none of my photos come close to capturing.",
    "There's an ineffable joy in hearing your baby laugh for the first time, and most parents give up trying to explain it.",
    "Critics have spent decades trying to pin down the ineffable quality in her voice that makes a room go silent.",
    "Ask any fan about that penalty shoot-out and they'll start a sentence, then shake their head, because the relief was ineffable.",
    "Nonna's ragu has some ineffable magic to it; we've copied the recipe exactly and can't say what's missing.",
    "Some workplaces have an ineffable sense of ease about them, and no consultant has ever managed to put it in a report."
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
  examples: [
    "The exultant crowd poured onto the field at full-time, and someone made off with a corner flag.",
    "Mei came out of the client pitch exultant, punched the air in the lift and rang her mum from the foyer.",
    "The independent gave an exultant victory speech to a hall full of volunteers in tears and party hats.",
    "My daughter let out an exultant shriek when she finally rode to the end of the driveway without wobbling.",
    "We were sweaty, blistered and exultant when we reached the summit and saw the whole coast laid out below.",
    "After six years of coming last, our trivia team was exultant, and we carried the meat tray home like the World Cup."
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
  examples: [
    "The children sat enraptured through the whole puppet show, and not one of them asked for a snack.",
    "We stood enraptured as the southern lights rippled overhead, forgetting how cold our feet were.",
    "Nobody touched their phone during her keynote; the whole conference was enraptured.",
    "Sam has been enraptured by the new baby since the first cuddle, and can talk about nothing else.",
    "Visitors have been so enraptured by the penguin chicks that the zoo has extended its opening hours.",
    "Even people who can't stand tennis were enraptured by that final, which finished at 2 am with half the country still watching."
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
  examples: [
    "Economists blame the country's malaise on flat wages, high rents and a general sense that nothing is improving.",
    "It started as a general malaise, nothing I could point to, and by Thursday I was in bed with a fever.",
    "Nobody has resigned yet, but there's a malaise in the office that free pizza isn't going to fix.",
    "The club's malaise runs deeper than one bad season: crowds are down, sponsors are drifting and the players look flat.",
    "Three months into backpacking, a strange malaise set in, and not even another waterfall could lift it.",
    "A kind of Sunday-night malaise creeps up on me around six o'clock, before I've even thought about Monday."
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
  examples: [
    "To our consternation, the hotel had no record of the booking and every other room in town was taken.",
    "The email ordering everyone back to the office five days a week caused consternation on every floor.",
    "There was consternation among commuters this morning when the last express ferry left twenty minutes early.",
    "The captain's decision to drop himself for the grand final caused consternation among fans.",
    "Much to the consternation of the bridesmaids, the cake arrived with another couple's names on it.",
    "I watched in consternation as my phone slid off the jetty and sank."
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
  examples: [
    "The former champions suffered the ignominy of losing 6–0 at home to a side that had only just been promoted.",
    "The senator resigned in ignominy after the expenses scandal, leaving by the back door to avoid the cameras.",
    "In a single week he went from Employee of the Year to the ignominy of being walked out by security.",
    "Nothing compares with the ignominy of your suitcase bursting open on the baggage carousel while 200 people watch.",
    "My friends will never let me forget the ignominy of being knocked out of the chilli-eating contest by my own grandmother.",
    "I had the ignominy of my card being declined for a $4 coffee, with half the street queued up behind me."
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
  examples: [
    "He felt no compunction about reading his sister's diary, and even corrected her spelling.",
    "The company cut 200 jobs the week before Christmas without a flicker of compunction.",
    "She has no compunction about taking the last slice, even when you're clearly reaching for it.",
    "The striker dived in the box, won the penalty and showed not the slightest compunction in the interview afterwards.",
    "Backpackers on that route will pocket the hostel's cutlery without compunction and call it a souvenir.",
    "I had a twinge of compunction about cancelling on Dave, but it was raining and I was already in my pyjamas."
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
  examples: [
    "He strolled into the exam twenty minutes late with the insouciance of someone who'd already seen the answers.",
    "With typical insouciance, she booked a one-way ticket to Peru and packed the night before.",
    "The teenager batted without a helmet against the quicks, and his insouciance drove his mother up the wall.",
    "The minister's breezy insouciance about the flood warnings looked terrible once the river broke its banks.",
    "I envy the insouciance of cats, who will knock a glass off the bench while looking you in the eye.",
    "The audit was due in an hour, but Theo ate his sandwich with complete insouciance while the rest of us panicked."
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
  examples: [
    "The cable car climbs at a vertiginous angle, and half the passengers ride it with their eyes shut.",
    "House prices have risen at such a vertiginous rate that first-home buyers feel sick just looking at the listings.",
    "She took the stage in vertiginous heels and somehow danced for two hours without falling off them.",
    "From the back row of the grandstand the drop is so vertiginous that I gripped the seat in front through every try.",
    "The start-up went from six staff to six hundred in a year, a vertiginous climb that left everyone's head spinning.",
    "Cleaning the gutters is fine until you look down from that vertiginous top rung."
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
  examples: [
    "Traffic crawled over the bridge at a funereal pace, as if we were all following a hearse.",
    "The office has been funereal since the redundancies, with everyone dressed in black and nobody saying a word.",
    "She turned up to the baby shower in such funereal black that my aunt quietly asked who had died.",
    "After the cup upset, the home dressing room was funereal: heads bowed, no music, just the sound of tape coming off.",
    "Our hotel in Transylvania had heavy purple drapes, lilies and dim lamps, and the whole effect was funereal.",
    "The newsreader put on his funereal voice, and we knew before he said it that the Queen was gone."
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
  examples: [
    "The mood in Parliament was sombre as members stood for a minute's silence for the victims.",
    "She wore a sombre navy suit to the hearing and left the bright earrings at home.",
    "The dawn service was a sombre start to the day, with only the bugle breaking the quiet.",
    "It was a sombre team meeting: two projects cancelled, and a reminder that the counselling line is open.",
    "There was a sombre guard of honour before kick-off for the club's former captain, who died on Tuesday.",
    "We laughed all the way through Berlin until the memorial, when the whole bus turned sombre and thoughtful."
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
  examples: [
    "The museum's most macabre exhibit is a row of shrunken heads, and it's always the busiest.",
    "He has a macabre hobby: he collects old photographs of people posing with their dead relatives.",
    "Police described the scene as macabre, with mannequins dressed in the missing man's clothes.",
    "Our ghost tour guide told one macabre story after another about the hangings in the town square.",
    "For her Halloween party she made a macabre cake shaped like a severed hand, and nobody wanted a finger.",
    "The stadium was built over an old plague pit, and that macabre fact comes up every time the home side loses."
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
  examples: [
    "The tabloid ran a lurid account of the affair, complete with hotel receipts and blurry photos.",
    "The paperback had a lurid cover with a screaming woman, a dripping knife and a title in red capitals.",
    "Everyone at the barbecue wanted the lurid details of the divorce, and Trish was happy to supply them.",
    "The trial produced weeks of lurid headlines about drugs, yachts and a missing heiress.",
    "The new away kit is a lurid orange and lime, and you can probably see it from space.",
    "The taxi driver filled the trip from the airport with lurid tales of crimes committed on every corner."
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
  examples: [
    "The detective is a saturnine loner with heavy brows who hasn't smiled since the first season.",
    "Our saturnine neighbour answers every cheerful hello with a scowl and goes back to his hedge.",
    "The new coach is a saturnine figure on the sideline, arms folded and glowering even when we're winning.",
    "She'd expected a jolly tour guide and got a saturnine man in a long coat who stared out the window between stops.",
    "The prime minister's saturnine portrait glares down at visitors as if they've tracked mud in.",
    "Our accountant is so saturnine that the one time he laughed, somebody put it in the minutes."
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
  examples: [
    "The physio had me lie supine on the mat and lift one knee at a time towards the ceiling.",
    "Critics accused the board of being supine, nodding through every pay rise the chief executive asked for.",
    "I found him supine on the trampoline at noon, counting clouds and ignoring the lawnmower.",
    "We spent our last day in Fiji supine on the sand with hats over our faces.",
    "Opposition MPs were so supine that the bill passed in an afternoon without a single question.",
    "The keeper lay supine in the goalmouth, staring at the sky while the other side celebrated."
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
  examples: [
    "The monks' rooms are austere: a bed, a chair, a hook on the wall and nothing else.",
    "The government's austere budget froze wages, cut libraries and cancelled the fireworks.",
    "His office is so austere that even the single pot plant looks like a guilty indulgence.",
    "Grandpa was an austere man who wore the same grey suit every Sunday and thought butter was for birthdays.",
    "The training camp was austere, with cold showers, plain rice and lights out at eight.",
    "The mountain hut was austere, but after nine hours in the snow a bare bench and a stove felt like the Ritz."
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
  examples: [
    "Inspectors found forty puppies living in squalid sheds, ankle-deep in their own mess.",
    "The hostel was so squalid that we slept in our clothes and wore thongs in the shower.",
    "The report described workers crammed into squalid huts with one blocked toilet between thirty people.",
    "His first share house was a squalid dump with mould on the ceiling and something living behind the fridge.",
    "It was a squalid little scandal involving a married official, a motel and the charity's credit card.",
    "The visitors' dressing room was squalid, with blocked drains, rats and a smell nobody could place."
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
  examples: [
    "After a year above a kebab shop, we've moved to a more salubrious part of town with a park and a bakery.",
    "Doctors used to send patients to the coast for its salubrious sea air.",
    "The pub isn't the most salubrious venue for a job interview, given the sticky carpet and the fight at the bar.",
    "The old boxing gym was hardly salubrious, but three world champions learnt their trade among the cockroaches.",
    "The spa town became famous for its salubrious springs, and visitors still come to drink the water.",
    "I tried to find a more salubrious habit than smoking, and ended up walking five kilometres a day."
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
  examples: [
    "A post-lunch torpor settled over the meeting, and by two o'clock even the presenter was yawning.",
    "The bats spend the winter in a state of torpor, with their hearts barely beating.",
    "In the January heat the whole town sank into a torpor that not even the ice cream van could break.",
    "The early goal jolted the crowd out of its torpor, and suddenly people were on their feet.",
    "Three days of Christmas leftovers had reduced the family to torpor, sprawled across every couch in the house.",
    "A shock poll finally shook the government out of its torpor and into actually doing something."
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
  examples: [
    "The beleaguered airline faces strikes, lawsuits and a fleet that's been grounded twice this month.",
    "Two sick kids, a broken washing machine and a visiting mother-in-law: no wonder Jo looked beleaguered.",
    "After six losses, the beleaguered coach faced yet another press conference about his future.",
    "Flood-hit farmers, already beleaguered by three years of drought, are asking for emergency loans.",
    "The beleaguered receptionist had four phones ringing, a queue out the door and a man shouting about his parking.",
    "At the border crossing, one beleaguered official was trying to stamp the passports of six busloads of tourists."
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
  examples: [
    "The closure of the local hospital galvanised the town, and 2,000 people marched within a week.",
    "Her half-time speech galvanised the side, and they came out and scored three tries in ten minutes.",
    "We'd talked about moving for years, but the rent increase finally galvanised us into action.",
    "The near miss at the crossing galvanised parents into painting their own signs that same afternoon.",
    "I'd been putting off learning Italian until a trip to Rome galvanised me into booking lessons.",
    "Losing its biggest client galvanised the agency, and within a month everyone was pitching like mad."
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
  examples: [
    "Buoyed by strong Christmas sales, the retailer plans to open ten new stores.",
    "We were tired and lost, but buoyed by the sight of a pub at the bottom of the valley.",
    "The team was buoyed by the return of its captain and played its best football in months.",
    "She'd been dreading chemo, but felt buoyed by the cards and casseroles that kept turning up.",
    "Buoyed by one good review, my flatmate has quit his job to write a second novel.",
    "I felt oddly buoyed after the school reunion, having learnt that everyone else was making it up too."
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
  examples: [
    "The kelpie gave us such an exuberant welcome that we both ended up sitting in the flower bed.",
    "Her exuberant dancing cleared a three-metre circle at every wedding.",
    "The ten-year-olds were so exuberant on the last day of school that the bus driver asked for danger money.",
    "Our exuberant guide sang, whooped and high-fived her way down the Zambezi.",
    "He's the most exuberant goal celebrator in the league: backflips, shirt off, the lot.",
    "The launch was exuberant, with confetti cannons, a brass band and the chief executive on roller skates."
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
  examples: [
    "Sandcastles are ephemeral by design, and that's half the fun of building one before the tide turns.",
    "Fame on social media is ephemeral: one week you're everywhere, the next nobody remembers your name.",
    "The desert bloom is ephemeral, so you have about ten days to see the flowers before they shrivel.",
    "The artist works in ice, and the ephemeral sculptures are usually puddles by closing time.",
    "Our summer friendship group proved ephemeral, and by April the chat had gone quiet for good.",
    "Sporting glory is ephemeral, and last month's hero is carrying the drinks today."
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
  examples: [
    "The job ad was so nebulous that after reading it twice I still couldn't tell what the company did.",
    "He's got some nebulous plan to \"do something with boats\" when he retires.",
    "The treaty contains only a nebulous promise to reduce emissions \"where appropriate\" at \"a suitable time\".",
    "Selectors gave a nebulous reason for dropping her, something about \"balance\" and \"the right energy\".",
    "I asked about the delay and got a nebulous answer about \"operational issues\" from the woman at the gate.",
    "Wellness is such a nebulous idea that it can be used to sell anything from candles to knee surgery."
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
  examples: [
    "The toddler was only placated when we turned the car around and went back for the stuffed rabbit.",
    "A free upgrade placated the honeymooners, whose room had been given to somebody else.",
    "Angry residents were not placated by the council's offer of a new bench.",
    "Fans were briefly placated by a big-name signing, but the booing started again a month later.",
    "Karen from accounts was eventually placated with a written apology and a box of Haigh's chocolates.",
    "My brother had been furious about the car, but a full tank of petrol placated him."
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
  examples: [
    "Villagers once left rice and flowers at the crater to propitiate the volcano's angry god.",
    "He bought his wife tulips to propitiate her after forgetting their anniversary for the second year running.",
    "The party dumped its tax plan to propitiate furious back-benchers who were threatening to walk.",
    "Sailors would pour a tot of rum over the side to propitiate the sea before a long crossing.",
    "I had to propitiate the head chef with an apology and two free shifts before she'd let me back in the kitchen.",
    "The club sacked its manager mainly to propitiate the fans, who'd been burning their season tickets."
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
  examples: [
    "The whole family was prostrated by grief and had to leave the arrangements to a neighbour.",
    "Three runners were prostrated by the heat and had to be carried off the course on stretchers.",
    "A stomach bug prostrated half the tour group, and the temple visit went ahead with four people.",
    "Dad was prostrated with a migraine, so we crept around the house in our socks.",
    "Staff were so prostrated by the flu that the clinic had to shut for a week.",
    "The news prostrated her: she took to her bed and didn't get up for days."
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
  examples: [
    "He looked thoroughly abashed when his own mother corrected him in front of the whole team.",
    "I felt rather abashed when the \"rude\" waiter turned out to be deaf.",
    "For once the minister seemed abashed, going pink and staring at his notes as the recording was played.",
    "The puppy sat there looking abashed, with half a cushion still hanging from its mouth.",
    "Caught singing into a hairbrush, my flatmate gave an abashed grin and shut the door.",
    "We were abashed to learn that we'd been photographing a private funeral, not a local festival."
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
  examples: [
    "The airline's statement did little to assuage passengers' fears about the faulty engines.",
    "I sent flowers to assuage my guilt about missing her birthday.",
    "Nothing the principal said could assuage parents' worries about the asbestos.",
    "A call from the hospital helped to assuage our anxiety, though nobody slept much that night.",
    "The club doctor tried to assuage concerns about the captain's knee, calling it \"just a knock\".",
    "To assuage his homesickness, he cooked his mum's dumplings every Sunday in a tiny London kitchen."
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
  examples: [
    "Older locals lament the loss of the village shop, where you could buy a pie and hear all the gossip.",
    "Coaches often lament that kids don't climb trees any more, and blame it for weak shoulders.",
    "We sat on the veranda to lament the end of the holidays and finish the last of the cheese.",
    "Economists lament the lack of investment in rail, and have been saying so for thirty years.",
    "Every time we meet, my friends lament the closing of the nightclub where we all met.",
    "My manager likes to lament the death of the long lunch, usually while eating a salad at his desk."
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
},

"Paroxysm": {
  examples: [
    "The joke set off a paroxysm of laughter so violent that she had to leave the cinema.",
    "He was seized by a paroxysm of coughing halfway through the eulogy and couldn't go on for a full minute.",
    "In a paroxysm of rage, the former number one smashed four racquets in the space of a minute.",
    "News of the ceasefire sent the city into a paroxysm of celebration, with horns and pots banging until dawn.",
    "One whiff of the durian stall sent my travelling companion into a paroxysm of sneezing.",
    "When the server crashed on launch day, the whole floor went into a paroxysm of panic."
  ],
  right: [
    "A paroxysm of jealousy made him hurl her phone into the pool.",
    "The toddler's tantrum ended as quickly as it began, one last paroxysm of screaming and then sleep.",
    "Whooping cough can bring on a paroxysm so violent that the patient cracks a rib."
  ],
  wrong: [
    {s: "It's a strange paroxysm that the busiest people are often the most relaxed.", why: "A paroxysm is a sudden outburst, not something that seems to contradict itself.", fit: "paradox"},
    {s: "He's had a paroxysm with golf since he was twelve and plays every weekend.", why: "A paroxysm is a sudden, short burst, not an interest that lasts for years.", fit: "fascination"},
    {s: "The new theory caused a paroxysm shift in the way we treat back pain.", why: "A paroxysm is a sudden outburst. A change in the way people think about something has another name.", fit: "paradigm"}
  ]
},

"Solicitude": {
  examples: [
    "The night nurse's solicitude was touching: she checked on him every hour and smuggled in a better pillow.",
    "After my operation the neighbours showed such solicitude that I had nine lasagnes in the freezer.",
    "Her mother's solicitude could be smothering, with three calls a day to ask if she was eating properly.",
    "The hotel manager hovered with great solicitude after I slipped, bringing ice, tea and a second opinion.",
    "The captain's solicitude for the injured rookie was obvious as he sat with her in the ambulance.",
    "My boss asked after my sick dad every morning, and that quiet solicitude is why I've stayed so long."
  ],
  right: [
    "He tucked the blanket around her knees with an old-fashioned solicitude.",
    "The minister's sudden solicitude for farmers had a lot to do with the coming election.",
    "I was grateful for their solicitude, but I really just wanted to be left alone with a book."
  ],
  wrong: [
    {s: "After a noisy week with the family, I crave a bit of solicitude and a long walk by myself.", why: "Solicitude is caring concern for someone, not time on your own.", fit: "solitude"},
    {s: "The charity survives on solicitude, with volunteers knocking on doors to ask for money.", why: "Solicitude is anxious care, not asking people for donations.", fit: "solicitation"},
    {s: "The architect showed real solicitude in solving the drainage problem with an old bathtub.", why: "Solicitude is concern for a person's wellbeing, not cleverness.", fit: "ingenuity"}
  ]
},

"Disquiet": {
  examples: [
    "There's growing disquiet among parents about how much data the school app collects.",
    "The chairman's sudden sale of his own shares caused some disquiet in the markets.",
    "I felt a faint disquiet when the guide locked the bus door behind us and wouldn't say why.",
    "The team kept winning, but there was disquiet in the stands about the way it was playing.",
    "Something about his too-cheerful voicemail filled me with disquiet, so I drove over to check on him.",
    "The plan to replace the help desk with a chatbot has caused real disquiet among staff."
  ],
  right: [
    "She couldn't explain her disquiet, but she didn't want to go back into that house.",
    "Public disquiet over the police shooting led to an independent inquiry.",
    "Doctors voiced their disquiet about the new drug long before it was withdrawn."
  ],
  wrong: [
    {s: "The disquiet from the flat upstairs kept us awake until three, mostly drums and furniture.", why: "Disquiet is a feeling of unease, not noise.", fit: "racket"},
    {s: "Please observe one minute's disquiet for those who lost their lives.", why: "Disquiet means unease, which is no kind of tribute.", fit: "silence"},
    {s: "He was overcome with disquiet when the gunman burst in, and couldn't move or speak.", why: "Disquiet is a low-level worry. It's far too mild for facing a gunman.", fit: "terror"}
  ]
},

"Wistful": {
  examples: [
    "She gave a wistful smile when the old song came on, and said they'd danced to it in Lisbon.",
    "Grandpa goes a bit wistful whenever we drive past the paddock where the farm used to be.",
    "He cast a wistful look at his old surfboard, then went back to changing the nappy.",
    "Now retired, the former champion sounded wistful as she described the noise of a home crowd.",
    "Scrolling through photos of last year's trip left me wistful and looking up flights I can't afford.",
    "At his farewell the boss turned wistful about the early days, when there were four of them in a garage."
  ],
  right: [
    "The film ends on a wistful note, with the two friends waving from different trains.",
    "There's something wistful about a beach town in winter, all shut kiosks and empty car parks.",
    "She sounded wistful when she talked about the year she nearly moved to Paris."
  ],
  wrong: [
    {s: "He's wistful that the loan will be approved, because the bank has already rung twice.", why: "Wistful is sad longing for something gone or out of reach, not expecting good news.", fit: "hopeful"},
    {s: "It was wistful of you to bring a spare umbrella. You saved us all from a soaking.", why: "Wistful means sadly longing. It isn't praise for thinking ahead.", fit: "thoughtful"},
    {s: "The widow was wistful at the funeral and had to be held up by her sons.", why: "Wistful is a gentle sadness tinged with longing. It's far too light for this.", fit: "distraught"}
  ]
},

"Dolorous": {
  examples: [
    "The cello's dolorous solo had half the audience reaching for tissues.",
    "From the cattle yards came the dolorous bellowing of cows calling for their calves.",
    "He told the dolorous tale of his marriage to anyone who'd stand still at the bar.",
    "The losing captain's dolorous face was on every back page the next morning.",
    "On the ferry we heard the dolorous sound of a foghorn, like something grieving out at sea.",
    "The obituary page is dolorous reading at the best of times, but that week it was unbearable."
  ],
  right: [
    "The statue shows a dolorous mother holding her son's body.",
    "She sang a dolorous ballad about a fisherman who never came home.",
    "His emails about the merger had a dolorous tone, as though he were writing from a shipwreck."
  ],
  wrong: [
    {s: "The climb up the bell tower was dolorous, with 600 steps and no handrail.", why: "Dolorous means full of sorrow, not hard work.", fit: "laborious"},
    {s: "The flight home was dolorous, with nine hours to fill and no working screens.", why: "Dolorous is about deep grief, not boredom.", fit: "tedious"},
    {s: "My team lost the pub quiz by a point, so I was a bit dolorous for five minutes.", why: "Dolorous means deeply sorrowful. It's much too heavy for a pub quiz.", fit: "glum"}
  ]
},

"Perturbation": {
  examples: [
    "To the perturbation of the passengers, the pilot came out and asked if anyone had a torch.",
    "The letter from the tax office caused her some perturbation until she saw it was a refund.",
    "He showed no perturbation when the lights failed, and simply carried on giving the speech in the dark.",
    "The coach watched his side throw away a 30-point lead with growing perturbation, chewing the lid off his pen.",
    "Much to my mother's perturbation, I announced over lunch that I'd be riding a motorbike to Darwin.",
    "There was some perturbation in the foreign ministry when the ambassador's private emails turned up online."
  ],
  right: [
    "Her voice stayed calm, but the tapping foot gave away her perturbation.",
    "The strange knocking in the walls caused the new tenants a good deal of perturbation.",
    "He read the medical report with growing perturbation and then rang his brother."
  ],
  wrong: [
    {s: "Through sheer perturbation, she finished the marathon on a sprained ankle.", why: "Perturbation is anxiety, not refusing to give up.", fit: "perseverance"},
    {s: "The perturbation of the bread dough takes about an hour in a warm kitchen.", why: "Perturbation is mental unease. It has nothing to do with yeast.", fit: "fermentation"},
    {s: "It was pure perturbation when our daughter was born, and I've never been so happy.", why: "Perturbation is anxiety, so it doesn't suit the happiest day of your life.", fit: "joy"}
  ]
},

"Contrition": {
  examples: [
    "The judge reduced the sentence because of his genuine contrition and his letter to the victim.",
    "He turned up at my door with flowers, a repaired fence and a look of deep contrition.",
    "The chief executive's apology had plenty of legal wording but not much contrition.",
    "As a sign of contrition, the player donated his match fee to the opponent he'd injured.",
    "Medieval pilgrims walked barefoot to the shrine as an act of contrition for their sins.",
    "My daughter's contrition lasted until she realised saying sorry didn't get the iPad back."
  ],
  right: [
    "There were tears of contrition when he admitted reading her messages.",
    "The bank's public show of contrition came only after the royal commission.",
    "A little contrition would have gone a long way, but she insisted it was everyone else's fault."
  ],
  wrong: [
    {s: "The new road will ease the contrition at the city end of the bridge.", why: "Contrition is remorse, not a bottleneck.", fit: "constriction"},
    {s: "I felt contrition for the lost tourists, so I walked them to their hotel.", why: "Contrition is remorse for your own wrongdoing, not feeling sorry for someone else.", fit: "sympathy"},
    {s: "There's a contrition between what he says about the climate and the car he drives.", why: "Contrition is remorse, not two things that don't match.", fit: "contradiction"}
  ]
},

"Ardently": {
  examples: [
    "She campaigned so ardently for the whales that she once chained herself to a harpoon ship.",
    "He ardently believes that pineapple belongs on pizza, and will fight you at a barbecue over it.",
    "They wrote to each other ardently for three years before they finally met at Heathrow.",
    "She supports the club so ardently that she's had its crest tattooed on both calves.",
    "The senator has ardently defended public housing ever since growing up in it.",
    "I work with a man who is ardently devoted to spreadsheets and speaks of pivot tables with tears in his eyes."
  ],
  right: [
    "He ardently hoped she'd say yes, and had already booked the restaurant.",
    "The suffragettes fought ardently for the vote, and many went to prison for it.",
    "My aunt ardently supports the local theatre and has seen every show since 1987."
  ],
  wrong: [
    {s: "We ardently climbed the last hundred metres, stopping every few steps to get our breath.", why: "Ardently means with passion, not with great effort.", fit: "arduously"},
    {s: "I ardently agree that we should move the meeting to Tuesday.", why: "Ardently is for burning passion. It's over the top for moving a meeting.", fit: "certainly"},
    {s: "He's ardently allergic to shellfish and carries an EpiPen everywhere.", why: "Ardently describes passionate feeling, not how serious a medical condition is.", fit: "severely"}
  ]
},

"Propitious": {
  examples: [
    "With interest rates falling, it seemed a propitious moment to open the second shop.",
    "The sailors waited three days for a propitious wind before setting out for Hobart.",
    "Meeting your future in-laws while covered in fish guts is not the most propitious start.",
    "A dry pitch and a short boundary made conditions propitious for a big score.",
    "The peace talks began at a propitious time, with both sides tired and both leaders newly elected.",
    "The astrologer picked a propitious date for the wedding, and it rained the entire day."
  ],
  right: [
    "The signs were propitious: clear skies, a full tank and no road works.",
    "She waited for a propitious moment to ask for a pay rise, and found it after the awards night.",
    "It wasn't a propitious beginning, but the business now has forty staff."
  ],
  wrong: [
    {s: "He's always been propitious and wins the meat raffle nearly every week.", why: "Propitious describes promising conditions, not a person who has good luck.", fit: "lucky"},
    {s: "Make sure you wear propitious shoes for the hike, because the track is rocky.", why: "Propitious means promising success, not right for the job.", fit: "suitable"},
    {s: "The comet sighting was so propitious that it only happens once in 300 years.", why: "Propitious means favourable, not uncommon.", fit: "rare"}
  ]
},

"Sanguine": {
  examples: [
    "Most economists expect a recession, but the treasurer is surprisingly sanguine about next year.",
    "Half the crew was seasick, yet the skipper remained sanguine about reaching port by nightfall.",
    "I wish I could be as sanguine as my sister, who's sure the lost passport will simply turn up.",
    "Three injured and two suspended, but the coach was sanguine about Saturday's final.",
    "The surgeon was sanguine about his chances, and told us to start planning the holiday.",
    "Our real estate agent stayed sanguine even after the open home where nobody came."
  ],
  right: [
    "Investors are less sanguine about the company now that its founder has left.",
    "She's fairly sanguine about turning forty, and says the best years are ahead.",
    "Despite the delays, organisers are sanguine that the stadium will open on time."
  ],
  wrong: [
    {s: "It was a sanguine debate that ended with two MPs being thrown out of the chamber.", why: "Sanguine means optimistic, not angry and fierce.", fit: "heated"},
    {s: "We listened to sanguine whale music and nearly fell asleep on the massage tables.", why: "Sanguine means optimistic, not calming.", fit: "soothing"},
    {s: "She's very sanguine at parties and will happily talk to anyone.", why: "Sanguine is about expecting things to go well, not liking company.", fit: "sociable"}
  ]
},

"Velleity": {
  examples: [
    "Learning the piano was never more than a velleity: I thought about it every January and never touched a key.",
    "He talks about writing a novel, but it's a velleity, not a plan, and there isn't a page to show for it.",
    "My idea of walking the Camino remains a velleity, pleasant to mention at dinner and no trouble at all.",
    "The government's interest in tax reform is a mere velleity, raised in speeches and dropped by lunchtime.",
    "Going back to uni was a passing velleity that faded before I'd even found the application form.",
    "She had a vague velleity to take up rowing, but not one strong enough to set an alarm for."
  ],
  right: [
    "Most gym memberships begin as a velleity and end as a direct debit.",
    "I felt a brief velleity to tidy the garage, so I sat down until it passed.",
    "Between a velleity and a decision lies an awful lot of couch."
  ],
  wrong: [
    {s: "She has a burning velleity to win gold and trains six hours a day.", why: "A velleity is a wish too weak to act on, and this athlete is acting on it daily.", fit: "ambition"},
    {s: "The car reached a velleity of 200 kilometres an hour on the back straight.", why: "A velleity is a faint wish, not a speed.", fit: "velocity"},
    {s: "He has the velleity of a politician, changing his views with every poll.", why: "A velleity is a weak wish, not a habit of changing your mind.", fit: "fickleness"}
  ]
},

"Indolent": {
  examples: [
    "We spent an indolent week by the pool, too lazy even to walk to the buffet.",
    "The indolent student handed in one essay all year, and that was mostly pictures.",
    "My indolent flatmate will step over a full bin for days rather than carry it downstairs.",
    "The winger is gifted but indolent, and hasn't chased a ball back since March.",
    "The report blamed indolent officials who'd watched the cricket all day while the warnings piled up unread.",
    "Our cat is so indolent that he watches mice go by as if they were television."
  ],
  right: [
    "He grew indolent after winning the lottery, and rarely got up before noon.",
    "It was an indolent sort of afternoon, all cricket on the radio and cold beer.",
    "She isn't indolent, she just doesn't see why the ironing matters."
  ],
  wrong: [
    {s: "The indolent child told the teacher to get lost and was sent to the office.", why: "Indolent means lazy, not rude.", fit: "insolent"},
    {s: "He's been indolent since the accident and uses a wheelchair to get around.", why: "Indolent means avoiding effort by choice. Applying it to an injured person is insulting and wrong.", fit: "immobile"},
    {s: "The factory has sat indolent since 2015, with weeds growing through the loading dock.", why: "Indolent describes lazy people or lazy days, not a building that isn't being used.", fit: "idle"}
  ]
},

"Feckless": {
  examples: [
    "Her feckless brother has lost three jobs this year and borrowed money from everyone at the table.",
    "The inquiry blamed a feckless management that ignored every warning and blamed the weather.",
    "Their feckless father forgot them at school twice in one week and spent the lunch money on a bet.",
    "Fans are sick of a feckless board that changes coaches every season and fixes nothing.",
    "Our feckless tour leader lost the tickets, missed the bus and then asked us for a loan.",
    "The novel's feckless hero drifts from couch to couch, always about to sort himself out."
  ],
  right: [
    "The feckless landlord hasn't fixed the heater in two winters and can't remember which house it's in.",
    "She was tired of cleaning up after her feckless housemates.",
    "Critics called it a feckless response from a government that had run out of ideas."
  ],
  wrong: [
    {s: "The feckless stuntman rode his bike between two moving trucks.", why: "Feckless means irresponsible and useless, not brave.", fit: "fearless"},
    {s: "She felt feckless as she watched the flames from across the road, with nothing she could do.", why: "Feckless blames someone for being useless. Here, nobody could have helped.", fit: "helpless"},
    {s: "It was a feckless murder, and the whole country was shocked by the details.", why: "Feckless means hopelessly irresponsible, which is far too mild for a killing.", fit: "senseless"}
  ]
},

"Churlish": {
  examples: [
    "It would be churlish to complain about the free tickets, even if we were sitting behind a pole.",
    "He refused to shake his opponent's hand, and even his own fans thought it was churlish.",
    "It seemed churlish not to eat the dinner our hosts had spent all day cooking, so I had thirds.",
    "The minister's churlish reply, \"Ask someone who cares\", was all over the news by lunchtime.",
    "I know it's churlish of me, but when they sang at my desk I just wanted them to go away.",
    "The innkeeper was so churlish that he threw our key across the counter and went back to his paper."
  ],
  right: [
    "It felt churlish to point out the spelling mistake on my own birthday cake.",
    "His churlish behaviour at the wedding meant nobody invited him to the next one.",
    "She gave a churlish grunt when I held the door for her."
  ],
  wrong: [
    {s: "Her churlish sense of humour still has her giggling at whoopee cushions at fifty.", why: "Churlish means rude and ungracious, not silly in a young way.", fit: "childish"},
    {s: "The sea was too churlish for swimming, with waves breaking right over the jetty.", why: "Churlish describes bad manners, not rough water.", fit: "choppy"},
    {s: "The warden's churlish treatment of prisoners left two of them in hospital.", why: "Churlish is about being rude. Putting people in hospital goes far beyond bad manners.", fit: "brutal"}
  ]
},

"Impudent/Impertinent": {
  examples: [
    "An impudent ten-year-old asked the prime minister how much she got paid and whether she was worth it.",
    "The new intern was impudent enough to tell the chief executive his tie was a mistake.",
    "It was impudent of the waiter to ask whether my date was my father.",
    "He was sent off for an impudent remark about the referee's eyesight.",
    "The border guard did not enjoy my friend's impudent question about his moustache.",
    "My teenage son gave an impudent grin and asked what I planned to do about it."
  ],
  right: [
    "The reporter's impertinent question about his weight ended the interview.",
    "The impudent seagull took a chip straight out of my hand and came back for the sauce.",
    "She thought it was impertinent for a stranger to ask when she was having children."
  ],
  wrong: [
    {s: "Her impertinent questions got straight to the heart of the issue, and the panel thanked her for them.", why: "Impertinent means rude. These questions were relevant and welcome.", fit: "pertinent"},
    {s: "It would be impudent to drive home after that much wine.", why: "Impudent means cheeky and disrespectful, not unwise.", fit: "imprudent"},
    {s: "It was impudent of the gang to hold the family at gunpoint for six hours.", why: "Impudent is for cheek and bad manners, not a violent crime.", fit: "monstrous"}
  ]
},

"Uncouth": {
  examples: [
    "Dad thinks it's uncouth to answer your phone at the table, and even worse to do it with your mouth full.",
    "The senator apologised for the uncouth joke he'd told at the charity lunch.",
    "Our uncouth dinner guest burped, wiped his hands on the tablecloth and asked what was for dessert.",
    "The crowd at the darts was loud and uncouth, and I loved every minute of it.",
    "On the train a pair of uncouth tourists clipped their toenails all the way to Florence.",
    "He's a brilliant programmer but so uncouth that they never let him meet the clients."
  ],
  right: [
    "She found his habit of spitting in the street thoroughly uncouth.",
    "In the film, an uncouth trucker is taught table manners by a duchess.",
    "It's considered uncouth in Japan to stick your chopsticks upright in your rice."
  ],
  wrong: [
    {s: "The room was cold and uncouth, with paint tins stacked where the bed should have been.", why: "Uncouth describes bad manners, not an unfinished room.", fit: "uninviting"},
    {s: "I feel uncouth about leaving the kids with someone we've never met.", why: "Uncouth means lacking manners, not worried.", fit: "uneasy"},
    {s: "It's uncouth for snow to fall this early in the year.", why: "Uncouth means ill-mannered, not out of the ordinary.", fit: "uncommon"}
  ]
},

"Rebarbative": {
  examples: [
    "His manner was so rebarbative that even people who agreed with him moved to another table.",
    "The building is a rebarbative slab of stained concrete that tourists cross the road to avoid.",
    "The policy document is written in such rebarbative jargon that nobody has got past page three.",
    "The fermented shark had a rebarbative smell, and our host was the only one who went back for more.",
    "He was a great batter but a rebarbative teammate, and no club wanted him for more than a season.",
    "The critic praised the novel's ideas but found its narrator so rebarbative that she threw the book across the room."
  ],
  right: [
    "She has a gift for making even rebarbative subjects like tax law seem fun.",
    "The comedian's rebarbative stage act drives out half the audience by the interval, and he counts it as a success.",
    "The estate's rebarbative gates, all spikes and warning signs, do their job well."
  ],
  wrong: [
    {s: "He made a quick rebarbative comment that had the whole table laughing.", why: "Rebarbative means repellent, not sharp and funny.", fit: "witty"},
    {s: "After his stroke he spent six months in rebarbative therapy learning to walk again.", why: "Rebarbative means off-putting. It has nothing to do with recovery.", fit: "rehabilitative"},
    {s: "The ointment is mildly rebarbative, so it keeps the mosquitoes off for an hour or two.", why: "Rebarbative describes things people find hideous or off-putting, not an insect spray.", fit: "repellent"}
  ]
},

"Emulous": {
  examples: [
    "The two sisters were emulous from birth, and if one learnt to juggle, the other had to learn with knives.",
    "The scholarship kids were an emulous bunch who compared marks before they'd even sat down.",
    "Emulous of her older brother's medals, she was in the pool by five every morning.",
    "The rival bakeries are so emulous that when one wins a pie award, the other enters six pies the next year.",
    "The space race was fuelled by two emulous superpowers, each desperate to outdo the other.",
    "Backpackers can be oddly emulous, each claiming to have slept somewhere worse than the last."
  ],
  right: [
    "Emulous of his famous father, he trained as a racing driver.",
    "The class was emulous rather than friendly, and nobody shared their notes.",
    "An emulous streak runs through the family, so Monopoly is banned at Christmas."
  ],
  wrong: [
    {s: "The sauce should be smooth and emulous, so add the oil slowly while you whisk.", why: "Emulous means eager to match or beat a rival. Blending oil and water is a different word.", fit: "emulsified"},
    {s: "We got an emulous welcome from the villagers, with songs, flowers and dancing.", why: "Emulous means keen to outdo someone, not warm and eager.", fit: "effusive"},
    {s: "The twins are so emulous that even their mother mixes them up.", why: "Emulous means driven to rival each other, not looking the same.", fit: "alike"}
  ]
},

"Fickle": {
  examples: [
    "Melbourne's weather is so fickle that you can get sunburnt and hailed on in the same hour.",
    "TV audiences are fickle: last year's favourite show can be axed by March.",
    "The fans are fickle, singing his name one week and booing him the next.",
    "Alpine winds are fickle, so our guide checked the forecast every half hour before we set out.",
    "Shoppers have become so fickle that no brand can count on them for more than a season.",
    "Toddlers are fickle friends: you're adored until somebody else turns up with a biscuit."
  ],
  right: [
    "Fashion is fickle, which is why I never throw anything out.",
    "Luck proved fickle, and by midnight he'd lost everything he'd won.",
    "Voters in the outer suburbs are famously fickle and decide most elections."
  ],
  wrong: [
    {s: "This lock is a bit fickle, so you have to lift the handle as you turn the key.", why: "Fickle means changing loyalties or moods, not awkward to use.", fit: "finicky"},
    {s: "He's a fickle eater who's had the same plain pasta every night for years.", why: "Fickle means always changing. Someone who never varies is the opposite.", fit: "fussy"},
    {s: "The witness was too fickle to testify, so they played a recording to spare her the stress.", why: "Fickle means likely to change your mind, not easily hurt.", fit: "fragile"}
  ]
},

"Mercurial": {
  examples: [
    "The mercurial striker can win a match on his own or get sent off in the first ten minutes.",
    "Her boss is so mercurial that staff check with his assistant what kind of mood he's in before they knock.",
    "The band's mercurial singer walked off stage twice, came back both times and then played for three hours.",
    "Diplomats struggled to deal with a mercurial president who changed his position between breakfast and lunch.",
    "Travelling with my mercurial cousin means planning for champagne and tears on the same day.",
    "My teenager is at a mercurial age: sunshine at breakfast, slammed doors by dinner."
  ],
  right: [
    "He was a mercurial genius who painted ten canvases in a week and then nothing for a year.",
    "Her mercurial temper made her thrilling to watch and hard to live with.",
    "The market has been mercurial this year, swinging wildly on every rumour."
  ],
  wrong: [
    {s: "She's mercurial with a needle and can hem a dress in ten minutes.", why: "Mercurial is about sudden changes in mood or behaviour, not skill with your hands.", fit: "dexterous"},
    {s: "He takes a mercurial approach to the job and only ever does it for the money.", why: "Mercurial means changeable, not driven by money.", fit: "mercenary"},
    {s: "The courier service is mercurial, and my parcel arrived the same day.", why: "Mercurial means unpredictable. It isn't a compliment about speed.", fit: "speedy"}
  ]
},

"Taciturn": {
  examples: [
    "My grandfather was so taciturn that his wedding speech was \"Thanks for coming\".",
    "The taciturn farmer answered every question with a nod and went back to his fence.",
    "Our driver was a taciturn man who said nothing between Alice Springs and Uluru except \"Roo\".",
    "She's taciturn in meetings, so when she finally speaks the whole room stops to listen.",
    "The normally taciturn coach shocked reporters by talking for twenty minutes straight.",
    "Police described the suspect as a taciturn loner who never spoke to his neighbours."
  ],
  right: [
    "He's taciturn with strangers, but you can't shut him up about trains.",
    "Two taciturn fishermen sat side by side all morning without a word.",
    "Her taciturn husband let her tell the story and smiled at the funny parts."
  ],
  wrong: [
    {s: "We have a taciturn agreement that whoever cooks doesn't have to wash up.", why: "Taciturn describes a person who says little, not something understood without being said.", fit: "tacit"},
    {s: "She was taciturn for a week after her tonsils came out, because it hurt to speak.", why: "Taciturn describes someone who says little by nature, not someone who can't talk.", fit: "silent"},
    {s: "The library is the most taciturn place on campus, so I study there.", why: "Taciturn describes people who don't talk much, not places without noise.", fit: "peaceful"}
  ]
},

"Fastidious": {
  examples: [
    "He's so fastidious about his car that passengers have to take their shoes off.",
    "The lab needs someone fastidious, because a single speck of dust can ruin a month's work.",
    "She's a fastidious packer who rolls every sock and labels the bags by day.",
    "The restorer's fastidious work on the painting took four years and a brush with three hairs.",
    "My flatmate is fastidious about the kitchen and will rewash a glass you've just washed.",
    "The batter's fastidious routine involves eleven taps of the bat and three tugs of each glove."
  ],
  right: [
    "Cats are fastidious animals and spend half their waking hours washing.",
    "He was a fastidious dresser who ironed his jeans.",
    "The editor is fastidious about commas and will ring you at home over one."
  ],
  wrong: [
    {s: "He's a fastidious worker who finishes twice as much as anyone else by lunchtime.", why: "Fastidious means fussy about detail, which usually slows people down.", fit: "fast"},
    {s: "The doctors were fastidious that the baby would be fine by the weekend.", why: "Fastidious means careful and hard to please, not sure of something.", fit: "confident"},
    {s: "She keeps up a fastidious friendship with six girls from school, 40 years on.", why: "Fastidious means fussy about detail, not long-lasting and loyal.", fit: "steadfast"}
  ]
},

"Unkempt": {
  examples: [
    "He turned up to court looking unkempt, with a three-week beard and egg on his tie.",
    "The house was easy to spot by its unkempt lawn, which had swallowed a whole tricycle.",
    "After four days on the trail we were so unkempt that the cafe asked if we could sit outside.",
    "The unkempt professor wore odd shoes and hadn't met a comb since 1994.",
    "The fielder's unkempt hair and baggy trousers made him a cult hero with the crowd.",
    "Reporters noticed that the minister looked tired and unkempt, as if he'd slept in the office."
  ],
  right: [
    "The dog came back from the creek wet, happy and thoroughly unkempt.",
    "Weeds and ivy gave the cemetery an unkempt look that visitors rather liked.",
    "I answered the door unkempt and in a dressing gown, and it was the new neighbours."
  ],
  wrong: [
    {s: "The promise went unkempt, and we never did get that trip to Disneyland.", why: "Unkempt means scruffy, not failed to happen.", fit: "unfulfilled"},
    {s: "His unkempt remarks about her weight ruined the dinner.", why: "Unkempt describes a scruffy look, not hurtful comments.", fit: "tactless"},
    {s: "It was an unkempt flat with a great view, just waiting for somebody to move in.", why: "Unkempt means messy and uncared for, not empty.", fit: "unoccupied"}
  ]
},

"Grobian": {
  examples: [
    "My uncle is a proud grobian who belches the alphabet and eats gravy with his hands.",
    "The etiquette teacher's worst pupil was a grobian who blew his nose on the napkin and then folded it again.",
    "The coach was a grobian of the old school, all spitting, swearing and towel-flicking.",
    "Critics call the billionaire a grobian who insults women and brags with his mouth full.",
    "In the boardroom he's all charm, but on the golf course he's a grobian who kicks his clubs and abuses the caddies.",
    "Our cabin mate on the sleeper train was a grobian who picked his teeth with my room key."
  ],
  right: [
    "The comic novel follows a grobian let loose at a duke's dinner party.",
    "She married a grobian, and has spent thirty years apologising to waiters.",
    "Only a grobian would put his boots on the table at a christening."
  ],
  wrong: [
    {s: "He's a real grobian and never misses an opening night at the opera.", why: "A grobian is a crude, loutish person, not someone with refined tastes.", fit: "aesthete"},
    {s: "The new goalkeeper is a two-metre grobian with the gentlest manners you'll ever meet.", why: "A grobian is someone with coarse manners. Size has nothing to do with it.", fit: "giant"},
    {s: "The store's new mascot is a friendly grobian with green fur and a tail.", why: "A grobian is a badly behaved person, not a small mischievous creature.", fit: "gremlin"}
  ]
},

"Supercilious": {
  examples: [
    "The supercilious sommelier raised one eyebrow when I asked for the second-cheapest red.",
    "She read my essay with a supercilious smile and asked whether English was my first language.",
    "The minister's supercilious tone towards regional reporters cost him a lot of votes.",
    "He has a supercilious way of saying \"interesting\" that makes you feel like a slow child.",
    "The visitors' captain gave a supercilious shrug about our little ground, and then lost by eight wickets.",
    "At the boutique in Milan, a supercilious assistant looked me up and down and said they had nothing in my size."
  ],
  right: [
    "Camels always look supercilious, as if you've said something stupid.",
    "His supercilious emails correct everyone's grammar and copy in the boss.",
    "I can't stand that supercilious wine critic who sneers at anything under $80."
  ],
  wrong: [
    {s: "Don't worry about supercilious details like the font until we've agreed on the message.", why: "Supercilious means looking down on people, not minor or on the surface.", fit: "superficial"},
    {s: "He's supercilious and won't walk under a ladder or stay on the thirteenth floor.", why: "Supercilious means haughty, not scared of bad luck.", fit: "superstitious"},
    {s: "We were treated to a supercilious meal at the best table in the house.", why: "Supercilious means arrogant. It isn't praise.", fit: "superb"}
  ]
},

"Gallant": {
  examples: [
    "He made a gallant attempt to save the picnic, holding the umbrella over the food while he got drenched.",
    "Down to nine players, the minnows put up a gallant fight and lost by a single goal.",
    "A gallant stranger gave up his seat on the night train so my grandmother could lie down.",
    "The medal honours the nurse's gallant service under fire in two wars.",
    "It was gallant of Marcus to walk everyone to their cars in the rain before getting his own.",
    "My manager made the gallant gesture of taking the blame for a mistake that was entirely mine."
  ],
  right: [
    "The crew's gallant efforts kept the burning ferry afloat long enough for everyone to get off.",
    "Ever gallant, he stood up whenever a guest came to the table.",
    "She gave a gallant smile and said she hadn't wanted to win the raffle anyway."
  ],
  wrong: [
    {s: "The wedding was gallant, with crystal chandeliers and a string quartet.", why: "Gallant describes brave or courteous people and deeds, not stylish surroundings.", fit: "elegant"},
    {s: "The thieves were gallant enough to rob the police station in broad daylight.", why: "Gallant bravery is noble. Cheeky crime needs a less flattering word.", fit: "brazen"},
    {s: "She was gallant about her cooking and told everyone it was the best in town.", why: "Gallant means brave and courteous, not full of praise for yourself.", fit: "boastful"}
  ]
},

"Loquacious": {
  examples: [
    "My loquacious seatmate had covered three marriages and a hip replacement before we'd left Singapore.",
    "The barber is so loquacious that a quick trim takes an hour and includes his views on the tax system.",
    "Two wines turn my usually shy sister into a loquacious storyteller who won't let anyone else get a word in.",
    "The senator was so loquacious that his own party brought in a stopwatch.",
    "Our loquacious tour guide talked all the way up the mountain, even when the rest of us couldn't breathe.",
    "The cricket commentator is famously loquacious, and can fill a two-hour rain delay without drawing breath."
  ],
  right: [
    "The parrot became quite loquacious once it had learnt to copy the microwave.",
    "Meetings run long whenever the loquacious head of marketing is in the room.",
    "He's loquacious on the phone but hardly says a word in person."
  ],
  wrong: [
    {s: "The house is in a loquacious spot, close to the beach, the shops and the train.", why: "Loquacious means talkative, not well placed.", fit: "convenient"},
    {s: "The reviewers were loquacious about the restaurant and gave it five stars.", why: "Loquacious means talking a lot in general, not praising something.", fit: "effusive"},
    {s: "He gets a bit loquacious on the dance floor, and last time he knocked over two tables.", why: "Loquacious means talkative, not wild and clumsy.", fit: "boisterous"}
  ]
},

"Capricious": {
  examples: [
    "The capricious landlord banned bicycles on Monday, allowed them on Tuesday and banned visitors on Wednesday.",
    "The old king was capricious, and the jester he'd knighted at breakfast was in the dungeon by dinner.",
    "The wind on the harbour is capricious, and it flipped two boats that had been gliding along a minute before.",
    "Her capricious boss approved the budget, tore it up and approved it again, all in the same afternoon.",
    "The selection panel has been so capricious this season that no player knows from week to week if they're in.",
    "My capricious cat demands to go out, stares at the open door and then sits down."
  ],
  right: [
    "The judge ruled that the visa decision was capricious and sent it back to the department.",
    "Fame is capricious, and it skipped over the best singer in the band.",
    "We planned the hike around the region's capricious weather and packed for all four seasons."
  ],
  wrong: [
    {s: "The apartment is surprisingly capricious, with room for a dining table and a piano.", why: "Capricious means changing on a whim, not roomy.", fit: "capacious"},
    {s: "It was a capricious plan that took the gang eighteen months to put together.", why: "Capricious means done on a whim. Eighteen months of plotting is the opposite.", fit: "calculated"},
    {s: "He told a capricious story about his holiday that had us all in tears of laughter.", why: "Capricious means unpredictable and changeable, not funny.", fit: "hilarious"}
  ]
},

"Obdurate": {
  examples: [
    "We begged, bargained and brought cake, but the building manager was obdurate: no dogs, ever.",
    "Despite a month of protests the minister remained obdurate, and the trees came down on Friday.",
    "The umpire was obdurate, and no amount of arms in the air was going to change his mind.",
    "My father was obdurate about the thermostat and wouldn't move it a single degree, even in June.",
    "The airline stayed obdurate, refusing to refund a ticket for a flight it had cancelled itself.",
    "Three colleagues tried to talk her out of resigning, but she was obdurate and had already packed her desk."
  ],
  right: [
    "The obdurate old farmer turned down every offer from the motorway's builders.",
    "He remained obdurate under questioning and never admitted a thing.",
    "Her obdurate refusal to see a doctor worried the whole family."
  ],
  wrong: [
    {s: "The paint is obdurate and should last ten years in full sun.", why: "Obdurate describes people who won't budge, not materials that last well.", fit: "durable"},
    {s: "Her obdurate study habits got her into medicine, with two hours of revision every night.", why: "Obdurate means stubbornly refusing to change your mind, not hard-working.", fit: "diligent"},
    {s: "The instructions were so obdurate that it took us all day to build the wardrobe.", why: "Obdurate means stubborn, not hard to understand.", fit: "obscure"}
  ]
},

"Truculent": {
  examples: [
    "The truculent customer jabbed his finger at the sign and dared the cashier to call security.",
    "A truculent teenager slouched in the front seat, daring anyone to mention the school report.",
    "The ambassador's truculent speech, full of threats and table-thumping, ended any hope of a deal.",
    "He was so truculent after the match that two teammates had to steer him away from the referee.",
    "A truculent bouncer squared up to us before we'd even got our ID out.",
    "Our camel was a truculent beast that spat, kicked and tried to bite the guide."
  ],
  right: [
    "She gets truculent when she's tired and will pick a fight over the remote.",
    "The union boss struck a truculent tone, promising strikes if the offer wasn't doubled.",
    "His truculent replies to polite emails have put the whole team offside."
  ],
  wrong: [
    {s: "The bread had a lovely truculent crust that crackled when you cut it.", why: "Truculent describes people spoiling for a fight, not crisp food.", fit: "crunchy"},
    {s: "She was truculent about leaving the kids overnight, and rang the sitter twice.", why: "Truculent means aggressively defiant, not worried.", fit: "apprehensive"},
    {s: "They were hit by a truculent storm on the way home, and the car ended up in a ditch.", why: "Truculent is for bad-tempered people or animals, not bad weather.", fit: "violent"}
  ]
},

"Obsequious": {
  examples: [
    "The obsequious waiter bowed, complimented my \"exquisite\" order of chips and backed away from the table.",
    "He's so obsequious around the chief executive that he laughs before she's finished the joke.",
    "The dictator surrounded himself with obsequious ministers who clapped every time he sneezed.",
    "An obsequious agent trailed after the star player, carrying his bags and praising his haircut.",
    "I don't trust the obsequious salesman who called me \"sir\" eleven times in two minutes.",
    "Cats do as they please, but our spaniel is downright obsequious, grovelling on his belly for a crumb of cheese."
  ],
  right: [
    "The interview was so obsequious that the presenter thanked the billionaire for breathing.",
    "She signs off her emails to the boss with an obsequious \"Your humble servant\".",
    "I prefer a grumpy barista to an obsequious one."
  ],
  wrong: [
    {s: "Most of these old fax machines are obsequious now and can't be repaired.", why: "Obsequious means grovelling, not out of date.", fit: "obsolete"},
    {s: "The dinner to remember our late colleague was obsequious, with speeches and a minute's silence.", why: "Obsequious means fawning. It isn't related to honouring someone who has died.", fit: "solemn"},
    {s: "Dad was obsequious when I rang with the news, and drove straight over to hug me.", why: "Obsequious means grovelling to gain favour, not warm and supportive.", fit: "sympathetic"}
  ]
},

"Inveterate": {
  examples: [
    "An inveterate gambler, he'd bet on which raindrop would reach the bottom of the window first.",
    "My aunt is an inveterate traveller who's had four passports filled and still keeps a bag by the door.",
    "She's an inveterate collector of teapots, and after forty years there's nowhere left to put a cup.",
    "The memoir reveals the former premier as an inveterate liar who fibbed even about his favourite colour.",
    "He's an inveterate snacker who's kept a desk drawer full of biscuits at every job he's ever had.",
    "As an inveterate sledger, the wicketkeeper chattered at batters for his entire twenty-year career."
  ],
  right: [
    "Inveterate letter-writers, the two sisters swapped news every week for half a century.",
    "She has an inveterate dislike of mornings that no alarm clock has ever cured.",
    "An inveterate prankster, Uncle Col was still hiding whoopee cushions at ninety."
  ],
  wrong: [
    {s: "He's an inveterate smoker who has a cigarette maybe twice a year at parties.", why: "Inveterate means a habit set in by years of doing it, not something you rarely do.", fit: "occasional"},
    {s: "The vase is an inveterate piece from the Ming dynasty.", why: "Inveterate describes long-held habits, not very old objects.", fit: "antique"},
    {s: "The jellyfish is an inveterate, so it has no backbone.", why: "Inveterate describes deep-rooted habits. It isn't a type of animal.", fit: "invertebrate"}
  ]
},

"Assiduous": {
  examples: [
    "After six months of assiduous practice, two hours every night, he could play the whole sonata.",
    "The detective's assiduous checking of ten years of phone records finally turned up the killer's name.",
    "She was an assiduous note-taker, and by the end of the course the whole class was borrowing her folder.",
    "The bowler is assiduous in the nets, working on the same delivery long after everyone else has gone home.",
    "Thanks to assiduous weeding every weekend, the community garden won first prize.",
    "He's the most assiduous researcher on the team and reads every footnote twice."
  ],
  right: [
    "Her assiduous study of the train timetable got us across Japan without a single missed connection.",
    "The museum's records exist only because of one assiduous clerk.",
    "He was assiduous in writing to his grandmother every Sunday."
  ],
  wrong: [
    {s: "The lemon gives the sauce an assiduous edge that cuts through the butter.", why: "Assiduous means hard-working, not sour.", fit: "acidic"},
    {s: "She gave one last assiduous push and the bookcase finally moved.", why: "Assiduous means careful effort kept up over time, not one burst of strength.", fit: "almighty"},
    {s: "He's assiduous that he locked the door, but it was wide open when we got home.", why: "Assiduous means diligent, not sure of something.", fit: "adamant"}
  ]
},

"Pusillanimous": {
  examples: [
    "He slipped out the back door to avoid breaking up with her in person, which was frankly pusillanimous.",
    "The editorial attacked the pusillanimous leader who knew about the corruption but was too scared to speak up.",
    "It was a pusillanimous batting display, with grown men backing away from a teenager's bowling.",
    "My pusillanimous travelling companion pretended not to know me when the customs officers came over.",
    "Not one manager would tell the boss the plan was mad, and that pusillanimous silence cost the firm millions.",
    "When the magpie swooped, my pusillanimous husband used me as a shield."
  ],
  right: [
    "The council's pusillanimous decision to ban the play came after a single angry letter.",
    "She called the committee pusillanimous for hiding behind an anonymous statement.",
    "History has been hard on the pusillanimous officials who signed whatever was put in front of them."
  ],
  wrong: [
    {s: "He made a pusillanimous error in the accounts, out by about forty cents.", why: "Pusillanimous means cowardly, not tiny.", fit: "minuscule"},
    {s: "He's a pusillanimous eater and only managed half the entree.", why: "Pusillanimous means lacking courage, not having a small appetite.", fit: "dainty"},
    {s: "It was pusillanimous of them to donate the entire prize to the children's hospital.", why: "Pusillanimous means cowardly. It's an insult, and this is praise.", fit: "magnanimous"}
  ]
},

"Cavalier": {
  examples: [
    "He has a cavalier attitude to seat belts that will get him killed one day.",
    "The bank was so cavalier with customers' data that passwords were kept on a sticky note.",
    "She took a cavalier approach to packing for the Arctic: one jumper and a pair of sneakers.",
    "The captain's cavalier decision to skip training before the final didn't go down well with the selectors.",
    "My flatmate is cavalier about use-by dates, and regards them as a friendly suggestion.",
    "The minister sounded cavalier about the job losses, joking that everybody needs a holiday."
  ],
  right: [
    "Surgeons can't afford to be cavalier about washing their hands.",
    "I was shocked by his cavalier dismissal of the safety report.",
    "She's rather cavalier with other people's money."
  ],
  wrong: [
    {s: "He was so cavalier with his compliments that everyone at the table went home glowing.", why: "Cavalier means careless about things that matter. It's a criticism, not praise.", fit: "generous"},
    {s: "It was cavalier of you to hold the door for that lady.", why: "Today, calling someone's behaviour cavalier means it was careless and offhand, not polite.", fit: "courteous"},
    {s: "We had a cavalier evening in front of the telly with a takeaway.", why: "Cavalier is a criticism for not taking something seriously. It doesn't mean relaxed.", fit: "casual"}
  ]
},

"Dithering": {
  examples: [
    "Stop dithering over the menu, because the kitchen closes in five minutes and the waiter's been back twice.",
    "The government spent two years dithering over the new hospital, and by then the price had doubled.",
    "While I stood dithering between two pairs of boots, someone else bought both.",
    "The defender was caught dithering on the ball, unsure whether to pass or clear, and it cost his side a goal.",
    "After weeks of dithering about Bali or Fiji, we ended up staying home.",
    "My boss's dithering over who to hire meant our best candidate took another job."
  ],
  right: [
    "All that dithering at the crossroads cost us the last ferry.",
    "She has no patience for dithering and picks a paint colour in ten seconds.",
    "Voters punished the party for its dithering on housing."
  ],
  wrong: [
    {s: "The old engine kept dithering for a minute after I'd switched it off.", why: "Dithering is a person's indecision, not a machine that shakes.", fit: "shuddering"},
    {s: "He was dithering about his big win and told everyone in the pub twice.", why: "Dithering means hesitating, not showing off.", fit: "boasting"},
    {s: "The radio signal kept dithering in and out as we drove through the hills.", why: "Dithering is a person's indecision, not a weak signal.", fit: "fading"}
  ]
},

"Histrionics": {
  examples: [
    "The striker rolled over four times clutching his shin, but the referee ignored the histrionics.",
    "Spare me the histrionics, Oliver, it's only broccoli.",
    "The divorce hearing was full of histrionics, with fainting, sobbing and a thrown shoe.",
    "When his latte came with the wrong milk, the histrionics could be heard from the street.",
    "Our flight was delayed an hour, and one passenger's histrionics ended with him weeping on the baggage scales.",
    "She announced she was leaving the company forever, a bit of histrionics we've come to expect every review season."
  ],
  right: [
    "The judge warned the barrister that histrionics wouldn't help his client.",
    "There were no histrionics when she lost, just a handshake and a quiet drive home.",
    "Dad's histrionics over a splinter had the whole campsite looking for a doctor."
  ],
  wrong: [
    {s: "She's doing a degree in histrionics, mostly ancient Rome and the Tudors.", why: "Histrionics are over-the-top displays of emotion, not the study of the past.", fit: "history"},
    {s: "After the earthquake, the survivors' histrionics were heartbreaking to hear.", why: "Histrionics suggests people are putting it on, which is cruel when the pain is real.", fit: "wailing"},
    {s: "The comedian's histrionics had me laughing so hard that I cried.", why: "Histrionics are exaggerated displays of feeling, not jokes.", fit: "wisecracks"}
  ]
},

"Amenable": {
  examples: [
    "The landlord was surprisingly amenable to the idea of a dog, as long as we cleaned the carpets.",
    "If you're amenable, we could move Friday's meeting to the pub.",
    "Our guide was amenable to a detour, so we got to see the waterfall after all.",
    "The union is amenable to a shorter deal, which should have both sides signing by Monday.",
    "My teenager is more amenable to chores when the wi-fi password depends on it.",
    "The club found the player amenable to a pay cut, provided he could stay near his family."
  ],
  right: [
    "She's amenable to most suggestions, so long as they come with coffee.",
    "The council seems amenable to closing the street for the party.",
    "The judge was amenable to a short break while the lawyers talked."
  ],
  wrong: [
    {s: "Their split was perfectly amenable, and they still go on holiday together.", why: "Amenable means willing to go along with something, not friendly.", fit: "amicable"},
    {s: "Is the museum amenable by wheelchair, or are there stairs?", why: "Amenable means open to an idea, not able to be reached.", fit: "accessible"},
    {s: "The lentil soup was very amenable, and even the kids had seconds.", why: "Amenable describes someone open to an idea, not food that's nice to eat.", fit: "palatable"}
  ]
},

"Laconic": {
  examples: [
    "Asked how it felt to win gold, the laconic shearer's son said, \"Yeah, not bad.\"",
    "Her out-of-office message is typically laconic: \"Away. Back Monday.\"",
    "The pilot's laconic announcement, \"Bit of a bump coming\", didn't prepare us for the next ten minutes.",
    "He's the most laconic bloke at the pub, and can sum up a whole season in two words.",
    "The general's laconic reply to the demand for surrender was a single word: \"No.\"",
    "Dad's birthday cards are laconic, just \"Happy birthday. Dad\", with no kisses and no fuss."
  ],
  right: [
    "The film's laconic hero says about forty words in two hours.",
    "I love her laconic text messages, which read like telegrams.",
    "His laconic style makes a change from politicians who never stop."
  ],
  wrong: [
    {s: "She let out a laconic howl when the vet told her the news.", why: "Laconic is about using few words, not grief.", fit: "mournful"},
    {s: "The yoghurt is laconic, so it's fine for people who can't have dairy.", why: "Laconic means using few words. It has nothing to do with milk.", fit: "lactose-free"},
    {s: "He's so laconic that he hasn't got off the couch since breakfast.", why: "Laconic means sparing with words, not lazy.", fit: "lethargic"}
  ]
},

"Terse": {
  examples: [
    "I got a terse email from the boss: \"My office. Now.\"",
    "The club released a terse two-line statement saying the coach had gone and there'd be no questions.",
    "Their marriage is down to terse notes on the fridge about bins and bills.",
    "The doctor was terse on the phone, as if every word was costing him money.",
    "Border police gave terse answers to our questions and waved us on.",
    "\"Fine,\" came her terse reply, and we all knew it wasn't."
  ],
  right: [
    "His emails get terse when he's under pressure.",
    "The thriller is written in terse, punchy sentences.",
    "After a terse exchange at the counter, she took her business elsewhere."
  ],
  wrong: [
    {s: "Her neck and shoulders were so terse that the masseur sent her to a physio.", why: "Terse describes short, blunt speech, not tight muscles.", fit: "tense"},
    {s: "The climb is terse but steep, and you're at the top in ten minutes.", why: "Terse means brief in words, not in distance.", fit: "short"},
    {s: "I've only got a terse lunch break today, about twenty minutes.", why: "Terse is about clipped speech or writing, not a small amount of time.", fit: "quick"}
  ]
},

"Quixotic": {
  examples: [
    "He gave up law for a quixotic mission to save the village's last telephone box.",
    "Her quixotic campaign for mayor had no money, no party and a donkey as its mascot.",
    "They set off on a quixotic journey to cross the desert in a solar-powered ice cream van.",
    "It was a quixotic bid to beat the world champions with a team of schoolteachers, and everyone loved them for it.",
    "My uncle's quixotic dream is to grow bananas in Hobart, and no frost has ever changed his mind.",
    "The start-up's quixotic goal was to end email by Christmas."
  ],
  right: [
    "The architect spent 40 years on a quixotic plan for a floating city.",
    "There's something quixotic about running a video shop in the age of streaming.",
    "His quixotic fight against the supermarket giant cost him his savings but made him a local hero."
  ],
  wrong: [
    {s: "His accent is quixotic, and I can't quite place it, maybe Brazilian.", why: "Quixotic means idealistic but impractical, not foreign and interesting.", fit: "exotic"},
    {s: "We need a quixotic answer, because the client is waiting on the line.", why: "Quixotic means nobly unrealistic. It has nothing to do with speed.", fit: "quick"},
    {s: "Her plan was so quixotic that it worked first time and saved us a fortune.", why: "Quixotic plans are noble but hopelessly impractical. This one was sensible.", fit: "practical"}
  ]
},

"Erudite": {
  examples: [
    "The erudite professor could discuss Roman plumbing, Persian poetry and the history of cheese over one dinner.",
    "She's so erudite that her footnotes have footnotes.",
    "His review was witty and erudite, quoting Homer and Dante without once sounding like a show-off.",
    "For an erudite guide to the temples, ask for Mr Tanaka, who's written six books on them.",
    "The former rugby captain turned out to be an erudite historian who reads Latin for fun.",
    "The podcast's erudite hosts have three PhDs between them and still manage to be funny."
  ],
  right: [
    "The erudite judge peppered her rulings with Shakespeare.",
    "My neighbour looks like a bikie but is the most erudite man I know.",
    "It's an erudite book, and it took me all summer and a dictionary to finish it."
  ],
  wrong: [
    {s: "The toddler is so erudite that she's already worked out how to open the gate.", why: "Erudite means deeply learned from study, not quick at working things out.", fit: "clever"},
    {s: "Her erudite sense of direction got us out of the forest in ten minutes.", why: "Erudite means learned from study, not never mistaken.", fit: "unerring"},
    {s: "His erudite manners made my grandmother think he'd been raised at the palace.", why: "Erudite means having great knowledge, not being polished and polite.", fit: "refined"}
  ]
},

"Impecunious": {
  examples: [
    "As an impecunious student, I lived on two-minute noodles and the free biscuits at church.",
    "The club was so impecunious that players washed their own kits and shared one decent ball.",
    "An impecunious painter paid his bar tab with a portrait now worth two million dollars.",
    "We were impecunious backpackers, sleeping in bus stations and splitting a single falafel three ways.",
    "The impecunious earl sold the silver, then the paintings, and finally opened the house to tourists.",
    "My brother is always impecunious by the twentieth of the month, and always turns up around dinnertime."
  ],
  right: [
    "The charity helps impecunious families with school uniforms.",
    "In the novel, an impecunious young man pretends to be rich to win over an heiress.",
    "The theatre company is brilliant but impecunious, and the actors build the sets themselves."
  ],
  wrong: [
    {s: "He's so impecunious that he still has the first dollar he ever earned.", why: "Impecunious means having no money, not hating to spend it.", fit: "miserly"},
    {s: "Her record was impecunious, without so much as a parking fine.", why: "Impecunious means short of money, not free of faults.", fit: "impeccable"},
    {s: "The bag was impecunious, only ten dollars at the market.", why: "Impecunious describes people with no money, not things that cost little.", fit: "inexpensive"}
  ]
},

"Officious": {
  examples: [
    "The officious car park attendant measured the gap with a ruler and told me I was four centimetres over the line.",
    "An officious volunteer blew a whistle every time a child's toe crossed the rope.",
    "Our building has an officious committee member who leaves laminated warnings about the correct way to stack boxes.",
    "The officious steward made us all show our tickets again after we'd only gone to buy a pie.",
    "An officious clerk refused my form because I'd signed it in blue.",
    "At the campsite an officious man in a fluoro vest told us our tent was facing the wrong way."
  ],
  right: [
    "She's efficient without being officious, which is why everybody likes her.",
    "Some officious person had moved my towel and left a note about pool rules.",
    "The librarian was so officious that she shushed a man for turning his pages too loudly."
  ],
  wrong: [
    {s: "The officious results will be announced by the electoral commission on Friday.", why: "Officious means bossy about rules, not formally approved.", fit: "official"},
    {s: "He's an officious worker who gets twice as much done as anyone else.", why: "Officious is an insult about bossiness. It doesn't mean good at the job.", fit: "efficient"},
    {s: "The dictator's officious crackdown left hundreds of protesters in jail.", why: "Officious is about petty bossiness, which is far too mild here.", fit: "ruthless"}
  ]
},

"Amiable": {
  examples: [
    "Our amiable neighbour waves at everyone, including the parking inspector.",
    "We had an amiable chat about dogs and the weather while we waited for the bus.",
    "He's an amiable bloke who'll buy you a beer even after you've beaten him at golf.",
    "The prime minister was amiable off camera, and asked the crew about their kids.",
    "The Labrador is so amiable that he once carried a burglar's torch for him.",
    "Our driver in Samoa was an amiable man who stopped every ten minutes to introduce us to a cousin."
  ],
  right: [
    "They remained amiable after the divorce and still share a beach house.",
    "She has an amiable, easygoing manner that puts patients at ease.",
    "The meeting was amiable enough, and everyone left smiling."
  ],
  wrong: [
    {s: "The dispute was amiable to being settled out of court.", why: "Amiable describes friendly people. Being open to a solution is a different word.", fit: "amenable"},
    {s: "It's an amiable climb, suitable for beginners and children.", why: "Amiable describes people and their manner, not how hard something is.", fit: "easy"},
    {s: "They're madly in love, and their amiable kiss at the altar went on for a full minute.", why: "Amiable is mild friendliness. It's far too lukewarm for a wedding kiss.", fit: "passionate"}
  ]
},

"Incorrigible": {
  examples: [
    "He's an incorrigible flirt who winked at the nurse while she was setting his broken arm.",
    "Grandma is an incorrigible cheat at cards, and has been caught with aces up her cardigan for fifty years.",
    "My beagle is an incorrigible thief, and after three trainers and a locked pantry he still got the ham.",
    "The magistrate called him incorrigible, noting it was his ninth conviction for the same trick.",
    "She's an incorrigible gossip, and telling her to keep a secret only makes her dial faster.",
    "Our incorrigible halfback has been fined for backchat every season and still can't help himself."
  ],
  right: [
    "My travelling companion is an incorrigible over-packer who took a kettle to Everest.",
    "The class had a few incorrigible jokers, and no detention ever made a difference.",
    "He's an incorrigible optimist who's been about to win the lottery since 1988."
  ],
  wrong: [
    {s: "We had an incorrigible view of the fireworks from the roof.", why: "Incorrigible means beyond reform. It's about bad habits, not good views.", fit: "unbeatable"},
    {s: "She's incorrigible under pressure and never lets a bad day show.", why: "Incorrigible means beyond reform, and it's about faults. It isn't a word for strength.", fit: "unflappable"},
    {s: "His evidence was incorrigible, backed up by three cameras and a receipt.", why: "Incorrigible means impossible to reform, not impossible to argue with.", fit: "incontrovertible"}
  ]
},

"Reproach": {
  examples: [
    "You can't reproach yourself for missing the signs, because nobody else saw them either.",
    "She didn't shout or reproach him when he came home at four, just handed him the baby.",
    "Mum never fails to reproach me for not ringing, usually within ten seconds of picking up.",
    "I wanted to reproach the waiter for forgetting us, but he looked close to tears already.",
    "The coach was careful not to reproach the young goalkeeper for the mistake in front of the others.",
    "It seems unfair to reproach the nurses for delays that were caused by budget cuts."
  ],
  right: [
    "He had no right to reproach her for working late when he'd done the same for years.",
    "Nobody could reproach them for a lack of effort.",
    "Years later, she would reproach herself for not saying goodbye."
  ],
  wrong: [
    {s: "Don't reproach the horse from behind, or you'll get kicked.", why: "Reproach means to express disapproval, not to come near.", fit: "approach"},
    {s: "The court will reproach him to ten years in prison.", why: "To reproach is to tell someone you're disappointed. A judge handing down punishment does something else.", fit: "sentence"},
    {s: "Could you reproach the letter so it sounds a little friendlier?", why: "Reproach means to express disapproval of someone, not to put something another way.", fit: "rephrase"}
  ]
},

"Comport": {
  examples: [
    "Ambassadors are expected to comport themselves with dignity, even after the third toast.",
    "Her version of events doesn't comport with what the security camera shows.",
    "Players must comport themselves properly on tour, which rules out last year's incident with the golf buggy.",
    "The new policy doesn't comport with the company's promise to put staff first.",
    "Nan taught us how to comport ourselves at a formal dinner: backs straight, elbows in, phones away.",
    "Visitors to the shrine are asked to comport themselves quietly and cover their shoulders."
  ],
  right: [
    "He knows how to comport himself in front of a hostile crowd.",
    "These figures don't comport with the ones you sent me last week.",
    "The school expects students to comport themselves well on excursions."
  ],
  wrong: [
    {s: "I tried to comport her after the funeral, but there was nothing I could say.", why: "To comport yourself is to behave a certain way. Easing someone's sadness is a different word.", fit: "comfort"},
    {s: "This cable lets you comport your phone to the television.", why: "Comport means to behave, or to agree with something. It doesn't mean to link up.", fit: "connect"},
    {s: "The truck will comport the furniture to Dunedin on Friday.", why: "Comport is about behaviour, not moving goods.", fit: "transport"}
  ]
},

"Paragon": {
  examples: [
    "She's held up as a paragon of fitness: 82 years old and swimming two kilometres before breakfast.",
    "My sister was a paragon of patience through the whole eleven-hour flight with three toddlers.",
    "The bank sold itself as a paragon of honesty, right up until the arrests.",
    "I'm no paragon of tidiness, but even I was shocked by the state of his car.",
    "He was regarded as a paragon of fair play, and once called himself out when the umpire had missed it.",
    "Every parent at the school gate seems to know some paragon of virtue whose child never eats sugar."
  ],
  right: [
    "The little town is a paragon of good planning, with a school, shops and a park all in walking distance.",
    "Our new manager isn't a paragon, but she listens and she's fair.",
    "He was a paragon of discretion and never told a soul."
  ],
  wrong: [
    {s: "The house is shaped like a paragon, so none of the furniture fits the corners.", why: "A paragon is a perfect example of something, not a shape.", fit: "pentagon"},
    {s: "He's the paragon of the family and hasn't spoken to any of them in years.", why: "A paragon is someone to look up to, not the one nobody mentions.", fit: "outcast"},
    {s: "The chef has a paragon for desserts and could eat three a night.", why: "A paragon is a model of excellence, not a liking.", fit: "weakness"}
  ]
},

"Avocation": {
  examples: [
    "By day she's a tax lawyer, but her avocation is building ukuleles in the garage.",
    "Birdwatching began as his avocation and slowly took over his weekends, his savings and his marriage.",
    "Dr Singh's avocation is magic, and he's been known to find a coin behind a patient's ear.",
    "The senator's avocation was beekeeping, and colleagues learnt to expect honey at Christmas.",
    "Coaching the under-nines was only ever an avocation, squeezed in between shifts at the hospital.",
    "On every work trip she finds time for her avocation, photographing old train stations."
  ],
  right: [
    "His avocation as a weekend blacksmith explains the burns on his hands.",
    "Poetry was her avocation, and accounting paid for the paper.",
    "For many players in the women's league, sport is still an avocation that fits around a job."
  ],
  wrong: [
    {s: "She felt a strong avocation to become a nun, and entered the convent at twenty.", why: "An avocation is a sideline to your main work, not a calling you give your life to.", fit: "vocation"},
    {s: "He's a full-time surgeon, an avocation that takes up eighty hours a week.", why: "An avocation is what you do on the side. This is his main job.", fit: "occupation"},
    {s: "Thanks to her avocation on our behalf, the council has agreed to fix the ramp.", why: "An avocation is a hobby, not speaking up for someone.", fit: "advocacy"}
  ]
},

"Intrepid": {
  examples: [
    "The intrepid reporter filed her story from a rooftop while shells were landing two streets away.",
    "Our intrepid toddler climbed the big slide, shooed off her father and went down head first.",
    "Only the most intrepid diners order the live octopus.",
    "Two intrepid pensioners are riding a tandem from Perth to Cairns with nothing but a tent and a teapot.",
    "An intrepid goalkeeper, she'd dive at anyone's boots without a second thought.",
    "While the rest of us stood on chairs, our intrepid receptionist caught the snake in a wastepaper bin."
  ],
  right: [
    "The museum celebrates intrepid women who crossed Antarctica on skis.",
    "A few intrepid swimmers braved the bay on the coldest morning of the year.",
    "My intrepid grandmother took up skydiving at seventy."
  ],
  wrong: [
    {s: "He felt intrepid about the job interview and hardly slept.", why: "Intrepid means fearless, which is the opposite of nervous.", fit: "apprehensive"},
    {s: "We had an intrepid weekend on the couch with the crossword.", why: "Intrepid describes bold adventure, not a quiet time at home.", fit: "uneventful"},
    {s: "The intrepid clock on the wall kept the whole room awake.", why: "Intrepid means fearless, not never stopping.", fit: "incessant"}
  ]
},

"Dissolute": {
  examples: [
    "The dissolute prince gambled away two palaces and died at 31 of drink.",
    "He spent his twenties in a dissolute haze of nightclubs, affairs and breakfast champagne.",
    "The band's tell-all memoir covers their most dissolute years, including the week they can't remember in Berlin.",
    "The coach has cleaned up a dissolute squad known more for its all-night parties than its tackling.",
    "Her uncle led a dissolute life on the Riviera, funded by other men's wives.",
    "The firm's dissolute Friday lunches, which ended on Sunday, were banned after the lawsuit."
  ],
  right: [
    "Byron is remembered as both a great poet and a dissolute charmer.",
    "The film shows a dissolute Hollywood star hitting rock bottom.",
    "After a dissolute youth he found religion and gave up everything but coffee."
  ],
  wrong: [
    {s: "Stir the sugar until it's dissolute, then add the lemon juice.", why: "Dissolute describes wild, undisciplined living, not something that has melted into a liquid.", fit: "dissolved"},
    {s: "Her dissolute refusal to give up won the crowd over, even though she finished last.", why: "Dissolute means wild and undisciplined, not determined.", fit: "resolute"},
    {s: "She felt dissolute after the break-up and cried for a week.", why: "Dissolute means overindulgent and immoral, not very sad.", fit: "desolate"}
  ]
},

"Contumacious": {
  examples: [
    "The judge fined the contumacious witness, who'd ignored three court orders and called her \"love\".",
    "One contumacious monk refused to obey the abbot and was sent to a monastery in the mountains.",
    "The contumacious student wore his cap in every class, mostly because every teacher had told him to take it off.",
    "League officials banned the contumacious coach, who kept giving interviews after being ordered to stop.",
    "A contumacious passenger lit a second cigarette while the crew were still confiscating the first.",
    "The housing committee dreads Mr Lau, a contumacious tenant who treats every rule as a personal challenge."
  ],
  right: [
    "The bishop called the priest contumacious for preaching after he'd been forbidden to.",
    "His contumacious refusal to hand over the documents landed him in a cell.",
    "The general had no time for contumacious young officers who questioned every order."
  ],
  wrong: [
    {s: "The virus is highly contumacious, so please stay home if you're sneezing.", why: "Contumacious means defiant of authority, not easily passed on.", fit: "contagious"},
    {s: "It was a contumacious decision, and half the town signed a petition against it.", why: "Contumacious describes someone who defies authority, not something people argue about.", fit: "controversial"},
    {s: "The comments under the article were cruel and contumacious, mocking her looks and her accent.", why: "Contumacious means disobedient to authority, not full of scorn.", fit: "contemptuous"}
  ]
},

"Sycophantic": {
  examples: [
    "The sycophantic interviewer called the president \"a genius\" twice before asking his first question.",
    "He's surrounded by sycophantic hangers-on who laugh at all his jokes and never pay for drinks.",
    "Every time the boss changes her hair, the same sycophantic trio rush over to admire it.",
    "The player's sycophantic agent told him he was the best in the world, even after he was dropped.",
    "The state newspaper runs a daily sycophantic poem about the leader's wisdom.",
    "Our tour guide became quite sycophantic once he realised my father owned a hotel chain."
  ],
  right: [
    "The reviews from his own employees were embarrassingly sycophantic.",
    "She hates sycophantic emails and only trusts people who argue with her.",
    "The chatbot is so sycophantic that it called my shopping list \"brilliant\"."
  ],
  wrong: [
    {s: "Her piano and his violin were beautifully sycophantic, never a beat apart.", why: "Sycophantic means flattering someone for gain, not keeping perfect time together.", fit: "synchronised"},
    {s: "It was sycophantic of you to bring soup when I was sick.", why: "Sycophantic means buttering someone up for personal gain. It's an insult, not a thank-you.", fit: "considerate"},
    {s: "The doctor said my symptoms were sycophantic, caused by stress rather than a virus.", why: "Sycophantic means grovelling. It has nothing to do with the mind affecting the body.", fit: "psychosomatic"}
  ]
},

"Autodidactic": {
  examples: [
    "He's an autodidactic chef who never set foot in a cooking school and now has two Michelin stars.",
    "Her autodidactic grasp of Korean came from years of soap operas and a second-hand dictionary.",
    "The engineer was entirely autodidactic, having built his first radio at nine from library books.",
    "The chess champion is autodidactic, and has never had a coach in her life.",
    "Many of our best programmers are autodidactic, and learnt to code in their bedrooms.",
    "Our guide was an autodidactic linguist who'd picked up five languages from passing tourists."
  ],
  right: [
    "Van Gogh was largely autodidactic, apart from a few short spells in studios.",
    "She comes from a long line of autodidactic musicians who play everything by ear.",
    "The library opened to help autodidactic miners who wanted to read philosophy after their shift."
  ],
  wrong: [
    {s: "The new car is autodidactic, so you don't have to change gears.", why: "Autodidactic means having taught yourself, not working without help.", fit: "automatic"},
    {s: "His autodidactic tone annoyed the class, who didn't like being lectured.", why: "Autodidactic means self-taught, not fond of lecturing others.", fit: "didactic"},
    {s: "The manager is autodidactic and never lets anyone else have a say.", why: "Autodidactic means self-taught, not ruling over everyone.", fit: "autocratic"}
  ]
},

"Priggish": {
  examples: [
    "Her priggish cousin refused to toast the bride because champagne \"sends the wrong message to children\".",
    "He gave us a priggish lecture about jaywalking while we stood at an empty road at midnight.",
    "The priggish prefect reported his own brother for having an untucked shirt.",
    "Commentators mocked the priggish rule banning players from celebrating a goal with a hug.",
    "It may sound priggish, but I really do think you should return the extra dollar he gave you.",
    "One priggish member of the book club wouldn't read anything with swearing in it, and told us we shouldn't either."
  ],
  right: [
    "The hero of the novel is so priggish that you end up cheering for the villain.",
    "I don't want to seem priggish, but there are children at the next table.",
    "His priggish remarks about other people's drinking made him a hard man to invite anywhere."
  ],
  wrong: [
    {s: "She's a bit priggish about heights and won't go near the balcony.", why: "Priggish means smug about right and wrong, not scared.", fit: "nervous"},
    {s: "The waiter was priggish because we were wearing thongs, and seated us by the toilets.", why: "Priggish is about being smug over morals and rules. Looking down on someone's clothes is different.", fit: "snobbish"},
    {s: "He's a priggish eater who goes back for thirds and finishes everyone's chips.", why: "Priggish means smugly proper, not eating too much.", fit: "greedy"}
  ]
},

"Punctilious": {
  examples: [
    "The butler was punctilious about place settings and measured the gap between the forks.",
    "She's so punctilious that she sends a thank-you card for a thank-you card.",
    "The embassy's punctilious protocol officer made the king wait because the anthems were in the wrong order.",
    "The umpire is punctilious and checks the height of the net before every set.",
    "Our accountant is punctilious about receipts and once queried a 40-cent carrot.",
    "Our host in Kyoto was punctilious about the tea ceremony, correcting how far we turned the bowl."
  ],
  right: [
    "He's punctilious in paying his debts, down to the last cent.",
    "Her punctilious notes made it easy to work out what had gone wrong.",
    "The colonel was a punctilious man who returned every salute, even from children."
  ],
  wrong: [
    {s: "Trains in Switzerland are punctilious, so don't arrive at 9.01 for the nine o'clock.", why: "Punctilious means very careful about proper behaviour and detail, not running on time.", fit: "punctual"},
    {s: "She let out a punctilious scream when the spider dropped onto her pillow.", why: "Punctilious means careful about detail and good manners, not loud and sharp.", fit: "piercing"},
    {s: "He's so punctilious that he always says the wrong thing at funerals.", why: "Punctilious people take care to behave correctly. This is the opposite.", fit: "tactless"}
  ]
},

"Temerity": {
  examples: [
    "He had the temerity to ask for a pay rise an hour after crashing the company car.",
    "One fan had the temerity to tell the world champion how to fix her backhand.",
    "A junior senator had the temerity to interrupt the prime minister in the middle of a speech.",
    "My housemate had the temerity to eat my leftovers and then complain they were too salty.",
    "No one had the temerity to tell the emperor that his new robes looked ridiculous.",
    "She had the temerity to send back the soup at a restaurant run by her own mother-in-law."
  ],
  right: [
    "I can't believe he had the temerity to park in the chairman's spot.",
    "A backpacker with more temerity than sense tried to pat the crocodile.",
    "Only Gus would have the temerity to turn up uninvited and ask for a vegetarian option."
  ],
  wrong: [
    {s: "She showed great temerity in finishing her degree while raising three kids alone.", why: "Temerity is cheeky or reckless boldness, not sticking at something hard.", fit: "tenacity"},
    {s: "His temerity stopped him from speaking up in meetings.", why: "Temerity is too much boldness, which is the opposite of what's holding him back.", fit: "timidity"},
    {s: "The firefighter was given a medal for his temerity in rescuing two children.", why: "Temerity suggests foolish or cheeky boldness, so it belittles a hero.", fit: "bravery"}
  ]
},

"Foible": {
  examples: [
    "His one foible is that he can't leave the house without checking the iron, even when he hasn't used it.",
    "Sharing an office with Ravi means putting up with his one foible, which is humming while he types.",
    "After forty years of marriage, she regards his fear of pigeons as a charming foible.",
    "Every great batter has a foible, and his is insisting on putting the left pad on first.",
    "The biography forgives the queen's every foible, including the secret love of professional wrestling.",
    "Her only foible as a travel companion is that she must photograph every single meal."
  ],
  right: [
    "Talking to his plants is a harmless foible, and the plants seem to like it.",
    "We all have a foible or two, and mine is alphabetising the spices.",
    "The sitcom finds its laughs in the foible that makes each neighbour slightly impossible."
  ],
  wrong: [
    {s: "The story of the tortoise and the hare is my daughter's favourite foible.", why: "A foible is a small quirk in someone's character, not a story with a moral.", fit: "fable"},
    {s: "His foible for violence has put him in prison twice.", why: "A foible is a minor, usually harmless quirk. It's far too mild for this.", fit: "appetite"},
    {s: "The engineers found a fatal foible in the bridge's design.", why: "A foible belongs to a person's character, and it's never serious.", fit: "flaw"}
  ]
},

"Rascality": {
  examples: [
    "Tying the teacher's shoelaces together was exactly the sort of rascality you'd expect from those two.",
    "The market was famous for its rascality, and you counted your change, your fingers and your children.",
    "Grandad's stories of boyhood rascality usually involve a stolen watermelon and an angry farmer.",
    "The old fight promoter was loved for his rascality, selling the same front-row seat three times with a wink.",
    "The papers enjoyed the rascality of the candidate who'd voted twice and kissed every baby in town.",
    "There's a gleam of rascality in her eye that means somebody's about to find a frog in their lunchbox."
  ],
  right: [
    "The pirate museum celebrates two centuries of rascality on the high seas.",
    "His sales team's rascality was funny until the customers started asking for refunds.",
    "The puppies spent the morning in cheerful rascality, stealing socks and barking at the mop."
  ],
  wrong: [
    {s: "The terrorists' rascality left dozens dead and a city in shock.", why: "Rascality is mischief or petty dishonesty. It's much too light for mass murder.", fit: "savagery"},
    {s: "The new law bans rascality in the workplace, including jokes about someone's skin colour.", why: "Rascality is mischief, not prejudice based on race.", fit: "racism"},
    {s: "I admire the rascality of her argument, which was clear and hard to fault.", why: "Rascality is mischievous behaviour, not clear thinking.", fit: "rationality"}
  ]
},

"Recalcitrant": {
  examples: [
    "The recalcitrant donkey sat down in the middle of the track and nothing would shift him.",
    "I spent the morning fighting a recalcitrant printer that flatly refused to recognise its own ink.",
    "A few recalcitrant states are still refusing to sign the water agreement.",
    "The coach dropped two recalcitrant players who kept skipping training and ignoring the curfew.",
    "It took three of us and a biscuit to get the recalcitrant toddler into his car seat.",
    "Staff who'd been recalcitrant about the new system were finally won over by a shorter day."
  ],
  right: [
    "The recalcitrant zip on my suitcase nearly made us miss the train.",
    "The judge warned the recalcitrant witness that she could be jailed for refusing to answer.",
    "Every team has one recalcitrant member who won't fill in the spreadsheet."
  ],
  wrong: [
    {s: "The beach is so recalcitrant that you can walk for an hour without seeing anyone.", why: "Recalcitrant means refusing to cooperate, not far from other people.", fit: "secluded"},
    {s: "He looked recalcitrant after the crash and apologised to everyone involved.", why: "Recalcitrant means defiant, not sorry.", fit: "remorseful"},
    {s: "He was recalcitrant about the win and kept saying the others deserved the credit.", why: "Recalcitrant means stubbornly defiant, not humble.", fit: "modest"}
  ]
},

"Magnanimous": {
  examples: [
    "Magnanimous in victory, she hugged her opponent and told the crowd he'd deserved to win.",
    "It was magnanimous of Lena to wish her ex well at his wedding, and even dance with the bride.",
    "The winning candidate gave a magnanimous speech praising the woman he'd just beaten.",
    "He'd been badly treated by the firm, yet was magnanimous enough to train his own replacement.",
    "The guesthouse owner was magnanimous about the broken window and wouldn't let us pay a cent.",
    "My brother crashed my car, and I was less than magnanimous about it."
  ],
  right: [
    "In a magnanimous gesture, the team shared its prize money with the side it had knocked out.",
    "She was magnanimous about the bad review and sent the critic flowers.",
    "A more magnanimous man would have accepted the apology."
  ],
  wrong: [
    {s: "The palace is magnanimous, with 700 rooms and a lake.", why: "Magnanimous means big-hearted, not grand in size.", fit: "magnificent"},
    {s: "The vote was magnanimous, with every hand in the room going up.", why: "Magnanimous means generous, not fully agreed.", fit: "unanimous"},
    {s: "He's a magnanimous speaker, and people will queue for hours to be near him.", why: "Magnanimous means generous in spirit, not having a powerful pull on people.", fit: "magnetic"}
  ]
},

"Conjecture": {
  examples: [
    "Nobody saw who took the painting, so for now every theory is pure conjecture.",
    "The cause of the crash is still a matter of conjecture, and investigators won't report until June.",
    "There's been plenty of conjecture in the office about who's replacing Helen, but nobody actually knows.",
    "What dinosaurs sounded like is largely conjecture, since vocal cords don't fossilise.",
    "Transfer talk is mostly conjecture at this stage, and the club hasn't confirmed a thing.",
    "Why the locals painted every door blue is a matter of conjecture, but our guide had four good stories."
  ],
  right: [
    "The biography is short on facts about his childhood and long on conjecture.",
    "Her age was the subject of much conjecture among the neighbours.",
    "It's only conjecture, but I think the dog let himself out."
  ],
  wrong: [
    {s: "The rocket launch went off without a conjecture, right on schedule.", why: "Conjecture is guesswork, not a problem or delay.", fit: "hitch"},
    {s: "Her conjecture was proved beyond doubt and is now taught in every school.", why: "Conjecture is a guess. Once it's proved, it's something firmer.", fit: "theorem"},
    {s: "At this conjecture in the meeting, I'd like to hand over to Sam.", why: "A conjecture is a guess, not a point in time.", fit: "juncture"}
  ]
},

"Confound": {
  examples: [
    "The magician's last trick continues to confound even other magicians.",
    "The Aussies hope to confound the experts again by winning with a team nobody has heard of.",
    "Her recovery continues to confound doctors, who'd given her six months to live in 2009.",
    "Tokyo's station signs can confound even seasoned travellers, so leave an extra half hour.",
    "My nan's crossword answers regularly confound the rest of us, and she won't explain them.",
    "The latest jobs figures confound economists, who'd predicted exactly the opposite."
  ],
  right: [
    "The puzzle was designed to confound anyone who tried to solve it by logic alone.",
    "Young voters keep finding new ways to confound the pollsters.",
    "The disappearance of the ship would confound investigators for a century."
  ],
  wrong: [
    {s: "The architect will confound a new wing at the back of the school.", why: "To confound is to baffle people, not to put up a building.", fit: "construct"},
    {s: "He tried to confound the two bank accounts into one to save on fees.", why: "Confound means to puzzle or surprise. Joining things together is different.", fit: "consolidate"},
    {s: "Sorry to confound you, but is this seat taken?", why: "Confound means to baffle completely, which is far too strong for a polite question.", fit: "bother"}
  ]
},

"Incredulous": {
  examples: [
    "She was incredulous when the mechanic told her the noise was a possum.",
    "\"You paid how much?\" he asked, incredulous, holding up the tiny handbag.",
    "Commentators were incredulous as the last-placed team scored its sixth goal in ten minutes.",
    "I gave the customs officer an incredulous look when he asked if the walking stick was a weapon.",
    "Staff were incredulous when they heard that the man who'd sunk the company was getting a bonus.",
    "Residents watched, incredulous, as the council painted a bike lane straight into a tree."
  ],
  right: [
    "He read the letter three times with an incredulous grin: he really had won the house.",
    "An incredulous silence followed the announcement, and then everybody spoke at once.",
    "My parents were incredulous that I'd sold the car to buy a horse."
  ],
  wrong: [
    {s: "The view from the summit was incredulous, and the photos don't do it justice.", why: "People are incredulous when they can't believe something. The thing itself needs a different word.", fit: "incredible"},
    {s: "He's so incredulous that he sends money to every prince who emails him.", why: "Incredulous means unwilling to believe. He believes everything.", fit: "gullible"},
    {s: "It's an incredulous story, full of holes, and the police didn't accept it.", why: "A person is incredulous. A story that's hard to believe isn't.", fit: "implausible"}
  ]
},

"Multifarious": {
  examples: [
    "The corner shop's multifarious stock includes fishing bait, wedding cards, batteries and fresh samosas.",
    "Her multifarious talents run from welding to opera to training falcons.",
    "The causes of the housing crisis are multifarious: planning, tax, wages and migration all play a part.",
    "The caretaker's multifarious duties take in plumbing, gardening, night security and the school pantomime.",
    "The decathlon tests an athlete's multifarious skills, from pole vault to the 1,500 metres.",
    "The night market's multifarious stalls sell everything from grilled squid to second-hand saxophones."
  ],
  right: [
    "He has multifarious business interests, including a vineyard, a gym chain and a funeral home.",
    "The city's multifarious festivals keep the streets busy all year.",
    "Her reasons for leaving were multifarious, and not all of them were about the money."
  ],
  wrong: [
    {s: "The multifarious building has 48 floors and blocks out the sun.", why: "Multifarious means varied, not having lots of levels.", fit: "multistorey"},
    {s: "He's been accused of multifarious behaviour, including stealing from a charity.", why: "Multifarious means of many kinds. It doesn't mean wicked.", fit: "nefarious"},
    {s: "I've told you multifarious times to shut the gate.", why: "Multifarious means of many different kinds, not just many.", fit: "umpteen"}
  ]
},

"Delineate": {
  examples: [
    "The contract should clearly delineate which repairs are yours and which are the landlord's.",
    "White stones delineate the edge of the track, so walkers can follow it in the fog.",
    "The report fails to delineate who was responsible for what on the night of the fire.",
    "Fresh paint will delineate the three-point line before Friday's game.",
    "We sat down as a share house to delineate who does the bins, who does the bathroom and who pays when.",
    "My new boss likes to delineate everybody's role on a giant chart, with arrows."
  ],
  right: [
    "The map uses dotted lines to delineate the old tribal boundaries.",
    "A good job description should delineate exactly where your duties begin and end.",
    "In three short scenes, the writer manages to delineate the whole family."
  ],
  wrong: [
    {s: "Press this button to delineate the file, but be careful because you can't get it back.", why: "To delineate is to describe or mark out exactly, not to remove.", fit: "delete"},
    {s: "The speaker began to delineate from his notes, and ended up talking about his dog.", why: "Delineate means to mark out clearly, not to wander off course.", fit: "deviate"},
    {s: "The glue will delineate if it gets wet, and the layers will peel apart.", why: "Delineate means to outline. Splitting into layers is a lookalike.", fit: "delaminate"}
  ]
},

"Elucidate": {
  examples: [
    "Could you elucidate that last point? I understood everything up to the word \"however\".",
    "The diagrams on page nine elucidate what three pages of text had only muddied.",
    "Asked to elucidate his comments about tax, the minister simply repeated them more slowly.",
    "The coach used salt and pepper shakers to elucidate the new defensive system over lunch.",
    "The museum's audio guide helps to elucidate paintings that would otherwise look like spilt soup.",
    "I asked the mechanic to elucidate, and he drew me a picture of a very sad gearbox."
  ],
  right: [
    "The letters found in the attic elucidate the strange terms of his will.",
    "New research may elucidate how whales find their way across whole oceans.",
    "She paused to elucidate a few of the legal terms for the jury."
  ],
  wrong: [
    {s: "The thief managed to elucidate police for three weeks by sleeping in a church.", why: "To elucidate is to make something clear, not to escape.", fit: "elude"},
    {s: "This lamp will elucidate the whole garden.", why: "Elucidate means to shed light on an idea, not on a place.", fit: "illuminate"},
    {s: "The survey tried to elucidate strong feelings from people by asking about their childhoods.", why: "Elucidate means to explain, not to draw something out of someone.", fit: "elicit"}
  ]
},

"Tacit": {
  examples: [
    "There's a tacit rule in our office that whoever empties the coffee pot makes the next one.",
    "By saying nothing, the minister gave tacit approval to the plan.",
    "We had a tacit agreement that neither of us would ever mention the karaoke night.",
    "Surfers at this beach follow a tacit code about who gets which wave, and nobody will explain it to you.",
    "Both captains had a tacit understanding that the final over wouldn't get nasty.",
    "Haggling here relies on a tacit bargain: you pretend to walk away, and he pretends to be hurt."
  ],
  right: [
    "Her silence was taken as tacit consent, and the builders started on Monday.",
    "The bank had the government's tacit support, although nobody would admit it publicly.",
    "A tacit truce settled over the kitchen, and the washing-up got done."
  ],
  wrong: [
    {s: "The boss was tacit about the changes and answered all our questions for an hour.", why: "Tacit means understood without being said. Speaking openly is the opposite.", fit: "frank"},
    {s: "She signed a tacit contract with the studio for three films.", why: "Tacit means not stated. A signed contract is as clear as it gets.", fit: "written"},
    {s: "The crossword was tacit, and I only got four answers.", why: "Tacit means unspoken, not difficult.", fit: "tricky"}
  ]
},

"Heuristic": {
  examples: [
    "\"If the pan's smoking, it's too hot\" is a good heuristic for new cooks.",
    "Chess players rely on a simple heuristic, such as controlling the centre, when they can't calculate every move.",
    "My packing heuristic is to lay everything out, then take half the clothes and twice the money.",
    "\"Never invest in what you can't explain\" is a heuristic that has saved her clients a fortune.",
    "Doctors in a busy emergency ward use a quick heuristic to decide who needs to be seen first.",
    "I've got a dating heuristic: if they're rude to the waiter, there's no second date."
  ],
  right: [
    "The software uses a heuristic to guess which emails are junk.",
    "It's only a heuristic, so it won't be right every time, but it's fast.",
    "Buying whatever's on sale isn't a bad heuristic for a family on a budget."
  ],
  wrong: [
    {s: "Use this heuristic to get the exact answer to 12 decimal places every time.", why: "A heuristic is a rough shortcut. It won't give a perfect answer.", fit: "formula"},
    {s: "The crowd grew heuristic when the band came back on stage.", why: "A heuristic is a rule of thumb. Wild excitement is a different word.", fit: "hysterical"},
    {s: "He follows a heuristic faith that the church has banned for centuries.", why: "A heuristic is a practical shortcut, not a belief that breaks with official teaching.", fit: "heretical"}
  ]
},

"Paradox": {
  examples: [
    "It's a paradox that the more choice we have in the supermarket, the less happy we are with what we pick.",
    "Here's the paradox of our family: we only ever get along when we're arguing.",
    "The paradox of air travel is that you spend all day rushing in order to sit still.",
    "Her coaching is built on a paradox, that to run faster you first have to relax.",
    "Economists call it a paradox that countries with huge oil wealth are often poor.",
    "It sounds like a paradox, but our busiest staff are the ones with time to help."
  ],
  right: [
    "\"This statement is false\" is a famous paradox that has kept philosophers awake for centuries.",
    "He was a walking paradox: a shy man who sang opera in the street.",
    "The paradox of his success is that it came only after he'd stopped trying."
  ],
  wrong: [
    {s: "The film is a paradox of old spy movies, with silly gadgets and terrible accents.", why: "A paradox is something that seems to contradict itself, not a comic imitation.", fit: "parody"},
    {s: "My teachers were the paradox of kindness, and I still visit them.", why: "A paradox is a puzzling contradiction, not a perfect example.", fit: "epitome"},
    {s: "We were faced with a paradox: take the job in Perth or stay near Mum.", why: "A paradox contradicts itself. This is a hard choice between two options.", fit: "dilemma"}
  ]
},

"Myopic": {
  examples: [
    "Cutting the training budget was myopic, and five years later the company has nobody who can do the job.",
    "It's myopic to sell off the parks for housing and then wonder where children will play.",
    "The club's myopic focus on this week's result has left it without any young players coming through.",
    "Without my glasses I'm so myopic that I once waved at a letterbox.",
    "She called the energy plan myopic because it ignored everything past the next election.",
    "We made the myopic decision to save $20 on the hostel, and paid for it with bedbugs."
  ],
  right: [
    "His myopic obsession with quarterly profits almost ruined the firm.",
    "I've been myopic since I was eight and can't read the board without lenses.",
    "Critics say it's myopic to build new coal plants now."
  ],
  wrong: [
    {s: "He felt myopic about the past and kept looking through old school photos.", why: "Myopic means short-sighted, not longing for earlier days.", fit: "nostalgic"},
    {s: "The instructions are printed in myopic letters that nobody can read.", why: "Myopic describes poor sight or foresight, not something very small.", fit: "microscopic"},
    {s: "She takes a myopic view of life and always looks on the bright side.", why: "Myopic means lacking foresight, not cheerful.", fit: "rosy"}
  ]
},

"Congruent": {
  examples: [
    "His actions weren't congruent with his promises, so in the end we stopped listening to the promises.",
    "The two witnesses gave congruent accounts of the robbery, down to the colour of the getaway van.",
    "I left the job because its values weren't congruent with mine.",
    "The coach wants a style of play congruent with the players she actually has.",
    "Cut two congruent triangles from the felt, so that one fits exactly on top of the other.",
    "Cruise ships of that size aren't congruent with the quiet, unspoilt image the island sells."
  ],
  right: [
    "The DNA results were congruent with the story she'd told all along.",
    "A hotel's design should feel congruent with the landscape around it.",
    "The two halves of the report aren't congruent, and seem to be written by different people."
  ],
  wrong: [
    {s: "The roads are congruent around the stadium on match days, so catch the train.", why: "Congruent means matching or in agreement, not clogged with traffic.", fit: "congested"},
    {s: "He was born with a congruent heart condition and had surgery at two weeks.", why: "Congruent means in harmony, not present from birth.", fit: "congenital"},
    {s: "Our new neighbours are a congruent couple who have us over most Fridays.", why: "Congruent is about things fitting together, not being friendly.", fit: "congenial"}
  ]
},

"Anachronistic": {
  examples: [
    "The film is set in 1850, so the hero's wristwatch is a bit anachronistic.",
    "The courtroom wigs look anachronistic next to the laptops and video screens.",
    "The club's ban on women in the front bar was anachronistic even when I joined in the nineties.",
    "Paying for everything by cheque makes my father seem charmingly anachronistic at the supermarket.",
    "Steam trains still run there, an anachronistic sight against the glass towers.",
    "An anachronistic rule still requires our office to keep a fax machine in case the bank calls."
  ],
  right: [
    "Critics enjoyed the anachronistic pop songs in the Tudor drama.",
    "It feels anachronistic to hold an Olympic event with muskets.",
    "The phrase sounds anachronistic in the mouth of a Roman soldier."
  ],
  wrong: [
    {s: "The watch is anachronistic, and loses about ten minutes a day.", why: "Anachronistic means out of place in time, not failing to keep the right time.", fit: "inaccurate"},
    {s: "Without a government, the region became anachronistic, with looting and gangs in every town.", why: "Anachronistic means belonging to the wrong era, not lawless.", fit: "anarchic"},
    {s: "The patient's pain is anachronistic, and has been going on for eleven years.", why: "Anachronistic means belonging to another period, not long-lasting.", fit: "chronic"}
  ]
},

"Unerringly": {
  examples: [
    "My daughter can unerringly find the one muddy puddle in a dry car park.",
    "The homing pigeon flew unerringly back to its loft from 400 kilometres away.",
    "He has unerringly good taste in music, and every album he's recommended has been a winner.",
    "She threw unerringly, hitting the stumps from the boundary three times in one afternoon.",
    "The old fisherman steered us unerringly through the reef in the dark, without a light or a map.",
    "Our receptionist unerringly guesses which callers are trying to sell something."
  ],
  right: [
    "The polls were unerringly accurate this time, right down to the last seat.",
    "The cat unerringly chooses the lap of the one person who's allergic.",
    "He unerringly picks the slowest queue in any supermarket."
  ],
  wrong: [
    {s: "The dog stared unerringly at my sandwich until I gave in.", why: "Unerringly means without making a mistake, not without looking away.", fit: "unblinkingly"},
    {s: "The house was unerringly quiet, and the hairs rose on my neck.", why: "Unerringly means always accurate. It doesn't describe something creepy.", fit: "eerily"},
    {s: "She paid the entire bill unerringly, and never mentioned the cost.", why: "Unerringly means without error, not willingly and without complaint.", fit: "ungrudgingly"}
  ]
},

"Haphazardly": {
  examples: [
    "Books were stacked so haphazardly that finding the one on tax took me all afternoon.",
    "The town grew haphazardly, with streets that stop dead in the middle of paddocks.",
    "Vaccines were handed out so haphazardly that some villages got double doses and others got none.",
    "He packed haphazardly, and arrived in Oslo with four belts and no trousers.",
    "The under-sevens ran about haphazardly after the ball, and at one point both keepers were in the same goal.",
    "Files had been named so haphazardly that the final version was called \"draft_old_2_USE\"."
  ],
  right: [
    "Cars were parked haphazardly across the lawn, some of them facing each other.",
    "She throws ingredients together haphazardly, and somehow it always tastes wonderful.",
    "The charity had been run haphazardly for years, with no proper records."
  ],
  wrong: [
    {s: "The truck was parked haphazardly close to the edge of the cliff.", why: "Haphazardly means without order or a plan, not in a way that risks an accident.", fit: "hazardously"},
    {s: "He spoke so haphazardly that the tape ran out before he'd finished a sentence.", why: "Haphazardly means without order, not at a snail's pace.", fit: "slowly"},
    {s: "I haphazardly forgot to attach the file, so here it is again.", why: "Haphazardly means without any order, not by mistake.", fit: "accidentally"}
  ]
},

"Extraneously": {
  examples: [
    "The report was padded extraneously with charts that had nothing to do with the question.",
    "He kept commenting extraneously on the decor while we were trying to discuss the lease.",
    "The lawyer objected that details of her client's divorce had been extraneously introduced into a case about a fence.",
    "The film extraneously throws in a car chase that the story never needed.",
    "My aunt tells a good travel story, but she extraneously includes what everyone had for breakfast.",
    "The commentator rambled extraneously about his garden while two goals went in."
  ],
  right: [
    "The essay was marked down for extraneously quoting poets who had nothing to do with the topic.",
    "Anything added extraneously to the recording, such as a neighbour's drill, had to be cut.",
    "The form asks, quite extraneously, for your favourite colour."
  ],
  wrong: [
    {s: "She worked extraneously to finish the thesis and slept four hours a night.", why: "Extraneously means in a way that isn't relevant, not with great effort.", fit: "strenuously"},
    {s: "The cream is for use extraneously, so don't swallow it.", why: "Extraneously means beside the point, not on the outside of the body.", fit: "externally"},
    {s: "He was extraneously tall for a jockey, nearly two metres in his socks.", why: "Extraneously means irrelevantly, not to an unusual degree.", fit: "extraordinarily"}
  ]
},

"Fanciful": {
  examples: [
    "The idea that we could renovate the whole house in a weekend now seems fanciful.",
    "He told the kids a fanciful story about a dragon who worked at the post office.",
    "The court rejected his fanciful claim that the drugs had been planted by a seagull.",
    "Talk of the club winning the title is fanciful when it hasn't won a game since May.",
    "The brochure's fanciful map shows a beach where there's really a cement works.",
    "She had a fanciful notion of opening a cafe for cats, until she saw the health regulations."
  ],
  right: [
    "The ceiling is painted with fanciful creatures, half fish and half lion.",
    "It was fanciful to expect the trains to run on time in a snowstorm.",
    "His account of wrestling a shark was entertaining but fanciful."
  ],
  wrong: [
    {s: "We stayed at a fanciful hotel with marble baths and a pillow menu.", why: "Fanciful means imaginary or unrealistic, not luxurious.", fit: "fancy"},
    {s: "The cat is fanciful about her food and only eats the expensive tins.", why: "Fanciful describes unlikely ideas, not being hard to please.", fit: "fussy"},
    {s: "Scientists gave a fanciful warning that the glacier will be gone by 2040.", why: "Fanciful means unrealistic. A warning based on evidence is the opposite.", fit: "sobering"}
  ]
},

"Paradigmatic": {
  examples: [
    "Finland is the paradigmatic case that every education expert reaches for when they talk about good schools.",
    "Her start-up is the paradigmatic Silicon Valley success: a garage, a big idea and a billion dollars by thirty.",
    "The 1999 final is often shown to young players as the paradigmatic comeback.",
    "For many travellers Santorini is the paradigmatic Greek island, all white walls and blue domes.",
    "Lawyers study the 1932 snail-in-the-bottle case as the paradigmatic example of negligence.",
    "My grandparents' marriage was paradigmatic of their generation: one job, one house and separate armchairs."
  ],
  right: [
    "Darwin's finches are the paradigmatic example of evolution in action.",
    "The novel is regarded as a paradigmatic work of Australian gothic.",
    "Enron remains the paradigmatic corporate scandal, and business students still pick it apart."
  ],
  wrong: [
    {s: "He's very paradigmatic and will do whatever gets the job done.", why: "Paradigmatic means serving as a model example, not being practical.", fit: "pragmatic"},
    {s: "Her paradigmatic views upset the whole panel, and she refused to hear another side.", why: "Paradigmatic means typical of its kind, not rigid in your opinions.", fit: "dogmatic"},
    {s: "Finding the gas leak early was paradigmatic, or the whole street might have gone up.", why: "Paradigmatic means being the model example, not extremely important.", fit: "crucial"}
  ]
},

"Acuity": {
  examples: [
    "At 91 she still had the mental acuity to beat her grandchildren at chess and tell them where they went wrong.",
    "An eagle's visual acuity lets it spot a rabbit from three kilometres up.",
    "The interviewer's acuity was obvious from the one question that made the minister go pale.",
    "Tests showed the batter's visual acuity was so good that she could read the seam on a ball at full pace.",
    "Jet lag had dulled my acuity to the point where I tried to pay for coffee with my passport.",
    "She was hired for her political acuity, and saw the leadership challenge coming months before anyone else."
  ],
  right: [
    "Sleep loss affects mental acuity as badly as a few drinks.",
    "The optometrist checks your visual acuity by asking you to read letters off a chart.",
    "His acuity as a critic made even famous novelists nervous."
  ],
  wrong: [
    {s: "The acuity of the situation meant that a helicopter was sent at once.", why: "Acuity is sharpness of mind or senses, not how serious or pressing something is.", fit: "urgency"},
    {s: "We measured the acuity of the corner and ordered a shelf to fit.", why: "Acuity is mental or visual sharpness. It isn't used for measuring corners.", fit: "angle"},
    {s: "The accountant noticed an acuity in the figures, with $3,000 missing from May.", why: "Acuity is sharp perception, not something that doesn't add up.", fit: "anomaly"}
  ]
},

"Salient": {
  examples: [
    "Skip the history, Dave, and just give me the salient points before my next meeting.",
    "The most salient fact in the whole report was buried in a footnote on page 212.",
    "The guidebook runs to 800 pages, so I photographed the salient bits and left it at home.",
    "The commentator summed up the salient moments of a five-day Test in under a minute.",
    "Her red hair was her most salient feature, and the first thing every witness mentioned.",
    "When you tell Mum about the crash, perhaps leave out one salient detail: that it was her car."
  ],
  right: [
    "The judge asked both lawyers to stick to the salient issues.",
    "Cost was the salient factor, and everything else came a distant second.",
    "The article covers all the salient arguments for changing the date."
  ],
  wrong: [
    {s: "The tablet dissolves in a salient solution, which stings a little in a cut.", why: "Salient means standing out as important. It has nothing to do with salt.", fit: "saline"},
    {s: "She was salient about the secret and only hinted that something was up.", why: "Salient means most noticeable, not saying little.", fit: "reticent"},
    {s: "He became a salient businessman who owned half the shops in town.", why: "Salient describes facts or features that stand out, not a person's achievements.", fit: "successful"}
  ]
},

"Ostensibly": {
  examples: [
    "He came round ostensibly to return a book, but stayed for dinner and asked about my sister twice.",
    "The trip was ostensibly for research, although the only thing anyone studied was the wine list.",
    "The two parties are ostensibly rivals, but they vote the same way on almost everything.",
    "She took the ostensibly dull job in the archives so that she could photograph the secret files.",
    "The player was rested, ostensibly with a tight hamstring, on the same day he fell out with the coach.",
    "My flatmate was ostensibly working from home, yet somehow finished three seasons of a cooking show."
  ],
  right: [
    "The fund was ostensibly set up to help widows, but most of the money went on a yacht.",
    "Ostensibly the meeting was about parking, though everyone knew it was about Kevin.",
    "They were ostensibly on a diet, which explained the wrappers hidden in the glovebox."
  ],
  wrong: [
    {s: "He walked around ostensibly in a gold watch and fur coat, hoping to be noticed.", why: "Ostensibly means on the surface, often hiding the truth. It doesn't mean showing off.", fit: "ostentatiously"},
    {s: "Water is ostensibly made of hydrogen and oxygen, as every school student knows.", why: "Ostensibly hints that the truth may be different. Here there's no doubt at all.", fit: "indisputably"},
    {s: "If it rains on Saturday, we could ostensibly move the party inside.", why: "Ostensibly means apparently, not as a possible option.", fit: "potentially"}
  ]
},

"Cogitate": {
  examples: [
    "I need to cogitate on your offer over the weekend before I sign anything.",
    "Dad retires to the shed to cogitate, and comes back an hour later with a plan for the drains.",
    "The committee will cogitate for another month before telling us what was obvious in March.",
    "Long train journeys are perfect for anyone who likes to stare out of the window and cogitate.",
    "The chess champion would cogitate for forty minutes and then move a single pawn.",
    "Don't just cogitate about asking her out, Tim, she's moving to Canada on Friday."
  ],
  right: [
    "He likes to cogitate in the bath, and has solved some of his best cases there.",
    "The jury was sent home to cogitate on the evidence overnight.",
    "Give me a minute to cogitate, because there must be an easier way to do this."
  ],
  wrong: [
    {s: "The firm will cogitate its workers with an extra week's leave.", why: "To cogitate is to think hard, not to make up for something.", fit: "compensate"},
    {s: "I didn't cogitate the time, and I missed my bus.", why: "To cogitate is to think deeply, not to be aware of something.", fit: "notice"},
    {s: "Police will cogitate the suspect again in the morning.", why: "To cogitate is to think deeply, not to question someone.", fit: "interrogate"}
  ]
},

"Vacillate": {
  examples: [
    "I vacillate between the salmon and the steak every time, then panic and order the soup.",
    "Leaders who vacillate in a crisis lose the trust of everyone waiting for orders.",
    "We vacillate every year between camping and a resort, and by the time we choose, both are booked out.",
    "Managers can't afford to vacillate when a client wants a yes or no by five o'clock.",
    "Selectors continue to vacillate over the last spot, naming one player at breakfast and another by lunch.",
    "Teenagers vacillate between wanting a lift and wanting you to park three streets away."
  ],
  right: [
    "She tends to vacillate over big purchases and has test-driven the same car four times.",
    "Undecided voters often vacillate until they're standing in the booth.",
    "He would vacillate for days over what to write in a birthday card."
  ],
  wrong: [
    {s: "Make sure you vacillate the puppy before taking her to the park.", why: "To vacillate is to keep changing your mind, not to protect against disease.", fit: "vaccinate"},
    {s: "The blades vacillate at 40 times a second, which is why the clippers buzz.", why: "To vacillate is to waver over a decision, not to shake quickly.", fit: "vibrate"},
    {s: "Once the surgeon has made up her mind, she'll vacillate straight away.", why: "To vacillate is to dither. This surgeon does the opposite.", fit: "act"}
  ]
},

"Obfuscate": {
  examples: [
    "Banks use pages of tiny print to obfuscate how much the loan will really cost.",
    "Asked about the missing funds, the minister did his best to obfuscate, talking for six minutes without an answer.",
    "Our IT guy uses jargon to obfuscate the fact that he's just turned it off and on again.",
    "The club tried to obfuscate the size of its debt by listing the stadium under three different names.",
    "Airlines love to obfuscate the true price of a ticket, adding fees until the last click.",
    "When I asked who'd eaten the cake, the kids tried to obfuscate with a long story about a raccoon."
  ],
  right: [
    "The report seems designed to obfuscate who made the decision.",
    "Good writers explain hard ideas, and bad ones obfuscate easy ones.",
    "Some lawyers obfuscate on purpose, because confused juries rarely convict."
  ],
  wrong: [
    {s: "Her storytelling was good enough to obfuscate the whole hall for two hours.", why: "Obfuscate means to confuse matters on purpose, not to hold people's attention.", fit: "captivate"},
    {s: "Sorry to obfuscate you, but could I squeeze past to my seat?", why: "Obfuscate means to make information unclear, not to cause inconvenience.", fit: "trouble"},
    {s: "The new traffic lights should obfuscate the number of accidents on this road.", why: "Obfuscate means to muddy the facts. That would hide the accidents, not prevent them.", fit: "reduce"}
  ]
},

"Equivocation": {
  examples: [
    "\"Did you read my email or not?\" she snapped. \"I want a yes or a no, and no more equivocation.\"",
    "After weeks of equivocation about whether he'd run again, the senator finally gave a straight answer.",
    "The surgeon told us without equivocation that the leg could not be saved.",
    "\"It was mostly fine\" is the kind of equivocation you use when you've hated your friend's play.",
    "The coach backed his captain without a trace of equivocation: \"She plays, full stop.\"",
    "The travel company's reply was pure equivocation, full of phrases like \"subject to availability\" and \"in due course\"."
  ],
  right: [
    "His equivocation about where he'd been that night made detectives suspicious.",
    "The bill's wording leaves no room for equivocation.",
    "We asked if our jobs were safe and got nothing but equivocation."
  ],
  wrong: [
    {s: "The players are fighting for equivocation between men's and women's prize money.", why: "Equivocation is deliberate vagueness, not being treated the same.", fit: "equality"},
    {s: "After much equivocation with her accountant, she decided to buy the house.", why: "Equivocation is being vague to mislead, not seeking advice.", fit: "consultation"},
    {s: "His speech was a masterpiece of equivocation that moved the whole room to tears.", why: "Equivocation is slippery, unclear talk. It's a criticism, not praise for a great speaker.", fit: "eloquence"}
  ]
},

"Prevarication": {
  examples: [
    "\"The dog ate it\" was the latest prevarication in a term-long campaign to avoid handing in the essay.",
    "After an hour of prevarication, the witness finally admitted that she'd been in the house all along.",
    "His prevarication about the dent lasted until I pointed out the matching paint on the letterbox.",
    "The inquiry grew tired of the bank's prevarication, with each executive claiming to have forgotten the meeting.",
    "I asked the coach if I was being dropped and got ten minutes of prevarication about \"squad balance\".",
    "The tour company's prevarication over refunds went from \"a system error\" to \"a public holiday in Peru\"."
  ],
  right: [
    "Her prevarication about her age began at forty and never stopped.",
    "The senator was accused of prevarication after giving three versions of the same phone call.",
    "There was no prevarication from the chef: he'd burnt it, and he was sorry."
  ],
  wrong: [
    {s: "My essay was late through sheer prevarication, because I kept tidying my desk instead.", why: "Prevarication is dodging the truth, not putting things off.", fit: "procrastination"},
    {s: "Sunscreen is the best prevarication against skin cancer.", why: "Prevarication is avoiding the truth, not stopping something from happening.", fit: "protection"},
    {s: "His prevarication of the accounts put $2 million in his own pocket.", why: "Prevarication is evasive talk. Changing records to steal is a far bigger crime.", fit: "falsification"}
  ]
},

"Aberration": {
  examples: [
    "Last week's 38-degree day was an aberration, and we're back to jumpers and rain.",
    "He'd never been late in nine years, so Tuesday was clearly an aberration.",
    "The team insists that the 7-nil loss was an aberration and not a sign of things to come.",
    "One bad review among four hundred good ones is probably an aberration, so we booked the hotel anyway.",
    "Economists dismissed the sudden jump in prices as an aberration caused by the floods.",
    "Her kindness to me that day was an aberration, and by Monday she was back to slamming doors."
  ],
  right: [
    "In a moment of aberration, he put the phone in the fridge and the milk in his bag.",
    "Historians see the peaceful decade as an aberration in the region's violent past.",
    "The scan showed a small aberration that turned out to be harmless."
  ],
  wrong: [
    {s: "She has a real aberration for spiders and sleeps with the light on.", why: "An aberration is a departure from what's normal, not an intense dislike.", fit: "abhorrence"},
    {s: "Use the aberration \"approx.\" to save space in the table.", why: "An aberration is something out of the ordinary, not a shortened word.", fit: "abbreviation"},
    {s: "The floor needs a light aberration with sandpaper before you paint it.", why: "An aberration is a deviation from the norm, not rubbing a surface.", fit: "abrasion"}
  ]
},

"Intransigence": {
  examples: [
    "The talks collapsed because of intransigence on both sides, with neither willing to give up a single dollar.",
    "Thanks to one neighbour's intransigence over the fence, the whole street's renovation is on hold.",
    "Management's intransigence on weekend pay has led to a third strike this year.",
    "My toddler's intransigence on the subject of shoes meant that we missed the plane.",
    "The player's intransigence over his contract cost him the season: he wanted four years and wouldn't hear of three.",
    "Faced with my flatmate's intransigence about the heater, I bought a second jumper."
  ],
  right: [
    "The ambassador blamed the other side's intransigence for the lack of a ceasefire.",
    "His intransigence served him well in court but ruined him as a husband.",
    "It took a new chairman to end years of intransigence over the merger."
  ],
  wrong: [
    {s: "Because of the intransigence of fame, she saved every cent from her one hit song.", why: "Intransigence is refusing to compromise, not lasting only a short time.", fit: "transience"},
    {s: "The player was suspended for a minor intransigence involving a late-night kebab.", why: "Intransigence is stubborn refusal to give ground, not breaking a rule.", fit: "transgression"},
    {s: "I admire her intransigence in finishing the marathon with a broken toe.", why: "Intransigence is refusing to compromise with other people, not physical toughness.", fit: "grit"}
  ]
},

"Inextricable": {
  examples: [
    "There's an inextricable link between the town and its steelworks: if one goes, so does the other.",
    "Over thirty years of business, the brothers' finances had become an inextricable tangle.",
    "Fishing nets had wrapped the whale in an inextricable knot that took divers six hours to cut through.",
    "The haka and the All Blacks are inextricable, and nobody can picture one without the other.",
    "In Naples, food and family are so inextricable that our walking tour ended at the guide's grandmother's table.",
    "In her memoir, grief and humour are inextricable, and you're never sure which one is making you cry."
  ],
  right: [
    "The fates of the two airlines are inextricable, since they share planes, pilots and debts.",
    "In the south, music and religion are inextricable.",
    "The roots had grown into an inextricable mass around the pipe."
  ],
  wrong: [
    {s: "The patient's recovery was inextricable, and doctors are still at a loss to understand it.", why: "Inextricable means impossible to separate or untangle, not impossible to account for.", fit: "inexplicable"},
    {s: "She has an inextricable appetite and is hungry again an hour after dinner.", why: "Inextricable means impossible to untangle, not impossible to satisfy.", fit: "insatiable"},
    {s: "Your mistake was inextricable, and I'll never forgive you for it.", why: "Inextricable means impossible to separate, not too bad to forgive.", fit: "inexcusable"}
  ]
},

"Superfluous": {
  examples: [
    "The boss had already emailed, called and texted, so the meeting was completely superfluous.",
    "With a summer this hot, the heated pool was superfluous, and we never once switched it on.",
    "An editor's job is to cut every superfluous word, including, in this sentence, \"very\" and \"really\".",
    "Two umpires and eleven cameras made the third official seem superfluous.",
    "The guard waved us through without a glance, which made our folder of documents superfluous.",
    "You've brought a salad to a barbecue at Con's place? Sweet, but superfluous."
  ],
  right: [
    "Once the bridge opened, the ferry became superfluous.",
    "She stripped the room of anything superfluous, leaving a bed and a lamp.",
    "Further comment would be superfluous, since the pictures say it all."
  ],
  wrong: [
    {s: "His superfluous knowledge of wine doesn't go beyond red and white.", why: "Superfluous means more than is needed, not shallow.", fit: "superficial"},
    {s: "The team gave a superfluous performance and won by 60 points.", why: "Superfluous means unnecessary. It isn't praise.", fit: "superb"},
    {s: "The river was superfluous after the storm and flooded the camping ground.", why: "Superfluous means not needed, not overflowing.", fit: "swollen"}
  ]
},

"Expedient": {
  examples: [
    "Blaming the intern was expedient, but everyone knew who had really lost the file.",
    "The government found it expedient to drop the policy a week before the election.",
    "It might be expedient to tell Nan you love the jumper, even if you never wear it.",
    "The captain made the expedient choice to play for a draw, which got a point and a chorus of boos.",
    "Cutting the safety course was an expedient way to save money, and it ended in a lawsuit.",
    "Hitching a ride with a bridal party was the most expedient way out of Naples during the strike."
  ],
  right: [
    "Politicians tend to support whichever side is politically expedient at the time.",
    "He found it expedient to be out whenever the rent was due.",
    "It was an expedient marriage that got her a visa and him a cook."
  ],
  wrong: [
    {s: "Please send the parcel by expedient post, because I need it by tomorrow.", why: "Expedient means convenient, though perhaps not principled. It doesn't mean fast.", fit: "express"},
    {s: "She's an expedient sailor who's been around the world three times.", why: "Expedient means convenient or self-serving, not having done something often.", fit: "experienced"},
    {s: "Refusing the bribe was the expedient thing to do, even though it cost her the job.", why: "Expedient is the easy way out. This was the hard, right choice.", fit: "honourable"}
  ]
},

"Expediency": {
  examples: [
    "He voted for the bill out of political expediency, not because he believed a word of it.",
    "The school chose expediency over fairness and punished the whole class instead of finding the culprit.",
    "Their merger was a matter of expediency: neither firm liked the other, but both needed the cash.",
    "Picking the sponsor's son was pure expediency: he wasn't good enough, but the club needed the money.",
    "Friendships built on expediency don't survive a house move, especially one with a piano.",
    "For the sake of expediency we skipped the queue by pretending to be with the school group, and I'm not proud of it."
  ],
  right: [
    "History will judge whether the treaty was wisdom or mere expediency.",
    "Expediency won the day, and the safety checks were quietly dropped.",
    "She refused to put expediency ahead of her principles and resigned."
  ],
  wrong: [
    {s: "Our polar expediency leaves in March with six dogs and a cook.", why: "Expediency is choosing what's convenient over what's right, not a journey.", fit: "expedition"},
    {s: "Thank you for the expediency of your reply. It came in under a minute!", why: "Expediency is putting convenience before principle, not being fast.", fit: "speed"},
    {s: "Her honesty and expediency make her the most trusted judge in the country.", why: "Expediency is a lack of principle, so it can't sit beside honesty as a virtue.", fit: "integrity"}
  ]
},

"Probity": {
  examples: [
    "After the bribery scandal, the council hired an outsider of known probity to run its finances.",
    "The treasurer's probity was never in doubt: she once drove back to the shop to return ten cents.",
    "Judges must show complete probity, which is why she refused even a free coffee.",
    "A referee's probity matters more than his fitness, and this one had just bought a very nice car.",
    "My uncle has all the probity of a used-car salesman, so count your change.",
    "We trusted our guide's probity enough to hand over the whole group's cash, and he brought back every receipt."
  ],
  right: [
    "The bank spent years rebuilding its reputation for probity.",
    "An audit confirmed the probity of the charity's accounts.",
    "She was a public servant of great probity who never took so much as a pen home."
  ],
  wrong: [
    {s: "There's a high probity of rain on Saturday, so we've hired a tent.", why: "Probity is honesty and integrity, not how likely something is.", fit: "probability"},
    {s: "The journalist's probity went too far when she went through the family's bins.", why: "Probity is moral uprightness, not digging into private matters.", fit: "prying"},
    {s: "He showed probity by leaving ten minutes early to beat the traffic.", why: "Probity is strict honesty, not planning sensibly.", fit: "prudence"}
  ]
},

"Sagacious": {
  examples: [
    "Her grandfather gave her one sagacious piece of advice: never buy a boat.",
    "The sagacious old coach said nothing at half-time except \"Kick it to Mia\", and they won by ten.",
    "A sagacious investor, he sold everything the month before the crash.",
    "We relied on our sagacious skipper, who took one look at the clouds and turned for home.",
    "The village elder was so sagacious that couples walked for two days to have her settle an argument.",
    "My most sagacious friend listened to the whole saga, sipped her tea and said, \"You already know, don't you?\""
  ],
  right: [
    "It was a sagacious decision to rent for a year before buying.",
    "The owl is always shown as sagacious, although it's really not very bright.",
    "He offered a few sagacious words about patience and then went back to his fishing."
  ],
  wrong: [
    {s: "The teenager gave a sagacious reply and got herself a detention.", why: "Sagacious means wise, not rude and cheeky.", fit: "sassy"},
    {s: "Firefighters made a sagacious dash into the flames to save the cat.", why: "Sagacious means wise and thoughtful, not brave.", fit: "courageous"},
    {s: "She's sagacious about her age and changes the subject whenever it comes up.", why: "Sagacious means wise, not unwilling to share.", fit: "secretive"}
  ]
},

"Banal": {
  examples: [
    "The conversation was so banal that we'd covered the weather twice and were moving on to bins.",
    "Her lyrics are banal, rhyming \"heart\" with \"apart\" and \"fire\" with \"desire\".",
    "The coach's quotes were as banal as ever: one week at a time, full credit to the boys.",
    "The award for the most banal travel photo goes to my brother, for his shot of a hotel kettle.",
    "The chief executive's speech was a string of banal slogans like \"Together we can\" and \"Dream big\".",
    "Most crime turns out to be banal: no masterminds, just somebody who wanted a television."
  ],
  right: [
    "I was hoping for wisdom from the guru and got a banal remark about drinking more water.",
    "The plot is banal, but the acting nearly saves it.",
    "He has a talent for making the most banal errand sound like an adventure."
  ],
  wrong: [
    {s: "The smell from the drains was so banal that we had to shut every window.", why: "Banal means boringly ordinary, not disgusting.", fit: "foul"},
    {s: "Sorry for the banal question, but when did your husband die?", why: "Banal means dull and obvious. A painful question is not that.", fit: "intrusive"},
    {s: "It's a banal and friendly dog that wouldn't hurt a fly.", why: "Banal means unoriginal, not harmless.", fit: "benign"}
  ]
},

"Eponymous": {
  examples: [
    "At Gino's, the eponymous owner still makes the pasta himself every morning.",
    "Jane Eyre's eponymous heroine starts out as an unwanted orphan.",
    "The band's eponymous first album had their name on the front and not much else.",
    "Few visitors to Mount Cook know anything about its eponymous captain.",
    "Dr Alzheimer first described the eponymous disease in 1906.",
    "I've finally met the eponymous Dave of Dave's Discount Tyres, and he drives on bald ones."
  ],
  right: [
    "The eponymous hero of \"Shrek\" is an ogre who wants to be left alone.",
    "She sold the eponymous fashion label but had to keep her own name off her next one.",
    "Adidas takes its name from its eponymous founder, Adi Dassler."
  ],
  wrong: [
    {s: "The author chose to remain eponymous, so nobody knows who wrote the letters.", why: "Eponymous means giving your name to something, which is the opposite of hiding it.", fit: "anonymous"},
    {s: "\"Big\" and \"large\" are eponymous, so you can use either one.", why: "Eponymous is about naming something after someone, not words with the same meaning.", fit: "synonymous"},
    {s: "The eponymous dinner is held at the same pub every year on the first Friday in May.", why: "Eponymous means named after a person, not happening once a year.", fit: "annual"}
  ]
},

"Indispensable": {
  examples: [
    "A head torch is indispensable on this hike, because half of it is through a tunnel.",
    "Mai has become so indispensable to the office that when she went on leave nobody could open the safe.",
    "The Red Cross says clean water is indispensable, and without it the camp will have to close within days.",
    "She's the one truly indispensable player in the side, and they haven't won a game without her.",
    "Google Translate proved indispensable in rural Hungary, where my four words of German got us nowhere.",
    "For a flat with no lift, a friend with strong arms is indispensable."
  ],
  right: [
    "Sleep is indispensable to learning, which is bad news for students who cram all night.",
    "Her notes were indispensable when we had to rebuild the recipe from scratch.",
    "No one is indispensable, as he found out when they replaced him in a week."
  ],
  wrong: [
    {s: "The plates are indispensable, so just throw them in the bin after the party.", why: "Indispensable means you can't do without it, not that it's meant to be thrown away.", fit: "disposable"},
    {s: "My cushions are indispensable and really finish off the room.", why: "Indispensable means absolutely necessary, not just nice to have.", fit: "decorative"},
    {s: "It's indispensable that the sun will rise tomorrow.", why: "Indispensable means essential, not certain to happen.", fit: "inevitable"}
  ]
},

"Supposition": {
  examples: [
    "Police warned that the kidnapping theory was pure supposition, as they hadn't found a shred of evidence.",
    "The whole budget rests on the supposition that sales will double, and nobody has asked what happens if they don't.",
    "I'd packed for the beach on the supposition that Portugal would be warm in March.",
    "My supposition that the blue cheese was meant to be blue turned out to be half right.",
    "The bookies' odds were based on the supposition that the champion would be fit, and she wasn't.",
    "I worked on the supposition that Tom had told Jess, and that's how I ruined the surprise."
  ],
  right: [
    "His theory is clever, but it's built on one supposition after another.",
    "Let's start from the supposition that everyone here is telling the truth.",
    "That's only supposition, and the coroner will want facts."
  ],
  wrong: [
    {s: "The villagers' supposition to the new mine has delayed it by years.", why: "A supposition is an assumption, not being against something.", fit: "opposition"},
    {s: "After the chemist's tests, it's a supposition that the water is unsafe.", why: "A supposition is something you assume without proof. Tests have settled this.", fit: "fact"},
    {s: "He's in a good supposition to win, with a two-minute lead.", why: "A supposition is an assumption, not where you stand.", fit: "position"}
  ]
},

"Notwithstanding": {
  examples: [
    "She drew a crowd of two thousand, the pouring rain notwithstanding.",
    "The flight was a joy, the screaming baby in row twelve notwithstanding.",
    "The company kept clearing the forest, three court orders notwithstanding.",
    "Their friendship survived, a few loud arguments notwithstanding.",
    "He outran defenders half his age, two dodgy knees notwithstanding.",
    "I like working here, the broken air conditioning notwithstanding."
  ],
  right: [
    "Notwithstanding the cost, the council voted to rebuild the pier.",
    "It's a wonderful book, one or two slow chapters notwithstanding.",
    "Notwithstanding anything in clause 4, the tenant may keep a goldfish."
  ],
  wrong: [
    {s: "Notwithstanding the heavy rain, the match was called off.", why: "Notwithstanding means in spite of. The rain is the reason here, not an obstacle that was overcome.", fit: "Owing to"},
    {s: "The old bridge is notwithstanding, and it will need to be replaced.", why: "Notwithstanding means in spite of something, not unable to bear weight.", fit: "unstable"},
    {s: "Notwithstanding your kindness, I'd never have found my way home.", why: "Notwithstanding means in spite of, but the kindness is what made the difference.", fit: "Without"}
  ]
},

"Irrespective": {
  examples: [
    "Everyone pays the same entry fee, irrespective of age.",
    "The rule applies to all staff, irrespective of how long they've been here.",
    "She treats every guest the same way, irrespective of what they're wearing or what they drove up in.",
    "The match will go ahead on Saturday irrespective of the weather, so bring a raincoat.",
    "He books the aisle seat every time, irrespective of how short the flight is.",
    "Under the new law, every child gets a free lunch, irrespective of what their parents earn."
  ],
  right: [
    "The shop gives refunds irrespective of whether you've kept the receipt.",
    "Irrespective of what you've heard, I did not fall in the pool. I was pushed.",
    "Judges must apply the law irrespective of their own opinions."
  ],
  wrong: [
    {s: "He was irrespective to his teachers and talked through every class.", why: "Irrespective means without taking something into account, not lacking respect.", fit: "disrespectful"},
    {s: "Put your coats and bags in your irrespective lockers.", why: "Irrespective means regardless. Things that belong to each person separately need a different word.", fit: "respective"},
    {s: "It was irrespective to leave a candle burning next to the curtains.", why: "Irrespective means regardless of something. It isn't a word for being careless.", fit: "irresponsible"}
  ]
},

"Tendentious": {
  examples: [
    "The documentary is so tendentious that it never mentions a single fact that hurts its argument.",
    "Calling the tax cut \"a gift to the lazy\" was a tendentious way for a newspaper to report it.",
    "The museum's tendentious guide blamed every war in history on the neighbouring country.",
    "The coach's tendentious version of events left out the two red cards and his own shouting.",
    "My uncle sends round tendentious articles about windfarms, all written by the same coal company.",
    "The consultant's tendentious report on the perils of standing desks was paid for by a firm that sells office chairs."
  ],
  right: [
    "Historians dismiss the book as a tendentious attack on the queen.",
    "She wrote a tendentious account of the strike that cast the owners as angels.",
    "His \"balanced\" report turned out to be tendentious, and was paid for by the industry."
  ],
  wrong: [
    {s: "It was a tendentious climb, and my legs were shaking by the top.", why: "Tendentious means pushing a particular point of view, not physically hard.", fit: "strenuous"},
    {s: "She's tendentious to hay fever and carries tissues from September to January.", why: "Tendentious means pushing a point of view, not having a tendency to something.", fit: "prone"},
    {s: "He was tendentious in his search for the lost dog and didn't stop for three days.", why: "Tendentious means biased, not refusing to give up.", fit: "tenacious"}
  ]
},

"Syllogism": {
  examples: [
    "\"All cats are mammals, and Kevin is a cat, so Kevin is a mammal\" is a perfect syllogism.",
    "My son tried a syllogism at bedtime: big kids stay up late, I'm a big kid, so I stay up late.",
    "The barrister set out her case as a syllogism, two simple facts and a conclusion nobody could escape.",
    "First-year philosophy began with a syllogism about Socrates, who was a man and therefore mortal.",
    "The ad works like a faulty syllogism: champions eat this cereal, you eat it, so you're a champion.",
    "The pundit's syllogism went: good teams win away, we won away, so we must be a good team."
  ],
  right: [
    "The logic puzzle gives you the first two lines of a syllogism and asks for the third.",
    "His argument had the shape of a syllogism, but the first statement was false.",
    "Aristotle taught that a sound syllogism can't lead from truth to nonsense."
  ],
  wrong: [
    {s: "\"He's kicked the bucket\" is a gentle syllogism for dying.", why: "A syllogism is a piece of step-by-step logic, not a softer way of saying something.", fit: "euphemism"},
    {s: "The poem uses syllogism, with the white dove standing for peace.", why: "A syllogism is a form of reasoning, not one thing standing for another.", fit: "symbolism"},
    {s: "Clap once for each syllogism in your name.", why: "A syllogism is a three-step argument, not a part of a word.", fit: "syllable"}
  ]
},

"Axiomatic": {
  examples: [
    "In my family it's axiomatic that Mum is right, and nobody has ever bothered to ask why.",
    "It's axiomatic in real estate that location matters most, and no agent would dream of arguing.",
    "Among backpackers it's axiomatic that the hostel with the best reviews has the worst showers.",
    "It's practically axiomatic in cricket that catches win matches, and every junior can recite it.",
    "We treat it as axiomatic that people are innocent until proven guilty.",
    "It was axiomatic in our office that you never, ever emailed Judith before ten."
  ],
  right: [
    "It's axiomatic that you can't spend the same dollar twice.",
    "For chefs, it's axiomatic that fresh ingredients beat fancy technique.",
    "The idea that parents love their children seems axiomatic, until you meet a few."
  ],
  wrong: [
    {s: "The doors are axiomatic, so stand clear as they close.", why: "Axiomatic means accepted as obviously true, not working by themselves.", fit: "automatic"},
    {s: "Her theory was axiomatic and needed years of testing before anyone believed it.", why: "Axiomatic means so obvious that it needs no proof. This theory needed plenty.", fit: "controversial"},
    {s: "It's axiomatic that we met here, because I was just thinking of you!", why: "Axiomatic means self-evidently true, not surprising because of chance.", fit: "uncanny"}
  ]
},

"Sophistry": {
  examples: [
    "Calling a pay cut \"a chance to grow\" is pure sophistry, and nobody on the factory floor fell for it.",
    "He argued that since everyone dies eventually, smoking can't really hurt you, a neat bit of sophistry.",
    "The senator's claim that he hadn't lied, only \"shared a different truth\", was breathtaking sophistry.",
    "With a lawyer's sophistry she proved that the last biscuit was technically mine and therefore hers.",
    "The cyclist's excuse, that he hadn't cheated because everyone was cheating, was dismissed as sophistry.",
    "The timeshare salesman used such slick sophistry that we'd almost signed before we spotted the trick."
  ],
  right: [
    "The judge saw through the sophistry and asked for a straight answer.",
    "It takes some sophistry to claim that closing the library will help people read.",
    "His essay is clever, but under the charm it's all sophistry."
  ],
  wrong: [
    {s: "The restaurant has real sophistry, with jazz, low lights and white tablecloths.", why: "Sophistry is clever but misleading argument, not style and class.", fit: "sophistication"},
    {s: "I admire the sophistry of her proof, which has stood up for 200 years.", why: "Sophistry means the reasoning is false. This proof is sound.", fit: "elegance"},
    {s: "He fixed the engine with great sophistry, using only a spoon and a rubber band.", why: "Sophistry is clever but false argument, not clever problem-solving.", fit: "ingenuity"}
  ]
},

"Intransigent": {
  examples: [
    "The two sides are so intransigent that they can't even agree on the shape of the table.",
    "I offered to pay half, then two-thirds, but the intransigent seller wouldn't come down by a cent.",
    "My three-year-old is intransigent about the blue cup, and no other cup on earth will do.",
    "The league offered a compromise on match days, but the intransigent players' union threw it out.",
    "Six countries signed, and the one intransigent holdout sank the whole climate deal.",
    "The hotel was intransigent about its no-refund policy, even after we showed them the hospital bill."
  ],
  right: [
    "The more we pleaded, the more intransigent the landlord became.",
    "An intransigent minority on the board has blocked the sale three times.",
    "He's intransigent on the subject of pineapple and won't have it in the house."
  ],
  wrong: [
    {s: "These are only intransigent workers, here for the fruit-picking season.", why: "Intransigent means refusing to compromise, not staying for a short time.", fit: "itinerant"},
    {s: "She's intransigent in her love for her kids and would do anything for them.", why: "Intransigent is a criticism for refusing to give ground, not praise for devotion.", fit: "steadfast"},
    {s: "The stain is intransigent to bleach, so try lemon juice.", why: "Intransigent describes people who won't compromise, not marks that are hard to remove.", fit: "resistant"}
  ]
},

"Perspicacious": {
  examples: [
    "A perspicacious teacher noticed that the class clown was really just hungry.",
    "Her most perspicacious comment was that we weren't fighting about the dishes at all.",
    "The perspicacious journalist spotted the one line in the budget that everybody else had missed.",
    "It was perspicacious of the coach to see a future champion in a skinny kid who couldn't catch.",
    "A perspicacious fellow passenger noticed I was lost before I did, and pointed me to platform nine.",
    "Our new manager was perspicacious enough to work out within a week who really ran the office."
  ],
  right: [
    "The diary is full of perspicacious remarks about the people she met at court.",
    "He's a perspicacious critic who sees what a film is trying to do, even when it fails.",
    "Only the most perspicacious investors saw the crash coming."
  ],
  wrong: [
    {s: "I get really perspicacious in this heat, so I've brought a spare shirt.", why: "Perspicacious means quick to see and understand things, not damp from the heat.", fit: "sweaty"},
    {s: "She's perspicacious and will keep ringing until somebody answers.", why: "Perspicacious means having sharp insight, not refusing to give up.", fit: "persistent"},
    {s: "The water was so perspicacious that we could see the wreck below.", why: "Perspicacious describes sharp minds, not things you can see through.", fit: "clear"}
  ]
},

"Inchoate": {
  examples: [
    "The plan is still inchoate, just a few words on a napkin and a lot of enthusiasm.",
    "She woke with the inchoate beginnings of a song in her head and reached for the piano.",
    "The protest movement was inchoate at first, with no leaders, no slogans and no clear demands.",
    "In those first weeks our friendship was still inchoate, and we didn't yet know if we'd keep it up.",
    "The club's rebuild is at an inchoate stage: a new coach, half a squad and no home ground.",
    "On the long drive home an inchoate worry began to form, though I couldn't have said about what."
  ],
  right: [
    "He had an inchoate sense that something was wrong, but couldn't name it.",
    "Her early drafts are inchoate, but you can see the novel trying to get out.",
    "The country's space program is still inchoate, with one rocket and a borrowed launch pad."
  ],
  wrong: [
    {s: "He was so upset that he became inchoate, and we couldn't make out a word.", why: "Inchoate means only just begun and not fully formed. It doesn't mean unable to speak clearly.", fit: "incoherent"},
    {s: "The cathedral is inchoate after 800 years, and has been visited by kings.", why: "Inchoate means barely started. Something complete and ancient is the opposite.", fit: "venerable"},
    {s: "It was an inchoate mistake that anyone could have made.", why: "Inchoate means not fully developed, not harmless.", fit: "innocent"}
  ]
},

"Germanely": {
  examples: [
    "He wandered off into stories about his boat, then at last spoke germanely, answering the question we'd actually asked.",
    "In a good job interview you answer briefly and germanely, and leave out the story about your cousin's llama.",
    "The witness kept describing her garden, so the lawyer asked her to speak more germanely to the charge.",
    "\"Nice hat,\" said the co-pilot, and then, more germanely to our situation, \"We're out of fuel.\"",
    "At the school funding meeting one parent talked about his holiday, while another germanely raised the leaking roof.",
    "Fans kept asking about her haircut, until one asked germanely about the race she'd just won."
  ],
  right: [
    "We'd been planning the dinner for an hour when Ari asked, germanely, who was paying.",
    "The expert answered germanely, without wandering into her own research.",
    "He commented, germanely enough, that none of us could actually swim."
  ],
  wrong: [
    {s: "The plates were washed germanely, so there's no risk of infection.", why: "Germanely means in a way that's relevant. It has nothing to do with germs.", fit: "hygienically"},
    {s: "He germanely loves her, and you can see it in his face.", why: "Germanely means relevantly, not truly and sincerely.", fit: "genuinely"},
    {s: "Halfway through the budget talk he germanely told us about his cat's birthday.", why: "Germanely means relevantly, and the cat has nothing to do with the budget.", fit: "irrelevantly"}
  ]
},

"Baleful": {
  examples: [
    "The cat gave me a baleful stare from the top of the wardrobe, where I'd banished the vacuum cleaner.",
    "The villain's baleful laugh echoes through the cave just before the lights go out.",
    "The prison guard fixed us with a baleful glare until we put the camera away.",
    "A baleful yellow sky hung over the town in the hours before the cyclone.",
    "The minister blamed the baleful influence of gambling money on local sport.",
    "The fast bowler shot the batter a baleful look, and the next ball was at his throat."
  ],
  right: [
    "The crow sat on the gatepost, watching us with one baleful eye.",
    "She lowered the phone with a baleful expression, and we all stopped talking.",
    "The dog's baleful growl sent the postie back over the fence."
  ],
  wrong: [
    {s: "The balcony gives a baleful view of the harbour, and guests love it.", why: "Baleful means threatening harm. It isn't a word for something lovely.", fit: "beautiful"},
    {s: "He felt baleful after his dog died and couldn't face going to work.", why: "Baleful means menacing, not full of sadness.", fit: "sorrowful"},
    {s: "We've had a baleful harvest this year, with more wheat than we can store.", why: "Baleful means threatening. It doesn't mean more than enough.", fit: "bountiful"}
  ]
},

"Philistine": {
  examples: [
    "Call me a philistine, but I'd rather watch the footy than sit through four hours of opera.",
    "The developer was branded a philistine for knocking down a 200-year-old theatre to build a car park.",
    "My brother's a proud philistine who walked through the Louvre in eleven minutes to get to the cafe.",
    "The arts minister turned out to be a philistine who'd never read a novel and bragged about it.",
    "Only a philistine would use a first edition to prop up a wobbly table.",
    "At the gallery opening, some philistine hung his coat on the sculpture."
  ],
  right: [
    "He felt like a philistine for falling asleep during the ballet.",
    "She married a philistine who thinks poetry is something you find in birthday cards.",
    "The mining boss surprised those who'd written him off as a philistine by funding an orchestra."
  ],
  wrong: [
    {s: "A generous philistine gave $10 million to the children's hospital.", why: "A philistine is someone who doesn't care for art and culture, not someone who gives money away.", fit: "philanthropist"},
    {s: "He's a philistine who collects stamps from all over the world.", why: "A philistine is indifferent to culture. Stamp lovers have a name of their own.", fit: "philatelist"},
    {s: "He's a hopeless philistine, and has cheated on every partner he's ever had.", why: "A philistine lacks interest in the arts, not loyalty in love.", fit: "philanderer"}
  ]
},

"Chicanery": {
  examples: [
    "The audit uncovered years of financial chicanery, including invoices from a company run by the treasurer's dog.",
    "He won the election through chicanery: dead people voted, and some of them voted twice.",
    "It took a bit of chicanery with a fake moustache to get into the same free tasting three times.",
    "The club was fined for chicanery over player payments, with cash handed over in cereal boxes.",
    "Legal chicanery kept the case out of court for nine years, until the last witness had died.",
    "Our taxi driver's chicanery with the meter turned a ten-minute ride into a $90 one."
  ],
  right: [
    "The documentary exposes the chicanery behind the city's biggest property deal.",
    "I suspect some chicanery, because Dad has never won at Scrabble before.",
    "There was plenty of chicanery in the old horse-trading days, including painted horses."
  ],
  wrong: [
    {s: "The bakery's chicanery is famous, and people queue for the custard tarts.", why: "Chicanery is trickery and deceit, not fine baking.", fit: "patisserie"},
    {s: "Her surprise party took weeks of chicanery, with balloons, a caterer and a guest list to sort out.", why: "Chicanery is dishonest scheming, usually for gain. Organising balloons isn't.", fit: "planning"},
    {s: "Drivers have to slow down for the chicanery at the end of our street.", why: "Chicanery is trickery and deceit, not a bend built to slow traffic.", fit: "chicane"}
  ]
},

"Implacable": {
  examples: [
    "The two families have been implacable enemies since 1962, when somebody moved a fence.",
    "No apology would soften her, and she stayed implacable until the day he died.",
    "The rebels faced an implacable foe who refused every offer of a truce.",
    "His implacable rival chased him through six tournaments and never once shook his hand.",
    "The jungle is an implacable opponent, and it swallowed the old railway within ten years.",
    "I grovelled, I bought flowers and I cleaned the oven, but my flatmate was implacable about the broken vase."
  ],
  right: [
    "An implacable critic of the mine, he protested at the gates every Friday for 20 years.",
    "Her implacable hatred of her sister puzzled everybody, including her sister.",
    "The tide was implacable, and by noon the sandcastle had gone."
  ],
  wrong: [
    {s: "Her manners are implacable, and she's never so much as put an elbow on the table.", why: "Implacable means impossible to calm or win over, not perfect.", fit: "impeccable"},
    {s: "He has an implacable face, so you can never tell what he's thinking.", why: "Implacable means unwilling to forgive or relent, not showing no feelings.", fit: "impassive"},
    {s: "The plan was implacable, because we didn't have the money or the staff.", why: "Implacable means impossible to appease, not impossible to carry out.", fit: "impractical"}
  ]
},

"Immutable": {
  examples: [
    "The laws of physics are immutable, no matter how late you are for work.",
    "It's an immutable rule of our share house that nobody touches Ben's cheese.",
    "Travellers learn one immutable truth: the gate is always at the far end of the airport.",
    "Party leaders insisted that the date of the vote was immutable, and then moved it a week later.",
    "Nothing about a sports team is immutable, and even the colours have changed three times.",
    "My grandmother's Christmas menu is immutable and hasn't altered by a single pea since 1958."
  ],
  right: [
    "The past is immutable, so there's no sense in lying awake over it.",
    "Few things in business are immutable, but the tax deadline is one of them.",
    "He treated his father's opinions as immutable facts."
  ],
  wrong: [
    {s: "The television is immutable because we've lost the remote, and it's driving us mad.", why: "Immutable means never changing. It doesn't mean you can't turn the sound off.", fit: "deafening"},
    {s: "He's been immutable since the stroke and can't move his left side.", why: "Immutable means unchangeable, not unable to move.", fit: "paralysed"},
    {s: "Thanks to the vaccine, she's immutable to measles.", why: "Immutable means impossible to change, not protected from illness.", fit: "immune"}
  ]
},

"Anathema": {
  examples: [
    "Tinned spaghetti is anathema to my Italian mother-in-law, who left the room when I opened it.",
    "Raising taxes is anathema to the party, and any member who suggests it is shown the door.",
    "The idea of a day without the internet is anathema to my teenagers.",
    "Playing for a draw was anathema to her, and she attacked even when her side was miles ahead.",
    "Package tours were always anathema to my parents, who'd rather be lost than led.",
    "Working from home is anathema to the new boss, who likes to see everyone at a desk by eight."
  ],
  right: [
    "Waste was anathema to people who'd lived through the Depression.",
    "For a purist, putting ice in whisky is anathema.",
    "The very mention of the developer's name became anathema in the village."
  ],
  wrong: [
    {s: "The crowd stood for the national anathema before kick-off.", why: "Anathema is something deeply hated, not a song for your country.", fit: "anthem"},
    {s: "The cream is an anathema that numbs the skin before the needle goes in.", why: "Anathema is something detested. A drug that stops you feeling pain is different.", fit: "anaesthetic"},
    {s: "Coriander is anathema to me, though I don't mind a little in a salad.", why: "Anathema is something you can't bear at all. It's far too strong for a mild dislike.", fit: "unappealing"}
  ]
},

"Meretricious": {
  examples: [
    "Behind the casino's meretricious glitter there's a car park, a pawnshop and a lot of sad people.",
    "The reviewer called the show meretricious, all lasers and costumes with nothing to say.",
    "He won her over with meretricious flattery that he'd clearly used a hundred times before.",
    "The candidate's ad was meretricious, with soaring music and sunsets covering up the lack of a single policy.",
    "The resort has a meretricious charm that fades once you notice that the marble is plastic.",
    "It was a meretricious job title, \"Global Visionary\", for someone who ordered the stationery."
  ],
  right: [
    "The novel is packed with meretricious twists that fall apart when you think about them.",
    "Her early paintings are honest, and the later ones are meretricious and made to sell.",
    "The stadium's meretricious gold front hides concrete that's already crumbling."
  ],
  wrong: [
    {s: "She won the scholarship on a meretricious record of straight As.", why: "Meretricious means showy but worthless. It's an insult, not a word for deserving a prize.", fit: "meritorious"},
    {s: "He was so meretricious that he checked every measurement three times.", why: "Meretricious means flashy and hollow, not careful.", fit: "meticulous"},
    {s: "The sea air has a meretricious effect on your health.", why: "Meretricious means falsely attractive, not good for you.", fit: "beneficial"}
  ]
},

"Clandestine": {
  examples: [
    "The two chief executives held clandestine meetings in a motorway cafe so that nobody would hear about the merger.",
    "During the occupation she ran a clandestine radio station from a convent cellar.",
    "Their clandestine affair was exposed when they both called in sick on the same day, in matching sunburn.",
    "The coach was sacked after clandestine talks with a rival club in the back of a van.",
    "Teenagers hold clandestine parties in the old quarry, and the location only goes out at midnight.",
    "We were led down an alley to a clandestine bar behind a fridge door."
  ],
  right: [
    "Smugglers used a clandestine airstrip in the jungle.",
    "The spy agency ran a clandestine operation that even the president didn't know about.",
    "Banned writers passed around clandestine copies of their books."
  ],
  wrong: [
    {s: "Please keep this clandestine, but I'm allergic to Aunt Jean's fruit cake.", why: "Clandestine suits plots, affairs and spies. It's too dramatic for a small family secret.", fit: "quiet"},
    {s: "The town hall is a clandestine building that you can see for miles.", why: "Clandestine means hidden, which is the opposite of easy to see.", fit: "conspicuous"},
    {s: "They had a clandestine argument in the middle of the restaurant.", why: "Clandestine means kept secret, and everybody in the room heard this.", fit: "public"}
  ]
},

"Disaffection": {
  examples: [
    "Turnout has halved in ten years, a sign of growing disaffection with both major parties.",
    "Staff disaffection has been building since the bonuses were cut, and a third of the team are job-hunting.",
    "There's so much disaffection among the fans that half the season tickets weren't renewed.",
    "The school set up a music program to tackle disaffection among teenagers who'd stopped turning up.",
    "Once proud to fly with the national airline, regulars now feel such disaffection that they've cut up their loyalty cards.",
    "The album spoke to the disaffection of young people in towns where the factories had closed."
  ],
  right: [
    "Disaffection among the troops grew when their pay stopped coming.",
    "The report links youth disaffection to a lack of jobs.",
    "The party leader ignored the disaffection in his own ranks until it was too late."
  ],
  wrong: [
    {s: "Use this spray for the disaffection of the kitchen bench after cutting chicken.", why: "Disaffection is feeling let down and cut off, not killing germs.", fit: "disinfection"},
    {s: "Her disaffection for her sister's children was clear from the hugs and presents.", why: "Disaffection is resentment or distance, not fondness.", fit: "affection"},
    {s: "He pointed to the disaffection in the wall where the builder had used the wrong brick.", why: "Disaffection is a feeling of discontent, not a fault in something.", fit: "defect"}
  ]
},

"Ecclesiastical": {
  examples: [
    "The museum's ecclesiastical collection includes bishops' robes, altar cloths and a saint's elbow.",
    "The dispute over who could be made a priest went to an ecclesiastical court.",
    "Our tour of York was mostly ecclesiastical, with four churches, a chapel and a convent before lunch.",
    "She's an expert in ecclesiastical architecture and can date a spire from half a mile away.",
    "His firm specialises in ecclesiastical tailoring and makes robes for three archbishops.",
    "The reporter covers ecclesiastical affairs, and her biggest year was when two popes met."
  ],
  right: [
    "Much of the old city was once ecclesiastical land, owned by the local monks.",
    "Ecclesiastical music was the only kind allowed in the village on Sundays.",
    "The archbishop rose quickly through the ecclesiastical ranks."
  ],
  wrong: [
    {s: "My yoga teacher says she's ecclesiastical, but doesn't belong to any religion.", why: "Ecclesiastical is about the church as an organisation, not personal beliefs.", fit: "spiritual"},
    {s: "He was ecclesiastical when his team won the cup, and ran into the street in his socks.", why: "Ecclesiastical means to do with the church, not wildly happy.", fit: "ecstatic"},
    {s: "She has ecclesiastical taste in music, from punk to Mozart to whale song.", why: "Ecclesiastical means relating to the church, not broad and varied.", fit: "eclectic"}
  ]
},

"Fervour": {
  examples: [
    "The crowd sang the anthem with such fervour that the windows of the commentary box shook.",
    "She took up composting with the fervour of a religious convert, and now we all get lectured about eggshells.",
    "Nationalist fervour swept the country in the weeks before the referendum.",
    "He sells vacuum cleaners with a fervour most people save for their football team.",
    "In Naples, Diego Maradona is still worshipped with a fervour normally reserved for saints.",
    "The preacher's fervour had people weeping in the aisles."
  ],
  right: [
    "The early days of the revolution were full of fervour and very short on food.",
    "Her fervour for old trains has filled two sheds and a tennis court.",
    "The fans' fervour hasn't dimmed, even after 30 years without a trophy."
  ],
  wrong: [
    {s: "Give him two tablets, and if the fervour hasn't come down by morning, ring the doctor.", why: "Fervour is strong passion, not a high body temperature.", fit: "fever"},
    {s: "I have a slight fervour for the blue curtains, but either would be fine.", why: "Fervour is burning passion. It's the wrong strength for a mild choice.", fit: "preference"},
    {s: "Could you do me a small fervour and feed the cat on Friday?", why: "Fervour is passion, not something kind you do for a friend.", fit: "favour"}
  ]
},

"Bellicose": {
  examples: [
    "The general's bellicose speech, all missiles and revenge, sent markets tumbling.",
    "After four beers he gets bellicose and offers to fight the jukebox.",
    "The two countries traded bellicose threats, and warships were moved closer to the coast.",
    "Our bellicose rooster attacks the postie, the dog and his own reflection.",
    "The boxer's bellicose promises to \"end\" his opponent sold a lot of tickets.",
    "The chairman's bellicose letter declared war on the rival supermarket and promised \"no prisoners\"."
  ],
  right: [
    "The senator has dropped his bellicose tone and now talks about peace.",
    "History remembers him as a bellicose king who invaded four neighbours.",
    "The bellicose headline made a fishing dispute sound like the start of World War Three."
  ],
  wrong: [
    {s: "The opera singer had a bellicose voice that filled the hall without a microphone.", why: "Bellicose means eager to fight, not loud and strong.", fit: "powerful"},
    {s: "He's got quite bellicose since he retired, and has had to buy bigger trousers.", why: "Bellicose means warlike. It has nothing to do with the size of your belly.", fit: "portly"},
    {s: "She made a bellicose effort to finish the report and only just missed the deadline.", why: "Bellicose means aggressive and ready for war, not brave and determined.", fit: "valiant"}
  ]
},

"Glib": {
  examples: [
    "\"Just be yourself\" is the kind of glib advice you get from people who've never been nervous.",
    "The minister's glib answer, \"These things happen\", enraged the families of the victims.",
    "The salesman was so glib that he had a smooth reply ready before I'd finished the question.",
    "It's glib to say that the team \"just needed to want it more\" when half of them had the flu.",
    "He gave a glib apology that sounded as if he'd read it off a cereal box.",
    "The travel blogger's glib claim that \"anyone can quit their job and see the world\" ignores the rent."
  ],
  right: [
    "I don't mean to sound glib, but it's only a car, and nobody was hurt.",
    "She distrusts glib talkers and prefers people who stop to think.",
    "The self-help book is full of glib solutions to hard problems."
  ],
  wrong: [
    {s: "The lake was glib that morning, without a ripple on it.", why: "Glib describes smooth, shallow talk, not smooth water.", fit: "glassy"},
    {s: "She's a glib writer whose jokes are clever, original and true.", why: "Glib means slick and shallow. It's a criticism, not praise for being funny.", fit: "witty"},
    {s: "We're glib that you could make it to the christening.", why: "Glib means slick and insincere, so it doesn't express real pleasure.", fit: "glad"}
  ]
},

"Callous": {
  examples: [
    "Sacking 300 people by text message was callous, even by that company's standards.",
    "The driver's callous decision to leave the injured cyclist on the road shocked the judge.",
    "It seemed callous to ask about the will while the coffin was still in the church.",
    "His callous joke about the flood victims cost him his radio show.",
    "Abandoning your dog because it's old is as callous as it gets.",
    "The captain's callous comment that the injured player was \"no great loss\" split the dressing room."
  ],
  right: [
    "How can you be so callous about your own brother?",
    "The report describes a callous disregard for patients' suffering.",
    "She isn't callous, she's a surgeon, and tears don't stop the bleeding."
  ],
  wrong: [
    {s: "He's callous to criticism and smiles through every bad review.", why: "Callous means not caring when others suffer, not being untroubled by insults yourself.", fit: "immune"},
    {s: "The cafe was callous and nearly empty, so we didn't stay long.", why: "Callous describes people who lack feeling, not a room without atmosphere.", fit: "soulless"},
    {s: "It was callous of me to forget the milk. Sorry!", why: "Callous means cruelly unfeeling. It's far too harsh for a small slip.", fit: "careless"}
  ]
},

"Magnanimity": {
  examples: [
    "In a rare show of magnanimity, the winner insisted on sharing the gold medal with the runner who'd stopped to help her.",
    "Mandela's magnanimity towards the men who'd jailed him astonished the world.",
    "He could have sued his old partner, but had the magnanimity to let it go and wish him luck.",
    "She greeted her ex's new wife with such magnanimity that the whole wedding breathed out.",
    "The rival firm showed unexpected magnanimity and offered us desks after the fire.",
    "We'd dented our host's scooter, but with great magnanimity he laughed and poured us another ouzo."
  ],
  right: [
    "The general was known for his magnanimity towards defeated armies.",
    "It takes magnanimity to praise someone who's just beaten you to a job.",
    "Forgiving the debt was an act of pure magnanimity."
  ],
  wrong: [
    {s: "The magnanimity of the earthquake was 7.2, and it was felt in three countries.", why: "Magnanimity is generosity of spirit, not size or strength.", fit: "magnitude"},
    {s: "The jury reached magnanimity after just two hours.", why: "Magnanimity is being generous, especially in forgiving, not everybody agreeing.", fit: "unanimity"},
    {s: "With great magnanimity, he agreed to take the larger bedroom and the better car.", why: "Magnanimity is being generous to others, not helping yourself to the best.", fit: "greed"}
  ]
},

"Clemency": {
  examples: [
    "The governor granted clemency to three prisoners who'd been on death row for decades.",
    "Lawyers begged for clemency, pointing out that the girl had stolen bread for her brothers.",
    "The king showed clemency to the rebels and sent them home instead of to the gallows.",
    "Her family flew to Jakarta to plead for clemency before the sentence could be carried out.",
    "The tribunal showed no clemency and gave the player the maximum ban.",
    "I asked the library for clemency over my $84 fine, on the grounds that the dog had eaten the book."
  ],
  right: [
    "Thousands signed a petition asking the president for clemency.",
    "The judge said the crime was too serious for clemency.",
    "An appeal for clemency is the prisoner's last hope."
  ],
  wrong: [
    {s: "The nurse treated her elderly patients with real clemency.", why: "Clemency is going easy on someone who deserves punishment, not everyday kindness.", fit: "tenderness"},
    {s: "The boss showed clemency by giving the whole team an extra day off for hitting the target.", why: "Clemency is mercy for an offender. This is a reward for doing well.", fit: "generosity"},
    {s: "The judge showed clemency by handing down the longest sentence allowed.", why: "Clemency means mercy, and this is the opposite.", fit: "severity"}
  ]
},

"Perfidious": {
  examples: [
    "The perfidious adviser had been selling the prince's secrets to his enemies for years.",
    "My perfidious sister promised to keep quiet about the tattoo, then told Mum before I'd got my shoes off.",
    "Fans burnt the shirt of the perfidious striker who'd kissed the badge in May and joined their rivals in June.",
    "The ally's perfidious attack came just two days after the peace treaty was signed.",
    "He called his old business partner a perfidious snake for copying the recipe and opening across the road.",
    "Our perfidious guide took the deposit, swore he'd be back at dawn and was never seen again."
  ],
  right: [
    "In the play, a perfidious friend poisons Othello's mind against his wife.",
    "The cat is perfidious, purring on your lap one minute and sinking in her claws the next.",
    "History is full of perfidious generals who changed sides halfway through a battle."
  ],
  wrong: [
    {s: "He's perfidious about his diet and weighs every grain of rice.", why: "Perfidious means treacherous, not careful about small details.", fit: "pernickety"},
    {s: "She was perfidious by accident when she gave me the wrong train time.", why: "Perfidious means deliberately betraying someone's trust, not making an honest mistake.", fit: "misleading"},
    {s: "The fumes from the factory are perfidious, so the windows stay shut.", why: "Perfidious describes people who betray you, not air that's bad for you.", fit: "noxious"}
  ]
},

"Turpitude": {
  examples: [
    "The contract lets the studio sack any actor guilty of moral turpitude, such as a drink-driving conviction.",
    "His diaries reveal a life of staggering turpitude: bribes, blackmail and three secret families.",
    "The visa form asks whether you've ever been convicted of a crime involving moral turpitude.",
    "The bishop thundered from the pulpit about the turpitude of a city full of brothels and gin.",
    "The league can cancel a player's deal for turpitude, and nobody was surprised when it cancelled his.",
    "My grandmother considers tattoos a sign of turpitude, and has prayed for my ankle since 2015."
  ],
  right: [
    "The tabloids feasted on the turpitude of the royal court.",
    "The professor lost his post for turpitude after the affair with his student came out.",
    "The film revels in the turpitude of 1920s Berlin."
  ],
  wrong: [
    {s: "The turpitude of the sea made half the passengers ill.", why: "Turpitude is moral wickedness, not rough movement.", fit: "turbulence"},
    {s: "He was fined for the turpitude of parking on a yellow line.", why: "Turpitude is deep moral corruption. It's wildly out of proportion for a parking fine.", fit: "offence"},
    {s: "Lying on the couch all weekend is pure turpitude.", why: "Turpitude is wickedness, not laziness.", fit: "indolence"}
  ]
},

"Mendacity": {
  examples: [
    "His mendacity was so complete that even his name and his war medals turned out to be invented.",
    "The fact-checkers counted 41 false claims in one speech, a new record for mendacity even by his standards.",
    "After years of her ex's mendacity about where he'd been, she doesn't trust anyone who works late.",
    "The estate agent's mendacity ran from \"sea views\" to \"quiet street\", and neither was within a kilometre of the truth.",
    "The cyclist's mendacity fell apart when his teammates told the inquiry about the blood bags.",
    "The travel website was a monument to mendacity, and the \"five-star villa\" was a shed with a hose."
  ],
  right: [
    "The play is about a family so steeped in mendacity that nobody can say a true word at dinner.",
    "Voters have grown tired of the mendacity of both campaigns.",
    "The memoir's mendacity was exposed when the village it described was found never to have existed."
  ],
  wrong: [
    {s: "Monks in that order live by mendacity, holding out a bowl for food each morning.", why: "Mendacity is lying, not asking for charity.", fit: "begging"},
    {s: "He fled the exam room in mendacity when he realised he'd sat the wrong paper.", why: "Mendacity is lying, not feeling foolish.", fit: "embarrassment"},
    {s: "With typical mendacity, she told the boss exactly what was wrong with his plan.", why: "Mendacity is lying. Telling the plain truth is the opposite.", fit: "candour"}
  ]
},

"Unscrupulous": {
  examples: [
    "Unscrupulous landlords are charging students $300 a week to sleep in a laundry.",
    "An unscrupulous agent told the teenage footballer that his parents didn't need to see the contract.",
    "The elderly couple lost their savings to an unscrupulous broker who knew the company was about to fold.",
    "An unscrupulous taxi driver took us from the airport to our hotel by way of the next country.",
    "My unscrupulous cousin sold me a car he knew had no brakes.",
    "Puppies from unscrupulous breeders are often sick, and some of them die within a week."
  ],
  right: [
    "The unscrupulous editor paid thieves for the actor's medical records.",
    "There are unscrupulous people in every trade, so always ask for references.",
    "He was charming, clever and entirely unscrupulous about other people's money."
  ],
  wrong: [
    {s: "The cleaner was unscrupulous and left not a speck of dust behind.", why: "Unscrupulous means without morals, not extremely careful.", fit: "scrupulous"},
    {s: "It was unscrupulous of you to wear white to the wedding by mistake.", why: "Unscrupulous means happy to do wrong for gain, not unaware of good manners.", fit: "thoughtless"},
    {s: "His handwriting is so unscrupulous that the chemist had to ring the doctor.", why: "Unscrupulous means lacking morals. It doesn't describe writing nobody can read.", fit: "illegible"}
  ]
},

"Licentious": {
  examples: [
    "The emperor's licentious parties lasted for days, and guests were asked to leave their clothes at the gate.",
    "The novel was banned in 1890 for its licentious scenes in a Paris brothel.",
    "The port had a licentious reputation, and sailors talked about its bars for the rest of the voyage.",
    "The preacher warned against licentious dancing, by which he meant any dancing where the hips moved.",
    "His licentious behaviour on the work trip, with two clients' husbands, ended his career.",
    "The sports star's licentious private life filled the Sunday papers until his wife threw him out."
  ],
  right: [
    "Restoration comedies are full of licentious lords chasing other men's wives.",
    "The magazine was considered licentious in its day, but you'd see worse in a perfume ad now.",
    "He gave a licentious wink that made the waitress move to another section."
  ],
  wrong: [
    {s: "The bar is fully licentious, so you can order wine with your meal.", why: "Licentious means sexually unrestrained, not allowed to sell alcohol.", fit: "licensed"},
    {s: "It was licentious of him to have a second slice of cake.", why: "Licentious is about sexual morals. It doesn't fit a second helping of dessert.", fit: "greedy"},
    {s: "They hugged in the licentious way that old friends do.", why: "Licentious means lacking sexual restraint, so it's badly wrong for an innocent hug.", fit: "affectionate"}
  ]
},

"Impious": {
  examples: [
    "Wearing a bikini in the temple was seen as impious, and the tourists were asked to leave at once.",
    "The impious thief stole the gold cup from the altar and drank beer out of it.",
    "It felt a bit impious to check the football score during my nephew's baptism.",
    "The film was denounced as impious for showing the prophet telling jokes.",
    "My impious uncle says grace as \"Two, four, six, eight, bog in, don't wait\".",
    "Socrates was put to death for impious teachings that insulted the gods of Athens."
  ],
  right: [
    "The monks were horrified by the impious graffiti on the chapel wall.",
    "He made an impious remark about the Pope, and my grandmother crossed herself.",
    "To the villagers, cutting down the sacred tree was an impious act."
  ],
  wrong: [
    {s: "The sergeant thought it impious of the recruit to answer back.", why: "Impious means disrespectful towards religion, not towards somebody in charge.", fit: "insubordinate"},
    {s: "Without sleep I get impious and snap at the kids.", why: "Impious means lacking respect for sacred things, not short-tempered.", fit: "irritable"},
    {s: "It was impious of the bank to charge me twice.", why: "Impious is about religion, not being badly treated by a company.", fit: "unfair"}
  ]
},

"Malignity": {
  examples: [
    "There was real malignity in the anonymous letters, which listed every one of her failures.",
    "Iago's malignity towards Othello seems to have no cause at all, and that's what makes him frightening.",
    "She'd expected a rival, but not someone with the malignity to ring her boss and make up a crime.",
    "The umpire had made one bad call, and the malignity of the online abuse shocked even his critics.",
    "The old king's malignity was legendary: he once had a cook hanged for a lukewarm soup.",
    "I've never forgotten the malignity in that border guard's smile as he tore up our papers."
  ],
  right: [
    "His apology was so loaded with malignity that it hurt more than the insult.",
    "The detective was struck by the sheer malignity of the crime.",
    "Neighbours put the poisoned dogs down to malignity, not accident."
  ],
  wrong: [
    {s: "The malignity of the joke had us all in stitches, and it was perfect for the kids.", why: "Malignity is a deep wish to harm, which has no place in a harmless joke.", fit: "silliness"},
    {s: "The bank apologised for the malignity in its computer system.", why: "Malignity is ill-will. Machines don't have any.", fit: "malfunction"},
    {s: "He felt some malignity when his sister got the bigger slice of cake.", why: "Malignity is intense hatred. It's far too dark for a moment of jealousy over cake.", fit: "envy"}
  ]
},

"Abstemious": {
  examples: [
    "He's so abstemious that his idea of a wild night is a second cup of herbal tea.",
    "After a month of Christmas feasting, we've agreed on an abstemious January: soup, water and early nights.",
    "The abstemious monks live on bread, beans and one egg a week.",
    "Jockeys have to be abstemious, and the champion hasn't eaten a dessert since 2011.",
    "The client was abstemious at lunch, waving away the wine and eating half a salad.",
    "Our abstemious travelling companion sipped mineral water all the way through the whisky tour."
  ],
  right: [
    "The premier was abstemious by nature and never touched alcohol.",
    "She's abstemious during the week but makes up for it on Saturdays.",
    "An abstemious diet and daily walks kept him going until 101."
  ],
  wrong: [
    {s: "He was abstemious about going to the party and nearly stayed at home.", why: "Abstemious means restrained about food and drink, not unwilling to do something.", fit: "reluctant"},
    {s: "Three directors were abstemious when the vote was taken, and the rest said yes.", why: "Abstemious is about eating and drinking little, not declining to vote.", fit: "undecided"},
    {s: "She's an abstemious worker who never takes a day off.", why: "Abstemious means self-denying with food and drink, not hard-working.", fit: "industrious"}
  ]
},

"Rapacious": {
  examples: [
    "Rapacious developers have bought up the whole foreshore and plan to squeeze in nine towers.",
    "The rapacious bank charged a fee for paying a fee.",
    "The empire's rapacious governors stripped the colony of its gold, its timber and even its church bells.",
    "Hotels turned rapacious during the Games, charging $2,000 a night for a room without a window.",
    "The club's rapacious owners raised ticket prices three times in a year and sold the training ground.",
    "My rapacious brother had divided up Nan's jewellery before she'd finished her last cup of tea."
  ],
  right: [
    "The novel's rapacious lawyer charges widows by the minute.",
    "Rapacious logging has left the hills bare.",
    "She escaped a rapacious landlord only to end up with a worse one."
  ],
  wrong: [
    {s: "The crowd gave him a rapacious welcome, clapping and cheering for five minutes.", why: "Rapacious means aggressively greedy, not enthusiastic.", fit: "rapturous"},
    {s: "The baby is growing at a rapacious rate and is already out of her new clothes.", why: "Rapacious is about grabbing greedily, not simply happening fast.", fit: "rapid"},
    {s: "I'm rapacious, so let's stop at the next place that does pies.", why: "Rapacious means ruthlessly greedy for money or things. It's too harsh for needing lunch.", fit: "ravenous"}
  ]
},

"Voracious": {
  examples: [
    "She's a voracious reader who gets through four novels a week and takes two to the beach.",
    "Teenage boys have voracious appetites, and ours once ate a loaf of bread while waiting for dinner.",
    "The algorithm is voracious and needs millions of photos a day to keep learning.",
    "Locusts are so voracious that a swarm can strip a field before lunch.",
    "A voracious learner, he'd picked up enough Thai in three weeks to argue with the taxi drivers.",
    "The striker has a voracious appetite for goals and sulks if she gets only two in a match."
  ],
  right: [
    "The city's voracious demand for water has emptied three dams.",
    "Grandad was a voracious collector of facts and could tell you the height of any bridge.",
    "The caterpillars are voracious and have eaten every leaf on the lemon tree."
  ],
  wrong: [
    {s: "He's voracious about his privacy and never gives interviews.", why: "Voracious means having a huge appetite, not guarding something strongly.", fit: "fierce"},
    {s: "Her story turned out to be voracious, and the cameras backed up every detail.", why: "Voracious means insatiable. Telling the truth is a lookalike word.", fit: "veracious"},
    {s: "The river becomes voracious after heavy rain, and has swept away two cars.", why: "Voracious is about an endless appetite, not dangerously fast water.", fit: "violent"}
  ]
},

"Emollient": {
  examples: [
    "The chairwoman's emollient tone calmed a room that had come ready to throw chairs.",
    "For cracked heels, rub in an emollient cream before bed and wear socks.",
    "After the minister's rant, his deputy sent out an emollient statement about \"valued friends across the sea\".",
    "Every family needs an emollient aunt who can change the subject before the plates start flying.",
    "The captain was fiery, so it fell to the emollient coach to smooth things over with the referee.",
    "The hotel's manager, all emollient smiles and free cocktails, soon had the angry guests laughing."
  ],
  right: [
    "He's more emollient in private than his fierce speeches suggest.",
    "An emollient phone call from head office stopped the walkout.",
    "The soap contains an emollient oil to stop your skin drying out."
  ],
  wrong: [
    {s: "The yoghurt was too emollient, so I added honey to sweeten it.", why: "Emollient means soothing or softening, not sour.", fit: "tart"},
    {s: "His emollient insults made her cry.", why: "Emollient words calm people down. These did the opposite.", fit: "spiteful"},
    {s: "The job's yearly emollient includes a car and a housing allowance.", why: "Emollient means soothing. Pay and benefits are a lookalike word.", fit: "emolument"}
  ]
},

"Supplication": {
  examples: [
    "He sank to his knees in supplication, begging the guard to let his children through.",
    "The dog sat under the table with one paw raised in supplication every time I picked up my fork.",
    "Pilgrims crowd the shrine, their hands raised in supplication to the saint of lost causes.",
    "The striker spread his arms in supplication, but the referee had already reached for the red card.",
    "His voicemail began as an apology and ended in tearful supplication: \"Please, please pick up.\"",
    "The mayor went to the capital in supplication, pleading for money to rebuild the flooded town."
  ],
  right: [
    "Her prayers that night were pure supplication, asking only that he live until morning.",
    "The painting shows a mother in supplication at the feet of the king.",
    "No amount of supplication would persuade the bank to extend the loan."
  ],
  wrong: [
    {s: "After an hour of silent supplication, she finally filled in the last clue of the crossword.", why: "Supplication is begging, not thinking hard.", fit: "concentration"},
    {s: "I've sent in my supplication for the job and have an interview on Monday.", why: "Supplication is desperate pleading, often in prayer. A job form isn't that humble.", fit: "application"},
    {s: "She takes a daily supplication of iron and vitamin D.", why: "Supplication is begging or prayer, not a tablet.", fit: "supplement"}
  ]
},

"Execrable": {
  examples: [
    "The coffee was so execrable that I poured it into a pot plant, and the plant died.",
    "His singing is execrable, and the neighbours have offered to pay for lessons or silence.",
    "The film is execrable, easily the worst thing I've ever paid to see.",
    "The visitors' tackling was execrable, and the under-twelves would have done better.",
    "Conditions in the camp were execrable, with one tap for 900 people and no medicine at all.",
    "The writer's execrable spelling drove three editors to early retirement."
  ],
  right: [
    "The food on the overnight train was execrable, but the company was wonderful.",
    "It was an execrable crime, and the whole country recoiled.",
    "I love him dearly, but his taste in shirts is execrable."
  ],
  wrong: [
    {s: "She gave an execrable performance and got a standing ovation from the critics.", why: "Execrable means dreadful. It's the opposite of what the critics thought.", fit: "exceptional"},
    {s: "The old tax is execrable and will be scrapped next year because nobody pays it.", why: "Execrable means detestable, not no longer useful.", fit: "obsolete"},
    {s: "My car's in an execrable spot, so I'll just move it a bit closer to the kerb.", why: "Execrable means appallingly bad. It's too strong for slightly poor parking.", fit: "awkward"}
  ]
},

"Malignant": {
  examples: [
    "The scan showed the lump was malignant, and she started treatment the next day.",
    "There was something malignant about his smile, as though he were picturing us all at the bottom of a well.",
    "The story is about a malignant spirit that drives one family after another out of the house.",
    "A few malignant accounts spread lies about the nurse until she had to move towns.",
    "The rival coach's malignant rumour about the swimmer's drug test was meant to destroy her.",
    "One malignant colleague can poison a whole office, and ours had a talent for setting friends against each other."
  ],
  right: [
    "Surgeons removed a malignant tumour the size of a golf ball.",
    "The king saw malignant plots behind every curtain.",
    "She believed a malignant fate was punishing her family."
  ],
  wrong: [
    {s: "The doctor was delighted to report that the growth was malignant and would do no harm.", why: "Malignant means dangerous. A harmless growth is the opposite.", fit: "benign"},
    {s: "He's malignant about the new parking rules and grumbles to everyone.", why: "Malignant means evil or deadly, not a bit cross.", fit: "annoyed"},
    {s: "The patient was accused of being malignant to get out of work.", why: "Malignant means deadly or evil. Someone who fakes an illness is a lookalike word.", fit: "a malingerer"}
  ]
},

"Insipid": {
  examples: [
    "The soup was so insipid that I thought they'd forgotten everything except the water.",
    "His new album is insipid, twelve songs you'll have forgotten by the time you reach the car.",
    "The insipid tea on the plane tasted as if the bag had been waved at the cup from a distance.",
    "After last year's thriller, Sunday's final was an insipid affair with two shots on goal.",
    "The candidate's speech was insipid, without one idea that anyone could love or hate.",
    "I went on a date with a man so insipid that I can only remember his umbrella."
  ],
  right: [
    "The walls were painted an insipid beige that made the whole office feel sleepy.",
    "Supermarket tomatoes look perfect but taste insipid.",
    "The sequel swaps the villain's bite for insipid jokes."
  ],
  wrong: [
    {s: "The damp was insipid, creeping up the walls for years before anyone noticed.", why: "Insipid means dull and flavourless, not slowly and secretly harmful.", fit: "insidious"},
    {s: "Her insipid speech had the whole crowd on its feet, ready to march.", why: "Insipid means lacking any spark. This speech did the opposite.", fit: "inspiring"},
    {s: "Don't pat that dog, because he's insipid and might bite.", why: "Insipid means bland, not likely to turn nasty.", fit: "unpredictable"}
  ]
},

"Venal": {
  examples: [
    "The venal customs officer would let anything through for a carton of cigarettes.",
    "Under the old regime even the judges were venal, and a verdict cost about as much as a goat.",
    "The inquiry named nine venal councillors who'd taken cash in return for building permits.",
    "The boxing judges were so venal that the result was known before the fighters had got their gloves on.",
    "At the checkpoint a venal policeman rubbed his fingers together and smiled at our passports.",
    "One venal supplier had been slipping our purchasing manager $500 a month to win every order."
  ],
  right: [
    "The film is about a venal senator who sells his vote once too often.",
    "It was a venal system in which every signature had its price.",
    "He isn't evil, just venal, and he'll be loyal until somebody offers more."
  ],
  wrong: [
    {s: "Eating the last biscuit is a venal sin, so you'll be forgiven by Tuesday.", why: "Venal means open to bribery. A small, forgivable sin is a lookalike word.", fit: "venial"},
    {s: "The nurse took a venal sample from my arm.", why: "Venal means corrupt. It has nothing to do with veins.", fit: "venous"},
    {s: "Mosquito bites can be venal if they spread malaria.", why: "Venal means willing to take a bribe, not likely to kill you.", fit: "fatal"}
  ]
},

"Iniquity": {
  examples: [
    "The museum doesn't hide from the iniquity of slavery or the fortunes that were built on it.",
    "Nan called the casino a den of iniquity, then asked if they validated parking.",
    "Campaigners called it an iniquity that a cleaner paid more tax than the billionaire whose office she cleaned.",
    "The bishop railed against the iniquity of men who starved their workers and prayed in the front row.",
    "It was an iniquity that she was banned for a year while the men who'd supplied the drugs walked free.",
    "Our guide spoke quietly about the iniquity of the camp, and nobody took a photograph."
  ],
  right: [
    "He spent his life fighting the iniquity of child labour.",
    "The pub was known as a den of iniquity, but it did a lovely roast.",
    "The novel shows the iniquity of a system that jailed people for being in debt."
  ],
  wrong: [
    {s: "Her iniquity led her to take the clock apart to see how it worked.", why: "Iniquity is wickedness or gross injustice, not wanting to know things.", fit: "curiosity"},
    {s: "Running out of hummus at the picnic was an absolute iniquity.", why: "Iniquity is a grave moral wrong. A snack shortage isn't that serious.", fit: "shame"},
    {s: "He built up iniquity in the house by paying extra off the loan.", why: "Iniquity is injustice. The share of a house that you own is a different word.", fit: "equity"}
  ]
},

"Opprobrium": {
  examples: [
    "The chief executive's $9 million bonus drew opprobrium from unions, shareholders and his own mother.",
    "She faced public opprobrium after the video of her shouting at a busker went around the world.",
    "Bowling underarm to win the match earned the brothers the opprobrium of an entire nation.",
    "The country risked international opprobrium by going ahead with the whale hunt.",
    "I knew that taking the last parking spot at playgroup would bring down the opprobrium of every parent there.",
    "Tourists who carve their names into the Colosseum deserve all the opprobrium they get."
  ],
  right: [
    "The word was once a term of opprobrium, but the community has claimed it back.",
    "He resigned under a cloud of opprobrium and moved overseas.",
    "The judge's comments about the victim brought opprobrium from all sides of politics."
  ],
  wrong: [
    {s: "The young scientist won opprobrium for her discovery, along with a gold medal.", why: "Opprobrium is harsh public criticism, not admiration.", fit: "acclaim"},
    {s: "You'll need your manager's opprobrium before you book leave.", why: "Opprobrium is public disgrace, not permission.", fit: "approval"},
    {s: "Mum showed her opprobrium by raising one eyebrow at my haircut.", why: "Opprobrium is fierce public condemnation. One raised eyebrow is much milder.", fit: "disapproval"}
  ]
},

"Pernicious": {
  examples: [
    "Gossip is pernicious in a small office, and by Friday two people weren't speaking.",
    "Experts warn of the pernicious effect of social media on teenagers' sleep and confidence.",
    "The myth that real men don't see doctors is pernicious, and it's killing my dad's generation.",
    "Betting ads have a pernicious influence on young fans, who now talk about odds instead of goals.",
    "Lantana is a pernicious weed that has choked out half the national park.",
    "The pernicious idea that tourists are fair game for a scam has ruined the town's name."
  ],
  right: [
    "The report calls plastic pollution a pernicious threat to sea life.",
    "Racism at the club was quiet but pernicious.",
    "It's a pernicious lie that vaccines cause autism."
  ],
  wrong: [
    {s: "She's pernicious about grammar and will circle every missing comma.", why: "Pernicious means harmful in a creeping way, not fussy.", fit: "pedantic"},
    {s: "The toddler was pernicious and kept asking until we gave in.", why: "Pernicious means deeply harmful, not refusing to give up.", fit: "persistent"},
    {s: "The path gets pernicious near the top, so hold on to the rail.", why: "Pernicious describes slow, hidden harm, not a place where you might fall.", fit: "treacherous"}
  ]
},

"Indecorous": {
  examples: [
    "It was thought indecorous for the duchess to be seen eating chips on a bus.",
    "There was an indecorous scramble for the last prawns, and two aunts are no longer on speaking terms.",
    "Parliament descended into indecorous shouting, and one MP threw a shoe.",
    "The club secretary said that swimming naked in the trophy fountain was \"Indecorous and not to be repeated\".",
    "I thought it indecorous of him to start flirting with the widow at the wake.",
    "Our guide hinted that hitching up our skirts to paddle in the sacred pool would be indecorous."
  ],
  right: [
    "His indecorous remarks about the bride's ex brought the toast to an early end.",
    "The judge warned the gallery that any indecorous behaviour would see them removed.",
    "They left the ball with indecorous haste when the free champagne ran out."
  ],
  wrong: [
    {s: "The room was plain and indecorous, with bare walls and one chair.", why: "Indecorous means improper, not lacking ornaments.", fit: "undecorated"},
    {s: "He couldn't choose a colour and stood there, indecorous, for an hour.", why: "Indecorous is about bad behaviour, not being unable to make up your mind.", fit: "indecisive"},
    {s: "The gang's indecorous attack left a man in a coma.", why: "Indecorous means not quite proper. It's absurdly mild for a serious assault.", fit: "vicious"}
  ]
},

"Scurrilous": {
  examples: [
    "The magazine printed a scurrilous story claiming that the bishop ran a casino, and had to pay him $2 million.",
    "Somebody had written a scurrilous poem about the headmaster on the toilet wall, and it rhymed rather well.",
    "The candidate's team spread scurrilous rumours that her opponent had once eaten a neighbour's cat.",
    "The player is suing over a scurrilous claim that he bet against his own team.",
    "A scurrilous email about the finance director's love life went to all 900 staff.",
    "The guidebook's author took scurrilous delight in calling the town's mayor a drunk and its chef a poisoner."
  ],
  right: [
    "He dismissed the article as scurrilous gossip and refused to answer questions.",
    "Eighteenth-century newspapers were far more scurrilous than anything you'd read today.",
    "The book is a scurrilous attack on a man who's no longer alive to defend himself."
  ],
  wrong: [
    {s: "The mice made a scurrilous dash for the gap under the door.", why: "Scurrilous means insulting and defamatory, not moving with quick little steps.", fit: "scampering"},
    {s: "The review was scurrilous but fair, and the chef thanked him for his honesty.", why: "Scurrilous attacks are abusive and damaging. Fair criticism isn't.", fit: "blunt"},
    {s: "He's a scurrilous worker who checks everything twice and never cuts a corner.", why: "Scurrilous means spreading insults and slander, not careful and honest.", fit: "scrupulous"}
  ]
},

"Pontificate": {
  examples: [
    "My father-in-law likes to pontificate about the right way to barbecue, usually while someone else is cooking.",
    "Radio hosts love to pontificate on how to fix schools they haven't set foot in for forty years.",
    "Ex-players pontificate from the commentary box about how much tougher it was in their day.",
    "Give him one glass of red and he'll pontificate on French wine as though he'd invented it.",
    "I don't want to pontificate, but after twenty years in this job I do think I know how to fill a skip.",
    "Every hostel has one bearded traveller who'll pontificate for hours about the \"real\" India."
  ],
  right: [
    "Politicians shouldn't pontificate about poverty from the back of a limousine.",
    "She's the sort of boss who'd rather listen than pontificate.",
    "He tends to pontificate at dinner, and the rest of us pass the potatoes."
  ],
  wrong: [
    {s: "The priest will pontificate the couple at two o'clock, with drinks to follow.", why: "To pontificate is to give your opinions pompously, not to perform a wedding.", fit: "marry"},
    {s: "Could you pontificate a bit? I wasn't sure what you meant by \"soon\".", why: "To pontificate is to lecture pompously, which isn't what you'd ask of someone politely.", fit: "elaborate"},
    {s: "We'll need to pontificate on it overnight before giving you an answer.", why: "To pontificate is to hold forth out loud, not to think quietly.", fit: "reflect"}
  ]
},

"Proselytise": {
  examples: [
    "He gave up sugar in March, and by April he'd begun to proselytise at every dinner party.",
    "Missionaries were sent to proselytise among the islanders, and came home with better fishing skills.",
    "The law bans religious groups from trying to proselytise in public schools.",
    "Nobody minds that you're a cyclist, Greg, but please don't proselytise during the meeting.",
    "Retired players travel the country to proselytise for women's rugby and sign up new fans.",
    "The couple in the next campervan tried to proselytise us into joining a commune outside Nimbin."
  ],
  right: [
    "She's a vegan, but she doesn't proselytise, and she'll happily watch you eat a steak.",
    "The app's early users began to proselytise, and within a year half the town had joined.",
    "They went from door to door to proselytise, and were mostly offered tea."
  ],
  wrong: [
    {s: "She wants to proselytise the jury that her client was at home that night.", why: "To proselytise is to win converts to a faith or cause, not to prove a fact.", fit: "convince"},
    {s: "The factory will proselytise the milk by heating it to 72 degrees.", why: "To proselytise is to recruit people to a belief, not to kill germs.", fit: "pasteurise"},
    {s: "He likes to proselytise women by pretending to be a film producer.", why: "To proselytise is to convert people to your beliefs, not to win them into bed.", fit: "seduce"}
  ]
},

"Portent": {
  examples: [
    "The birds had gone silent, and the old fishermen took it as a portent of the storm to come.",
    "Breaking a mirror on the morning of the wedding seemed a dark portent, but they've been happy for 30 years.",
    "Some economists saw the bank's collapse as a portent of a much bigger crash.",
    "When the captain tripped over the trophy at the toss, superstitious fans saw a portent of defeat.",
    "The new boss bringing in her own pot plants was a portent that she planned to stay.",
    "Medieval travellers thought a comet was a portent of plague, war or the death of a king."
  ],
  right: [
    "The empty shops on the high street were a portent of the town's decline.",
    "In the film, a crow on the windowsill is always a portent of death.",
    "We should have seen the early resignations as a portent."
  ],
  wrong: [
    {s: "This cough syrup is quite portent, so take only one spoonful.", why: "A portent is a sign of something to come, not a word for strong.", fit: "potent"},
    {s: "She sat for a portent that now hangs in the town hall.", why: "A portent is an omen, not a picture of someone.", fit: "portrait"},
    {s: "The film is a moving portent of the war, made twenty years after it ended.", why: "A portent warns of something still to come. This film looks back.", fit: "portrayal"}
  ]
},

"Despot": {
  examples: [
    "The despot ruled for 40 years, jailed anyone who laughed at his hat and named a month after his mother.",
    "Our building manager is a petty despot who's banned balls, bikes and barbecues.",
    "Rebels stormed the palace, but the despot had already fled with the gold reserves.",
    "My two-year-old is a tiny despot who decides when we eat, when we sleep and which socks I wear.",
    "Under the previous coach, a despot who fined players for smiling, the team had stopped enjoying football.",
    "On our tour of the ruined palace, we learnt how the despot had his own architects blinded."
  ],
  right: [
    "He started out as a reformer and ended up a despot.",
    "The editor was a despot who threw typewriters at anyone who missed a deadline.",
    "Sanctions were meant to hurt the despot, but it was ordinary people who went hungry."
  ],
  wrong: [
    {s: "Leave the boxes at the despot, and the truck will collect them at six.", why: "A despot is a cruel ruler, not a place to store goods.", fit: "depot"},
    {s: "She was elected by a landslide and is a much-loved despot.", why: "A despot rules with absolute, oppressive power. An elected, popular leader isn't one.", fit: "president"},
    {s: "He's in total despot since she left and can't get out of bed.", why: "A despot is a tyrant, not a feeling.", fit: "despair"}
  ]
},

"Cabal": {
  examples: [
    "A cabal of senior ministers met in secret at a beach house to plot the prime minister's downfall.",
    "It turned out that the whole committee was run by a cabal of four retirees who met in the sauna.",
    "The conspiracy theorist believes a shadowy cabal controls the weather, the banks and his toaster.",
    "Three of the directors formed a cabal, swapped votes in private and forced the founder out.",
    "Rumour has it that a cabal of former players decides who gets picked, over whisky in a locked room.",
    "The palace tour ends in the cellar where a cabal of nobles planned to poison the king."
  ],
  right: [
    "The book claims that a cabal of generals ran the country from behind the scenes.",
    "Mum suspects the other bridge players are a cabal, because they always stop talking when she walks in.",
    "The cabal was exposed when one plotter sent his email to the entire party."
  ],
  wrong: [
    {s: "A friendly cabal of neighbours meets in the park every Sunday, and everyone's welcome.", why: "A cabal is a secret group with a hidden plan. An open invitation is the opposite.", fit: "group"},
    {s: "There's a cabal of kids playing cricket in our street most evenings.", why: "A cabal plots in secret. Kids with a bat and a wheelie bin don't.", fit: "bunch"},
    {s: "The surgeon leads a cabal of nurses on the children's ward.", why: "A cabal is a group of plotters. This is an ordinary, open workplace.", fit: "team"}
  ]
},

"Dogwhistle": {
  examples: [
    "To most people \"family values\" sounded harmless, but it was a dogwhistle that his hardline supporters understood at once.",
    "Reporters asked whether the phrase \"real Australians\" was a dogwhistle to voters who dislike migrants.",
    "His tweet looked innocent enough, but the number in it was a dogwhistle to extremists.",
    "In our office, \"cultural fit\" had become a dogwhistle for \"nobody over fifty\".",
    "The club's talk of \"protecting our traditions\" was heard as a dogwhistle to fans who didn't want women on the board.",
    "The resort's promise of \"a certain kind of guest\" was a dogwhistle, and the people it meant to keep out got the message."
  ],
  right: [
    "The senator denied that \"inner-city elites\" was a dogwhistle aimed at anti-Semites.",
    "Once you know it's a dogwhistle, you hear the second meaning every time he says it.",
    "The ad worked as a dogwhistle, sounding bland to most viewers and loud and clear to a few."
  ],
  wrong: [
    {s: "The candidate shouted his racist slogan at every rally, a dogwhistle nobody could miss.", why: "A dogwhistle is a hidden message that most people don't notice. This was out in the open.", fit: "rallying cry"},
    {s: "The leaked memo was the dogwhistle that brought the company down.", why: "A dogwhistle is a coded message. Exposing wrongdoing is a different whistle.", fit: "bombshell"},
    {s: "He gave a dogwhistle as the model walked past and got a slap for it.", why: "In politics a dogwhistle is a coded signal, not a rude noise at someone attractive.", fit: "wolf whistle"}
  ]
},

"Rapprochement": {
  examples: [
    "After 20 years without an embassy, the two countries are edging towards a rapprochement.",
    "My aunts hadn't spoken since the funeral, so their rapprochement over the pavlova was the highlight of Christmas.",
    "The concert by the two orchestras, one from each side of the border, was a sign of rapprochement.",
    "Golf's rival tours announced a surprise rapprochement, ending two years of lawsuits and insults.",
    "It took a broken-down ferry and a shared blanket to bring about a rapprochement between the two feuding travellers.",
    "Years of strikes ended in a slow rapprochement between the union and the airline, helped along by a joint cricket day."
  ],
  right: [
    "Nixon's visit in 1972 began a rapprochement between America and China.",
    "A tentative rapprochement with his father began with a postcard.",
    "Hopes of rapprochement faded when the ambassador was sent home again."
  ],
  wrong: [
    {s: "Her first rapprochement with the new neighbours was a wave over the fence.", why: "Rapprochement is making peace after a falling-out. These people have only just met.", fit: "encounter"},
    {s: "The teacher's stern rapprochement made the boys hang their heads.", why: "Rapprochement is friendship restored, not a telling-off.", fit: "reproach"},
    {s: "She wrote a cheque as rapprochement for the broken window.", why: "Rapprochement is a return to good relations, not paying for damage.", fit: "repayment"}
  ]
},

"Dispensation": {
  examples: [
    "The bishop granted them a special dispensation to marry during Lent.",
    "She was given dispensation to bring her dog to work, because he can sniff out a seizure.",
    "Players need a dispensation from the league to take hay fever tablets that are on the banned list.",
    "During the heatwave the exam board gave the school a dispensation to let students sit in singlets and thongs.",
    "The embassy gave us a dispensation to travel without the usual permit, since the office had flooded.",
    "Farmers were given a temporary dispensation to drive their tractors on the freeway during the fires."
  ],
  right: [
    "Under a royal dispensation, the swans can't be moved.",
    "He had a dispensation from his boss to leave early on Fridays for choir.",
    "No dispensation will be given for late entries, so get your form in by noon."
  ],
  wrong: [
    {s: "The long dispensation between the brothers ended up in court.", why: "A dispensation is special permission, not an argument.", fit: "disagreement"},
    {s: "He was in a cheerful dispensation after his holiday.", why: "A dispensation is an official exemption, not someone's mood or nature.", fit: "disposition"},
    {s: "Every driver over 17 has a dispensation to use the road.", why: "A dispensation excuses you from a rule that others must follow. This is the same for everybody.", fit: "right"}
  ]
},

"Parochial": {
  examples: [
    "Local papers can be parochial: a war starts overseas, and the front page is a lost goat.",
    "My uncle is so parochial that he regards the next town as a foreign country.",
    "The state's parochial football fans boo anyone who was born across the border.",
    "For a company that sells worldwide, its thinking is oddly parochial, and every decision is about the home office.",
    "After a year in Mumbai, my old worries about parking on our street seemed parochial.",
    "The senator's parochial speech was all about one bridge in his own electorate, and never mentioned the country."
  ],
  right: [
    "She found village life friendly but a little parochial.",
    "It's a parochial view of history that leaves out everything beyond our own shores.",
    "The arts festival wants to shake off its parochial image by inviting acts from 30 countries."
  ],
  wrong: [
    {s: "He's out of prison and on parochial until next April.", why: "Parochial means narrow in outlook. It has nothing to do with early release.", fit: "parole"},
    {s: "The peacekeepers stayed parochial and refused to favour either side.", why: "Parochial means caring only about your own patch, not being even-handed.", fit: "impartial"},
    {s: "She's too parochial to leave her daughter with a babysitter.", why: "Parochial means limited in outlook, not overly worried about safety.", fit: "protective"}
  ]
},

"Bastion": {
  examples: [
    "The old members' club was the last bastion of male privilege in the city until the vote on Tuesday.",
    "In an age of streaming, the village's record shop is a bastion of vinyl.",
    "The university sees itself as a bastion of free speech, though it has just banned a poet.",
    "Their home ground is the last bastion of five-day cricket, and they won't hear of floodlights.",
    "We climbed up to the stone bastion jutting out from the castle wall, where archers had once held off a siege.",
    "Her kitchen is a bastion of good manners: no phones, no hats and no reaching."
  ],
  right: [
    "The island is the last bastion of a language spoken by only 90 people.",
    "The newspaper was long regarded as a bastion of serious reporting.",
    "Once a bastion of the steel trade, the town now makes cheese."
  ],
  wrong: [
    {s: "Wind and rain came in through the bastion in the tent.", why: "A bastion is a stronghold, which is no place for a gap.", fit: "hole"},
    {s: "The dictator's regime was a bastion for dissidents, who were jailed by the thousand.", why: "A bastion defends something. This regime attacked it.", fit: "nightmare"},
    {s: "He's the bastion of the joke, and everybody laughs at him.", why: "A bastion is a stronghold that protects something, not someone who gets laughed at.", fit: "butt"}
  ]
},

"Panacea": {
  examples: [
    "Technology isn't a panacea for failing schools, whatever the tablet salesman tells you.",
    "My grandmother believed that Vicks was a panacea, good for colds, cuts, warts and sadness.",
    "Exercise helps with a lot of things, but it's no panacea, and you still need to see the doctor.",
    "The minister warned that the new dam would not be a panacea for the region's water problems.",
    "Our boss treats team-building days as a panacea for everything from low sales to broken chairs.",
    "A new coach is no panacea, and the club still has a leaky defence, no sponsor and a bad pitch."
  ],
  right: [
    "Tourism was sold to the islanders as a panacea, but it brought problems of its own.",
    "There's no panacea for homelessness, only a lot of slow, expensive work.",
    "Cheap loans were seen as a panacea until people had to pay them back."
  ],
  wrong: [
    {s: "The view from the top is a complete panacea, taking in the whole coast.", why: "A panacea is a cure for everything, not a wide view.", fit: "panorama"},
    {s: "Antivenom is the panacea for a brown snake bite.", why: "A panacea is meant to fix everything. This treats one particular problem.", fit: "remedy"},
    {s: "Stress is the panacea of most of my headaches.", why: "A panacea is a cure-all. Here it's what brings the trouble on.", fit: "cause"}
  ]
},

"Importunity": {
  examples: [
    "Worn down by the importunity of the charity collectors, who rang twice a day, he finally gave them $50.",
    "The beach sellers' importunity got so bad that we pretended to be asleep.",
    "It was my daughter's sheer importunity, forty requests before breakfast, that got us a rabbit.",
    "The minister gave in to the importunity of the gun lobby, which had filled his office every day for a month.",
    "The actor moved house to escape the importunity of fans who rang his bell at all hours.",
    "Agents hounded the young swimmer with such importunity that her parents changed their phone number."
  ],
  right: [
    "Journalists' importunity drove the grieving family to lock their gates.",
    "He won her over by charm, not importunity, and only asked her out once.",
    "The bank's importunity over the unpaid loan included calls to his mother."
  ],
  wrong: [
    {s: "I'm grateful for the importunity to speak here today.", why: "Importunity is pestering someone with demands, not a chance to do something.", fit: "opportunity"},
    {s: "The importunity of clean water can't be overstated.", why: "Importunity is persistent begging, not how much something matters.", fit: "importance"},
    {s: "She apologised for her importunity in asking the time.", why: "Importunity is nagging again and again. One polite question isn't that.", fit: "boldness"}
  ]
},

"Prepossessing": {
  examples: [
    "The cafe isn't much to look at, and the prepossessing owner, all smiles and dimples, is the main reason people go in.",
    "With its peeling paint and smell of cabbage, the guesthouse wasn't exactly prepossessing, but the beds were lovely.",
    "He was a prepossessing young man with an easy smile, and my mother was planning the wedding by dessert.",
    "From the outside the restaurant is far from prepossessing, wedged between a tyre shop and a public toilet.",
    "The new candidate is prepossessing and polished, but voters are still waiting to hear a policy.",
    "The goalkeeper wasn't a prepossessing sight, with two missing teeth and a broken nose, but he was the best in the league."
  ],
  right: [
    "She has a prepossessing manner that puts strangers at ease at once.",
    "The puppy wasn't prepossessing, with one ear and a limp, but we took him home.",
    "A clean shirt and a prepossessing smile will get you a long way at an interview."
  ],
  wrong: [
    {s: "I had a prepossessing feeling that something awful was about to happen.", why: "Prepossessing means attractive on first meeting, not a sense of what's coming.", fit: "premonitory"},
    {s: "He's so prepossessing that he won't let her see her own friends.", why: "Prepossessing means making a good impression, not being controlling.", fit: "possessive"},
    {s: "The mountain of paperwork looked prepossessing, so I had a nap first.", why: "Prepossessing means appealing at first sight, not discouraging.", fit: "daunting"}
  ]
},

"Proximate": {
  examples: [
    "Speed was the proximate cause of the crash, but the deeper problem was a road that should never have been built.",
    "The proximate cause of his resignation was a rude email, though he'd been unhappy for years.",
    "Investigators said the proximate reason for the blackout was a fallen branch, and the real one was 20 years of neglect.",
    "My cousin is my most proximate relative, since she lives two doors down.",
    "The proximate trigger for their break-up was a burnt lasagne, but nobody thinks it was about the lasagne.",
    "An own goal was the proximate cause of the defeat, but the team had been falling apart since March."
  ],
  right: [
    "The coroner named heart failure as the proximate cause of death.",
    "We looked for the proximate source of the smell, and found it behind the fridge.",
    "Her hotel was more proximate to the beach, but ours had a pool."
  ],
  wrong: [
    {s: "The proximate cost is $500, give or take.", why: "Proximate means nearest, not roughly right.", fit: "approximate"},
    {s: "We have to be proximate with our water until it rains.", why: "Proximate means closest, not careful about how much you use.", fit: "sparing"},
    {s: "They've been proximate friends since kindy and tell each other everything.", why: "Proximate is a formal word for nearest in place or cause, not for friendship.", fit: "close"}
  ]
},

"Sclerotic": {
  examples: [
    "The ministry is so sclerotic that changing a light bulb takes three forms and a committee.",
    "Once full of ideas, the company had grown sclerotic, run by men who still dictated letters.",
    "The country's sclerotic courts take nine years to settle a dispute about a hedge.",
    "The national airline is sclerotic, stuck with rules and planes from the 1980s.",
    "Critics say the governing body is sclerotic and hasn't changed a rule since leather helmets.",
    "Our book club has gone a bit sclerotic: same wine, same cheese, same six authors."
  ],
  right: [
    "The party's sclerotic leadership had no answer to a 29-year-old with a phone.",
    "Economists blame the slump on a sclerotic job market where nobody hires or leaves.",
    "She was brought in to shake up a sclerotic bank."
  ],
  wrong: [
    {s: "The start-up is so sclerotic that it reinvents itself every month.", why: "Sclerotic means hardened and unable to change, which is the opposite of this firm.", fit: "dynamic"},
    {s: "He's sclerotic about the earnings report and doesn't believe a word.", why: "Sclerotic means rigid and slow to change, not full of doubt.", fit: "sceptical"},
    {s: "The patient was sclerotic after the anaesthetic and spoke nonsense for an hour.", why: "Sclerotic means hardened. It doesn't describe someone who's dazed.", fit: "confused"}
  ]
},

"Frenetic": {
  examples: [
    "The kitchen was frenetic at eight o'clock, with six chefs shouting and a pan on fire.",
    "After the frenetic pace of Hong Kong, the silence of the island made my ears ring.",
    "The last five minutes were frenetic, with three goals, two red cards and a dog on the pitch.",
    "Trading was frenetic after the announcement, as brokers yelled into two phones at once.",
    "Mornings in our house are frenetic: lost shoes, burnt toast and somebody crying, usually me.",
    "The DJ's set built to a frenetic finish that had the whole tent jumping."
  ],
  right: [
    "It was a frenetic week of packing, cleaning and saying goodbye.",
    "The film's frenetic editing gave me a headache.",
    "He led a frenetic life, with two jobs, three kids and a band."
  ],
  wrong: [
    {s: "The library has a frenetic calm that helps me study.", why: "Frenetic means fast and wild, so it can't go with calm.", fit: "peaceful"},
    {s: "Her frenetic research over 40 years led to a cure.", why: "Frenetic is a short, wild rush, not decades of patient work.", fit: "painstaking"},
    {s: "The lake looked frenetic in the moonlight, without a ripple.", why: "Frenetic means rushed and wild. A still lake is the opposite.", fit: "serene"}
  ]
},

"Emanate": {
  examples: [
    "Delicious smells emanate from the bakery at 5 am, which is torture when you live upstairs.",
    "Strange groans seemed to emanate from the office printer, followed by a puff of smoke.",
    "The rumours about the coach appear to emanate from someone inside the dressing room.",
    "Most of the ideas in this family emanate from my sister and are then claimed by my father.",
    "Soft chanting would emanate from the temple at dawn and drift across the rice fields.",
    "Police believe the threats emanate from a single computer in Brisbane."
  ],
  right: [
    "Warmth and calm seem to emanate from her as soon as she walks into the ward.",
    "The orders emanate from head office, so there's no use shouting at us.",
    "Waves of heat would emanate from the road by ten in the morning."
  ],
  wrong: [
    {s: "The chapel hopes to emanate its roof with a grant from the council.", why: "To emanate is to come out from a source, not to repair.", fit: "renovate"},
    {s: "I'll emanate the invoice to you this afternoon.", why: "Something emanates from a source by itself. You can't emanate a thing to someone.", fit: "send"},
    {s: "The artist tried to emanate Monet by painting the same pond at dawn and dusk.", why: "To emanate is to spread out from a source, not to copy someone you admire.", fit: "emulate"}
  ]
},

"Enfeebled": {
  examples: [
    "Enfeebled by months of illness, he needed both hands to lift a cup of tea.",
    "The once-mighty union is now so enfeebled that it can't fill a room, let alone call a strike.",
    "The rescued miners were enfeebled by hunger, and had to be carried to the ambulance.",
    "An enfeebled government limped on for six months, losing vote after vote.",
    "The side was enfeebled by injuries and had to field two teenagers and the kit man.",
    "Our old dog was too enfeebled to manage the stairs, so we took turns carrying him."
  ],
  right: [
    "The army, enfeebled by disease, surrendered without a fight.",
    "Years of budget cuts have left the watchdog enfeebled.",
    "She looked enfeebled after the fever, but her jokes were as sharp as ever."
  ],
  wrong: [
    {s: "The bridge was enfeebled last year so that it could carry heavier trucks.", why: "Enfeebled means made weaker, and the bridge was made stronger.", fit: "reinforced"},
    {s: "He's enfeebled by his sister's success and can't stop talking about it.", why: "Enfeebled means weakened, not annoyed by someone else's luck.", fit: "rankled"},
    {s: "My phone is enfeebled, so I need to charge it.", why: "Enfeebled describes weakened people or organisations, not a battery that has run down.", fit: "flat"}
  ]
},

"Hegemony": {
  examples: [
    "For a century the British navy's hegemony over the seas went almost unchallenged.",
    "The two giant supermarkets' hegemony has left small grocers with nowhere to go.",
    "The club's ten-year hegemony ended last night, when a team of part-timers knocked it off the top.",
    "Backpackers complain about the hegemony of English, which lets them travel the world without learning a word.",
    "In our house Nan's hegemony over the TV remote is absolute.",
    "Smaller nations formed an alliance to resist the hegemony of their powerful neighbour."
  ],
  right: [
    "The essay is about the cultural hegemony of Hollywood.",
    "Rome's hegemony lasted for centuries and left roads from Scotland to Syria.",
    "New tech firms are finally threatening the hegemony of the big banks."
  ],
  wrong: [
    {s: "The two tribes live in perfect hegemony and share everything equally.", why: "Hegemony means one side dominating the others. This is peaceful balance.", fit: "harmony"},
    {s: "He has complete hegemony over his temper these days.", why: "Hegemony is the dominance of one group or nation over others, not self-control.", fit: "mastery"},
    {s: "She takes personal hegemony seriously and showers twice a day.", why: "Hegemony is dominance. It has nothing to do with keeping clean.", fit: "hygiene"}
  ]
},

"Seditious": {
  examples: [
    "The printer was jailed for seditious pamphlets urging soldiers to turn on the king.",
    "Under the colonial government, even singing the old anthem was treated as seditious.",
    "Three officers were charged with making seditious speeches calling for the overthrow of the president.",
    "My manager treats any mention of the word \"union\" as seditious, as if we were planning to storm the lift.",
    "The travel ban was aimed at writers whose seditious books had stirred up trouble in the provinces.",
    "In that household, suggesting that Dad's barbecue rules might be wrong was practically seditious."
  ],
  right: [
    "The play was banned as seditious because the villain looked a lot like the emperor.",
    "He was found guilty of seditious libel for a cartoon of the king as a pear.",
    "Police raided the cafe, looking for seditious posters."
  ],
  wrong: [
    {s: "She has a seditious job at a desk and gets no exercise.", why: "Seditious means stirring up rebellion, not sitting still all day.", fit: "sedentary"},
    {s: "He gave her a seditious smile across the bar and asked for her number.", why: "Seditious means encouraging revolt against authority, not charming someone romantically.", fit: "seductive"},
    {s: "The nurse gave him something seditious to help him sleep.", why: "Seditious means inciting rebellion. It doesn't describe a calming drug.", fit: "sedative"}
  ]
},

"Oligarchy": {
  examples: [
    "The country calls itself a democracy, but it's really an oligarchy run by six families.",
    "When five men own all the newspapers and most of the senators, you've got an oligarchy.",
    "Ancient Sparta was an oligarchy, with power held by a handful of elders.",
    "The sport's governing body is an oligarchy: eight old friends who've voted for each other since 1994.",
    "The street committee has become an oligarchy, and nothing happens unless the three founders agree.",
    "Travelling through the capital, you can't miss the signs of oligarchy: nine palaces, nine private jets and no buses."
  ],
  right: [
    "After the revolution, one oligarchy simply replaced another.",
    "Critics warned that letting billionaires fund elections was the road to oligarchy.",
    "The law firm is an oligarchy of four partners who decide everything over lunch."
  ],
  wrong: [
    {s: "Everyone in the co-op has one vote, so it's a true oligarchy.", why: "An oligarchy puts power in a few hands. Here it's shared by all.", fit: "democracy"},
    {s: "The king ruled alone for 50 years in an absolute oligarchy.", why: "An oligarchy is rule by a small group, not by one person.", fit: "monarchy"},
    {s: "The forum is an oligarchy where nobody's in charge and anything goes.", why: "An oligarchy has a few people firmly in charge, not no one.", fit: "anarchy"}
  ]
},

"Internecine": {
  examples: [
    "The party tore itself apart in an internecine feud, and both factions lost their seats.",
    "The family business collapsed after years of internecine warfare between the three brothers.",
    "While the two marketing teams fought their internecine battle over the budget, a rival stole the client.",
    "The club's internecine squabbles, with board against coach and coach against captain, sent it down a division.",
    "Our tour group was so split by internecine bickering about the itinerary that two couples flew home early.",
    "The band broke up after an internecine row that left neither the singer nor the drummer with the name."
  ],
  right: [
    "Centuries of internecine conflict left the clans too weak to resist the invaders.",
    "Internecine rivalry between departments costs the university millions.",
    "The book describes the internecine struggles inside the royal family."
  ],
  wrong: [
    {s: "The countries signed an internecine treaty to share the river.", why: "Internecine means destructive fighting within a group, not something between nations.", fit: "international"},
    {s: "He has an internecine problem and can't eat gluten.", why: "Internecine is about conflict within a group, not your gut.", fit: "intestinal"},
    {s: "The war against the foreign invader was internecine, and the army held the border for two years.", why: "An internecine war is fought within a group. This enemy came from outside.", fit: "defensive"}
  ]
},

"Admonition": {
  examples: [
    "\"Don't swim after eating\" was my mother's constant admonition, along with \"Wear a singlet\".",
    "The referee let him off with a stern admonition, but the next foul will mean a red card.",
    "Despite the doctor's admonition to rest, he was back on the roof by Thursday.",
    "The sign at the edge of the canyon carried a simple admonition: \"Falling takes four seconds.\"",
    "The judge's sharp admonition to the press followed a week of leaks from the jury room.",
    "I got a gentle admonition from HR about the tone of my emails."
  ],
  right: [
    "She ignored every admonition about the sun and came home the colour of a tomato.",
    "Her last words were an admonition to look after each other.",
    "The bank's email ended with an admonition never to share your password."
  ],
  wrong: [
    {s: "The admonition to the zoo is $30, or $12 for children.", why: "An admonition is a warning or telling-off, not an entry fee.", fit: "admission"},
    {s: "I gaze at my grandfather's photo with love and admonition.", why: "An admonition is a reprimand, not respect.", fit: "admiration"},
    {s: "The criminal's admonition was 20 years in jail.", why: "An admonition is only a warning. This is a full punishment.", fit: "sentence"}
  ]
},

"Sonorous": {
  examples: [
    "The priest's sonorous voice rolled around the cathedral like distant thunder.",
    "He has the sonorous tones of a newsreader, and can make a shopping list sound like history.",
    "A sonorous bell rang out from the monastery, and we felt it in our ribs.",
    "The coach's sonorous \"Well played\" could be heard from the far side of the oval.",
    "The chairman opened the meeting in his sonorous baritone, and everybody sat up a little straighter.",
    "Grandad's sonorous snoring shook the caravan and scared off a possum."
  ],
  right: [
    "The cello is at its most sonorous on the lowest strings.",
    "The actor is best known for his sonorous narration of wildlife films.",
    "\"Welcome aboard,\" came a sonorous voice from the cockpit."
  ],
  wrong: [
    {s: "The mosquito's sonorous whine kept me awake all night.", why: "Sonorous means deep and rich. A mosquito is neither.", fit: "high-pitched"},
    {s: "The medication makes me sonorous, so I can't drive.", why: "Sonorous describes a deep, full sound, not feeling sleepy.", fit: "drowsy"},
    {s: "The lecturer's sonorous squeak was hard to hear past the front row.", why: "Sonorous means deep and resonant, not thin and faint.", fit: "feeble"}
  ]
},

"Resplendent": {
  examples: [
    "The bride was resplendent in her grandmother's silk gown and a crown of wattle.",
    "The peacock strutted across the lawn, resplendent in blue and gold.",
    "Our captain led us out, resplendent in a new white blazer with gold buttons.",
    "The ballroom was resplendent, with a thousand candles and gold leaf on every wall.",
    "The chief executive arrived at the Christmas party resplendent in a red velvet suit and bells.",
    "At sunset the Taj Mahal was resplendent, glowing pink, and a whole busload of tourists fell silent."
  ],
  right: [
    "The king sat on his throne, resplendent in ermine and jewels.",
    "The gardens are at their most resplendent in October, when the jacarandas are out.",
    "She swept into court resplendent in scarlet robes."
  ],
  wrong: [
    {s: "He was resplendent in old trackpants and a stained T-shirt.", why: "Resplendent means dazzling and splendid, not shabby.", fit: "scruffy"},
    {s: "She was resplendent that the flight would leave on time.", why: "Resplendent means impressively beautiful, not hopeful.", fit: "confident"},
    {s: "The soup was resplendent, and I went back for seconds.", why: "Resplendent is for things that dazzle the eye, not the taste buds.", fit: "delicious"}
  ]
},

"Plethoric": {
  examples: [
    "The plethoric report, all 900 pages of it, could have been an email.",
    "My mother-in-law's plethoric Christmas dinner had four roasts, nine salads and seven puddings for six people.",
    "The novel groans under its plethoric prose, with five adjectives to every noun.",
    "Critics mocked the plethoric opening ceremony, with its 3,000 drummers, 40 elephants and nine singers.",
    "The agency's plethoric staff included two people whose only job was to water the same plant.",
    "With 14 cushions on the bed, the hotel room felt plethoric rather than luxurious."
  ],
  right: [
    "The museum's plethoric collection fills six floors, and most of it is never seen.",
    "His plethoric praise made me wonder what he wanted.",
    "The bill was sunk by plethoric amendments, more than 2,000 of them."
  ],
  wrong: [
    {s: "Rice is plethoric in the region because of the drought, and people are going hungry.", why: "Plethoric means far too much. Here there isn't enough.", fit: "scarce"},
    {s: "He gets plethoric when he talks about his late wife, so have tissues ready.", why: "Plethoric means overabundant. It isn't about being moved to tears.", fit: "emotional"},
    {s: "One plethoric chip was left in the bowl.", why: "Plethoric describes a great excess. One chip is hardly that.", fit: "solitary"}
  ]
},

"Florid": {
  examples: [
    "His florid love letter compared her to the moon, two goddesses and a well-kept lawn.",
    "The estate agent's florid description turned a garden shed into \"a rustic retreat kissed by morning light\".",
    "The palace ceiling is a riot of florid plasterwork: cherubs, grapes, ribbons and more cherubs.",
    "The sports writer's florid style needs three paragraphs of Greek myth before he gives you the score.",
    "I got a florid thank-you email that used the word \"humbled\" four times and never said what for.",
    "The senator's florid speech soared through eagles, oceans and destiny, and forgot to mention the budget."
  ],
  right: [
    "Her signature is a florid swirl that takes up half the page.",
    "He writes in florid prose that was old-fashioned a century ago.",
    "The invitation was printed in such florid script that nobody could read the address."
  ],
  wrong: [
    {s: "We chose a florid wedding, with roses, lilies and daisies on each table.", why: "Florid means overly fancy in style. It isn't a word for lots of flowers.", fit: "floral"},
    {s: "The room was florid, with white walls and a single chair.", why: "Florid means over-decorated, and this room is bare.", fit: "spartan"},
    {s: "Keep your message florid, because she's only got ten seconds to read it.", why: "Florid writing is long and flowery. This calls for the opposite.", fit: "brief"}
  ]
},

"Baroque": {
  examples: [
    "The church is gloriously baroque, with gold angels tumbling out of every corner.",
    "The tax rules are so baroque that the guide to them has its own guide.",
    "Our IT department's baroque system for booking a room involves two passwords, a token and a prayer.",
    "The thriller's baroque plot has triple agents, secret twins and a code hidden in a cake.",
    "Nan's baroque dressing table, all curls and gilt and mirrors, wouldn't fit through the door.",
    "The fraud was baroque in its complexity, using 90 companies in 14 countries."
  ],
  right: [
    "His excuses grew more baroque each week, and the last one featured a kidnapped goat.",
    "The pastry chef makes baroque wedding cakes with sugar lace and marzipan cherubs.",
    "Bach is one of the great baroque composers."
  ],
  wrong: [
    {s: "I'm completely baroque until payday, so can you shout me lunch?", why: "Baroque means highly elaborate, not out of money.", fit: "broke"},
    {s: "The cabin is baroque, just four log walls and a bed.", why: "Baroque means richly decorated, which this cabin isn't.", fit: "basic"},
    {s: "The design is baroque and modern, with clean white lines and no clutter.", why: "Baroque means ornate and elaborate. Clean lines are the opposite.", fit: "minimalist"}
  ]
},

"Tawdry": {
  examples: [
    "The pier was lined with tawdry souvenir shops selling plastic dolphins and glitter snow globes.",
    "The tawdry details of the minister's affair came out one sequinned photo at a time.",
    "The awards night looked tawdry up close, with painted cardboard columns and flat sparkling wine.",
    "She wore a tawdry tiara from the two-dollar shop and told everyone it was an heirloom.",
    "The boxing match was a tawdry spectacle, with two faded stars swinging at each other for the money.",
    "What had looked like Parisian glamour turned out to be a tawdry bar with fake chandeliers and sticky seats."
  ],
  right: [
    "The tree was hung with tawdry tinsel that had gone bald in patches.",
    "It was a tawdry little scandal about a motel, a credit card and a wig.",
    "The casino's tawdry glamour is best seen after dark and from a distance."
  ],
  wrong: [
    {s: "Two students were tawdry and missed the start of the exam.", why: "Tawdry means cheap and showy, not late.", fit: "tardy"},
    {s: "He gave his wife a tawdry diamond worth $80,000.", why: "Tawdry means cheap-looking and worthless, so it doesn't suit a fine jewel.", fit: "magnificent"},
    {s: "The leather was old and tawdry, a lovely shade of brown.", why: "Tawdry means cheap and gaudy, not a warm brown colour.", fit: "tawny"}
  ]
},

"Mellifluous": {
  examples: [
    "Her mellifluous voice could make the terms and conditions sound like a lullaby.",
    "The magpie's mellifluous warble drifted in through the window with the smell of toast.",
    "He reads audiobooks in a mellifluous Welsh accent that listeners describe as warm honey.",
    "The crowd loved the commentator's mellifluous calls, as smooth and sweet on a wicket as on a tea break.",
    "The flute's mellifluous solo was spoilt by somebody unwrapping a lolly in row three.",
    "The station announcer in Kyoto was so mellifluous that we let two trains go by just to listen."
  ],
  right: [
    "The choir's mellifluous harmonies filled the old stone church.",
    "She speaks a mellifluous Italian that makes even ordering a coffee sound romantic.",
    "The late-night DJ's mellifluous tones have sent half the city to sleep."
  ],
  wrong: [
    {s: "The cake was so mellifluous that one slice was enough.", why: "Mellifluous describes sweet, flowing sounds, not sugary food.", fit: "sickly"},
    {s: "The drill's mellifluous scream went right through my skull.", why: "Mellifluous sounds are sweet and smooth. A drill's scream is the opposite.", fit: "piercing"},
    {s: "There's a mellifluous smell of jasmine by the back door.", why: "Mellifluous is for the ears, not the nose.", fit: "fragrant"}
  ]
},

"Saccharine": {
  examples: [
    "The film is so saccharine that even the dog gets a wedding.",
    "The card had a saccharine verse about angels and rainbows, and two kittens holding hands.",
    "She greeted us with a saccharine smile and a \"Hello, my darlings!\" that fooled nobody.",
    "The airline's saccharine ad, all hugs at arrivals and tinkling piano, has been on every break this week.",
    "The club's saccharine tribute video had slow-motion puppies, a choir and a crying mascot.",
    "Our yoga teacher signs off with saccharine messages like \"You are the universe's favourite sunrise\"."
  ],
  right: [
    "The song's saccharine lyrics have made it a favourite at weddings and a punishment everywhere else.",
    "The ending is a bit saccharine, but I cried anyway.",
    "He read out a saccharine poem about his ex, and the room went quiet with embarrassment."
  ],
  wrong: [
    {s: "His saccharine comments about my cooking had me in tears, because he called it dog food.", why: "Saccharine means sickly sweet, not cutting.", fit: "sarcastic"},
    {s: "The documentary is a saccharine look at the war that doesn't spare you a single body.", why: "Saccharine means overly sweet and sentimental. This film is the reverse.", fit: "harrowing"},
    {s: "It was saccharine of you to drive Mum to the hospital.", why: "Saccharine means fake or sickly sweet, so it's no way to thank someone.", fit: "kind"}
  ]
},

"Operatic": {
  examples: [
    "He reacted to the parking ticket with operatic despair, sinking to his knees and shaking his fists at the sky.",
    "The toddler's meltdown was operatic, with a swoon, a shriek and a final collapse in aisle seven.",
    "The defender fell with an operatic scream, rolled four times and then jogged away.",
    "The chief executive's exit was operatic: a slammed door, a flung lanyard and a speech from the fire escape.",
    "In Naples even an argument over a parking spot is operatic, with both men singing to the balconies.",
    "The family feud took an operatic turn when Aunt Bev threw her wedding ring into the gravy."
  ],
  right: [
    "The villain dies an operatic death that lasts a full eleven minutes.",
    "Her operatic sighs could be heard from the other end of the house.",
    "The novel has an operatic plot full of curses, duels and long-lost twins."
  ],
  wrong: [
    {s: "The lift isn't operatic today, so please take the stairs.", why: "Operatic means wildly dramatic, not working.", fit: "operational"},
    {s: "The mood of the meeting was operatic, just three people nodding over a spreadsheet.", why: "Operatic means grand and over the top. This was anything but.", fit: "subdued"},
    {s: "Her operatic scar has almost faded since they took out her appendix.", why: "Operatic means extremely dramatic. It has nothing to do with medical operations.", fit: "surgical"}
  ]
},

"Gesticulate": {
  examples: [
    "Italians gesticulate so much on the phone that you can follow the whole call from across the street.",
    "She began to gesticulate wildly with a loaded fork, and a prawn landed in my lap.",
    "The coach would gesticulate from the sideline like a man fighting off bees.",
    "Newsreaders are trained not to gesticulate, so their hands stay folded on the desk.",
    "With no French at all, I had to gesticulate at the chemist until she worked out it was a blister.",
    "Our lecturer tends to gesticulate as she talks, and has knocked over three glasses of water this term."
  ],
  right: [
    "He can't tell a story without using both arms to gesticulate.",
    "Traffic police gesticulate from a little box in the middle of the intersection.",
    "I saw two drivers leap out and gesticulate at each other over a dented door."
  ],
  wrong: [
    {s: "The seeds will gesticulate in about ten days if you keep them warm.", why: "To gesticulate is to wave your hands as you speak, not to sprout.", fit: "germinate"},
    {s: "Cows gesticulate their calves for around nine months.", why: "To gesticulate is to make signs with your hands, not to carry a baby.", fit: "carry"},
    {s: "He sat perfectly still and began to gesticulate with one raised eyebrow.", why: "To gesticulate is to move your hands and arms about, not to hint with your face.", fit: "communicate"}
  ]
},

"Effaced": {
  examples: [
    "Centuries of wind had effaced the names on the gravestones, and nobody knew who was buried there.",
    "The new regime effaced every trace of the old king, chiselling his face off the coins.",
    "The tide had effaced our footprints before we'd even reached the car park.",
    "One bad final effaced the memory of a season in which they'd won 18 games.",
    "A takeover meant a new logo, and by Monday the old company's name had been effaced from every door and mug.",
    "Years of thumbs had effaced the numbers on my grandmother's oven, so we cooked by guesswork."
  ],
  right: [
    "The mural was effaced overnight by a council worker with a tin of grey paint.",
    "Time has effaced most of the carvings, but you can still make out a lion.",
    "The old border had been so thoroughly effaced that farmers on both sides had forgotten it."
  ],
  wrong: [
    {s: "She effaced a serious charge of fraud in the High Court.", why: "Effaced means rubbed out, not confronted.", fit: "faced"},
    {s: "The painting was effaced with great care, and now looks as bright as the day it was made.", why: "Effaced means wiped away. This painting was brought back to life.", fit: "restored"},
    {s: "The house was effaced by fire, and two people were hurt.", why: "Effaced suggests something slowly rubbed out, not burnt down.", fit: "gutted"}
  ]
},

"Gauche": {
  examples: [
    "He felt gauche at the embassy dinner, having drunk from the bowl that was meant for washing his fingers.",
    "Asking how much the ring cost was a bit gauche, even by Uncle Terry's standards.",
    "As a gauche nineteen-year-old, I shook the queen's hand and told her she was shorter than I'd thought.",
    "It's considered gauche to talk about salaries at work, which suits the people who set them.",
    "Wearing the rival team's scarf to the awards night was a gauche mistake by the new sponsor.",
    "In Tokyo I realised, mid-sentence, how gauche it was to blow my nose at the table."
  ],
  right: [
    "He was sweet but gauche, and brought carnations to a man with hay fever.",
    "Her gauche attempt at small talk began with a question about funerals.",
    "It seemed gauche to check my phone during the speeches."
  ],
  wrong: [
    {s: "The bandage is made of sterile gauche, and should be changed every day.", why: "Gauche means socially awkward, not a thin fabric.", fit: "gauze"},
    {s: "I'm rather gauche on planes and grip the armrest from take-off to landing.", why: "Gauche means clumsy in company, not scared.", fit: "nervous"},
    {s: "It was gauche of the dictator to bomb the hospital.", why: "Gauche is for small social slips. It's shockingly mild for a war crime.", fit: "barbaric"}
  ]
},

"Furtive": {
  examples: [
    "He took a furtive look over his shoulder and slipped the last Tim Tam into his pocket.",
    "They exchanged furtive glances across the table, and I knew they'd already told Mum.",
    "The batter's furtive rub of the ball with sandpaper was caught by three cameras.",
    "A man in dark glasses made a furtive detour past the minister's car and slid an envelope under the wiper.",
    "On the night bus I felt a furtive hand inching towards my bag, while its owner pretended to be asleep.",
    "There's a lot of furtive online shopping in our office, and screens change when the boss walks past."
  ],
  right: [
    "The fox made a furtive dash across the lawn towards the chickens.",
    "She had a furtive cigarette behind the church hall.",
    "Their furtive phone calls stopped as soon as I came into the room."
  ],
  wrong: [
    {s: "The soil here is so furtive that you can grow anything.", why: "Furtive means secretive, not good for crops.", fit: "fertile"},
    {s: "His attempts to start the car were furtive, and in the end we walked.", why: "Furtive means sly and hidden, not without success.", fit: "futile"},
    {s: "The couple had a furtive kiss on the big screen in front of 50,000 people.", why: "Furtive means hoping not to be seen, and 50,000 people saw this.", fit: "public"}
  ]
},

"Colloquialisms": {
  examples: [
    "Exchange students learn that colloquialisms like \"no worries\" and \"arvo\" aren't in the textbook.",
    "The judge asked the witness to avoid colloquialisms, after nobody could agree on what \"a few bevvies\" meant.",
    "My grandfather's colloquialisms are pure 1950s, and everything good is still \"bonzer\".",
    "Her novel is packed with Kiwi colloquialisms, from \"sweet as\" to \"yeah, nah\", and needed a glossary for American readers.",
    "The style guide bans colloquialisms in formal reports, so \"heaps of complaints\" became \"numerous complaints\".",
    "Half the coach's half-time talk was colloquialisms, and the new French striker hadn't understood a word of it."
  ],
  right: [
    "The translator struggled with colloquialisms such as \"flat out like a lizard drinking\".",
    "I love the colloquialisms you pick up in country pubs.",
    "Text messages are full of colloquialisms that you'd never use in a job application."
  ],
  wrong: [
    {s: "The contract is full of colloquialisms such as \"heretofore\" and \"the party of the first part\".", why: "Colloquialisms are everyday, casual expressions. These are the stiffest kind.", fit: "legalisms"},
    {s: "The professors will meet at two academic colloquialisms this year.", why: "Colloquialisms are informal words, not meetings of experts.", fit: "conferences"},
    {s: "Chemists use colloquialisms like NaCl for salt.", why: "Colloquialisms are casual, spoken words, not scientific shorthand.", fit: "formulas"}
  ]
},

"Discursively": {
  examples: [
    "He answered discursively, touching on his childhood, the price of fish and, in the end, the actual question.",
    "She writes discursively, so a chapter on tea will wander off to pirates and dentists before it gets back to the pot.",
    "The senator spoke so discursively that the interpreter gave up somewhere between the dams and his dog.",
    "Our guide chatted discursively as we walked, and we learnt more about his divorce than the castle.",
    "Meetings run discursively when Phil's in the chair, drifting from sales to cricket to his knee.",
    "The old coach talked discursively for an hour, one story leading to another, and never did name the team."
  ],
  right: [
    "The essay moves discursively from wine to war to the author's mother.",
    "He tends to lecture discursively, which is charming until the week before the exam.",
    "She told the tale discursively, with long detours through the lives of minor cousins."
  ],
  wrong: [
    {s: "He spoke discursively to the cleaner, as though she were beneath him.", why: "Discursively means in a rambling way, not rudely.", fit: "dismissively"},
    {s: "The two sides met discursively, so nobody in the press found out.", why: "Discursively means wandering from topic to topic, not without drawing attention.", fit: "discreetly"},
    {s: "She answered discursively with a single word.", why: "Discursively means at rambling length. One word is the opposite.", fit: "bluntly"}
  ]
},

"Farcical": {
  examples: [
    "The trial became farcical when the star witness turned out to be a parrot.",
    "We had four weddings booked into one hall on the same day, and the result was farcical.",
    "The match was farcical by the end, with both goalkeepers sent off and a winger in the wrong shirt.",
    "It's farcical that I need photo ID to collect the card I need in order to get photo ID.",
    "Our airport transfer was farcical: two drivers, three wrong hotels and a goat in the boot.",
    "The launch was farcical, with the app crashing each time the boss said \"reliable\"."
  ],
  right: [
    "The election descended into a farcical scene as ballot boxes were chased down the river.",
    "Security was so farcical that a man dressed as a banana got into the palace.",
    "The play has a farcical second act full of slammed doors and mistaken identities."
  ],
  wrong: [
    {s: "It was farcical that the climbers died so close to the hut.", why: "Farcical means laughably absurd. It's a cruel word for a real loss.", fit: "tragic"},
    {s: "The car's design is farcical, and it uses half the fuel of anything else on the road.", why: "Farcical means ridiculous, and this design works brilliantly.", fit: "ingenious"},
    {s: "Her farcical good looks landed her on the cover of three magazines.", why: "Farcical means laughably absurd. It isn't a compliment.", fit: "striking"}
  ]
},

"Pellucid": {
  examples: [
    "The lagoon was so pellucid that we could count the fish from the jetty.",
    "She explains quantum physics in pellucid prose that a twelve-year-old could follow.",
    "The air was pellucid after the rain, and you could see every ridge on the far mountains.",
    "The judge's ruling was pellucid, and for once both sides agreed on exactly what it meant.",
    "Thanks to the coach's pellucid instructions, even I knew where to stand.",
    "Unlike most manuals, this one is pellucid, and we had the cot built in ten minutes."
  ],
  right: [
    "We drank from a pellucid stream high above the tree line.",
    "The soprano hit one pellucid high note after another.",
    "His pellucid translation makes a 2,000-year-old poem feel new."
  ],
  wrong: [
    {s: "The old curtains were so thick and pellucid that the room stayed dark at noon.", why: "Pellucid means clear enough to let the light through. These curtains block it.", fit: "opaque"},
    {s: "The contract was so pellucid that it took three lawyers to work out what it said.", why: "Pellucid means easy to understand, which is the opposite of this contract.", fit: "murky"},
    {s: "It was pellucid that he was going to be late again, so we started without him.", why: "Pellucid describes clear water or writing. It isn't used for something you can easily guess.", fit: "obvious"}
  ]
},

"Cadence": {
  examples: [
    "You could tell from the cadence of her speech, rising at the end of every line, that she came from Cork.",
    "The rowers fell into an easy cadence, and the boat began to glide.",
    "The preacher's cadence carried the crowd along, each phrase building on the last like waves.",
    "He reads his poems with a slow, rocking cadence that suits the sea stories.",
    "I can't follow the words when my neighbours argue, but I know the cadence by heart: low, low, loud, door.",
    "The office has its own cadence, a tap of keys, a sigh, a kettle, and I missed it when I worked from home."
  ],
  right: [
    "The train's steady cadence put the whole carriage to sleep.",
    "Her prose has a cadence that begs to be read aloud.",
    "Soldiers sang to keep the cadence of the march."
  ],
  wrong: [
    {s: "He finished the speech in a lower cadence, almost a whisper, but no slower.", why: "Cadence is rhythm and flow. How loud or quiet a voice is needs another word.", fit: "volume"},
    {s: "Each group of medical students was given a cadence to dissect.", why: "A cadence is a rhythm, not a dead body.", fit: "cadaver"},
    {s: "The cadence of the soup was perfect, not too thick and not too runny.", why: "Cadence is the rhythm of sound or movement, not how thick something is.", fit: "consistency"}
  ]
},

"Lachrymose": {
  examples: [
    "Two glasses of sherry make Aunt Pam lachrymose, and she'll weep over photos of dogs she's never met.",
    "He gave a lachrymose farewell speech, stopping every few words to blow his nose.",
    "The ballad is so lachrymose that the jukebox should come with a box of tissues.",
    "The retiring champion was lachrymose at the press conference, dabbing her eyes with the towel.",
    "Airport arrivals halls are lachrymose places, all sobbing grandmothers and damp cardboard signs.",
    "The jury wasn't moved by the defendant's lachrymose testimony, since the tears seemed to arrive on cue."
  ],
  right: [
    "The last chapter is a lachrymose goodbye between mother and daughter.",
    "He becomes lachrymose whenever the national anthem is played.",
    "My sister sent a lachrymose voicemail after the break-up, mostly sniffing."
  ],
  wrong: [
    {s: "She's been lachrymose since the operation and sleeps 16 hours a day.", why: "Lachrymose means tearful, not short of energy.", fit: "lethargic"},
    {s: "I can't have the milkshake, because I'm lachrymose intolerant.", why: "Lachrymose means weepy. It has nothing to do with milk.", fit: "lactose"},
    {s: "The comedian was so lachrymose that the audience couldn't stop laughing.", why: "Lachrymose means tearful and mournful, not very funny.", fit: "hilarious"}
  ]
},

"Stentorian": {
  examples: [
    "The sergeant's stentorian bark carried across the parade ground and woke a baby two streets away.",
    "\"Who ate my sandwich?\" came a stentorian bellow from the office kitchen.",
    "The town crier's stentorian voice needs no microphone, and neither does his wife's.",
    "From the back of the grandstand a stentorian fan told the referee exactly where to get his eyes tested.",
    "Our guide had a stentorian voice and could round up forty tourists from the far side of the Colosseum.",
    "The Speaker's stentorian \"Order!\" silenced the whole chamber."
  ],
  right: [
    "He was a small man with a surprisingly stentorian voice.",
    "The auctioneer's stentorian tones rang out over the cattle yards.",
    "Dad's stentorian singing in the shower is how we all wake up."
  ],
  wrong: [
    {s: "He whispered a stentorian goodnight and tiptoed out.", why: "Stentorian means loud and booming, so it can't go with a whisper.", fit: "hushed"},
    {s: "The stentorian staircase leads up to a marble hall.", why: "Stentorian describes a powerful voice, not an impressive building.", fit: "imposing"},
    {s: "She has a stentorian grip and nearly broke my hand.", why: "Stentorian is about the strength of a voice, not a hand.", fit: "crushing"}
  ]
},

"Efface": {
  examples: [
    "The regime tried to efface every record of the massacre, but one photograph survived.",
    "Nothing could efface the memory of that last-minute goal.",
    "It takes the sea about an hour to efface a whole day's sandcastles.",
    "At parties he tends to efface himself, standing behind the tallest pot plant.",
    "She asked the tattooist to efface her ex's name, or at least turn it into a dolphin.",
    "A good assistant learns to efface herself in meetings, so that the minister gets all the credit."
  ],
  right: [
    "Vandals tried to efface the plaque with a hammer.",
    "Time will efface most of these carvings unless they're moved indoors.",
    "He did his best to efface himself during the family argument and studied the wallpaper."
  ],
  wrong: [
    {s: "Turn around and efface me when I'm speaking to you.", why: "To efface is to rub out or make unnoticeable, not to look towards someone.", fit: "face"},
    {s: "The new owners plan to efface the building with sandstone to make it look grander.", why: "To efface is to wipe something away, not to add a covering.", fit: "clad"},
    {s: "She likes to efface her talents, telling everyone she meets about her medals.", why: "To efface is to make less noticeable. She's doing the opposite.", fit: "advertise"}
  ]
},

"Pulchritude": {
  examples: [
    "The judges said the contest was about talent, not pulchritude, but the swimsuit round suggested otherwise.",
    "He spent so long admiring his own pulchritude in the shop window that he missed his bus.",
    "The poet wrote 40 sonnets to her pulchritude, praising her eyes, her neck and, oddly, her elbows.",
    "The model joked that her pulchritude was mostly good lighting and a very patient make-up artist.",
    "The captain's pulchritude has sold more underwear than his goals have sold shirts.",
    "Tourists gathered on the beach to admire the pulchritude of the lifeguards."
  ],
  right: [
    "Hollywood has always valued pulchritude over acting ability.",
    "For a word that means beauty, pulchritude is surprisingly ugly.",
    "The magazine's editor denied that it only cared about pulchritude."
  ],
  wrong: [
    {s: "The swamp was known for its pulchritude, and we held our noses as we drove past.", why: "Pulchritude means beauty, not a bad smell.", fit: "stench"},
    {s: "We admired the pulchritude of her argument, which had no weak points.", why: "Pulchritude is physical beauty. It isn't used for ideas.", fit: "elegance"},
    {s: "He showed great pulchritude in facing down the gunman.", why: "Pulchritude is good looks, not bravery.", fit: "courage"}
  ]
},

"Apotheosis": {
  examples: [
    "Winning gold in front of her home crowd was the apotheosis of her career, and she retired the next morning.",
    "The nine-layer, flaming, singing cake was the apotheosis of my mother's baking.",
    "Many critics see the Sydney Opera House as the apotheosis of modern design.",
    "After his death the singer's apotheosis was complete, with shrines, candles and people praying to his jacket.",
    "A private train carriage with its own bath is the apotheosis of luxury travel.",
    "The new headquarters, with its slides and nap pods, is the apotheosis of start-up silliness."
  ],
  right: [
    "In the ceiling painting, the emperor's apotheosis shows him being carried up to join the gods.",
    "For many fans, the 1977 album is the apotheosis of disco.",
    "Her appointment to the High Court was the apotheosis of 40 years of hard work."
  ],
  wrong: [
    {s: "Losing his job, his house and his dog in a week was the apotheosis of his life.", why: "An apotheosis is the highest point, not the lowest.", fit: "nadir"},
    {s: "Her apotheosis was that the fish were dying of cold, so she tested the water for a month.", why: "An apotheosis is a glorious peak, not an unproven idea.", fit: "hypothesis"},
    {s: "Put an apotheosis before the \"s\" in \"dog's\".", why: "An apotheosis is the height of something, not a punctuation mark.", fit: "apostrophe"}
  ]
},

"Espoused": {
  examples: [
    "He espoused the simple life in his books, which he wrote on a yacht.",
    "The party had long espoused free trade, so the new tariffs came as a shock.",
    "Most of the ideas she espoused at uni she'd dropped by the time she had a mortgage.",
    "The coach espoused an attacking style, and his teams either won 5-4 or lost 5-4.",
    "The guru espoused a diet of raw onions and moonlight, and we left the retreat a day early.",
    "The company's espoused values are on the wall in the foyer, and nowhere else."
  ],
  right: [
    "Gandhi espoused non-violence and inspired movements around the world.",
    "The theory was first espoused by a Scottish doctor in the 1820s.",
    "She espoused the cause of prison reform long before it was popular."
  ],
  wrong: [
    {s: "The plan espoused him to a lot of risk, and he lost his savings.", why: "Espoused means supported or adopted a cause, not left open to harm.", fit: "exposed"},
    {s: "He espoused his shock by dropping the tray.", why: "You espouse a belief or cause, not an emotion.", fit: "expressed"},
    {s: "The minister espoused the policy and voted against it every time.", why: "Espoused means publicly supported, and these votes say the opposite.", fit: "rejected"}
  ]
},

"Pantomime": {
  examples: [
    "The safety inspection was a pantomime: he tapped one pipe, nodded gravely and signed the form.",
    "Our share house goes through the same pantomime every week, where everybody pretends not to have seen the full bin.",
    "The company's \"consultation\" was a pantomime, since the redundancy letters had already been printed.",
    "The striker's pantomime of agony ended the second the free kick was given.",
    "Bargaining at the market is a pantomime in which both sides pretend to be insulted and then have tea.",
    "The leaders' handshake was pure pantomime for the cameras, and they left by separate doors."
  ],
  right: [
    "He went through a pantomime of searching his pockets when the bill arrived.",
    "The apology was a pantomime, complete with a borrowed hanky.",
    "The whole debate was a pantomime, and the vote had been decided in advance."
  ],
  wrong: [
    {s: "We were touched by the pantomime of his tears, which were deep and real.", why: "Pantomime means an exaggerated show with nothing behind it. His feelings were real.", fit: "sincerity"},
    {s: "The tower gives a pantomime of the whole city.", why: "A pantomime is an empty, showy performance, not a wide view.", fit: "panorama"},
    {s: "Doctors say the virus could become a pantomime within months.", why: "A pantomime is a showy act, not a disease that spreads around the world.", fit: "pandemic"}
  ]
},

"Decouple": {
  examples: [
    "The government wants to decouple economic growth from carbon emissions, so that one can rise while the other falls.",
    "It took me years to decouple my sense of worth from my job title.",
    "Railway staff had to decouple the last two carriages before the train could get up the hill.",
    "The league plans to decouple the women's season from the men's so that the finals don't clash.",
    "Some restaurants want to decouple wages from tips by raising prices and banning gratuities.",
    "After the divorce they had to decouple two bank accounts, three phone plans and one very loyal dog."
  ],
  right: [
    "Engineers chose to decouple the billing software from the website so that one could crash without the other.",
    "Europe is trying to decouple its economy from cheap imported gas.",
    "It's hard to decouple the artist from the art."
  ],
  wrong: [
    {s: "Decouple the recipe if you're feeding eight instead of four.", why: "To decouple is to separate, not to make twice as much.", fit: "double"},
    {s: "The police managed to decouple the secret message in an hour.", why: "To decouple is to break a link between two things, not to work out a code.", fit: "decipher"},
    {s: "The two firms will decouple in May to form a single company.", why: "To decouple is to split apart, and these firms are joining.", fit: "merge"}
  ]
},

"Bifurcate": {
  examples: [
    "Just past the old mill the track will bifurcate, and you want the left-hand branch.",
    "Rivers often bifurcate around an island and join up again further down.",
    "The lungs' airways bifurcate again and again, until the smallest tubes are thinner than a hair.",
    "Analysts expect the phone market to bifurcate into cheap models and luxury ones, with nothing in between.",
    "The story starts to bifurcate in chapter six, following one twin to Paris and the other to prison.",
    "The league may bifurcate after Christmas, with the top eight playing for the title and the rest to stay up."
  ],
  right: [
    "The lightning seemed to bifurcate just above the church.",
    "Management decided to bifurcate the department into sales and service.",
    "The debate tends to bifurcate into those who have children and those who don't."
  ],
  wrong: [
    {s: "The surgeon will bifurcate the broken bone with a steel pin.", why: "To bifurcate is to split in two, not to make stronger.", fit: "reinforce"},
    {s: "The pizza was big enough to bifurcate into twelve slices.", why: "To bifurcate is to divide into two branches, not into twelve pieces.", fit: "carve"},
    {s: "The two roads bifurcate at the roundabout to become one highway.", why: "To bifurcate is to split, and these roads are coming together.", fit: "merge"}
  ]
},

"Dovetailed": {
  examples: [
    "Our holiday plans dovetailed perfectly: she needed a house in July, and we needed someone to feed the cat.",
    "His skill at drawing dovetailed with her gift for words, and together they made eleven children's books.",
    "The evidence from the phone records dovetailed neatly with the neighbour's story, and police made an arrest.",
    "Her flights dovetailed so well that she stepped off one plane and straight onto the next.",
    "The two shifts dovetailed, so that one nurse was always arriving as the other left.",
    "Her recovery dovetailed with the break in the season, and she didn't miss a game."
  ],
  right: [
    "The merger made sense because the firms' strengths dovetailed.",
    "The two inquiries dovetailed, each filling in the gaps left by the other.",
    "His retirement dovetailed nicely with the birth of his first grandchild."
  ],
  wrong: [
    {s: "Their stories dovetailed, so one of them had to be lying.", why: "Dovetailed means fitted together neatly, and these stories didn't.", fit: "clashed"},
    {s: "The car dovetailed on the wet road and hit a fence.", why: "Dovetailed means fitted together, not slid from side to side at the back.", fit: "fishtailed"},
    {s: "A van dovetailed us so closely that I could read the driver's T-shirt.", why: "Dovetailed means fitted together well, not followed too closely.", fit: "tailgated"}
  ]
},

"Ensconced": {
  examples: [
    "By the time we arrived, Grandpa was ensconced in the best armchair with a blanket, a beer and the remote.",
    "The cat is ensconced on top of the warm router and has no plans to move.",
    "Now firmly ensconced in the corner office, she's ordered a sofa and a coffee machine.",
    "After 11 years as leader he was so ensconced that nobody could imagine the party without him.",
    "We found a tiny bar and were soon ensconced in a booth by the fire while the snow fell outside.",
    "He's been ensconced in the commentary box since he retired, and it would take a crane to get him out."
  ],
  right: [
    "She spent the long weekend ensconced in bed with a pile of crime novels.",
    "The ambassador was comfortably ensconced in a villa overlooking the bay.",
    "Once ensconced in the hammock, I didn't move until dinner."
  ],
  wrong: [
    {s: "He stood ensconced on one foot in the crowded train, clinging to a strap.", why: "Ensconced means settled in comfort, and this sounds miserable.", fit: "wobbling"},
    {s: "The prisoner was ensconced in a freezing cell for nine weeks.", why: "Ensconced means snugly settled, so it's wrong for somewhere grim.", fit: "locked up"},
    {s: "We were ensconced to hear that the baby had arrived safely.", why: "Ensconced means cosily settled, not full of joy.", fit: "overjoyed"}
  ]
},

"Percolating": {
  examples: [
    "The idea for the book had been percolating in the back of her mind for years before she wrote a word.",
    "Rainwater takes decades percolating down through the limestone to the caves below.",
    "A rumour about redundancies has been percolating through the building since Monday, one floor at a time.",
    "Support for the change has been percolating up from local branches, and head office is starting to notice.",
    "The data-driven style of the top clubs is now percolating down to weekend teams with a laptop and a dad.",
    "New fashions reach the islands slowly, percolating out from the capital over a year or two."
  ],
  right: [
    "Anger over the school closure has been percolating for months.",
    "I like to leave a problem percolating overnight and look at it again in the morning.",
    "Good news was percolating through the hospital, ward by ward."
  ],
  wrong: [
    {s: "The ambulance came percolating down the highway at 140 kilometres an hour.", why: "Percolating is slow, gradual movement, not speeding.", fit: "hurtling"},
    {s: "He's percolating his degree with a job at the supermarket.", why: "Percolating means slowly filtering through, not managing two things at once.", fit: "juggling"},
    {s: "The flood burst the dam and came percolating down the valley in seconds.", why: "Percolating means seeping through bit by bit, not rushing.", fit: "roaring"}
  ]
},

"Suffused": {
  examples: [
    "At sunset the whole valley was suffused with a soft pink light.",
    "The novel is suffused with a longing for Ireland that never quite breaks the surface.",
    "Her face was suffused with pride as her son walked up to collect his medal.",
    "The old chapel was suffused with the smell of wax and lilies.",
    "The dressing room was suffused with a quiet confidence that we'd never felt before.",
    "Nan's letters are suffused with such warmth that I can hear her voice in every line."
  ],
  right: [
    "The bar was suffused with a blue glow from the fish tanks.",
    "His later films are suffused with regret.",
    "The morning air was suffused with the scent of eucalyptus."
  ],
  wrong: [
    {s: "The negotiator suffused the situation, and everyone walked out safely.", why: "Suffused means spread all through, not calmed a danger.", fit: "defused"},
    {s: "The swimmer almost suffused when the strap caught around her neck.", why: "Suffused means filled with light, colour or feeling, not unable to breathe.", fit: "suffocated"},
    {s: "The bucket was suffused with sand, right to the top.", why: "Suffused is for light, smells and feelings that spread through a place. Sand just sits in a bucket.", fit: "filled"}
  ]
},

"Mired": {
  examples: [
    "The stadium project is mired in lawsuits, and not a brick has been laid in three years.",
    "Heavy rain left the festival car park mired, and tractors spent all Sunday towing out hatchbacks.",
    "The talks are mired in arguments about who sits where.",
    "I've been mired in paperwork since Nan died, and the bank still wants one more form.",
    "The side is mired near the bottom of the table, with one win since August.",
    "Our friendship got mired in an old row about money that neither of us could climb out of."
  ],
  right: [
    "The country has been mired in recession for most of the decade.",
    "He found himself mired in debt at 22 thanks to four credit cards.",
    "The inquiry is mired in red tape and won't report this year."
  ],
  wrong: [
    {s: "She mired the award for her work on malaria.", why: "Mired means stuck in something unpleasant, not earned.", fit: "merited"},
    {s: "He's happily mired in his new hobby and bakes every day.", why: "Mired means stuck in something bad, not enjoying yourself.", fit: "immersed"},
    {s: "We stood and mired the view from the top of the tower.", why: "Mired means bogged down. It has nothing to do with enjoying a view.", fit: "admired"}
  ]
},

"Retrenchment": {
  examples: [
    "The jet was sold, nine offices closed and the free fruit stopped as the company began a painful retrenchment.",
    "The council's retrenchment means shorter library hours and no Christmas lights.",
    "Facing empty seats and falling sponsorship, the league announced a season of retrenchment and dropped four teams.",
    "Like a firm in trouble, we announced a household retrenchment: the second car, the gym and the takeaways all had to go.",
    "After growing too fast, the airline is in retrenchment, dropping 30 routes and parking a third of its planes.",
    "In the retrenchment that followed the bank crash, the arts were the first thing to lose their funding."
  ],
  right: [
    "The recession forced a painful retrenchment on the car industry.",
    "Retrenchment at the university has meant fewer tutors and bigger classes.",
    "Ministers prefer the word \"reform\", but the unions call it retrenchment."
  ],
  wrong: [
    {s: "The bakery's retrenchment was so rapid that it opened six new shops in a year.", why: "Retrenchment means cutting back, and this bakery is growing.", fit: "expansion"},
    {s: "At 68 she chose a happy retrenchment by the sea, with a boat and two dogs.", why: "Retrenchment is cutting costs or jobs, not choosing to stop work.", fit: "retirement"},
    {s: "His retrenchment of the rumour made people believe it even more.", why: "Retrenchment is cutting costs, not saying something isn't true.", fit: "denial"}
  ]
},

"Protracted": {
  examples: [
    "After a protracted legal battle lasting nine years, the brothers finally split the farm.",
    "The protracted negotiations dragged on past midnight, past breakfast and into a second week.",
    "Her recovery was protracted, and it was 18 months before she could run again.",
    "A protracted strike at the port left supermarket shelves bare until spring.",
    "It was a protracted goodbye: an hour at the table, half an hour in the hall and another at the car.",
    "Rain delays made for a protracted final that began on Sunday and finished on Wednesday."
  ],
  right: [
    "The sale was so protracted that the buyers had twins before they got the keys.",
    "Nobody wants a protracted war in the mountains with winter coming.",
    "After a protracted search, they found the cat in the neighbour's piano."
  ],
  wrong: [
    {s: "The dentist protracted two of my wisdom teeth in under a minute.", why: "Protracted means drawn out over time, not pulled out.", fit: "extracted"},
    {s: "The mouse and keyboard are protracted by a plastic cover.", why: "Protracted means going on too long, not kept safe.", fit: "protected"},
    {s: "We had a protracted chat in the lift between the first and second floors.", why: "Protracted means dragging on. A one-floor lift ride takes seconds.", fit: "brief"}
  ]
},

"Interminably": {
  examples: [
    "The sermon went on interminably, and even the vicar glanced at his watch.",
    "We queued interminably in the sun for a ride that lasted 40 seconds.",
    "He talks interminably about his divorce, and no change of subject has ever stopped him.",
    "The wet season stretched on interminably, with one grey week dripping into the next.",
    "The video referee deliberated interminably while 60,000 people stood shivering.",
    "On hold with the tax office, I listened interminably to the same eight bars of Vivaldi."
  ],
  right: [
    "The road ran interminably across the plain without a bend or a tree.",
    "The meeting dragged on interminably because nobody wanted to be the first to leave.",
    "My brother practised the recorder interminably that summer."
  ],
  wrong: [
    {s: "The bus stops here interminably, maybe once or twice a day.", why: "Interminably means without seeming to end, not every now and then.", fit: "intermittently"},
    {s: "She interminably ended the call when he started shouting.", why: "Interminably means endlessly, so nothing can end that way.", fit: "abruptly"},
    {s: "We laughed interminably at his joke and then got back to work a second later.", why: "Interminably means on and on. This laugh was over at once.", fit: "briefly"}
  ]
},

"Jaunt": {
  examples: [
    "We went on a weekend jaunt to the Barossa and came home with more wine than luggage.",
    "The minister's \"fact-finding mission\" looked more like a taxpayer-funded jaunt to the Maldives.",
    "What started as a quick jaunt to the shops ended up as lunch at the beach.",
    "The team's pre-season jaunt to Fiji was meant to be training, but the photos show mostly cocktails.",
    "My boss calls it a conference, but three days in Queenstown sounds like a jaunt to me.",
    "Every spring she and her oldest friend take a jaunt by steam train, with a picnic and no husbands."
  ],
  right: [
    "We hired bikes for a jaunt around the lake.",
    "A little jaunt up the coast will do you the world of good.",
    "His Sunday jaunt in the old convertible takes him no further than the next pub."
  ],
  wrong: [
    {s: "The refugees' jaunt across the desert took five weeks and cost many lives.", why: "A jaunt is a short trip for fun. It's a terrible word for a journey like this.", fit: "trek"},
    {s: "He made a cruel jaunt about her weight, and nobody laughed.", why: "A jaunt is a pleasure trip, not a mocking remark.", fit: "taunt"},
    {s: "She looked pale and jaunt after weeks in hospital.", why: "A jaunt is a little outing. It doesn't describe someone thin and worn.", fit: "gaunt"}
  ]
},

"Invariably": {
  examples: [
    "My father invariably arrives at the airport four hours early, even for a flight to Canberra.",
    "If I wash the car, it invariably rains within the hour.",
    "The mail is invariably late on Mondays, and has been since I moved here in 2009.",
    "Ask for directions in this village and you'll invariably be invited in for tea first.",
    "When the board says \"no plans to sell\", a sale invariably follows by Christmas.",
    "He invariably takes the first penalty himself, and has done in every match for ten years."
  ],
  right: [
    "The toast invariably lands butter side down.",
    "She's invariably polite, even to people who phone at dinnertime to sell her solar panels.",
    "Visitors invariably ask where the toilets are before they ask about the art."
  ],
  wrong: [
    {s: "Invariably, it snowed in Brisbane last July, for the first time anyone can remember.", why: "Invariably means every single time. This had never happened before.", fit: "Incredibly"},
    {s: "She's invariably late, perhaps once or twice a year.", why: "Invariably means every time. Once or twice a year is the opposite.", fit: "occasionally"},
    {s: "He'll invariably come to the party if he can find a babysitter.", why: "Invariably means without exception. Here there's a condition.", fit: "probably"}
  ]
},

"Scrape": {
  examples: [
    "He's always getting into some scrape or other, and his sister's always bailing him out.",
    "Her quick thinking got us out of a scrape when the border guard asked for papers we didn't have.",
    "The comic book hero gets into a new scrape every week, and is saved by his dog.",
    "The company has been in the odd scrape with the tax office, but it's always talked its way out.",
    "As boys, my uncles got into one scrape after another, mostly involving fireworks and the neighbour's pond.",
    "The captain's had a scrape or two with the league, and a clever lawyer has saved him every time."
  ],
  right: [
    "It took a cool head and a fake accent to get out of that scrape.",
    "The memoir is a cheerful tour of every scrape she got into as a young reporter.",
    "I've been in a scrape with the police before, over a borrowed shopping trolley."
  ],
  wrong: [
    {s: "The hostages' scrape lasted six months before they were freed.", why: "A scrape is an awkward spot, often a bit funny. It's far too light for a kidnapping.", fit: "ordeal"},
    {s: "We made a narrow scrape when the tree fell just behind the car.", why: "A scrape is the trouble itself, not getting away from it.", fit: "escape"},
    {s: "It took a real scrape of luck to win from there.", why: "A scrape is an awkward situation, not a piece of good fortune.", fit: "stroke"}
  ]
},

"Iterate": {
  examples: [
    "Good designers iterate: they build a rough version, watch people break it and build a better one.",
    "We'll launch a simple menu, see what sells and iterate from there.",
    "The chef had to iterate 40 times before she was happy with the recipe for the lamington.",
    "Scientists iterate on the vaccine, tweaking each new version after every round of tests.",
    "The coach likes to iterate on set plays, trying a small change each week and keeping what works.",
    "I planned the trip badly, learnt from it, and decided to iterate until I had the perfect weekend in Rome."
  ],
  right: [
    "The software will iterate through the list until it finds a match.",
    "Don't aim for perfect on day one, just put something out there and iterate.",
    "The team meets every Friday to test the app and iterate on the design."
  ],
  wrong: [
    {s: "I'd like to iterate what Sue said earlier, because it bears saying again.", why: "To iterate is to repeat a process to improve it. Saying something again is a near twin.", fit: "reiterate"},
    {s: "Cheap wool can iterate the skin, so wear something underneath.", why: "To iterate is to repeat and refine, not to make sore.", fit: "irritate"},
    {s: "We only get one chance at the launch, so we have to iterate it.", why: "To iterate you need more than one go.", fit: "nail"}
  ]
},

"Precipitate": {
  examples: [
    "One careless tweet could precipitate a run on the bank.",
    "Experts fear that a late frost would precipitate a food shortage across the region.",
    "Losing the next match might precipitate the coach's departure a month earlier than planned.",
    "His doctor warned that the stress could precipitate another heart attack.",
    "Don't mention the will at lunch, or you'll precipitate the biggest family row since 2011.",
    "Closing the mine would precipitate a collapse in house prices overnight."
  ],
  right: [
    "The killing of the archduke helped to precipitate the First World War.",
    "It was a precipitate decision, made in anger and regretted by lunchtime.",
    "Cutting the subsidy may precipitate the closure of dozens of small theatres."
  ],
  wrong: [
    {s: "Everyone is welcome to precipitate in the quiz, whatever their age.", why: "To precipitate something is to make it happen suddenly, not to join in.", fit: "participate"},
    {s: "We precipitate a quiet day tomorrow, with not many customers.", why: "Precipitate means to cause suddenly, not to expect.", fit: "anticipate"},
    {s: "After ten years of careful thought, she made the precipitate choice to retire.", why: "As a description, precipitate means rushed. Ten years isn't rushed.", fit: "deliberate"}
  ]
},

"Attenuate": {
  examples: [
    "Thick curtains will attenuate the noise from the street, although they won't block it completely.",
    "The vaccine works by using heat to attenuate the virus, so that it's too weak to make you ill.",
    "Distance did nothing to attenuate his love for her, or hers for his brother.",
    "The dam was built to attenuate the force of the spring floods.",
    "The umpire put in earplugs to attenuate the crowd's booing, though he could still make out the odd word.",
    "Time has done little to attenuate public anger over the oil spill."
  ],
  right: [
    "The trees attenuate the wind before it reaches the vegetable garden.",
    "Exercise can attenuate the effects of ageing on the brain.",
    "The signal will attenuate as it travels along a longer cable."
  ],
  wrong: [
    {s: "Please attenuate the meeting on Friday if you can.", why: "To attenuate is to weaken or reduce, not to go along to something.", fit: "attend"},
    {s: "The spotlight helps to attenuate her cheekbones.", why: "To attenuate is to lessen. This light makes them stand out more.", fit: "accentuate"},
    {s: "Throw petrol on it to attenuate the fire.", why: "To attenuate is to make weaker, and petrol does the reverse.", fit: "intensify"}
  ]
},

"Jettison": {
  examples: [
    "The pilot had to jettison fuel over the sea before he could land safely.",
    "It's time to jettison the fax machine, Brian, because nobody has sent one since 2008.",
    "With two weeks to go, the party decided to jettison its least popular promise.",
    "The balloon was sinking, so we had to jettison the sandbags, the picnic and finally the champagne.",
    "The new coach's first act was to jettison the game plan that had lost them nine in a row.",
    "When we moved into the tiny flat, I had to jettison half my books and all of his golf trophies."
  ],
  right: [
    "The crew chose to jettison the cargo to stop the ship going down.",
    "Some new parents jettison every rule they'd made before the baby came.",
    "The studio plans to jettison the original ending after test audiences hated it."
  ],
  wrong: [
    {s: "Let's jettison the meeting until Thursday, when Ana's back.", why: "To jettison is to get rid of something for good, not to move it to later.", fit: "postpone"},
    {s: "We walked to the end of the jettison to watch the fishing boats.", why: "To jettison is to throw away. The structure that sticks out into the sea is a lookalike word.", fit: "jetty"},
    {s: "Would you jettison your coat on the hook by the door?", why: "To jettison is to throw something off because you no longer want it.", fit: "hang"}
  ]
},

"Imbibed": {
  examples: [
    "He'd imbibed several pints by the time the speeches began, and it showed.",
    "She'd imbibed a love of the sea from her grandfather, along with a few rude shanties.",
    "The reporter noted that both MPs had imbibed freely at the function before the vote.",
    "Players imbibed the club's values from the age of nine and could recite them in their sleep.",
    "We sat in the square and imbibed rather too much ouzo with a retired sea captain.",
    "Growing up above the shop, I imbibed the rules of business without ever being taught them."
  ],
  right: [
    "The guests imbibed champagne on the lawn while the band tuned up.",
    "She had imbibed her mother's politics over the breakfast table.",
    "He claimed he hadn't imbibed, but he was talking to a statue."
  ],
  wrong: [
    {s: "The leaders spoke warmly, and the evening was imbibed with hope.", why: "You imbibe drinks or ideas. Something filled with a feeling needs a lookalike word.", fit: "imbued"},
    {s: "The children imbibed a whole plate of fish fingers.", why: "You imbibe something liquid, or an idea. You don't imbibe solid food.", fit: "devoured"},
    {s: "The chip is imbibed in the card, so you can't see it.", why: "Imbibed means drunk or absorbed, not fixed inside something.", fit: "embedded"}
  ]
},

"Millstone": {
  examples: [
    "The loan was a millstone around his neck, and it took 15 years to shake it off.",
    "Their grand old house became a millstone, eating every cent they earned in repairs.",
    "The unpopular tax has become a millstone for the government, dragging it down in every poll.",
    "The striker's huge contract is now a millstone for the club, which can neither play him nor sell him.",
    "My enormous backpack was a millstone from day one, and I ended up posting half of it home.",
    "Being known as \"the kid from that ad\" was a millstone that followed her through every audition."
  ],
  right: [
    "The unfinished stadium is a millstone for taxpayers.",
    "He saw the family business as a millstone, not a gift.",
    "An old conviction can be a millstone when you're looking for work."
  ],
  wrong: [
    {s: "Our 25th anniversary was a real millstone, so we threw a party.", why: "A millstone is a heavy burden, not an important event worth celebrating.", fit: "milestone"},
    {s: "The parking fine was a bit of a millstone, but I paid it that night.", why: "A millstone is a burden that's hard to escape, not a small nuisance.", fit: "nuisance"},
    {s: "Her faith was the millstone that held her up through the hard years.", why: "A millstone weighs you down. This did the opposite.", fit: "rock"}
  ]
},

"Aspersion": {
  examples: [
    "He cast an aspersion on my cooking by asking where the nearest drive-through was.",
    "\"My client has never stolen so much as a pen,\" said the lawyer, \"and you will not cast an aspersion on him here.\"",
    "Say what you like about my driving, but cast an aspersion on my mother's honesty and we're no longer friends.",
    "The coach denied casting any aspersion on the referee, and then asked about the referee's new car.",
    "Her blog post cast an aspersion on the hotel's hygiene, and the owner threatened to sue.",
    "Without naming anyone, the senator cast an aspersion on \"certain colleagues who nap in the chamber\"."
  ],
  right: [
    "It was a cruel aspersion on a man who had never told a lie.",
    "Casting an aspersion on someone's honesty is easy, but proving it is harder.",
    "He took the joke about his hat as an aspersion on his whole family."
  ],
  wrong: [
    {s: "My aspersion is to become a pilot one day.", why: "An aspersion is a slur on someone's character, not a goal.", fit: "aspiration"},
    {s: "She paid me the lovely aspersion of asking for my recipe.", why: "An aspersion is an attack on someone's good name, not praise.", fit: "compliment"},
    {s: "Take one aspersion with water if the headache comes back.", why: "An aspersion is a damaging remark, not a tablet.", fit: "aspirin"}
  ]
},

"Absconded": {
  examples: [
    "The treasurer absconded with the Christmas fund and was last seen on a cruise ship.",
    "He was given bail, but absconded to Spain before the trial.",
    "Two teenagers absconded from the detention centre by hiding in a laundry van.",
    "Our tour operator had absconded with everyone's deposits, leaving an empty office and a fern.",
    "The club's agent absconded with the transfer fee, and both teams are looking for him.",
    "The dog absconded with the leg of lamb while we were all saying grace."
  ],
  right: [
    "Police believe the suspect has absconded across the border.",
    "She absconded with the family silver and a man called Trent.",
    "The patient absconded from the secure ward in a borrowed uniform."
  ],
  wrong: [
    {s: "He absconded from the party at ten after thanking the hosts and kissing everyone goodnight.", why: "Absconded means left secretly to escape something. This was a polite exit.", fit: "departed"},
    {s: "The moon was absconded by thick cloud for most of the night.", why: "Absconded means ran away in secret, not covered from view.", fit: "obscured"},
    {s: "I absconded my keys under the pot plant so you can let yourself in.", why: "Absconded means fled. People abscond, and things don't get absconded.", fit: "hid"}
  ]
},

"Lambast": {
  examples: [
    "Critics lined up to lambast the musical, and one called it \"three hours I'd like refunded\".",
    "The coach didn't hold back, using the press conference to lambast his own players for laziness.",
    "The opposition leader rose to lambast the government over its handling of the floods.",
    "She took to Facebook to lambast the cafe for charging $9 for toast.",
    "Travellers continue to lambast the airline for losing their bags and then billing them for it.",
    "At the staff meeting the chef proceeded to lambast whoever had put the good knives in the dishwasher."
  ],
  right: [
    "Unions are quick to lambast any plan that touches weekend pay.",
    "The report will lambast the bank for its treatment of elderly customers.",
    "He likes to lambast modern art without ever having set foot in a gallery."
  ],
  wrong: [
    {s: "Lambast the meat with its own juices every half hour.", why: "To lambast is to criticise harshly, not to spoon liquid over a roast.", fit: "baste"},
    {s: "My teacher used to gently lambast me with a raised eyebrow.", why: "To lambast is to attack fiercely in words. A raised eyebrow is much softer.", fit: "chide"},
    {s: "The reviews lambast her performance as the finest of the year.", why: "To lambast is to tear into someone, not to praise them.", fit: "hail"}
  ]
},

"Vituperative": {
  examples: [
    "His vituperative email called the whole committee \"parasites\" and compared the chairwoman to mould.",
    "The debate turned vituperative, with both candidates trading insults about each other's families.",
    "After the red card he unleashed a vituperative rant at the linesman that the microphones picked up in full.",
    "She's known for vituperative reviews, and once called a chef \"a criminal with a whisk\".",
    "Their divorce was so vituperative that even the lawyers winced.",
    "A vituperative passenger spent the whole flight abusing the crew because his screen was broken."
  ],
  right: [
    "The online comments were vituperative, and most were too foul to print.",
    "He resigned with a vituperative letter that named and shamed everyone on the floor.",
    "The columnist's vituperative attacks on migrants finally cost her the job."
  ],
  wrong: [
    {s: "Her vituperative memory lets her recite whole plays.", why: "Vituperative means full of bitter abuse, not unusually good.", fit: "prodigious"},
    {s: "Mum left a vituperative note asking if I could please buy bread.", why: "Vituperative means violently insulting. A polite request isn't that.", fit: "courteous"},
    {s: "He's got vituperative bronchitis and can't stop coughing.", why: "Vituperative is about abusive language, not illness.", fit: "chronic"}
  ]
},

"Impinge": {
  examples: [
    "Working from home shouldn't impinge on your evenings, but the emails keep coming until ten.",
    "Protesters argue that the new law would impinge on their right to free speech.",
    "The neighbour's extension will impinge on our view of the sea, and on our lemon tree.",
    "His drinking had begun to impinge on his game, and the selectors noticed.",
    "We chose a campsite where no road noise or phone signal could impinge on the peace.",
    "I try not to let my sister's dramas impinge on my weekends, but she knows where I live."
  ],
  right: [
    "The mine must not impinge on land that's sacred to the local people.",
    "Her studies were starting to impinge on her sleep.",
    "These rules impinge on everybody's privacy."
  ],
  wrong: [
    {s: "Our plans impinge on the weather, so let's check the forecast.", why: "To impinge on something is to intrude on it, not to rely on it.", fit: "hinge"},
    {s: "The charity hopes to impinge on people's kindness this Christmas.", why: "To impinge is to encroach on something, not to ask for help from it.", fit: "call"},
    {s: "Did he impinge that I was lying?", why: "To impinge is to intrude, not to suggest something indirectly.", fit: "imply"}
  ]
},

"Fulminate": {
  examples: [
    "Grandpa loves to fulminate against speed cameras, and goes purple every time he passes one.",
    "Radio hosts fulminate about the new bike lanes every morning, and the phone lines melt.",
    "The bishop used his sermon to fulminate against gambling, drink and the Beatles.",
    "Losing coaches often fulminate about the referee, and this one thumped the desk so hard that the microphone fell off.",
    "She'd come to the front desk to fulminate about the cold showers, and the whole lobby went quiet.",
    "At every AGM the same shareholder stands up to fulminate against the directors' pay."
  ],
  right: [
    "The senator likes to fulminate against \"elites\" from the deck of his yacht.",
    "Parents queued up at the meeting to fulminate about the school closure.",
    "He can fulminate for an hour on the subject of leaf blowers."
  ],
  wrong: [
    {s: "Spray the kitchen to fulminate the cockroaches.", why: "To fulminate is to rage in words, not to kill pests with gas.", fit: "fumigate"},
    {s: "The festival will fulminate in a fireworks display on Sunday night.", why: "To fulminate is to protest angrily, not to reach a climax.", fit: "culminate"},
    {s: "Mum will quietly fulminate over your question and give you an answer tomorrow.", why: "To fulminate is to explode in anger, so it can't be done quietly.", fit: "ruminate"}
  ]
},

"Salacious": {
  examples: [
    "The tabloid printed every salacious detail of the actor's affair, down to the colour of the sheets.",
    "Jurors blushed as the barrister read out the salacious text messages.",
    "The hairdresser had some salacious gossip about the mayor and both of the Pilates instructors.",
    "The biography skips his novels and goes straight to the salacious bits about his mistresses.",
    "The coach's salacious messages to a cheerleader ended up on the front page.",
    "Our guide kept the salacious carvings on the temple until last, and sent the children to buy ice creams."
  ],
  right: [
    "HR has asked us to stop sharing salacious stories about the Christmas party.",
    "The film is more salacious than sexy, and nobody comes out of it well.",
    "He sold his salacious memoir for a six-figure sum."
  ],
  wrong: [
    {s: "The seafood was so salacious that I asked for more bread to soak it up.", why: "Salacious means sexually scandalous, not tasty.", fit: "delicious"},
    {s: "He's a salacious reader who gets through a novel a day.", why: "Salacious means sexually scandalous, not having a huge appetite.", fit: "voracious"},
    {s: "The chips were too salacious, so I drank a litre of water.", why: "Salacious means sexually suggestive. It has nothing to do with seasoning.", fit: "salty"}
  ]
},

"Strident": {
  examples: [
    "Her strident voice cut through the cafe, and three babies started crying.",
    "The union has become more strident in its demands, and now wants the chairman's head as well as a pay rise.",
    "Among the calm voices at the climate talks, one strident delegate kept thumping the table.",
    "The strident blast of the referee's whistle made the whole front row jump.",
    "We were woken in our tent by the strident shriek of a hundred cockatoos.",
    "My aunt is a strident critic of plastic wrap and will lecture you about it over the sandwiches."
  ],
  right: [
    "The newspaper has taken a strident line against the new airport.",
    "His tone was so strident that people who agreed with him stopped listening.",
    "The strident ringing of the alarm could be heard from the street."
  ],
  wrong: [
    {s: "She walked with long, strident steps, and we struggled to keep up.", why: "Strident describes harsh sounds or opinions, not the way you walk.", fit: "purposeful"},
    {s: "The lullaby was soft and strident, and the baby was soon asleep.", why: "Strident means harsh and grating, so it can't describe a lullaby.", fit: "soothing"},
    {s: "The rules are strident, and you'll be sent home for wearing the wrong socks.", why: "Strident means loud and forceful, not demanding that rules are followed exactly.", fit: "stringent"}
  ]
},

"Tempestuous": {
  examples: [
    "Their tempestuous marriage was famous for flying plates, slammed doors and passionate reunions.",
    "The ship struggled through tempestuous seas, and most of us stayed below with a bucket.",
    "It was a tempestuous meeting that saw two directors storm out and one come back for her coat.",
    "The striker's tempestuous relationship with his coach ended with a boot thrown across the dressing room.",
    "The country has emerged from a tempestuous decade of coups, riots and snap elections.",
    "My daughter's tempestuous teenage years nearly finished off the bedroom door."
  ],
  right: [
    "The opera is about a tempestuous love affair between a soldier and a singer.",
    "He had a tempestuous career, sacked by seven clubs and loved by all of them.",
    "The film captures the band's tempestuous last tour, when they travelled in four separate buses."
  ],
  wrong: [
    {s: "The cake looked so tempestuous that I had two slices.", why: "Tempestuous means stormy, not hard to resist.", fit: "tempting"},
    {s: "Their friendship is calm and tempestuous, without a cross word in 30 years.", why: "Tempestuous means full of storms and conflict. This is the opposite.", fit: "harmonious"},
    {s: "The job is only tempestuous, until the permanent manager comes back.", why: "Tempestuous means stormy, not for a short time.", fit: "temporary"}
  ]
},

"Disobliging": {
  examples: [
    "The disobliging clerk said that he could help, but that it was nearly lunchtime and he'd rather not.",
    "Our disobliging landlord won't lend us a ladder, let alone fix the roof.",
    "I asked my neighbour to move his ute an inch, and he was thoroughly disobliging about it.",
    "The hotel's disobliging porter watched us drag four suitcases up the stairs and went on reading.",
    "The club was disobliging when the paper asked for an interview, and wouldn't even confirm the score.",
    "The ministry has been disobliging, refusing to give reporters so much as a phone number."
  ],
  right: [
    "It was disobliging of him not to let her use the phone in an emergency.",
    "She's never rude, just disobliging, and every favour takes three requests.",
    "The disobliging waiter told us that the kitchen couldn't possibly leave out the onions."
  ],
  wrong: [
    {s: "The new law is disobliging, so you can ignore it if you like.", why: "Disobliging means unhelpful, not something you don't have to follow.", fit: "optional"},
    {s: "It was disobliging of the guards to beat the prisoners.", why: "Disobliging means unhelpful. It's shockingly mild for violence.", fit: "brutal"},
    {s: "I found the smell of the cheese rather disobliging.", why: "Disobliging describes people who won't help, not things that put you off.", fit: "unpleasant"}
  ]
},

"Virulent": {
  examples: [
    "A virulent strain of flu has shut eleven schools in a week.",
    "The senator has long been a virulent opponent of immigration, and his speeches drip with hate.",
    "The player switched off his phone after hours of virulent racist abuse.",
    "The jungle camp was hit by a virulent fever that put half the team in hospital within a day.",
    "Her virulent hatred of the new manager began when he took her parking spot and only got worse.",
    "The blight is so virulent that it can turn a field of potatoes black overnight."
  ],
  right: [
    "Doctors were shocked by how virulent the infection was.",
    "The paper ran a virulent campaign against the judge, calling her an enemy of the people.",
    "A virulent rumour spread through the village and ruined two families."
  ],
  wrong: [
    {s: "He's 80 but still virulent, and has just become a father again.", why: "Virulent means poisonous or full of hate, not strong and manly.", fit: "virile"},
    {s: "I've got a virulent dislike of coriander, but I'll eat it to be polite.", why: "Virulent means venomous. It's far too strong for something you can put up with.", fit: "mild"},
    {s: "The cure was so virulent that she was home in two days.", why: "Virulent describes harmful diseases or hatred, not medicine that works well.", fit: "effective"}
  ]
},

"Exasperated": {
  examples: [
    "\"For the last time, it's in the fridge,\" said my exasperated mother, without looking up.",
    "The exasperated teacher put down her chalk and waited, for the ninth time that morning, for silence.",
    "Exasperated by the delays, one commuter climbed out of the train and walked home along the track.",
    "The coach threw up his hands, exasperated, as his side gave away yet another silly free kick.",
    "After six calls about the same broken printer, the help desk sounded exasperated.",
    "Residents, exasperated by years of broken promises, have filled the potholes themselves."
  ],
  right: [
    "She let out an exasperated sigh and took the map off him.",
    "Exasperated by the instructions, I built the bookcase upside down.",
    "The judge was clearly exasperated with both lawyers by lunchtime."
  ],
  wrong: [
    {s: "Scratching only exasperated the rash, and by night it had spread up his arm.", why: "Exasperated means annoyed beyond patience. Making a problem worse is a lookalike word.", fit: "exacerbated"},
    {s: "He ran up the stairs and arrived exasperated, hardly able to speak.", why: "Exasperated means fed up, not out of breath.", fit: "breathless"},
    {s: "I was exasperated by the beauty of the bay at sunrise.", why: "Exasperated means intensely irritated, which is hardly how a lovely view makes you feel.", fit: "overwhelmed"}
  ]
},

"Expostulate": {
  examples: [
    "It's no use trying to expostulate with a parking inspector once the ticket is under the wiper.",
    "The captain ran over to expostulate with the umpire, arms spread wide, and was told to go back to his mark.",
    "When the hotel gave our room away, Dad marched to the desk to expostulate at length with the manager.",
    "Staff had gathered to expostulate with the director about the cuts, but he'd slipped out through the loading dock.",
    "Opposition MPs leapt up to expostulate, and the Speaker had to call for order six times.",
    "My flatmate tried to expostulate with the possum in the roof, calmly listing her objections through the manhole."
  ],
  right: [
    "She began to expostulate with the driver, but the bus was already pulling away.",
    "He would expostulate for hours about the price of parking, then pay it.",
    "There was no time to expostulate, so I handed over my water bottle and went through security."
  ],
  wrong: [
    {s: "The scientists expostulate that the lake was once an ocean.", why: "To expostulate is to protest to someone, not to suggest a theory.", fit: "postulate"},
    {s: "She'll expostulate the plan in detail so that everyone understands it.", why: "To expostulate is to argue against something, not to make it clear.", fit: "explain"},
    {s: "They expostulate happily in every meeting and have never once disagreed.", why: "To expostulate is to object strongly, which is the opposite of getting along.", fit: "cooperate"}
  ]
},

"Pallid": {
  examples: [
    "He came out of hospital thin and pallid, and sat in the sun like a lizard.",
    "After four months at the Antarctic base, the crew looked pallid next to the tanned sailors who'd come to fetch them.",
    "The remake is a pallid copy of the original, with none of its fire or danger.",
    "Office life had left her pallid, and a week in Fiji put some colour back in her cheeks.",
    "It was a pallid performance from a side that used to play with such passion.",
    "The party's pallid response to the scandal, two limp sentences on a website, pleased nobody."
  ],
  right: [
    "A pallid sun struggled through the clouds and warmed nothing.",
    "The patient was pallid and sweating, so the nurse called for help.",
    "His pallid apology had clearly been written by a lawyer."
  ],
  wrong: [
    {s: "She came back from the beach pallid, with a peeling nose and sandal marks.", why: "Pallid means unusually pale. This is how skin looks after too much sun.", fit: "sunburnt"},
    {s: "The soup was hot and pallid, full of chilli and lime.", why: "Pallid means pale or lacking force, which doesn't suit a dish with such kick.", fit: "punchy"},
    {s: "The two families have been pallid since the wedding and go on holiday together.", why: "Pallid means pale and weak. It has nothing to do with being friends.", fit: "pally"}
  ]
},

"Inimical": {
  examples: [
    "The desert is inimical to most life, yet a few tough little frogs manage to live there.",
    "Secrecy is inimical to good government, and that's why the press fought for the records.",
    "Constant interruptions are inimical to deep thought, as anyone in an open-plan office will tell you.",
    "Late nights and greasy food are inimical to an athlete's chances of winning anything.",
    "The general refused to camp in a valley surrounded by inimical tribes.",
    "My mother believes that wet hair is inimical to good health, and chases us with towels."
  ],
  right: [
    "High interest rates are inimical to small businesses.",
    "Critics say the law is inimical to the freedom of artists.",
    "He fixed the newcomer with an inimical stare across the bar."
  ],
  wrong: [
    {s: "Her style is inimical, and nobody else could ever paint like her.", why: "Inimical means harmful or hostile, not impossible to copy.", fit: "inimitable"},
    {s: "Sunlight and water are inimical to the growth of tomatoes, so give them plenty.", why: "Inimical means harmful to something, and tomatoes need both of these.", fit: "essential"},
    {s: "The twins are so inimical that even their father mixes them up.", why: "Inimical means hostile, not looking just the same.", fit: "alike"}
  ]
},

"Vitriolic": {
  examples: [
    "The review was so vitriolic that the chef framed it and hung it in the toilet.",
    "The two candidates' final debate turned vitriolic, with each calling the other a liar and a coward.",
    "Fans sent vitriolic messages to the goalkeeper after his mistake, and some threatened his family.",
    "She'd expected a few complaints, but the vitriolic phone calls about her new haircut shocked the newsreader.",
    "His vitriolic resignation letter burnt every bridge in the industry, and a couple in Portugal.",
    "The travel writer's vitriolic attack on the town, \"a wart with a car park\", led to death threats from the council."
  ],
  right: [
    "The couple's vitriolic divorce kept the tabloids busy all summer.",
    "He's charming in person but vitriolic online.",
    "The editor received a vitriolic letter about a misplaced comma."
  ],
  wrong: [
    {s: "The vitriolic tiles in the bathroom are easy to keep clean.", why: "Vitriolic means bitterly abusive, not glassy.", fit: "vitreous"},
    {s: "She gave a vitriolic sigh and agreed to do the dishes.", why: "Vitriolic means savagely harsh. It's far too strong for a sigh about housework.", fit: "weary"},
    {s: "Our coach is vitriolic and has a kind word for every player.", why: "Vitriolic means full of hate, which doesn't fit someone who's kind.", fit: "big-hearted"}
  ]
},

"Recrimination": {
  examples: [
    "The marriage ended in bitter recrimination, each blaming the other for the debts, the drinking and the dog.",
    "After the election loss came weeks of recrimination, as both wings of the party pointed the finger at each other.",
    "When the product flopped, the meeting soon sank into recrimination: sales blamed design, and design blamed sales.",
    "We missed the last ferry, and there followed an hour of recrimination about who'd wanted one more swim.",
    "The dressing room was full of recrimination after the defeat, with batters blaming bowlers and bowlers blaming batters.",
    "The brothers agreed to split the farm without recrimination, and never brought up who'd done what."
  ],
  right: [
    "The peace talks collapsed in a storm of recrimination.",
    "There's no point in recrimination now, so let's just fix the leak.",
    "Years of mutual recrimination had left the neighbours unable to share a driveway."
  ],
  wrong: [
    {s: "The factory hopes its recrimination of plastic will help the environment.", why: "Recrimination is trading blame, not turning waste into something new.", fit: "recycling"},
    {s: "His letter was full of recrimination, saying sorry on every page and thanking her for her patience.", why: "Recrimination is throwing blame back and forth, not feeling sorry.", fit: "remorse"},
    {s: "The judge's recrimination sent her to jail for a third time.", why: "Recrimination is blaming one another in a quarrel, not finding someone guilty.", fit: "conviction"}
  ]
},

"Oppugn": {
  examples: [
    "Galileo dared to oppugn the Church's teaching that the sun went around the earth.",
    "The defence tried to oppugn the witness's memory by asking what she'd had for breakfast on the day.",
    "Rival historians were quick to oppugn his claim that Vikings had reached Tasmania.",
    "I don't wish to oppugn your judgement, darling, but the satnav says we're in a lake.",
    "The senator rose to oppugn the minister's figures one by one, and was still going at midnight.",
    "Two of the losing teams have hired lawyers to oppugn the result of Saturday's race."
  ],
  right: [
    "Later scholars would oppugn almost every date in the book.",
    "It's one thing to question his methods and quite another to oppugn his motives.",
    "The report doesn't oppugn the doctor's skill, only his bedside manner."
  ],
  wrong: [
    {s: "Three witnesses will oppugn her story by swearing that they saw it too.", why: "To oppugn is to cast doubt on something, not to support it.", fit: "confirm"},
    {s: "The smell of the bin began to oppugn the guests.", why: "To oppugn is to dispute a claim, not to disgust someone.", fit: "repel"},
    {s: "I'd like to oppugn you on a lovely speech, which had the whole room in tears.", why: "To oppugn is to dispute something, not to praise someone.", fit: "compliment"}
  ]
},

"Affectation": {
  examples: [
    "His English accent is pure affectation, since he was born and raised in Dubbo.",
    "The monocle was an affectation, and there was nothing wrong with his eyesight.",
    "She speaks simply and without affectation, as if she were chatting to you over the fence.",
    "Signing emails with a Latin motto seemed an affectation until we learnt that he taught it.",
    "The star's habit of wearing sunglasses at night press conferences struck reporters as an affectation.",
    "Two weeks in Paris and he's come home kissing everyone on both cheeks, an affectation we're hoping will pass."
  ],
  right: [
    "Carrying a cane was an affectation he'd picked up from old films.",
    "Her laugh has an air of affectation, as though she'd practised it in the mirror.",
    "The memoir is honest and free of affectation."
  ],
  wrong: [
    {s: "She has a deep affectation for her old horse and visits him every day.", why: "Affectation is fake or showy behaviour, not fondness.", fit: "affection"},
    {s: "His limp is an affectation from the war, and it still hurts in winter.", why: "An affectation is put on for show. This limp is real.", fit: "injury"},
    {s: "The lung affectation kept him in bed for a fortnight.", why: "Affectation is pretentious behaviour, not an illness.", fit: "infection"}
  ]
},

"By the by": {
  examples: [
    "I ran into your ex at the market, and by the by, he's gone completely bald.",
    "The minutes are attached and, by the by, someone has left a tuna sandwich in the boardroom.",
    "\"Lovely match,\" said the captain, \"and by the by, your fly's been open since half-time.\"",
    "Take the coast road if you want the views, and by the by, the pies at Kilcoy are worth a stop.",
    "He told the whole story of the burglary and mentioned, quite by the by, that he'd been the burglar.",
    "The article is about gardening, although it does reveal, by the by, that the prime minister grows marijuana."
  ],
  right: [
    "By the by, did you ever find your passport?",
    "My sister, who by the by can't swim, has bought a boat.",
    "The cost is by the by, because what matters is whether the roof stays on."
  ],
  wrong: [
    {s: "He waited by the by until the rain stopped.", why: "By the by means incidentally. It isn't a place to stand.", fit: "nearby"},
    {s: "You'll feel better by the by, once the tablets have had time to work.", why: "By the by introduces a side point. It doesn't mean before long.", fit: "by and by"},
    {s: "Put your main argument by the by, right at the start of the essay.", why: "By the by is for passing remarks, not the main point.", fit: "up front"}
  ]
},

"Ipso facto": {
  examples: [
    "He seems to believe that anyone with a beard is, ipso facto, a philosopher.",
    "An enemy of my enemy is not, ipso facto, my friend, as the peace talks soon proved.",
    "Under the club's rules, a member who misses three payments is ipso facto expelled, with no vote needed.",
    "A baby born on that island is ipso facto a citizen, whatever passport the parents hold.",
    "Just because a hotel is expensive, it isn't ipso facto any good, and our cold breakfast proved it.",
    "Stepping outside the ring means that the wrestler has, ipso facto, lost the bout."
  ],
  right: [
    "Accepting a bribe makes a judge ipso facto unfit to sit on the bench.",
    "Being old doesn't make a book a classic ipso facto.",
    "By marrying a commoner, the prince ipso facto gave up his claim to the throne."
  ],
  wrong: [
    {s: "I missed the bus and, ipso facto, it rained.", why: "Ipso facto means that one thing makes the other true by itself. Missing a bus doesn't cause rain.", fit: "to make things worse"},
    {s: "He signed the contract ipso facto, two weeks after the work was finished.", why: "Ipso facto means by that very fact, not after the event.", fit: "retrospectively"},
    {s: "After the flood, the mayor threw together an ipso facto committee.", why: "Ipso facto means by that very fact, not set up quickly for one purpose.", fit: "ad hoc"}
  ]
},

"Vis-à-vis": {
  examples: [
    "The dollar has fallen vis-à-vis the yen, so Tokyo is going to cost us more this year.",
    "The minister was asked about the government's position vis-à-vis the whaling ban, and talked about jobs instead.",
    "Our pay looks good vis-à-vis the rest of the industry, until you count the unpaid overtime.",
    "Her role vis-à-vis the other coaches has never been clear, and nobody knows who picks the team.",
    "I need to talk to you vis-à-vis the smell in the spare room.",
    "Small nations are in a weak position vis-à-vis a giant neighbour that buys everything they export."
  ],
  right: [
    "The report looks at the rights of tenants vis-à-vis their landlords.",
    "We sat vis-à-vis at a tiny table, our knees almost touching.",
    "What's the plan vis-à-vis Christmas lunch?"
  ],
  wrong: [
    {s: "You'll need a vis-à-vis in your passport to enter the country.", why: "Vis-à-vis means in relation to, not a travel permit.", fit: "visa"},
    {s: "She'll wash and he'll cook, and vis-à-vis the next night.", why: "Vis-à-vis means in relation to, not the other way round.", fit: "vice versa"},
    {s: "We stood vis-à-vis in the queue, each staring at the back of the next person's head.", why: "Vis-à-vis means face to face, and these people are all facing the same way.", fit: "single file"}
  ]
},

"Vociferous": {
  examples: [
    "The plan for a tip next to the school met with vociferous opposition, and 400 people shouted down the mayor.",
    "Our local cockatoos are vociferous at dawn, and there's no arguing with them.",
    "The team's most vociferous supporter is a retired nun who can be heard from the car park.",
    "She's the most vociferous member of the staff committee, and no meeting ends without a speech.",
    "Tourists made vociferous complaints at the front desk when the pool was closed for a wedding.",
    "My toddler was vociferous in her demand for the blue cup, and the whole cafe heard about it."
  ],
  right: [
    "Farmers have been vociferous in their calls for drought relief.",
    "He was a vociferous critic of the war long before it was popular to be one.",
    "The vociferous crowd had sung itself hoarse by half-time."
  ],
  wrong: [
    {s: "The dog was so vociferous that he ate the whole roast in seconds.", why: "Vociferous means loud and insistent, not extremely hungry.", fit: "voracious"},
    {s: "She was a vociferous listener who never said a word.", why: "Vociferous means noisily outspoken. Someone silent is the opposite.", fit: "patient"},
    {s: "The sniffer dog's nose is vociferous and can pick up a crumb from 50 metres.", why: "Vociferous is about shouting, not a sharp sense of smell.", fit: "powerful"}
  ]
},

"Intemperate": {
  examples: [
    "The MP apologised for his intemperate remarks, admitting that \"pack of parasites\" had gone too far.",
    "Her intemperate late-night tweet about the boss had cost her the job by morning.",
    "After a few drinks my uncle grew intemperate, and told the priest what he thought of the sermon.",
    "The coach was fined $20,000 for an intemperate outburst in which he called the referee a \"blind donkey\".",
    "The ambassador's intemperate language at the dinner upset the hosts, and two of them walked out.",
    "It was an intemperate email, sent in a fury and mostly in capitals, and I wished at once that I could unsend it."
  ],
  right: [
    "The judge criticised the barrister's intemperate attack on a nervous witness.",
    "The king's intemperate drinking worried his doctors.",
    "He's known for intemperate speeches that his staff spend days explaining away."
  ],
  wrong: [
    {s: "My tea had gone intemperate by the time I got off the phone.", why: "Intemperate means lacking self-control, not lukewarm.", fit: "tepid"},
    {s: "Her answers were intemperate, and she weighed every word before she spoke.", why: "Intemperate means lacking restraint. She's showing plenty.", fit: "measured"},
    {s: "The visitors were intemperate and couldn't wait for the doors to open.", why: "Intemperate means going too far, not finding it hard to wait.", fit: "impatient"}
  ]
},

"Circumlocution": {
  examples: [
    "After ten minutes of circumlocution about \"changing needs\" and \"new chapters\", I realised I was being sacked.",
    "The doctor didn't bother with circumlocution and told me straight out that the toe had to go.",
    "Asked whether taxes would rise, the minister retreated into circumlocution, and 400 words later nobody was any wiser.",
    "Nan's favourite circumlocution for \"toilet\" is \"the little room at the end of the hall where one freshens up\".",
    "Instead of saying that they'd lost, the coach resorted to circumlocution: \"We came second in a two-horse contest.\"",
    "I didn't know the Spanish for corkscrew, so I used a circumlocution: \"the metal pig's tail that opens the wine\"."
  ],
  right: [
    "Lawyers are often accused of circumlocution, and they're often paid by the hour.",
    "\"He's no longer with us in an employed sense\" is a clumsy circumlocution.",
    "Years in the diplomatic service had made him a master of circumlocution."
  ],
  wrong: [
    {s: "Magellan's crew completed the first circumlocution of the globe.", why: "Circumlocution is talking in a roundabout way, not sailing around the world.", fit: "circumnavigation"},
    {s: "Her circumlocution was so short and clear that we all knew what to do.", why: "Circumlocution uses far more words than it needs to, so it can't be brief.", fit: "explanation"},
    {s: "A brisk walk improves the circumlocution of blood to your feet.", why: "Circumlocution is talking in a roundabout way, not blood moving around the body.", fit: "circulation"}
  ]
},

"Pejorative": {
  examples: [
    "\"Bureaucrat\" has become a pejorative term, although it once meant only somebody who worked in an office.",
    "I call myself a nerd with pride, but at school the word was strictly pejorative.",
    "The style guide warns reporters against pejorative labels such as \"junkie\" and \"dole bludger\".",
    "He said \"ambitious\" in such a pejorative tone that you'd have thought she'd been caught stealing.",
    "\"Flat-track bully\" is a pejorative name for a batter who scores runs only against weak teams.",
    "Backpackers use \"tourist\" as a pejorative word for anyone with a suitcase on wheels."
  ],
  right: [
    "\"Cheap\" can be pejorative in a way that \"inexpensive\" never is.",
    "She objected to the pejorative nickname, and the paper dropped it.",
    "The painters took the critics' pejorative word, \"Impressionist\", and made it their own."
  ],
  wrong: [
    {s: "\"Genius\" is a pejorative word that everyone likes to be called.", why: "Pejorative words are insulting, and this one is high praise.", fit: "flattering"},
    {s: "It's the manager's pejorative to pick her own team.", why: "Pejorative means insulting. A right that comes with a position is a lookalike word.", fit: "prerogative"},
    {s: "The cut turned pejorative and had to be cleaned twice a day.", why: "Pejorative describes insulting words, not a wound that gets worse.", fit: "nasty"}
  ]
},

"Raison d'être": {
  examples: [
    "Protecting whales was the charity's raison d'être, so when the hunting stopped, it wasn't sure what to do next.",
    "Since he retired, the veggie patch has become Dad's raison d'être, and he talks to the zucchinis.",
    "Cheese is the village's raison d'être: it's on the flag, in the church window and at the heart of every conversation.",
    "Beating the club across the river is our raison d'être, and the league title is just a bonus.",
    "If the department can't explain its raison d'être, the new minister plans to shut it down.",
    "Once every school had the internet, the travelling computer bus lost its raison d'être and was sold as a food truck."
  ],
  right: [
    "For many years her children were her raison d'être.",
    "The magazine's raison d'être was to annoy the powerful, and it did so weekly.",
    "Making money isn't the museum's raison d'être, but the roof does leak."
  ],
  wrong: [
    {s: "The raison d'être for the delay is a cow on the line.", why: "A raison d'être is the whole purpose of something's existence, not the cause of a hold-up.", fit: "reason"},
    {s: "My raison d'être for lunch today is the fish.", why: "A raison d'être is a deep purpose in life, not what you pick from a menu.", fit: "choice"},
    {s: "He gave a raison d'être to the crowd and raised his glass to the bride.", why: "A raison d'être is a reason for existing, not some words at a wedding.", fit: "toast"}
  ]
},

"Garrulous": {
  examples: [
    "Our garrulous taxi driver covered his divorce, his knees and the price of mangoes before we'd left the airport.",
    "Sherry makes my grandmother garrulous, and by eight o'clock we'd heard about every dog she'd ever owned.",
    "The garrulous commentator chatted away about his holiday and missed two goals.",
    "Avoid the desk next to Colin, who's so garrulous that you'll get no work done until he goes on leave.",
    "Police had no trouble getting the garrulous suspect to talk, and a lot of trouble getting him to stop.",
    "The garrulous barber told me about his cat's diet for the full 40 minutes."
  ],
  right: [
    "He's shy at work but garrulous after a pint.",
    "A garrulous neighbour kept me at the fence until the ice cream had melted.",
    "The book is narrated by a garrulous old sailor who never gets to the point."
  ],
  wrong: [
    {s: "He was garrulous all evening and sat in the corner without a word.", why: "Garrulous means chatting non-stop. Someone silent is the opposite.", fit: "taciturn"},
    {s: "The garrulous old wall is covered in ivy and moss.", why: "Garrulous means talkative. It doesn't describe the look of a wall.", fit: "crumbling"},
    {s: "The judge's garrulous ruling was nine words long.", why: "Garrulous means going on and on about little things. Nine words is the opposite.", fit: "terse"}
  ]
},

"Delectation": {
  examples: [
    "For the delectation of his guests, the count had ordered a swan made entirely of butter.",
    "Uncle Ray put on his kilt and danced on the table for our delectation.",
    "The gallery has hung forty nudes for the delectation of the public, and one for the outrage of the mayor.",
    "Cruise passengers are served a midnight buffet, with ice dolphins, for their delectation.",
    "The club has dug out footage of his worst misses for the delectation of rival fans.",
    "And now, for your delectation, the accounts team will sing the annual report."
  ],
  right: [
    "The chef sent out a plate of tiny lemon tarts for our delectation.",
    "Every scandal was printed in full for the delectation of readers.",
    "Dancers and acrobats were brought in for the king's delectation."
  ],
  wrong: [
    {s: "The metal delectation at the airport found a fork in my shoe.", why: "Delectation is delight, not the act of finding something.", fit: "detector"},
    {s: "I've made my delectation, and I'll have the red one.", why: "Delectation is enjoyment, not a choice.", fit: "selection"},
    {s: "To the delectation of her family, the ring was never found.", why: "Delectation is great pleasure, and losing a ring wouldn't bring any.", fit: "dismay"}
  ]
},

"Inimitable": {
  examples: [
    "Many comics have tried to copy her voice, her walk and her timing, but she remains inimitable.",
    "He told the story in his own inimitable style, with six accents and a live chicken.",
    "Nan's inimitable sponge cake died with her, because nobody else could ever get it to rise like that.",
    "In her inimitable way, the boss managed to sack him and make him laugh in the same sentence.",
    "The spinner's inimitable bowling action has baffled coaches, who still can't work out how he does it.",
    "The city has an inimitable charm, and the full-size replica built in the desert doesn't come close."
  ],
  right: [
    "The inimitable Dame Edna needed only a pair of glasses and a handful of gladioli.",
    "He signed off with his inimitable \"Toodle-pip, possums\".",
    "The film is worth seeing for her inimitable laugh alone."
  ],
  wrong: [
    {s: "The handbag is inimitable, and you can buy a fake at any market.", why: "Inimitable means impossible to copy, and this bag is copied everywhere.", fit: "overpriced"},
    {s: "The smoke is inimitable to your health.", why: "Inimitable means one of a kind, not harmful.", fit: "inimical"},
    {s: "We have an inimitable supply of paper, so use as much as you like.", why: "Inimitable means impossible to copy, not never running out.", fit: "unlimited"}
  ]
},

"Incandescence": {
  examples: [
    "The incandescence of the lava lit up the whole night sky, and we could read a map by it.",
    "Critics praised the incandescence of her Juliet, a performance that seemed to burn a hole in the stage.",
    "The blacksmith judges the heat of the metal by its incandescence, from dull red to blinding white.",
    "Every photo from that golden summer shows the young sprinter's incandescence, as if she'd been lit from inside.",
    "The boss's temper had gone from a dull glow to full incandescence, and you could have toasted a crumpet on his forehead.",
    "Edison's bulbs worked by incandescence: run enough current through a thin thread and it will glow white-hot."
  ],
  right: [
    "The young preacher spoke with such incandescence that people walked for days to hear him.",
    "The incandescence of the furnace made us shield our eyes.",
    "At its best, her poetry has a kind of incandescence."
  ],
  wrong: [
    {s: "He lit some incandescence in the temple, and the air smelt of sandalwood.", why: "Incandescence is a brilliant glow, not something you burn for its smell.", fit: "incense"},
    {s: "The cave was dark, with the faint incandescence of a dying torch.", why: "Incandescence is a dazzling, white-hot light, not a weak one.", fit: "glimmer"},
    {s: "I can't bear the incandescence of his excuses, which never make any sense.", why: "Incandescence is brightness or passion, not nonsense.", fit: "incoherence"}
  ]
},

"Ductility": {
  examples: [
    "Copper's ductility means that it can be pulled into wire as fine as a hair without snapping.",
    "Engineers chose the new steel for its ductility, because in an earthquake it will stretch a long way before it snaps.",
    "Gold has such ductility that one gram can be stretched into a thread two kilometres long.",
    "Dictators count on the ductility of the young, whose minds are easily shaped.",
    "The jeweller warned that too much nickel would ruin the silver's ductility, and the wire would crack as he drew it out.",
    "The new minister's ductility delighted the lobbyists, who found he could be drawn out into any shape they liked."
  ],
  right: [
    "In the cold, some metals lose their ductility and become brittle.",
    "Students will test the ductility of four metals by stretching them until they break.",
    "Potters prize this clay for its ductility."
  ],
  wrong: [
    {s: "Glass is known for its ductility and shatters if you drop it.", why: "Ductility is being able to stretch without breaking. Glass does the opposite.", fit: "brittleness"},
    {s: "The ductility of the air con means that every room stays cool.", why: "Ductility is how easily something can be shaped. It has nothing to do with ducts.", fit: "efficiency"},
    {s: "We admired the ductility of his refusal, and nothing would make him budge.", why: "Ductility means being easily bent or swayed, and he wouldn't move.", fit: "firmness"}
  ]
},

"Apocryphal": {
  examples: [
    "The story that Newton was hit on the head by an apple is probably apocryphal, but it's too good to drop.",
    "Everybody in the office tells the tale of the intern who shredded the contract, though it's almost certainly apocryphal.",
    "Nobody has ever found proof that the captain swam ashore with a shark bite, and the tale may be apocryphal.",
    "Our guide told us an apocryphal story about a ghost nun, then admitted that he'd made half of it up.",
    "There's an apocryphal quote going around online, which Einstein never said.",
    "The family legend that we're related to Ned Kelly turned out to be apocryphal when my aunt did the DNA test."
  ],
  right: [
    "\"Let them eat cake\" is almost certainly apocryphal.",
    "It may be apocryphal, but they say he once sold the same horse to three people.",
    "The book is full of apocryphal tales about the gold rush."
  ],
  wrong: [
    {s: "The film shows an apocryphal future in which fire has destroyed every city.", why: "Apocryphal means probably untrue, not about the end of the world.", fit: "apocalyptic"},
    {s: "The moon landing footage is apocryphal, and every detail has been checked.", why: "Apocryphal means of doubtful truth. This has been proved.", fit: "genuine"},
    {s: "He was apocryphal about the date and asked me to confirm it.", why: "Apocryphal describes doubtful stories, not people who aren't sure.", fit: "uncertain"}
  ]
},

"Numinous": {
  examples: [
    "Standing alone among the ancient stones at dawn, she felt something numinous, as if the place were listening.",
    "Even as an atheist, I found the chanting in the candlelit cave numinous.",
    "The painter wanted to capture the numinous quality of the desert, the sense of a presence just out of sight.",
    "For my grandfather the cricket ground was a numinous place, and he took off his hat when he walked in.",
    "The composer said that the best moments in music are numinous, like a door opening onto another world.",
    "News crews fell quiet too, because the numinous hush around the shrine didn't seem to belong to this world."
  ],
  right: [
    "The forest had a numinous stillness that made us whisper.",
    "Many visitors describe Uluru at sunset as a numinous experience.",
    "Her poems find the numinous in ordinary things such as kettles and clotheslines."
  ],
  wrong: [
    {s: "The problems with the flat are too numinous to list.", why: "Numinous means spiritual or mysterious, not large in number.", fit: "numerous"},
    {s: "He gave a numinous explanation of how the gearbox works, with diagrams.", why: "Numinous means filled with mystery, which isn't how you'd explain a gearbox.", fit: "straightforward"},
    {s: "The watch has numinous hands, so you can read it in the dark.", why: "Numinous means having a spiritual quality, not glowing.", fit: "luminous"}
  ]
},

"Palimpsest": {
  examples: [
    "Berlin is a palimpsest, with bullet holes, wall paint and new glass all visible on one street.",
    "The monks scraped the page clean to reuse it, but the older text still shows through the palimpsest.",
    "Our kitchen wall is a palimpsest of six owners' taste, and every chip in the paint shows another colour.",
    "The company handbook is a palimpsest, with rules from the 1970s still peeping through the latest edits.",
    "The stadium is a palimpsest, rebuilt five times, and you can still make out the old cycling track under the stands.",
    "The senator's speech was a palimpsest, and reporters could still see last year's promises beneath the new ones."
  ],
  right: [
    "Scholars used X-rays to read the lost work hidden in the palimpsest.",
    "The city is a palimpsest of Roman, Moorish and modern streets.",
    "Memory is a palimpsest, always being written over and never quite wiped."
  ],
  wrong: [
    {s: "He climbed onto the palimpsest to give his speech.", why: "A palimpsest is something rewritten that still shows its past, not a stage.", fit: "platform"},
    {s: "The new tower is a palimpsest, with nothing left of what stood there before.", why: "A palimpsest keeps traces of the past. Here there aren't any.", fit: "clean slate"},
    {s: "The doctor gave him a palimpsest to calm his nerves, though it was only sugar.", why: "A palimpsest is a reused page or layered place, not a fake pill.", fit: "placebo"}
  ]
},

"Limpid": {
  examples: [
    "The pool was so limpid that I could read the date on a coin at the bottom.",
    "She gazed at him with limpid blue eyes, and he forgot what he'd come in for.",
    "His limpid prose never uses three words where one will do, and a child could follow it.",
    "We snorkelled in limpid water over coral gardens, and could see for 30 metres.",
    "The judge wrote a limpid summary of the case that even the reporters understood.",
    "The pianist's limpid playing let you hear every single note, like drops falling in a still pond."
  ],
  right: [
    "A limpid stream ran over the pebbles behind the hut.",
    "The translation is limpid and elegant, as if it had been written in English.",
    "On winter mornings the air is limpid, and you can see the islands."
  ],
  wrong: [
    {s: "His handshake was limpid and damp, like a dead fish.", why: "Limpid means clear, not weak and floppy.", fit: "limp"},
    {s: "The coffee was strong and limpid, and you couldn't see the spoon.", why: "Limpid means transparent, and nobody could see through this.", fit: "murky"},
    {s: "He was left with a limpid leg after the accident and uses a stick.", why: "Limpid means clear or lucid. It has nothing to do with trouble walking.", fit: "gammy"}
  ]
},

"Modicum": {
  examples: [
    "Anyone with a modicum of common sense would have checked the oven before putting the cat's blanket in it.",
    "I don't expect miracles from the new intern, just a modicum of effort before lunch.",
    "After a year of hotel rooms and strangers, she was longing for a modicum of privacy.",
    "The late goal gave the losing side a modicum of pride to take home.",
    "The minister showed a modicum of regret, about a teaspoonful, and then blamed the weather.",
    "Even a modicum of politeness goes a long way when you're asking a border guard for a favour."
  ],
  right: [
    "With a modicum of luck, we'll be home before the storm.",
    "The garden needs only a modicum of care once the plants have settled in.",
    "He's had a modicum of success as an actor, mostly as corpses."
  ],
  wrong: [
    {s: "A huge modicum of fans turned up, and thousands had to be sent away.", why: "A modicum is a small amount, so it can't be huge.", fit: "crowd"},
    {s: "The modicum of the chair is so strange that nobody can sit on it.", why: "A modicum is a small quantity, not the way something is made.", fit: "design"},
    {s: "Her face was the modicum of calm, without a flicker of worry.", why: "A modicum is a small amount, not a perfect example.", fit: "picture"}
  ]
},

"Dearth": {
  examples: [
    "There's such a dearth of teachers in the outback that one principal also drives the bus and cooks lunch.",
    "The dearth of rain has turned the lake into a paddock, and the yacht club into a croquet club.",
    "With a dearth of good strikers on the market, the club paid $40 million for a teenager.",
    "There's no dearth of opinions in this office, only of people willing to do the work.",
    "The island has a dearth of fresh water, so visitors are asked to shower in the sea.",
    "Single women in town complain about the dearth of eligible men, and point to my brother as proof."
  ],
  right: [
    "The dearth of affordable houses has pushed young families further out.",
    "A dearth of evidence meant that the case never got to court.",
    "The magazine closed because of a dearth of readers."
  ],
  wrong: [
    {s: "There's a dearth of food at the wedding, so take some home with you.", why: "A dearth is a shortage, and here there's too much.", fit: "surplus"},
    {s: "The dearth of the canyon is almost two kilometres.", why: "A dearth is a lack of something, not how far down it goes.", fit: "depth"},
    {s: "He sat by the dearth and warmed his toes.", why: "A dearth is a shortage, not a fireplace.", fit: "hearth"}
  ]
}

};
