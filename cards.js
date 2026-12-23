// Scripture Scroll cards. Made from the "Scripture Scroll cards" spreadsheet.
// Trivia: [id, picture, question, [right answer first, wrong, wrong], explanation, reference, optional link]
// Facts: [id, picture, fact, explanation, reference, optional link]
// day: which day each card belongs to. Cards not listed go in Day 1.
window.CARDS=(()=>{
// ----------. Trivia: [id, picture, question, [right answer first, wrong, wrong], explanation, reference, optional link]
const quiz=[
["q1", "ark", "How many people were aboard Noah’s ark?", ["Eight", "Two", "Twelve"], "Noah, his wife, their three sons and the sons’ wives.", "Genesis 7:13"],
["q2", "ark", "Which bird did Noah send out first?", ["A raven", "A dove", "A sparrow"], "The raven went first. The dove followed, and later brought back an olive leaf.", "Genesis 8:6–11"],
["q3", "lion", "Who spent a night in a den of lions?", ["Daniel", "Samson", "David"], "He was thrown in for praying to God despite a royal decree, and came out unharmed.", "Daniel 6:16"],
["q4", "storm", "What does the book of Jonah say swallowed him?", ["A great fish", "A whale", "A sea serpent"], "The book itself says a great fish. The King James Version uses “whale” in Matthew 12:40.", "Jonah 1:17"],
["q5", "sling", "How many stones did David pick up before facing Goliath?", ["Five", "One", "Seven"], "He chose five smooth stones from a stream, and needed only one.", "1 Samuel 17:40, 49"],
["q6", "river", "In which river was Jesus baptized?", ["The Jordan", "The Nile", "The Euphrates"], "He came from Galilee to be baptized in the Jordan by John.", "Matthew 3:13"],
["q7", "road", "What trade did the apostle Paul practice?", ["Tentmaking", "Fishing", "Carpentry"], "He shared the trade with Aquila and Priscilla, and worked with them in Corinth.", "Acts 18:1–3"],
["q8", "staff", "Who led Israel after Moses died?", ["Joshua", "Caleb", "Aaron"], "He led the people across the Jordan into the promised land.", "Joshua 1:1–6"],
["q9", "palm", "Which prophet judged Israel from beneath a palm tree?", ["Deborah", "Miriam", "Samuel"], "People came to her there to have their disputes settled.", "Judges 4:4–5"],
["q10", "cave", "How long had Lazarus been in the tomb when Jesus arrived?", ["Four days", "One day", "Seven days"], "His sister Martha pointed it out when Jesus asked for the stone to be moved.", "John 11:17, 39"],
["q11", "village", "What was Jesus’ first sign in the Gospel of John?", ["Turning water into wine", "Walking on water", "Feeding five thousand"], "It happened at a wedding in Cana of Galilee.", "John 2:1–11"],
["q12", "crown", "Which queen kept her Jewish identity secret at first?", ["Esther", "Vashti", "Bathsheba"], "Her cousin Mordecai had told her not to reveal it.", "Esther 2:10"],
["q13", "letter", "What was Luke’s profession?", ["Physician", "Tax collector", "Fisherman"], "Paul calls him the beloved physician.", "Colossians 4:14"],
["q14", "sycamore", "Who climbed a sycamore tree to see Jesus?", ["Zacchaeus", "Bartimaeus", "Nicodemus"], "He was a chief tax collector, and too short to see over the crowd.", "Luke 19:1–4"],
["q15", "stone-tablets", "On which mountain did Moses receive the Ten Commandments?", ["Sinai", "Ararat", "Carmel"], "The mountain is also called Horeb in the Bible.", "Exodus 19:20"],
["q16", "honeycomb", "Who found honey inside a lion’s carcass?", ["Samson", "David", "John the Baptist"], "He then turned it into a riddle for his wedding guests.", "Judges 14:8–14"],
["q17", "tent", "What did Esau trade his birthright for?", ["Bread and lentil stew", "A flock of sheep", "Thirty pieces of silver"], "He came in hungry from the field, and his brother Jacob drove a hard bargain.", "Genesis 25:29–34"],
["q18", "scroll", "In which language was the New Testament originally written?", ["Greek", "Latin", "Hebrew"], "It was the common language of the eastern Roman Empire.", "Biblical Archaeology Society, “What Is Biblical Greek?”", "https://www.biblicalarchaeology.org/daily/people-cultures-in-the-bible/what-is-biblical-greek/"],
["q19", "lots", "Who was chosen to take Judas’s place among the twelve?", ["Matthias", "Barnabas", "Timothy"], "The choice was made by casting lots, after prayer.", "Acts 1:23–26"],
["q20", "scroll", "Which Roman historian wrote that Pontius Pilate had Christ put to death?", ["Tacitus", "Virgil", "Julius Caesar"], "He had no sympathy for Christians, which makes his account an outside witness.", "Tacitus, Annals 15.44 (about AD 116)", "https://pages.uoregon.edu/sshoemak/321/texts/tacitus.htm"],
["q21", "jerusalem", "Josephus reports the stoning of which relative of Jesus?", ["James", "Joseph", "Jude"], "The Jewish historian identifies him as the brother of Jesus.", "Josephus, Antiquities 20.200", "https://lexundria.com/j_aj/20.200/wst"],
["q22", "crown", "How old was Josiah when he became king of Judah?", ["Eight", "Twelve", "Twenty"], "He reigned for 31 years and is remembered as one of Judah’s best kings.", "2 Kings 22:1–2"],
["q23", "open-bible", "Which is the shortest book in the Old Testament?", ["Obadiah", "Ruth", "Jonah"], "It has one chapter and just 21 verses.", "Obadiah 1–21"],
["q24", "scroll", "In which city did Paul quote Greek poets while preaching?", ["Athens", "Rome", "Jerusalem"], "He used words his listeners already knew to help explain his message about God.", "Acts 17:22, 28"]
];
// Facts: [id, picture, headline, detail, reference, optional link]
const facts=[
["f1", "gifts", "The Bible never says there were three wise men.", "It lists three gifts: gold, frankincense and myrrh. The number of visitors isn’t given.", "Matthew 2:1–12"],
["f2", "tree", "Genesis never calls the forbidden fruit an apple.", "The text says only “fruit.” The apple came from later art and tradition.", "Genesis 3:1–6"],
["f3", "palace", "The Hebrew book of Esther never mentions God.", "Longer Greek versions of the book do include prayers and mentions of God.", "Book of Esther"],
["f4", "hebrew-letters", "Psalm 119 is an alphabet poem.", "It has 22 sections, one for each Hebrew letter. At 176 verses, it is the Bible’s longest chapter.", "Psalm 119"],
["f5", "harp", "The shortest chapter in the Bible is just two verses long.", "Psalm 117 calls on all nations to praise the Lord, and then it’s done.", "Psalm 117"],
["f6", "hourglass", "Methuselah has the longest lifespan in the Bible.", "Genesis gives his age at death as 969 years. He was Noah’s grandfather.", "Genesis 5:25–29"],
["f7", "donkey", "A donkey once argued with a prophet.", "Balaam’s donkey saw an angel in the road before Balaam did, and asked why he had beaten her.", "Numbers 22:21–33"],
["f8", "open-bible", "Chapter numbers were added over a thousand years later.", "The system we use is usually credited to Stephen Langton, in the early 1200s.", "Tyndale House, Cambridge: “Where did the Bible’s chapters come from?” (2023)", "https://tyndale.cam.ac.uk/explore/articles/where-did-the-bible-s-chapters-come-from/"],
["f9", "night-window", "A young man fell asleep during a sermon and fell out a window.", "Eutychus dropped from the third story as Paul talked on past midnight. He was taken up alive.", "Acts 20:7–12"],
["f10", "orion", "The book of Job names star groups you can still see.", "Orion and the Pleiades both appear when God questions Job.", "Job 38:31"],
["f11", "ant", "Proverbs tells lazy people to study ants.", "They store up food at harvest with no ruler to make them do it.", "Proverbs 6:6–8"],
["f12", "ark", "Noah’s ark was longer than a football field.", "It was 300 cubits long. At about 18 inches to a cubit, that’s roughly 450 feet.", "Genesis 6:15"],
["f13", "lake", "The Sea of Galilee is really a freshwater lake.", "It sits roughly 700 feet below sea level. Luke calls it the lake of Gennesaret.", "Luke 5:1"],
["f14", "tent", "Isaac’s name means “he laughs.”", "Both Abraham and Sarah laughed at the news that they would have a son in old age.", "Genesis 17:17–19; 18:12"],
["f16", "clay-jar", "The Dead Sea Scrolls were found by Bedouin shepherds.", "The first turned up in a cave near Qumran in the 1940s. Some are over 2,000 years old.", "Leon Levy Dead Sea Scrolls Digital Library: “Discovery and Publication”", "https://www.deadseascrolls.org.il/learn-about-the-scrolls/discovery-and-publication"],
["f17", "sling", "Benjamin had 700 left-handed sharpshooters.", "Each could sling a stone at a hair and not miss.", "Judges 20:16"],
["f18", "shipwreck", "All 276 people survived Paul’s shipwreck.", "The ship broke apart off Malta. Some swam ashore, and others floated in on planks.", "Acts 27:37–44"],
["f19", "book-stack", "Not every Bible has the same number of books.", "Protestant Bibles have 66 and Catholic Bibles have 73. Orthodox Bibles usually have more.", "Bible Gateway: “Why Are Protestant, Catholic, and Orthodox Bibles Different?”", "https://www.biblegateway.com/blog/?p=65783"],
["f20", "teardrop", "“Jesus wept” is a whole verse.", "It is the shortest in most English Bibles, and comes just before he raises Lazarus.", "John 11:35"],
["f22", "village", "Simon was the most common name among Jewish men in the land of Jesus.", "That may be why the Gospels add labels, like Simon Peter and Simon the Zealot.", "Peter J. Williams, Can We Trust the Gospels? (Crossway, 2018), ch. 3, p. 65, citing Richard Bauckham"],
["f24", "palace", "A stone found in 1961 bears the name of Pontius Pilate.", "Found at Caesarea, it calls him prefect of Judea. That supports the Gospels, which name Pilate as the Roman governor who sentenced Jesus.", "Madain Project, “Pilate Stone”; Luke 3:1; 23:24", "https://madainproject.com/pilate_stone"],
["f25", "book-stack", "The first major book printed in Western Europe was a Bible.", "Johann Gutenberg printed about 180 copies in Latin, finished around 1455.", "Library of Congress, Gutenberg Bible exhibit", "https://www.loc.gov/exhibits/bibles/interactives/gutenberg/index.html"]
];
const day={f22:2,q22:2,q23:2,q24:2,f24:2,f25:2};
return {quiz,facts,day};
})();
