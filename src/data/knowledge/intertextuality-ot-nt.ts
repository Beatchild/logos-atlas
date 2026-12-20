export type IntertextType = "quote" | "allusion" | "typology";

/** Verse reference. Psalms are stored in the standard English/Hebrew numbering. */
export interface IntertextRef {
  bookCode: string;
  chapter: number;
  verses: string;
}

export interface IntertextLink {
  id: string;
  type: IntertextType;
  ot: IntertextRef;
  nt: IntertextRef;
  titleKa: string;
  titleEn: string;
  noteKa: string;
  noteEn: string;
}

type Row = [
  string, // id
  IntertextType,
  string, // OT book
  number, // OT chapter
  string, // OT verses
  string, // NT book
  number, // NT chapter
  string, // NT verses
  string, // titleKa
  string, // titleEn
  string, // noteKa
  string // noteEn
];

const RAW: Row[] = [
  ["immanuel", "quote", "ISA", 7, "14", "MAT", 1, "22-23", "ემანუელი — „ჩვენთან არს ღმერთი“", "Immanuel — God With Us", "მათე სახარების დასაწყისში იესოს დაბადებას ესაიას ნიშანს უკავშირებს.", "Matthew opens by reading Jesus' birth through Isaiah's sign to Ahaz."],
  ["bethlehem", "quote", "MIC", 5, "2", "MAT", 2, "5-6", "ბეთლემი — პატარა ქალაქის დიდი აღთქმა", "Bethlehem — Small Town, Great Promise", "ბეთლემი მესიის დაბადების ადგილად სახელდება.", "Bethlehem is named as the birthplace of the shepherd-ruler."],
  ["out-of-egypt", "typology", "HOS", 11, "1", "MAT", 2, "14-15", "„ეგვიპტიდან მოვუწოდე ჩემს ძეს“", "Out of Egypt I Called My Son", "ისრაელის გამოსვლა იესოს ისტორიის წინასახედ იკითხება.", "Israel's exodus is read as a pattern fulfilled in Jesus."],
  ["rachel-weeping", "quote", "JER", 31, "15", "MAT", 2, "17-18", "რახელის გოდება", "Rachel Weeping", "იერემიას გლოვის სიტყვები ბეთლემის ბავშვების ტრაგედიას უკავშირდება.", "Jeremiah's lament is applied to the grief over Bethlehem's children."],
  ["voice-wilderness", "quote", "ISA", 40, "3", "MAT", 3, "3", "„ხმა მღაღადებელისა უდაბნოში“", "A Voice Crying in the Wilderness", "იოანე ნათლისმცემელი ესაიას „ნუგეშის წიგნის“ მაუწყებლადაა წარმოდგენილი. ციტატა ოთხივე სახარებაშია.", "John the Baptist is cast as the herald of Isaiah's Book of Comfort; quoted in all four Gospels."],
  ["bread-alone", "quote", "DEU", 8, "3", "MAT", 4, "4", "„არა პურითა ხოლო ცხონდების კაცი“", "Not by Bread Alone", "უდაბნოში გამოცდისას იესო ისრაელის 40-წლიან გზას იმეორებს.", "In the wilderness temptation Jesus relives Israel's forty years."],
  ["temple-pinnacle", "quote", "PSA", 91, "11-12", "MAT", 4, "5-6", "ფსალმუნი ცდუნების პირისპირ", "A Psalm Turned into a Temptation", "ეშმაკი წმინდა წერილს ციტირებს; იესო მას სხვა მუხლით პასუხობს.", "The tempter quotes Scripture; Jesus answers with Scripture read in context."],
  ["do-not-test", "quote", "DEU", 6, "16", "MAT", 4, "7", "„არა განიწირო უფალი“", "Do Not Test the Lord", "მეორე რჯული ამ ეპიზოდის მთავარი წყაროა: სამივე პასუხი იქიდანაა.", "Deuteronomy supplies all three of Jesus' replies in this scene."],
  ["worship-only", "quote", "DEU", 6, "13", "MAT", 4, "10", "„უფალსა ღმერთსა შენსა თაყვანის-სცემდე“", "Worship the Lord Your God Alone", "მესამე გამოცდის პასუხი.", "The answer to the third temptation."],
  ["galilee-light", "quote", "ISA", 9, "1-2", "MAT", 4, "15-16", "გალილეის დიდი ნათელი", "Great Light in Galilee", "იესოს მსახურების დასაწყისი ესაიას სინათლის წინასწარმეტყველებასთან არის დაკავშირებული.", "Jesus' Galilean ministry is tied to Isaiah's promise of light for the north."],
  ["bore-sicknesses", "quote", "ISA", 53, "4", "MAT", 8, "16-17", "„მან ჩვენი სნეულებანი იტვირთა“", "He Bore Our Sicknesses", "განკურნებები ტანჯული მსახურის სახესთან არის დაკავშირებული.", "Healings are read through the Suffering Servant."],
  ["mercy-not-sacrifice", "quote", "HOS", 6, "6", "MAT", 9, "13", "„წყალობა მნებავს და არა მსხვერპლი“", "I Desire Mercy, Not Sacrifice", "იესო ამ მუხლით ხსნის საჭმელად სიარულს ცოდვილებთან.", "Jesus cites it to justify eating with sinners; repeated in Matthew 12:7."],
  ["messenger", "quote", "MAL", 3, "1", "MAT", 11, "10", "წინამორბედი მოციქული", "The Messenger Who Prepares the Way", "იოანეს როლი მალაქიას მაუწყებლის წინასწარმეტყველებით აიხსნება.", "John's role is explained by Malachi's promised messenger."],
  ["beloved-servant", "quote", "ISA", 42, "1-4", "MAT", 12, "17-21", "საყვარელი მსახური", "The Beloved Servant", "მშვიდი, მოწყალე მსახურის სახე იესოს მსახურებაზეა გადატანილი.", "The gentle servant who does not break a bruised reed is applied to Jesus."],
  ["sign-of-jonah", "typology", "JON", 1, "17", "MAT", 12, "39-40", "იონას ნიშანი", "The Sign of Jonah", "იონას სამი დღე თევზის მუცელში იესოს სამი დღის წინასახედ სახელდება.", "Jonah's three days in the fish prefigure Jesus' three days in the tomb."],
  ["hearing-not-hearing", "quote", "ISA", 6, "9-10", "MAT", 13, "14-15", "„ყურითა ისმენდეთ და ვერ გესმეს“", "Hearing but Not Understanding", "იგავებით ლაპარაკი ესაიას გაფრთხილებას უკავშირდება.", "Teaching in parables is linked to Isaiah's commission."],
  ["lips-heart-far", "quote", "ISA", 29, "13", "MAT", 15, "8-9", "ბაგით პატივისცემა, გული შორს", "Lips Near, Heart Far", "ფორმალური რელიგიურობის კრიტიკა.", "A critique of formal religiosity; also in Mark 7:6-7."],
  ["male-female", "quote", "GEN", 1, "27", "MAT", 19, "4", "„მამაკაცად და დედაკაცად შეჰქმნა“", "Male and Female He Created Them", "ქორწინებაზე საუბრისას იესო შექმნის თხრობას უბრუნდება.", "On marriage, Jesus returns to the creation account."],
  ["one-flesh", "quote", "GEN", 2, "24", "MAT", 19, "5", "„იყვნენ ორნივე ერთ ხორცად“", "The Two Shall Become One Flesh", "ციტირდება ასევე ეფესელთა 5:31-ში.", "Also quoted in Ephesians 5:31."],
  ["triumphal-entry", "quote", "ZEC", 9, "9", "MAT", 21, "4-5", "მეფე ვირზე ამხედრებული", "The King on a Donkey", "ბზობა თავმდაბალი მეფის წინასწარმეტყველებასთან არის დაკავშირებული.", "Palm Sunday enacts Zechariah's picture of a humble king."],
  ["house-of-prayer", "quote", "ISA", 56, "7", "MAT", 21, "13", "„სახლი ჩემი სახლად ლოცვისად ეწოდოს“", "A House of Prayer", "ტაძრის განწმენდა ესაიას ხედვასა და იერემიას ბრალდებას ერთად იმოწმებს (იერ. 7:11).", "The temple cleansing joins Isaiah's vision with Jeremiah 7:11."],
  ["cornerstone", "quote", "PSA", 118, "22-23", "MAT", 21, "42", "ქვა, რომელიც აუგეს მაშენებელთა", "The Stone the Builders Rejected", "ახალ აღთქმაში ერთ-ერთი ყველაზე ხშირად ციტირებული ფსალმუნია (საქ. 4:11; 1 პეტ. 2:7).", "Among the most-quoted psalms in the New Testament (Acts 4:11; 1 Pet 2:7)."],
  ["god-of-abraham", "quote", "EXO", 3, "6", "MAT", 22, "31-32", "ღმერთი ცოცხალთა", "God of the Living", "აღდგომაზე კამათში იესო მაყვლოვანის მუხლს იყენებს.", "In the resurrection debate Jesus cites the burning-bush declaration."],
  ["greatest-commandment", "quote", "DEU", 6, "5", "MAT", 22, "37", "უდიდესი მცნება", "The Greatest Commandment", "შემას პირველი ნაწილი.", "The first half of the Shema."],
  ["love-neighbor", "quote", "LEV", 19, "18", "MAT", 22, "39", "„შეიყვარო მოყვასი შენი“", "Love Your Neighbor", "ორი მცნება ერთად კრებს რჯულისა და წინასწარმეტყველთა არსს.", "Joined with Deuteronomy 6:5 it sums up the Law and the Prophets."],
  ["lord-at-right-hand", "quote", "PSA", 110, "1", "MAT", 22, "43-44", "„დაჯე მარჯვენით ჩემსა“", "Sit at My Right Hand", "ახალი აღთქმის ყველაზე ხშირად ციტირებული ფსალმუნი (საქ. 2:34; ებრ. 1:13).", "The most frequently cited psalm in the New Testament."],
  ["son-of-man-clouds", "allusion", "DAN", 7, "13-14", "MAT", 26, "64", "კაცის ძე ღრუბლებზე", "Son of Man on the Clouds", "იესო მოსამართლის წინაშე დანიელის ხილვას იმოწმებს; იხ. გამოც. 1:7.", "Before the court Jesus claims Daniel's vision; see also Revelation 1:7."],
  ["strike-shepherd", "quote", "ZEC", 13, "7", "MAT", 26, "31", "„დავკრა მწყემსსა“", "Strike the Shepherd", "ვნების ღამეს მოწაფეთა გაფანტვა წინასწარმეტყველებასთან არის დაკავშირებული.", "The disciples' scattering on Passion night is tied to Zechariah."],
  ["why-forsaken", "quote", "PSA", 22, "1", "MAT", 27, "46", "„ღმერთო ჩემო, რად დამტევე მე?“", "Why Have You Forsaken Me?", "ჯვარზე იესო ფსალმუნს იწყებს, რომელიც ნდობით სრულდება.", "On the cross Jesus opens a psalm that ends in trust."],
  ["nazareth-scroll", "quote", "ISA", 61, "1-2", "LUK", 4, "18-19", "„სული უფლისა ჩემზედა“", "The Spirit of the Lord Is on Me", "ნაზარეთის სინაგოგაში იესოს პროგრამული გამოსვლა.", "Jesus' programmatic reading in the Nazareth synagogue."],
  ["into-your-hands", "quote", "PSA", 31, "5", "LUK", 23, "46", "„ხელთა შენთა შევვედრებ სულსა ჩემსა“", "Into Your Hands", "ჯვარზე ბოლო სიტყვა საღამოს ლოცვის ფსალმუნია.", "The last word from the cross is a psalm of evening trust."],
  ["zeal-for-house", "quote", "PSA", 69, "9", "JHN", 2, "17", "„მოშურნეობა სახლისა შენისა“", "Zeal for Your House", "ტაძრის განწმენდა იოანეს სახარებაში.", "John's temple-cleansing scene."],
  ["bronze-serpent", "typology", "NUM", 21, "8-9", "JHN", 3, "14-15", "სპილენძის გველი და ამაღლებული ძე კაცისა", "The Bronze Serpent Lifted Up", "უდაბნოს ნიშანი ჯვარცმის წინასახედ.", "A wilderness sign read as a pattern for the cross."],
  ["manna", "typology", "EXO", 16, "4", "JHN", 6, "31-33", "მანანა და ზეციერი პური", "Manna and the Bread from Heaven", "იესო თავს ცხოვრების პურად წარმოადგენს.", "Jesus presents himself as the true bread of life."],
  ["taught-by-god", "quote", "ISA", 54, "13", "JHN", 6, "45", "„იყვნენ ყოველნი ღვთივსწავლულნი“", "Taught by God", "ახალი აღთქმის სწავლება შინაგანი მოწოდებაა.", "True discipleship is drawn by God's own teaching."],
  ["you-are-gods", "quote", "PSA", 82, "6", "JHN", 10, "34-35", "„ღმერთნი ხართ“", "'You Are Gods'", "იესო ბრალდებას ფსალმუნის ენით პასუხობს.", "Jesus answers the charge of blasphemy from the psalm's own language."],
  ["who-believed", "quote", "ISA", 53, "1", "JHN", 12, "38", "„ვინ ირწმუნა ჩუენი ხუთქმული?“", "Who Has Believed Our Message?", "მსახურის სიმღერა უარყოფის სახით იკითხება.", "The Servant Song read as a portrait of rejection."],
  ["lifted-heel", "quote", "PSA", 41, "9", "JHN", 13, "18", "„ჭამდა პურსა ჩემსა და აღმიპყრა ქუსლი“", "He Who Ate My Bread Lifted His Heel", "იუდას ღალატი.", "Judas' betrayal."],
  ["casting-lots", "quote", "PSA", 22, "18", "JHN", 19, "23-24", "„განიყვეს სამოსელი ჩემი“", "They Divided My Garments", "ჯვარცმის სცენა ფსალმუნის სიტყვებით გადმოიცემა.", "The crucifixion scene is narrated in the psalm's words."],
  ["no-bone-broken", "typology", "EXO", 12, "46", "JHN", 19, "36", "„ძვალი მისი არა შეიმუსროს“", "Not a Bone Will Be Broken", "პასექის კრავი იესოს სიკვდილის წინასახედ.", "The Passover lamb as a pattern for Jesus' death."],
  ["they-will-look", "quote", "ZEC", 12, "10", "JHN", 19, "37", "„იხილონ, რომელი განგმირეს“", "They Will Look on the One They Pierced", "ციტირდება ასევე გამოცხადება 1:7-ში.", "Echoed also in Revelation 1:7."],
  ["pentecost-joel", "quote", "JOL", 2, "28-32", "ACT", 2, "16-21", "სულთმოფენობა და იოელი", "Pentecost and Joel", "პეტრე პირველ ქადაგებას იოელის წინასწარმეტყველებით ხსნის.", "Peter opens the first sermon with Joel's promise of the Spirit."],
  ["not-abandon-soul", "quote", "PSA", 16, "8-11", "ACT", 2, "25-28", "„არა დასტოვო სული ჩემი ჯოჯოხეთსა“", "You Will Not Abandon My Soul", "აღდგომის ერთ-ერთი მთავარი ბიბლიური არგუმენტი.", "A key biblical argument for the resurrection."],
  ["prophet-like-moses", "quote", "DEU", 18, "15", "ACT", 3, "22", "წინასწარმეტყველი მოსეს მსგავსი", "A Prophet Like Moses", "იესო ახალი მოსეს როლში.", "Jesus presented as the new Moses."],
  ["all-families-blessed", "quote", "GEN", 12, "3", "ACT", 3, "25", "„გეკურთხონ ყოველნი ტომნი ქუეყანისანი“", "All Families Shall Be Blessed", "აბრაამის აღთქმა ყველა ერისთვის.", "Abraham's promise extended to all nations; see Galatians 3:8."],
  ["nations-rage", "quote", "PSA", 2, "1-2", "ACT", 4, "25-26", "„რად იძგერეს წარმართთა“", "Why Do the Nations Rage?", "ადრეული ეკლესია დევნას ფსალმუნით ამხელს.", "The early church interprets persecution through the royal psalm."],
  ["you-are-my-son", "quote", "PSA", 2, "7", "HEB", 1, "5", "„ძე ჩემი ხარ შენ“", "You Are My Son", "ციტირდება ასევე საქმეები 13:33-ში.", "Also quoted in Acts 13:33."],
  ["rebuild-tent", "quote", "AMO", 9, "11-12", "ACT", 15, "16-17", "დავითის დანგრეული კარავი", "David's Fallen Tent Rebuilt", "იერუსალიმის კრება წარმართთა ეკლესიაში მიღებას ამით ასაბუთებს.", "The Jerusalem council grounds Gentile inclusion in Amos."],
  ["righteous-by-faith", "quote", "HAB", 2, "4", "ROM", 1, "17", "„მართალი სარწმუნოებითა ცხონდეს“", "The Righteous Shall Live by Faith", "რომაელთა წერილის მთავარი თეზისი; იხ. გალატ. 3:11, ებრ. 10:38.", "The thesis of Romans; see also Galatians 3:11 and Hebrews 10:38."],
  ["abraham-believed", "quote", "GEN", 15, "6", "ROM", 4, "3", "„ირწმუნა აბრაამ და შეერაცხა სიმართლედ“", "Abraham Believed and It Was Counted", "პავლეს არგუმენტი რწმენით გამართლებაზე (გალატ. 3:6).", "Paul's case for justification by faith (Galatians 3:6)."],
  ["blessed-forgiven", "quote", "PSA", 32, "1-2", "ROM", 4, "7-8", "„ნეტარ არიან, რომელთა მიეტევნეს“", "Blessed Are Those Forgiven", "დავითი მადლით გამართლების მოწმეა.", "David as a witness to justification by grace."],
  ["none-righteous", "quote", "PSA", 14, "1-3", "ROM", 3, "10-12", "„არა არს მართალი არცა ერთი“", "None Is Righteous", "პავლე მუხლების ჯაჭვით ამტკიცებს საყოველთაო მოთხოვნილებას მადლზე.", "Paul chains verses to argue universal need of grace."],
  ["jacob-esau", "quote", "MAL", 1, "2-3", "ROM", 9, "13", "იაკობი და ესავი", "Jacob and Esau", "რთული მუხლი, რომელიც აღთქმის არჩევანზე საუბრობს.", "A difficult text about covenant election."],
  ["pharaoh-raised", "quote", "EXO", 9, "16", "ROM", 9, "17", "ფარაონი და ღვთის სახელის გახმაურება", "Pharaoh and the Proclamation of the Name", "პავლე გამოსვლის თხრობას არჩევანის საკითხზე იყენებს.", "Paul draws on the Exodus story in his argument about election."],
  ["stone-of-stumbling", "quote", "ISA", 28, "16", "ROM", 9, "33", "ქვა დაბრკოლებისა", "A Stone of Stumbling", "ესაიას ქვა ორმხრივად მოქმედებს: საძირკველიც და დაბრკოლებაც.", "Isaiah's stone is both foundation and stumbling block."],
  ["word-is-near", "quote", "DEU", 30, "11-14", "ROM", 10, "6-8", "„ახლოს არს სიტყვა“", "The Word Is Near You", "პავლე რჯულის სიტყვას რწმენის სიტყვად კითხულობს.", "Paul reads the Torah's 'word' as the word of faith."],
  ["call-on-the-name", "quote", "JOL", 2, "32", "ROM", 10, "13", "„ყოველი, ვინც ხადოდის სახელსა უფლისასა“", "Everyone Who Calls on the Name", "იოელის სიტყვა ეკლესიის მისიის საფუძველი ხდება.", "Joel's promise becomes a charter for mission."],
  ["beautiful-feet", "quote", "ISA", 52, "7", "ROM", 10, "15", "„რაოდენ მშვენიერ არიან ფერჴნი მახარებელთანი“", "How Beautiful Are the Feet", "მახარებლის გამოსახულება.", "The image of the herald of good news."],
  ["death-swallowed", "quote", "ISA", 25, "8", "1CO", 15, "54", "„შთანთქმა სიკუდილი ძლევით“", "Death Swallowed Up in Victory", "აღდგომის ჰიმნის დასკვნა; მომდევნო მუხლში ოსია 13:14 ისმის.", "The climax of the resurrection chapter; Hosea 13:14 follows in verse 55."],
  ["life-by-law", "quote", "LEV", 18, "5", "GAL", 3, "12", "„ქმნეს მათ და ცხონდეს“", "Whoever Does These Shall Live", "პავლე რჯულისა და რწმენის ლოგიკას აპირისპირებს.", "Paul contrasts the logic of law and the logic of faith."],
  ["son-of-man-lower", "quote", "PSA", 8, "4-6", "HEB", 2, "6-8", "„რა არს კაცი, რამეთუ მოიჴსენებ მას?“", "What Is Man?", "ებრაელთა წერილი ფსალმუნს იესოში აღსრულებულად კითხულობს.", "Hebrews reads the psalm as fulfilled in Jesus."],
  ["harden-not", "quote", "PSA", 95, "7-11", "HEB", 3, "7-11", "„დღეს, თუ ჴმასა მისსა ისმენდეთ“", "Today, If You Hear His Voice", "უდაბნოს თაობის გაფრთხილება ეკლესიისთვის.", "The wilderness generation as a warning for the church."],
  ["priest-melchizedek", "typology", "PSA", 110, "4", "HEB", 5, "6", "მღვდელი მელქისედეკის წესისამებრ", "Priest After the Order of Melchizedek", "დაბადება 14-ის მელქისედეკი მღვდელმთავრობის სახედ იკითხება.", "Genesis 14's Melchizedek is read as a pattern of priesthood."],
  ["new-covenant", "quote", "JER", 31, "31-34", "HEB", 8, "8-12", "ახალი აღთქმა", "The New Covenant", "ახალი აღთქმის სახელწოდების უშუალო წყარო.", "The direct source for the very phrase 'new covenant'."],
  ["body-prepared", "quote", "PSA", 40, "6-8", "HEB", 10, "5-7", "„გუამი განმიმზადე მე“", "A Body You Prepared for Me", "მსხვერპლისა და მორჩილების თემა.", "The theme of sacrifice versus obedience."],
  ["isaac-offered", "typology", "GEN", 22, "1-18", "HEB", 11, "17-19", "ისაკის შეწირვა", "The Binding of Isaac", "აბრაამის რწმენა აღდგომის იმედის მაგალითია.", "Abraham's faith as a model of resurrection hope."],
  ["be-holy", "quote", "LEV", 19, "2", "1PE", 1, "16", "„წმიდა იყვენით, რამეთუ მე წმიდა ვარ“", "Be Holy, for I Am Holy", "საეკლესიო ცხოვრება ისრაელის წმინდა წოდების გაგრძელებად არის წარმოდგენილი.", "The church's life is framed as Israel's holy calling continued."],
  ["by-his-wounds", "quote", "ISA", 53, "5", "1PE", 2, "24", "„მისითა წყლულებითა განვიკურნენით“", "By His Wounds You Were Healed", "ტანჯული მსახურის სიმღერა ქრისტიანულ ეთიკაშიც გამოიყენება.", "The Servant Song applied to Christian ethics."],
  ["god-opposes-proud", "quote", "PRO", 3, "34", "JAS", 4, "6", "ღმერთი ამპარტავანთა წინაღუდგების", "God Opposes the Proud", "ციტირდება ასევე 1 პეტრე 5:5-ში.", "Also quoted in 1 Peter 5:5."],
  ["tree-of-life", "allusion", "GEN", 2, "9", "REV", 22, "2", "სიცოცხლის ხე", "The Tree of Life", "ბიბლიის დასასრული ედემის სახეებს აბრუნებს.", "The Bible's ending restores Eden's imagery."],
  ["river-from-temple", "allusion", "EZK", 47, "1-12", "REV", 22, "1-2", "მდინარე ტაძრიდან", "The River from the Temple", "ეზეკიელის მკურნალი წყალი გამოცხადების ახალ იერუსალიმში გრძელდება.", "Ezekiel's healing river flows on into the New Jerusalem."],
  ["new-heavens", "allusion", "ISA", 65, "17", "REV", 21, "1", "ახალი ცა და ახალი ქვეყანა", "New Heavens and a New Earth", "ესაიას აღდგენის ხედვა გამოცხადების დასკვნით თავებშია.", "Isaiah's vision of renewal echoes through Revelation's final chapters."],
  ["key-of-david", "allusion", "ISA", 22, "22", "REV", 3, "7", "დავითის გასაღები", "The Key of David", "ელიაკიმის ავტორიტეტი ქრისტეზეა გადატანილი.", "Eliakim's authority is applied to Christ."],
  ["passover-lamb", "typology", "EXO", 12, "3-13", "1CO", 5, "7", "ჩვენი პასექი — ქრისტე", "Christ Our Passover", "პასექის კრავი ქრისტიანულ ლიტურგიაში მთავარი სახეა.", "The Passover lamb is a central image of Christian liturgy."],
];

export const INTERTEXT_LINKS: IntertextLink[] = RAW.map(
  ([id, type, otBook, otCh, otV, ntBook, ntCh, ntV, titleKa, titleEn, noteKa, noteEn]) => ({
    id,
    type,
    ot: { bookCode: otBook, chapter: otCh, verses: otV },
    nt: { bookCode: ntBook, chapter: ntCh, verses: ntV },
    titleKa,
    titleEn,
    noteKa,
    noteEn,
  })
);
