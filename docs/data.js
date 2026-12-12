window.DATA = {
 "vocab": {
  "scope": {
   "latest_year_ce": 1300
  },
  "texts": {
   "ramayan": "Ramayan",
   "mahabharat": "Mahabharat",
   "temple": "Temple architecture",
   "history": "Historical figures and works"
  },
  "categories": {
   "deity": "A god or goddess",
   "avatar": "A deity in an earthly form (for example Ram as Vishnu's avatar)",
   "sage": "A rishi or muni",
   "human": "A human king, queen, prince or ordinary person",
   "vanara": "A monkey/forest-dweller of Kishkindha",
   "rakshasa": "A rakshasa (including those friendly to Ram)",
   "bird": "A divine or speaking bird",
   "tribal": "A forest-dweller or tribal king",
   "place": "A place that matters to the stories",
   "asura": "An asura, daitya or danava",
   "work": "A text or treatise (needs a period)",
   "king": "A historical king (needs a period)",
   "queen": "A historical queen (needs a period)",
   "scholar": "A historical scholar or teacher (needs a period)",
   "poet": "A historical poet (needs a period)",
   "writer": "A historical author or compiler (needs a period)",
   "term": "A temple-architecture or iconography term (planned)"
  },
  "relation_types": {
   "parent_of": {
    "label": "parent of",
    "inverse": "child of"
   },
   "spouse_of": {
    "label": "spouse of",
    "inverse": "spouse of",
    "symmetric": true
   },
   "sibling_of": {
    "label": "sibling of",
    "inverse": "sibling of",
    "symmetric": true
   },
   "avatar_of": {
    "label": "avatar of",
    "inverse": "has avatar"
   },
   "teacher_of": {
    "label": "teacher of",
    "inverse": "student of"
   },
   "ally_of": {
    "label": "ally of",
    "inverse": "ally of",
    "symmetric": true
   },
   "enemy_of": {
    "label": "enemy of",
    "inverse": "enemy of",
    "symmetric": true
   },
   "killed": {
    "label": "killed",
    "inverse": "killed by"
   },
   "serves": {
    "label": "serves",
    "inverse": "served by"
   },
   "helped": {
    "label": "helped",
    "inverse": "helped by"
   },
   "rules": {
    "label": "rules",
    "inverse": "ruled by"
   },
   "cursed": {
    "label": "cursed",
    "inverse": "cursed by"
   },
   "abducted": {
    "label": "abducted",
    "inverse": "abducted by"
   },
   "authored": {
    "label": "wrote",
    "inverse": "written by"
   },
   "reborn_as": {
    "label": "reborn as",
    "inverse": "reborn from"
   },
   "part_of": {
    "label": "part of",
    "inverse": "has part"
   },
   "type_of": {
    "label": "a kind of",
    "inverse": "has kind"
   },
   "used_in": {
    "label": "used in",
    "inverse": "uses"
   },
   "in_front_of": {
    "label": "stands in front of",
    "inverse": "has in front"
   },
   "equivalent_to": {
    "label": "counterpart of",
    "inverse": "counterpart of",
    "symmetric": true
   }
  },
  "confidence": {
   "high": "Clearly stated in the main text",
   "medium": "Stated in some editions or only in part of the text",
   "low": "Uncertain, late tradition, or from a secondary source"
  },
  "status": {
   "stub": "Name only, details to come",
   "draft": "Written but not yet checked against a real edition",
   "partly_reviewed": "Main facts checked against a book; the \"todo\" note says what is still unchecked",
   "reviewed": "Every statement checked against a cited edition"
  }
 },
 "sources": {
  "valmiki": {
   "id": "valmiki",
   "title": "Valmiki Ramayan",
   "kind": "text",
   "dated_to": 200,
   "note": "Oldest surviving Ramayan. Seven kandas. Bala and Uttara kandas are considered by many scholars to be later additions, so facts found only there carry \"variant\" or lower confidence.",
   "kandas": [
    "Bala",
    "Ayodhya",
    "Aranya",
    "Kishkindha",
    "Sundara",
    "Yuddha",
    "Uttara"
   ]
  },
  "draft-seed": {
   "id": "draft-seed",
   "title": "Draft seed from general knowledge of the Valmiki Ramayan",
   "kind": "web",
   "note": "Starting entries written from the commonly known structure of the Valmiki Ramayan. EVERY record that cites only this source must be checked against a real edition before it is published.\n"
  },
  "mahabharata-menon": {
   "id": "mahabharata-menon",
   "local": true,
   "title": "The Complete Mahabharata, translated by Ramesh Menon",
   "kind": "book",
   "note": "The Ramopakhyana Parva (Vana Parva, Cantos 271-290 in this edition's numbering; pdf pages 1892-1949) retells the Ramayan to Yudhishthir. The Hanuman-Bhim meeting is in Cantos 145-149 (pdf pages 1513-1523). Locations give the canto and the page number of the copy used. Its version differs from Valmiki in places, and those differences are recorded as variants.\n"
  },
  "rao-iconography": {
   "id": "rao-iconography",
   "local": true,
   "title": "Elements of Hindu Iconography, T. A. Gopinatha Rao, Vol 1 Part 1",
   "kind": "book",
   "note": "Standard reference on temple images. The Dasavatara chapter (PDF pages 371-373) summarises Ram and Parshuram as avatars of Vishnu."
  },
  "temple-rituals-murty": {
   "id": "temple-rituals-murty",
   "local": true,
   "title": "Rituals in the Temples, Prof. Rani Sadasiva Murty (course notes)",
   "kind": "book",
   "note": "Modern course notes on temple ritual. Used only as a light source for what a living tradition says."
  },
  "valmiki-dutt": {
   "id": "valmiki-dutt",
   "local": true,
   "title": "The Ramayana of Valmiki, translated into English prose by Manmatha Nath Dutt (1891-1894), Vols 1-4",
   "kind": "book",
   "note": "Public-domain prose translation (Project Gutenberg eBooks 57265, 57826, 60188 and 62496). Locations give the kanda and section number as printed in that translation. Dutt follows one recension of the Valmiki text, so numbering and some details differ in other editions.\n"
  },
  "mahabharata-ganguli": {
   "id": "mahabharata-ganguli",
   "local": true,
   "title": "The Mahabharata of Krishna-Dwaipayana Vyasa, translated into English prose by Kisari Mohan Ganguli (1883-1896)",
   "kind": "book",
   "note": "Public-domain translation (Project Gutenberg eBooks 15474-15477). Locations give the book (parva) and section number as printed there. It follows the same text as Menon's translation but is worded independently, so it is used as a second check.\n"
  },
  "hardy": {
   "id": "hardy",
   "local": true,
   "title": "The Temple Architecture of India, Adam Hardy (Wiley, 2007)",
   "kind": "book",
   "note": "Standard survey of Nagara and Dravida temples, with a glossary (pdf p.248) and dated examples. Locations give the pdf page of the copy used."
  },
  "eita-south": {
   "id": "eita-south",
   "local": true,
   "title": "Encyclopaedia of Indian Temple Architecture, South India (volume covering Upper Dravidadesa, early phase, c. AD 550-1075), American Institute of Indian Studies",
   "kind": "book",
   "note": "Locations give the pdf page of the copy used."
  },
  "eita-north-2": {
   "id": "eita-north-2",
   "local": true,
   "title": "Encyclopaedia of Indian Temple Architecture, North India, Period of Early Maturity (c. AD 700-900), American Institute of Indian Studies",
   "kind": "book",
   "note": "Locations give the pdf page of the copy used."
  },
  "gravely-outline": {
   "id": "gravely-outline",
   "local": true,
   "title": "An Outline of Indian Temple Architecture, F. H. Gravely (Madras Museum Bulletin)",
   "kind": "book",
   "note": "Short survey that discusses the three styles recognised by the shilpa-shastras."
  },
  "elements-indian-art": {
   "id": "elements-indian-art",
   "local": true,
   "title": "Elements of Indian Art, including Temple Architecture, Iconography and Iconometry (2002)",
   "kind": "book",
   "note": "Lists the main shilpa texts and their dates, and describes the three styles."
  },
  "hardy-samarangana": {
   "id": "hardy-samarangana",
   "local": true,
   "title": "Dravida Temples in the Samarangana Sutradhara, Adam Hardy (article)",
   "kind": "book",
   "note": "Short study of the Dravida temple chapters of Bhoja's Samarangana Sutradhara; it also dates the Mayamata."
  },
  "epigraphia-indica": {
   "id": "epigraphia-indica",
   "local": true,
   "title": "Epigraphia Indica, volumes 1-37, 40 and 42 (Archaeological Survey of India, from 1892), text copies from the Internet Archive",
   "kind": "book",
   "note": "Primary-source editions of inscriptions. Volumes 5 and 7 carry Kielhorn's dated lists of northern and southern inscriptions. Locations give the volume and the entry. The scanned text has OCR errors, so names and dates were read against the surrounding entry."
  }
 },
 "entities": [
  {
   "id": "chandragupta-ii",
   "name": "Chandragupta II",
   "aliases": [
    "Chandragupta II"
   ],
   "category": "king",
   "period": {
    "from": 376,
    "to": 415
   },
   "summary": "Gupta emperor (c. 376-415; two Epigraphia Indica articles give 376-414). The iron pillar now at Mehrauli, Delhi, is ascribed to him.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.154"
    },
    {
     "source": "epigraphia-indica",
     "location": "Vol. 33, article on Gupta coinage (Chandragupta II, c. 376-414)"
    },
    {
     "source": "epigraphia-indica",
     "location": "Vol. 31, article on the Gupta hold on Kalinga (Chandragupta II, 376-414)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "history"
   ]
  },
  {
   "id": "rajasimha",
   "name": "Rajasimha",
   "aliases": [
    "Narasimhavarman II",
    "Narasimhavarma II"
   ],
   "category": "king",
   "period": {
    "from": 700,
    "to": 728
   },
   "summary": "Pallava king (700 to c. 728) who built the Kailasanatha temple at Kanchipuram as the ritual centre of his realm. Inscriptions name Rajasimha as Narasimhavarman II, son of Paramesvaravarman I and father of Mahendravarman III.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.214"
    },
    {
     "source": "epigraphia-indica",
     "location": "Vol. 7, appendix, Kielhorn's list of southern inscriptions (Panamalai and Conjeeveram inscriptions)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "history"
   ]
  },
  {
   "id": "kirttivarman-i",
   "name": "Kirttivarman I",
   "aliases": [
    "Kirttivarma I"
   ],
   "category": "king",
   "period": {
    "from": 566,
    "to": 598
   },
   "summary": "Chalukya king of Badami (566-598), who subjugated the Kadambas. A Badami cave inscription dated Saka 500 (578 CE) is of the 12th year of his reign and names his younger brother Mangalesh.",
   "attestations": [
    {
     "source": "eita-south",
     "location": "pdf p.20"
    },
    {
     "source": "epigraphia-indica",
     "location": "Vol. 7, appendix, Kielhorn's list of southern inscriptions (Badami cave inscription, Saka 500)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "history"
   ]
  },
  {
   "id": "mangalesh",
   "name": "Mangalesh",
   "aliases": [
    "Mangalesa"
   ],
   "category": "king",
   "period": {
    "from": 597,
    "to": 609
   },
   "summary": "Chalukya king of Badami (c. 597-609), the younger brother of Kirttivarman I. His Mahakuta pillar inscription is dated to the fifth year of his reign, 12 April 602 CE. The earliest surviving Chalukya stone temples do not seem to be older than his later years.",
   "attestations": [
    {
     "source": "eita-south",
     "location": "pdf p.19"
    },
    {
     "source": "eita-south",
     "location": "pdf p.26"
    },
    {
     "source": "epigraphia-indica",
     "location": "Vol. 7, appendix, Kielhorn's list of southern inscriptions (Mahakuta pillar inscription of Mangalesa; Badami cave inscription)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "history"
   ]
  },
  {
   "id": "pulakeshin-ii",
   "name": "Pulakeshin II",
   "aliases": [
    "Pulakesi II"
   ],
   "category": "king",
   "period": {
    "from": 609,
    "to": 642
   },
   "summary": "Chalukya king of Badami (c. 609-642). The Aihole inscription of Ravikirti, dated Saka 556 (634 CE), belongs to his reign, and a Chalukya grant issued from Vatapi is dated 2 August 612. The earliest Chalukya stone temples date from the end of Mangalesh's reign and from his own.",
   "attestations": [
    {
     "source": "eita-south",
     "location": "pdf p.19"
    },
    {
     "source": "eita-south",
     "location": "pdf p.26"
    },
    {
     "source": "epigraphia-indica",
     "location": "Vol. 7, appendix, Kielhorn's list of southern inscriptions (Aihole inscription of Ravikirti, Saka 556)"
    },
    {
     "source": "epigraphia-indica",
     "location": "Vol. 23, discussion of the Aihole prasasti of Pulakesin II, Saka 556"
    }
   ],
   "status": "reviewed",
   "texts": [
    "history"
   ]
  },
  {
   "id": "bhoj",
   "name": "Bhoj",
   "aliases": [
    "Bhoja"
   ],
   "category": "king",
   "period": {
    "from": 1000,
    "to": 1055
   },
   "summary": "Paramara king (1000-55) of Malwa, to whom the unfinished temple at Bhojpur is ascribed. His Ujjain plates, issued from Dhara and dated Vikrama 1078 (24 December 1021), name his line as Siyaka, Vakpatiraja, Sindhuraja, Bhoj. The Samarangana Sutradhara is attributed to him.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.192"
    },
    {
     "source": "elements-indian-art",
     "location": "pdf p.54"
    },
    {
     "source": "epigraphia-indica",
     "location": "Vol. 5, appendix, Kielhorn's list of northern inscriptions, no. 57 (Ujjain plates, V.S. 1078)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "history"
   ]
  },
  {
   "id": "someshvar-iii",
   "name": "Someshvar III",
   "aliases": [
    "Someshvaradeva III",
    "Somesvaradeva III"
   ],
   "category": "writer",
   "period": {
    "from": 1100,
    "to": 1199
   },
   "summary": "Author of the Abhilashitartha Chintamani. The source gives only the century, the twelfth.",
   "attestations": [
    {
     "source": "elements-indian-art",
     "location": "pdf p.54"
    }
   ],
   "status": "reviewed",
   "texts": [
    "history"
   ]
  },
  {
   "id": "bhuvandev",
   "name": "Bhuvandev",
   "aliases": [
    "Bhuvanadeva"
   ],
   "category": "writer",
   "period": {
    "from": 1100,
    "to": 1299
   },
   "summary": "Author of the Aparajitaprccha. The source gives the span as the twelfth or thirteenth century.",
   "attestations": [
    {
     "source": "elements-indian-art",
     "location": "pdf p.54"
    }
   ],
   "status": "reviewed",
   "texts": [
    "history"
   ]
  },
  {
   "id": "hemadri",
   "name": "Hemadri",
   "aliases": [
    "Hemādri"
   ],
   "category": "writer",
   "period": {
    "from": 1200,
    "to": 1299
   },
   "summary": "Author of the Chaturvarga Chintamani. The source gives only the century, the thirteenth.",
   "attestations": [
    {
     "source": "elements-indian-art",
     "location": "pdf p.54"
    }
   ],
   "status": "reviewed",
   "texts": [
    "history"
   ]
  },
  {
   "id": "manasara",
   "name": "Manasara",
   "aliases": [
    "Mānasāra"
   ],
   "category": "work",
   "period": {
    "from": 600,
    "to": 699
   },
   "summary": "A text of the shilpa tradition, dated to the seventh century and listed among the prominent texts on temple and image making.",
   "attestations": [
    {
     "source": "elements-indian-art",
     "location": "pdf p.54"
    }
   ],
   "status": "reviewed",
   "texts": [
    "history"
   ]
  },
  {
   "id": "mayamata",
   "name": "Mayamata",
   "aliases": [
    "Mayamata"
   ],
   "category": "work",
   "period": {
    "from": 700,
    "to": 799
   },
   "summary": "A south Indian vastushastra, dated to the eighth century by one source and placed by Hardy no later than the close of the tenth century. Its range of one to twelve storeys matches the Samarangana Sutradhara.",
   "attestations": [
    {
     "source": "elements-indian-art",
     "location": "pdf p.54"
    },
    {
     "source": "hardy-samarangana",
     "location": "pdf p.6"
    }
   ],
   "status": "reviewed",
   "texts": [
    "history"
   ]
  },
  {
   "id": "samarangana-sutradhara",
   "name": "Samarangana Sutradhara",
   "aliases": [
    "Samarāṅgaṇasūtradhāra"
   ],
   "category": "work",
   "period": {
    "from": 1000,
    "to": 1099
   },
   "summary": "The eleventh-century treatise attributed to King Bhoj. Its chapters on Dravida temples are the subject of a study by Hardy.",
   "attestations": [
    {
     "source": "elements-indian-art",
     "location": "pdf p.54"
    },
    {
     "source": "hardy-samarangana",
     "location": "pdf p.6"
    }
   ],
   "status": "reviewed",
   "texts": [
    "history"
   ]
  },
  {
   "id": "abhilashitartha-chintamani",
   "name": "Abhilashitartha Chintamani",
   "aliases": [
    "Abhilaṣitārthacintāmaṇi"
   ],
   "category": "work",
   "period": {
    "from": 1100,
    "to": 1199
   },
   "summary": "A twelfth-century work by Someshvar III, listed among the prominent shilpa texts.",
   "attestations": [
    {
     "source": "elements-indian-art",
     "location": "pdf p.54"
    }
   ],
   "status": "reviewed",
   "texts": [
    "history"
   ]
  },
  {
   "id": "aparajitaprccha",
   "name": "Aparajitaprccha",
   "aliases": [
    "Aparājitapṛcchā"
   ],
   "category": "work",
   "period": {
    "from": 1100,
    "to": 1299
   },
   "summary": "A work by Bhuvandev of the twelfth or thirteenth century, listed among the texts that govern the northern schools of temple building.",
   "attestations": [
    {
     "source": "elements-indian-art",
     "location": "pdf p.54"
    },
    {
     "source": "elements-indian-art",
     "location": "pdf p.118"
    }
   ],
   "status": "reviewed",
   "texts": [
    "history"
   ]
  },
  {
   "id": "chaturvarga-chintamani",
   "name": "Chaturvarga Chintamani",
   "aliases": [
    "Caturvargacintāmaṇi"
   ],
   "category": "work",
   "period": {
    "from": 1200,
    "to": 1299
   },
   "summary": "A thirteenth-century work by Hemadri, listed among the prominent texts.",
   "attestations": [
    {
     "source": "elements-indian-art",
     "location": "pdf p.54"
    }
   ],
   "status": "reviewed",
   "texts": [
    "history"
   ]
  },
  {
   "id": "shantanu",
   "name": "Shantanu",
   "category": "human",
   "summary": "King of the Kurus, son of Prateepa. He marries Ganga, who bears Devavrata (Bhishm), and later marries Satyavati.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.391-392)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 101 (pdf p.418)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "ganga",
   "name": "Ganga",
   "category": "deity",
   "summary": "River goddess, wife of Shantanu and mother of Bhishm. She leaves Shantanu after his son is born.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.391-392)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "bhishm",
   "name": "Bhishm",
   "aliases": [
    "Devavrata",
    "Gangaputra",
    "Bhishma"
   ],
   "category": "human",
   "summary": "Son of Shantanu and Ganga, a partial incarnation of the Vasus, known for his solemn vow. He helps his father marry Satyavati and later leads the Kuru army. Arjun brings him down with arrows, with Shikhandi placed before him, and from that bed he teaches the dharma of kings.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.391-392)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.255)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.33)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.55)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "satyavati",
   "name": "Satyavati",
   "aliases": [
    "Gandhakali",
    "Yojanagandha",
    "Matsyagandhi"
   ],
   "category": "human",
   "summary": "Fisher-born woman who bears the sage Vyas to Parashar, then marries Shantanu and bears Chitrangad and Vichitravirya. She asks Vyas to father heirs for her widowed daughters-in-law.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.255)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.391-392)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 101 (pdf p.418)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 106 (pdf p.437-438)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "parashar",
   "name": "Parashar",
   "aliases": [
    "Parashara"
   ],
   "category": "sage",
   "summary": "Sage who fathers Vyas on Satyavati on a river island.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.255)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "vyas",
   "name": "Vyas",
   "aliases": [
    "Dwaipayana",
    "Krishna Dwaipayana",
    "Veda Vyasa",
    "Vyasa"
   ],
   "category": "sage",
   "summary": "Island-born son of Satyavati and Parashar. He divides the Veda into four, composes the Mahabharat, and fathers Dhritarashtr and Pandu on Vichitravirya's widows and Vidur on a Shudra woman.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.255)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 106 (pdf p.437-438)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "chitrangad",
   "name": "Chitrangad",
   "aliases": [
    "Chitrangada"
   ],
   "category": "human",
   "summary": "Son of Shantanu and Satyavati.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 101 (pdf p.418)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "vichitravirya",
   "name": "Vichitravirya",
   "category": "human",
   "summary": "Younger son of Shantanu and Satyavati. His two widows, Ambika and Ambalika, bear sons by Vyas.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 101 (pdf p.418)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 106 (pdf p.437-438)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "ambika",
   "name": "Ambika",
   "category": "human",
   "summary": "Widow of Vichitravirya, who bears the blind Dhritarashtr by Vyas.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 106 (pdf p.437-438)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "ambalika",
   "name": "Ambalika",
   "category": "human",
   "summary": "Widow of Vichitravirya, who turns pale at the sight of Vyas and bears Pandu, the pale one.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 106 (pdf p.437-438)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 106"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "dhritarashtr",
   "name": "Dhritarashtr",
   "aliases": [
    "Dhritarashtra"
   ],
   "category": "human",
   "summary": "Blind king of the Kurus, son of Vyas and Ambika. He has a hundred sons by Gandhari, led by Duryodhan, and Yuyutsu by a Vaishya woman. After the war he mourns his sons.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 106 (pdf p.437-438)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.55)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "pandu",
   "name": "Pandu",
   "category": "human",
   "summary": "Pale son of Vyas and Ambalika, king of the Kurus. He has five sons through his wives Kunti and Madri, and dies after embracing Madri, under a curse.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 106 (pdf p.437-438)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.391-392)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 106"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "vidur",
   "name": "Vidur",
   "aliases": [
    "Vidura"
   ],
   "category": "human",
   "summary": "Wise counsellor, son of Vyas by a Shudra woman. He is Dharma reborn through the curse of the sage Animandavya, and later consoles Dhritarashtr after the war.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.55)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "dharma",
   "name": "Dharma",
   "aliases": [
    "Yama"
   ],
   "category": "deity",
   "summary": "God of justice and father of Yudhishthir. Born on earth as Vidur through Animandavya's curse.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "gandhari",
   "name": "Gandhari",
   "category": "human",
   "summary": "Daughter of Subal, wife of Dhritarashtr and mother of the Kaurava brothers led by Duryodhan. After the war she grieves for her sons and grandsons.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.35)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.55)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "kunti",
   "name": "Kunti",
   "aliases": [
    "Pritha"
   ],
   "category": "human",
   "summary": "Wife of Pandu. By gods she bears Yudhishthir, Bhim and Arjun, and as a maiden she bears Karn to Surya. She reveals Karn's birth only after the war.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.391-392)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.55)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "madri",
   "name": "Madri",
   "category": "human",
   "summary": "Second wife of Pandu and mother of twin sons, Nakul and Sahdev, born by the Ashwins through Kunti's mantra. She burns herself on Pandu's pyre.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.391-392)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "yudhishthir",
   "name": "Yudhishthir",
   "aliases": [
    "Dharmaraja",
    "Dharmaputra",
    "Yudhishthira"
   ],
   "category": "human",
   "summary": "Eldest Pandava, son of Kunti and Dharma. In the war he kills Shalya. Afterwards he grieves for the kin he has killed and hears Bhishm's teaching.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.53)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.55)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 2"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "arjun",
   "name": "Arjun",
   "aliases": [
    "Arjuna",
    "Partha",
    "Dhananjaya"
   ],
   "category": "human",
   "summary": "Third Pandava, son of Kunti and Indra, and the greatest archer. Krishna is his charioteer and counsellor. In the war he fells Bhishm, kills Jayadrath as he had vowed, and kills Karn.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.33)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.34)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.35)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.53)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 2"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Karna Parva, Section 5"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "nakul",
   "name": "Nakul",
   "aliases": [
    "Nakula"
   ],
   "category": "human",
   "summary": "Twin son of Madri and the Ashwins. In the war he fights Ashwatthama in single combat.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.34)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 2"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "sahdev",
   "name": "Sahdev",
   "aliases": [
    "Sahadev",
    "Sahadeva"
   ],
   "category": "human",
   "summary": "Twin son of Madri and the Ashwins. In the war he kills Shakuni.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.53)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 2"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "ashwins",
   "name": "The Ashwins",
   "aliases": [
    "Ashvins",
    "Aswins"
   ],
   "category": "deity",
   "summary": "Twin gods, fathers of Nakul and Sahdev.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.391-392)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "duryodhan",
   "name": "Duryodhan",
   "aliases": [
    "Duryodhana"
   ],
   "category": "human",
   "summary": "Eldest of Dhritarashtr's hundred sons and the leader of the Kauravas. At the end of the war he hides in a lake, is challenged by the Pandavas, and has his thighs broken by Bhim in a mace duel.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.35)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.53)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "dushasan",
   "name": "Dushasan",
   "aliases": [
    "Duhshasana",
    "Dushasana"
   ],
   "category": "human",
   "summary": "Brother of Duryodhan. Bhim tears open his chest and drinks his blood, keeping a vow.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.35)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.53)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "yuyutsu",
   "name": "Yuyutsu",
   "category": "human",
   "summary": "Son of Dhritarashtr by a Vaishya woman, counted outside the hundred sons of Gandhari.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "karn",
   "name": "Karn",
   "aliases": [
    "Radheya",
    "Karna"
   ],
   "category": "human",
   "summary": "Son of Kunti and the sun-god Surya, born with natural armour and earrings and raised as a charioteer's son. He stands with Duryodhan and is killed by Arjun in the war.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 138 (pdf p.553)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Kundala Harana Parva, Canto 300 (pdf p.1979)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.53)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.55)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Karna Parva, Section 5"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Udyoga Parva, Section 18"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "shakuni",
   "name": "Shakuni",
   "aliases": [
    "Sakuni"
   ],
   "category": "human",
   "summary": "Son of Subal and brother of Gandhari, called the root of the dice game and of the feud. Killed by Sahdev.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.35)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "subal",
   "name": "Subal",
   "aliases": [
    "Subala",
    "Suvala"
   ],
   "category": "human",
   "summary": "Father of Shakuni and Gandhari.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "draupadi",
   "name": "Draupadi",
   "aliases": [
    "Krishnaa",
    "Panchali"
   ],
   "category": "human",
   "summary": "Born from a sacrificial fire as a daughter of Drupad, and wife of all five Pandavas. Her humiliation helps bring on the war. Each Pandava has a son by her, and these sons are killed in their sleep by Ashwatthama.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.46-47)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.54)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 2"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "drupad",
   "name": "Drupad",
   "aliases": [
    "Drupada"
   ],
   "category": "human",
   "summary": "King of Panchala and father of Draupadi, Dhrishtadyumn and Shikhandi. He is killed in the war.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.53)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "dhrishtadyumn",
   "name": "Dhrishtadyumn",
   "aliases": [
    "Dhrishtadyumna"
   ],
   "category": "human",
   "summary": "Born from a sacrificial fire to be the death of Dron, and brother of Draupadi. He kills Dron in the war and is himself killed in his sleep by Ashwatthama.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.34)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.54)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "shikhandi",
   "name": "Shikhandi",
   "aliases": [
    "Shikhandin",
    "Sikhandin"
   ],
   "category": "human",
   "summary": "Child of Drupad born a girl and changed into a boy with help from the Yaksha Sthuna. Arjun shoots Bhishm with Shikhandi placed in front of him.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.33)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "krishna",
   "name": "Krishna",
   "aliases": [
    "Vasudeva",
    "Narayana"
   ],
   "category": "avatar",
   "summary": "Vishnu born to Devaki and Vasudev in the Vrishni line. Arjun's charioteer and counsellor; he tries to prevent the war, shows his universal form, and reveals the whole universe in his body to Arjun.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.33)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Senodyoga Parva, Canto 8 (pdf p.2227)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "vasudev",
   "name": "Vasudev",
   "aliases": [
    "Vasudeva"
   ],
   "category": "human",
   "summary": "Father of Krishna.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "devaki",
   "name": "Devaki",
   "category": "human",
   "summary": "Mother of Krishna.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "balram",
   "name": "Balram",
   "aliases": [
    "Balarama"
   ],
   "category": "deity",
   "summary": "Krishna's elder brother. He arrives at the mace duel between Duryodhan and Bhim.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Senodyoga Parva, Canto 1 (pdf p.2211)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.53)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "subhadra",
   "name": "Subhadra",
   "category": "human",
   "summary": "Krishna's sister and mother of Abhimanyu by Arjun.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "abhimanyu",
   "name": "Abhimanyu",
   "category": "human",
   "summary": "Son of Arjun and Subhadra. He breaks alone into the Kaurava chakravyuha and is surrounded and killed by the Kaurava maharathas.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.34)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Abhimanyu-Vadha Parva, Canto 32 (pdf p.3385)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "uttara",
   "name": "Uttara",
   "aliases": [
    "Uttaraa"
   ],
   "category": "human",
   "summary": "Virata's daughter, offered by him to Arjun and married to Abhimanyu. After the war Ashwatthama strikes the child in her womb with a weapon.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.35)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.51)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.393)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "dron",
   "name": "Dron",
   "aliases": [
    "Dronacharya",
    "Drona"
   ],
   "category": "human",
   "summary": "Born from Bharadwaja's seed in a pot, teacher of the Kuru princes and husband of Kripi. He commands the Kauravas and is killed by Dhrishtadyumn.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.34)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.54)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "krip",
   "name": "Krip",
   "aliases": [
    "Kripa"
   ],
   "category": "human",
   "summary": "Twin brother of Kripi, born from the seed of the sage Gautam. He survives the war with Ashwatthama and Kritavarma.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.54)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "kripi",
   "name": "Kripi",
   "category": "human",
   "summary": "Twin sister of Krip, wife of Dron and mother of Ashwatthama.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "ashwatthama",
   "name": "Ashwatthama",
   "aliases": [
    "Aswatthama"
   ],
   "category": "human",
   "summary": "Son of Dron and Kripi. After his father's death he looses the Narayanastra, and in revenge he kills the Panchalas and Draupadi's sons while they sleep. Vyas and Krishna curse him.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.35)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.54)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "hidimbi",
   "name": "Hidimbi",
   "aliases": [
    "Hidimva"
   ],
   "category": "rakshasa",
   "summary": "Rakshasi of the forest who bears Ghatotkach to Bhim. Bhim kills her brother Hidimba.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.46-47)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 61"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "ghatotkach",
   "name": "Ghatotkach",
   "aliases": [
    "Ghatotkacha"
   ],
   "category": "rakshasa",
   "summary": "Rakshasa prince, son of Bhim and Hidimbi. Karn is made to use on him the divine Sakti that was meant for Arjun.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.34)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 61"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "jayadrath",
   "name": "Jayadrath",
   "aliases": [
    "Saindhava",
    "Jayadratha"
   ],
   "category": "human",
   "summary": "King of Sindhu who abducts Draupadi from the Pandavas' hermitage. After Abhimanyu's death Arjun vows to kill him and does.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.50)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.34)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "sanjay",
   "name": "Sanjay",
   "aliases": [
    "Sanjaya"
   ],
   "category": "human",
   "summary": "The bard who tells Dhritarashtr of the war as it happens.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.33)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "shalya",
   "name": "Shalya",
   "aliases": [
    "Salya"
   ],
   "category": "human",
   "summary": "King of Madra who becomes Karn's charioteer and later commander of the Kauravas. Yudhishthir kills him.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Senodyoga Parva, Canto 8 (pdf p.2227)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.53)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Udyoga Parva, Section 18"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "amba",
   "name": "Amba",
   "aliases": [
    "Ambā"
   ],
   "category": "human",
   "summary": "Eldest princess of Kasi. Bhishm carries off her and her sisters as brides for Vichitravirya, but she says she has already given her heart to the Salva king. In the Mahabharat she is reborn in Drupad's house as Shikhandi.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ambopakhyana Parva, Canto 175 (pdf p.2694)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ambopakhyana Parva, Canto 195 (pdf p.2743)"
    }
   ],
   "texts": [
    "mahabharat"
   ],
   "status": "reviewed"
  },
  {
   "id": "eklavya",
   "name": "Eklavya",
   "aliases": [
    "Ekalavya"
   ],
   "category": "tribal",
   "summary": "A Nishada prince's son who comes to Dron declaring himself his disciple. Dron asks him for his thumb as his teaching fee.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 134 (pdf p.538)"
    }
   ],
   "texts": [
    "mahabharat"
   ],
   "status": "reviewed"
  },
  {
   "id": "kichak",
   "name": "Kichak",
   "aliases": [
    "Kichaka"
   ],
   "category": "human",
   "summary": "Commander of King Virat's army. He outrages Draupadi in the court and Bhim kills him in secret at night.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Kichaka-Vadha Parva, Canto 16 (pdf p.2060)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Kichaka-Vadha Parva, Canto 22 (pdf p.2076)"
    }
   ],
   "texts": [
    "mahabharat"
   ],
   "status": "reviewed"
  },
  {
   "id": "hidimb",
   "name": "Hidimb",
   "aliases": [
    "Hidimba"
   ],
   "category": "rakshasa",
   "summary": "Rakshasa of the forest, brother of Hidimbi, killed by Bhim.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.46)"
    }
   ],
   "texts": [
    "mahabharat"
   ],
   "status": "reviewed"
  },
  {
   "id": "baka",
   "name": "Baka",
   "aliases": [
    "Bakasura"
   ],
   "category": "rakshasa",
   "summary": "A man-eating rakshasa of Ekachakra whom Bhim kills while the Pandavas live there.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.393)"
    }
   ],
   "texts": [
    "mahabharat"
   ],
   "status": "reviewed"
  },
  {
   "id": "varaha",
   "name": "Varaha",
   "aliases": [
    "Varāha",
    "boar"
   ],
   "category": "avatar",
   "summary": "The boar form of Vishnu. In the Mahabharat's telling he takes it to raise the submerged Earth from the flood and set her back in place on his tusk.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1889)"
    }
   ],
   "texts": [
    "mahabharat"
   ],
   "status": "reviewed"
  },
  {
   "id": "narasimha",
   "name": "Narasimha",
   "aliases": [
    "Narasiṃha",
    "man-lion"
   ],
   "category": "avatar",
   "summary": "The man-lion form of Vishnu, who tears the Daitya king Hiranyakashipu apart with his claws.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1889)"
    }
   ],
   "texts": [
    "mahabharat"
   ],
   "status": "reviewed"
  },
  {
   "id": "hiranyakashipu",
   "name": "Hiranyakashipu",
   "aliases": [
    "Hiraṇyakaśipu"
   ],
   "category": "asura",
   "summary": "King of the Daityas and enemy of the gods. He rushes at the man-lion with his trident and is torn apart.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1889)"
    }
   ],
   "texts": [
    "mahabharat"
   ],
   "status": "reviewed"
  },
  {
   "id": "vamana",
   "name": "Vamana",
   "aliases": [
    "Vāmana",
    "dwarf"
   ],
   "category": "avatar",
   "summary": "The dwarf form of Vishnu, born from Aditi as the son of Kashyap. He asks the Danava king Bali for as much land as three paces cover, then grows to cover the Earth and gives it to Indra.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1889)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1890)"
    }
   ],
   "texts": [
    "mahabharat"
   ],
   "status": "reviewed"
  },
  {
   "id": "bali",
   "name": "Bali",
   "aliases": [
    "Bali"
   ],
   "category": "asura",
   "summary": "King of the Danavas, who holds a sacrifice and gladly grants the dwarf Vamana's request for three paces of land.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1890)"
    }
   ],
   "texts": [
    "mahabharat"
   ],
   "status": "reviewed"
  },
  {
   "id": "kashyap",
   "name": "Kashyap",
   "aliases": [
    "Kaśyapa",
    "Kasyapa"
   ],
   "category": "sage",
   "summary": "Sage, father of Vamana by Aditi.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1889)"
    }
   ],
   "texts": [
    "mahabharat"
   ],
   "status": "reviewed"
  },
  {
   "id": "aditi",
   "name": "Aditi",
   "aliases": [
    "Aditi"
   ],
   "category": "deity",
   "summary": "Mother of the gods. Vishnu is born from her womb as the dwarf Vamana.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1889)"
    }
   ],
   "texts": [
    "mahabharat"
   ],
   "status": "reviewed"
  },
  {
   "id": "brihaspati",
   "name": "Brihaspati",
   "aliases": [
    "Bṛhaspati"
   ],
   "category": "deity",
   "summary": "Teacher of the gods, who helps the dwarf Vamana enter Bali's sacrificial hall.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1890)"
    }
   ],
   "texts": [
    "mahabharat"
   ],
   "status": "reviewed"
  },
  {
   "id": "savitri",
   "name": "Savitri",
   "aliases": [
    "Sāvitrī"
   ],
   "category": "human",
   "summary": "Daughter of King Aswapati of Madra. She follows Yama when he takes her husband Satyavan, and her devotion wins Satyavan's life back along with other boons.",
   "attestations": [
    {
     "source": "mahabharata-ganguli",
     "location": "Vana Parva, Section 293"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Vana Parva, Section 295"
    },
    {
     "source": "mahabharata-menon",
     "location": "Pativrata Mahatmya Parva, Canto 291 (pdf p.1950)"
    }
   ],
   "texts": [
    "mahabharat"
   ],
   "status": "reviewed"
  },
  {
   "id": "satyavan",
   "name": "Satyavan",
   "aliases": [
    "Satyavān"
   ],
   "category": "human",
   "summary": "Son of a royal sage and husband of Savitri. His allotted days run out, and Yama takes his life, but Savitri wins it back.",
   "attestations": [
    {
     "source": "mahabharata-ganguli",
     "location": "Vana Parva, Section 293"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Vana Parva, Section 295"
    }
   ],
   "texts": [
    "mahabharat"
   ],
   "status": "reviewed"
  },
  {
   "id": "aswapati",
   "name": "Aswapati",
   "aliases": [
    "Aśvapati",
    "Ashvapati"
   ],
   "category": "human",
   "summary": "King of Madra, devoted to dharma and long without children, who recited mantras to Savitri Devi. His daughter is named Savitri.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Pativrata Mahatmya Parva, Canto 291 (pdf p.1950)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Vana Parva, Section 293"
    }
   ],
   "texts": [
    "mahabharat"
   ],
   "status": "reviewed"
  },
  {
   "id": "dashrath",
   "name": "Dashrath",
   "aliases": [
    "Dasaratha",
    "Dasharatha"
   ],
   "category": "human",
   "summary": "King of Ayodhya in the Ikshvaku line, son of Aja, and father of Ram, Lakshman, Bharat and Shatrughn. Held to an old promise to Kaikeyi, he lets Ram be exiled and dies after Ram leaves.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 275 (pdf p.1902)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 289 (pdf p.1944)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "kaushalya",
   "name": "Kaushalya",
   "aliases": [
    "Kausalya"
   ],
   "category": "human",
   "summary": "Queen of Dashrath and mother of Ram.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "kaikeyi",
   "name": "Kaikeyi",
   "category": "human",
   "summary": "Queen of Dashrath and mother of Bharat. Prompted by her maid Manthara, she holds Dashrath to an old promise and demands Bharat's coronation and Ram's fourteen-year exile.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 275 (pdf p.1902)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Ayodhya Kanda, Section IX (Dutt)"
    }
   ],
   "variants": [
    {
     "source": "mahabharata-menon",
     "note": "Told here as one old promise with two demands. Valmiki tells of two boons that Dashrath granted her long before (Ayodhya IX)."
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "sumitra",
   "name": "Sumitra",
   "category": "human",
   "summary": "Queen of Dashrath and mother of the twins Lakshman and Shatrughn.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "manthara",
   "name": "Manthara",
   "category": "human",
   "summary": "Kaikeyi's hunchbacked maid, who turns the queen against Ram's coronation.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 274 (pdf p.1899)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 275 (pdf p.1902)"
    }
   ],
   "variants": [
    {
     "source": "mahabharata-menon",
     "note": "Brahma sends the Gandharvi Dundubhi to earth, where she is born as the hunchbacked Manthara to stir up the quarrel that brings about Ravan's fall."
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "ram",
   "name": "Ram",
   "aliases": [
    "Ramachandra",
    "Raghava",
    "Dasharathi",
    "Kakutstha",
    "Raghunatha",
    "Rama"
   ],
   "category": "avatar",
   "summary": "Eldest son of Dashrath and hero of the Ramayan. Goes into forest exile, loses Sita to Ravan, and kills Ravan with the help of the vanara army. Regarded as an avatar of Vishnu.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 274 (pdf p.1899)"
    },
    {
     "source": "rao-iconography",
     "location": "Dasavatara chapter (pdf p.371-372)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "lakshman",
   "name": "Lakshman",
   "aliases": [
    "Saumitri",
    "Lakshmana"
   ],
   "category": "human",
   "summary": "Ram's devoted younger brother and companion in exile, twin of Shatrughn. Kills Indrajit. Traditionally regarded as an incarnation of Shesh.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 287 (pdf p.1939)"
    },
    {
     "source": "temple-rituals-murty",
     "location": "Tirunakshatra Utsavas (pdf p.21)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "bharat",
   "name": "Bharat",
   "aliases": [
    "Bharata"
   ],
   "category": "human",
   "summary": "Son of Kaikeyi. Condemns his mother's plan, follows Ram to Chitrakuta, and when Ram will not return, rules from Nandigrama with Ram's sandals before him until Ram comes back.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1903)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 289 (pdf p.1946)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "shatrughn",
   "name": "Shatrughn",
   "aliases": [
    "Shatrughna"
   ],
   "category": "human",
   "summary": "Twin brother of Lakshman, who goes with Bharat to Chitrakuta and stays with him.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1903)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "janak",
   "name": "Janak",
   "aliases": [
    "Seeradhwaja",
    "Janaka"
   ],
   "category": "human",
   "summary": "King of Mithila in Videha and father of Sita, whom he found while ploughing and raised as his daughter. He offers her hand to whoever can pass the test of the great bow of the god of gods.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XIII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section LXVI (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section LXVII (Dutt)"
    }
   ],
   "variants": [
    {
     "source": "mahabharata-menon",
     "note": "Sita is said to have been created by Tvashta to be Ram's wife."
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "sita",
   "name": "Sita",
   "aliases": [
    "Janaki",
    "Vaidehi",
    "Maithili",
    "Bhumija"
   ],
   "category": "avatar",
   "summary": "Wife of Ram and daughter of Janak, who found her while ploughing. Abducted by Ravan and held in Lanka, she is rescued after his death and proves her purity. In the Uttara Kanda she is later banished, bears twin sons in Valmiki's care, and returns into the earth. In the gods' praise of Ram after the war she is named Lakshmi.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 276 (pdf p.1907)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 289 (pdf p.1944)"
    },
    {
     "source": "rao-iconography",
     "location": "Dasavatara chapter (pdf p.373)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section LXVI (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Yuddha Kanda, Section CXVIII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Yuddha Kanda, Section CXIX (Dutt)"
    }
   ],
   "variants": [
    {
     "source": "mahabharata-menon",
     "note": "Created by Tvashta to be Ram's wife."
    },
    {
     "source": "mahabharata-menon",
     "note": "After the war Ram harshly doubts her, and the gods Vayu, Agni, Varuna and Brahma vouch for her purity."
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "urmila",
   "name": "Urmila",
   "category": "human",
   "summary": "Daughter of Janak, younger sister of Sita, and wife of Lakshman.",
   "attestations": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section LXXI (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section LXXII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Ayodhya Kanda, Section CXVIII (Dutt)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "lav",
   "name": "Lav",
   "aliases": [
    "Lava"
   ],
   "category": "human",
   "summary": "One of the twin sons of Ram and Sita, born under Valmiki's care and raised and educated by him.",
   "attestations": [
    {
     "source": "rao-iconography",
     "location": "Dasavatara chapter (pdf p.373)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "kush",
   "name": "Kush",
   "aliases": [
    "Kusha"
   ],
   "category": "human",
   "summary": "The other twin son of Ram and Sita, born under Valmiki's care and raised and educated by him.",
   "attestations": [
    {
     "source": "rao-iconography",
     "location": "Dasavatara chapter (pdf p.373)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "vashishth",
   "name": "Vashishth",
   "aliases": [
    "Vasishtha",
    "Vashishtha"
   ],
   "category": "sage",
   "summary": "Royal preceptor (kulaguru) of the Ikshvaku house, who helps crown Ram.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 275 (pdf p.1901)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 289 (pdf p.1946)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "vishwamitr",
   "name": "Vishwamitr",
   "aliases": [
    "Visvamitra",
    "Vishvamitra"
   ],
   "category": "sage",
   "summary": "Sage who takes the young Ram and Lakshman to protect his sacrifice from rakshasas, teaches them divine weapons, and takes them to Mithila.",
   "attestations": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XXVII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XXVIII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section L (Dutt)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "rishyashring",
   "name": "Rishyashring",
   "aliases": [
    "Rishyashringa",
    "Rhishyasringa",
    "Rishyasringa"
   ],
   "category": "sage",
   "summary": "Young sage, son of Vibhandaka, brought to Dashrath's court as the husband of Santa. With Vasishtha he officiates at the sacrifice that brings Dashrath his sons.",
   "attestations": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section IX (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section X (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XIII (Dutt)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "gautam",
   "name": "Gautam",
   "aliases": [
    "Gautama"
   ],
   "category": "sage",
   "summary": "Sage, husband of Ahalya, who curses her and Indra after Indra's deception.",
   "attestations": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XLVIII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XLIX (Dutt)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "ahalya",
   "name": "Ahalya",
   "category": "human",
   "summary": "Wife of Gautam, cursed after Indra's deception and delivered from the curse when Ram and Lakshman enter the hermitage.",
   "attestations": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XLVIII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XLIX (Dutt)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "parshuram",
   "name": "Parshuram",
   "aliases": [
    "Parashurama"
   ],
   "category": "avatar",
   "summary": "Warrior-sage of Bhrigu's line and an avatar of Vishnu, who confronts Ram after the bow is broken and withdraws to Mount Mahendra.",
   "attestations": [
    {
     "source": "rao-iconography",
     "location": "Dasavatara chapter (pdf p.371)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section LXXIV (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section LXXVI (Dutt)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "guh",
   "name": "Guh",
   "aliases": [
    "Guha"
   ],
   "category": "tribal",
   "summary": "Nishada king of Sringaverapura and a dear friend of Ram, who welcomes him on the bank of the Ganga and prepares a resting place for him.",
   "attestations": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section I (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Ayodhya Kanda, Section L (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Ayodhya Kanda, Section LI (Dutt)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "vishnu",
   "name": "Vishnu",
   "aliases": [
    "Narayana",
    "Hari"
   ],
   "category": "deity",
   "summary": "Preserver god. Brahma says Vishnu will bring about Ravan's death, and he is born as Ram.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 274 (pdf p.1899)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1889)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan",
    "mahabharat"
   ]
  },
  {
   "id": "lakshmi",
   "name": "Lakshmi",
   "aliases": [
    "Shri"
   ],
   "category": "deity",
   "summary": "Goddess of fortune. In the gods' praise of Ram after the war, Sita is named Lakshmi and Ram Vishnu.",
   "attestations": [
    {
     "source": "valmiki-dutt",
     "location": "Yuddha Kanda, Section CXIX (Dutt)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "shesh",
   "name": "Shesh",
   "aliases": [
    "Adishesha",
    "Ananta",
    "Shesha"
   ],
   "category": "deity",
   "summary": "Serpent on which Vishnu rests between ages. Lakshman is regarded as his incarnation.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1888)"
    },
    {
     "source": "temple-rituals-murty",
     "location": "Tirunakshatra Utsavas (pdf p.21)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "brahma",
   "name": "Brahma",
   "category": "deity",
   "summary": "Creator god who grants Ravan his boons, creates Jambavan from his yawn, and vouches for Sita's purity after the war.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1897)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 289 (pdf p.1944)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XVII (Dutt)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "indra",
   "name": "Indra",
   "category": "deity",
   "summary": "King of the gods. Father of Vali; his deception of Ahalya leads to her curse.",
   "attestations": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XVII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XLVIII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XLIX (Dutt)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan",
    "mahabharat"
   ]
  },
  {
   "id": "surya",
   "name": "Surya",
   "category": "deity",
   "summary": "The sun-god and father of Sugriv.",
   "attestations": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XVII (Dutt)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan",
    "mahabharat"
   ]
  },
  {
   "id": "vayu",
   "name": "Vayu",
   "aliases": [
    "Pavana"
   ],
   "category": "deity",
   "summary": "The wind-god. Father of Hanuman, and of Bhim as well. After the war he speaks from the sky to vouch for Sita.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 280 (pdf p.1922)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 289 (pdf p.1944)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Tirtha-yatra Parva, Cantos 146-147 (pdf p.1517)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan",
    "mahabharat"
   ]
  },
  {
   "id": "bhim",
   "name": "Bhim",
   "aliases": [
    "Bhima",
    "Bhimasena"
   ],
   "category": "human",
   "summary": "Second son of Kunti and Vayu among the Pandavas. In the forest he meets an old monkey blocking his path, who proves to be his elder half-brother Hanuman. By Hidimbi he is father of Ghatotkach. In the war he tears open Dushasan's chest and breaks Duryodhan's thighs with his mace.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Tirtha-yatra Parva, Cantos 145-148 (pdf p.1513-1522)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.53)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 2"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 61"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ],
   "texts": [
    "mahabharat",
    "ramayan"
   ],
   "status": "reviewed"
  },
  {
   "id": "ayodhya",
   "name": "Ayodhya",
   "category": "place",
   "summary": "Capital city of the Ikshvaku kings of Kosala, where Ram is crowned king.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 289 (pdf p.1946)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "mithila",
   "name": "Mithila",
   "category": "place",
   "summary": "Capital of Janak's kingdom of Videha and home of Sita.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 277 (pdf p.1908)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XIII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XLVIII (Dutt)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "lanka",
   "name": "Lanka",
   "category": "place",
   "summary": "Island city of Ravan across the ocean, built by Vishvakarma. It first belonged to Kuber.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1895)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 274 (pdf p.1898)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 277 (pdf p.1909)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "kishkindha",
   "name": "Kishkindha",
   "category": "place",
   "summary": "Vanara kingdom ruled first by Vali and then Sugriv.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1913)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1914)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "ravan",
   "name": "Ravan",
   "aliases": [
    "Dashagriva",
    "Dashanana",
    "Lankesha",
    "Ravana"
   ],
   "category": "rakshasa",
   "summary": "Ten-headed king of Lanka. Wins a boon from Brahma that no god, demon or beast can kill him, only a man. Seizes Lanka and the Pushpaka chariot from his half-brother Kuber, abducts Sita, and is killed by Ram.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1897)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 274 (pdf p.1898)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 276 (pdf p.1907)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 288 (pdf p.1942)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Uttara Kanda, Section IX (Dutt)"
    }
   ],
   "variants": [
    {
     "source": "mahabharata-menon",
     "note": "Son of the sage Visrava and the rakshasi Pushpotkata. Valmiki names his mother as Kaikasi, daughter of Sumali (Uttara IX)."
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "kumbhkaran",
   "name": "Kumbhkaran",
   "aliases": [
    "Kumbhakarna"
   ],
   "category": "rakshasa",
   "summary": "Giant brother of Ravan who asks Brahma for long sleep. Woken to fight, he is killed.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1897)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 283 (pdf p.1933)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 285 (pdf p.1935)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Yuddha Kanda, Section LXVII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Yuddha Kanda, Section LXVIII (Dutt)"
    }
   ],
   "variants": [
    {
     "source": "mahabharata-menon",
     "note": "Killed by Lakshman with a Brahmastra. In Valmiki Ram kills him (Yuddha LXVII-LXVIII)."
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "vibhishan",
   "name": "Vibhishan",
   "aliases": [
    "Bibhishana",
    "Vibhishana"
   ],
   "category": "rakshasa",
   "summary": "Righteous brother of Ravan who asks Brahma only to stay on the path of dharma. He follows Kuber, joins Ram before the crossing to Lanka, is installed king of the rakshasas, and is given Lanka after the war.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1897)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 274 (pdf p.1898)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 281 (pdf p.1925)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 289 (pdf p.1943)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "shurpanakha",
   "name": "Shurpanakha",
   "aliases": [
    "Surpanakha"
   ],
   "category": "rakshasa",
   "summary": "Sister of Ravan, mutilated by Lakshman. She flies to Ravan, whose anger sets the abduction of Sita in motion.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1896)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1903)"
    }
   ],
   "variants": [
    {
     "source": "mahabharata-menon",
     "note": "Daughter of Raka and twin of Khar."
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "kaikasi",
   "name": "Kaikasi",
   "category": "rakshasa",
   "summary": "Rakshasi daughter of Sumali, wife of the sage Visrava, and mother of Ravan, Kumbhkaran, Surpanakha and Vibhishan.",
   "attestations": [
    {
     "source": "valmiki-dutt",
     "location": "Uttara Kanda, Section V (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Uttara Kanda, Section IX (Dutt)"
    }
   ],
   "variants": [
    {
     "source": "mahabharata-menon",
     "note": "Not mentioned in the Mahabharata version, where the mothers are Pushpotkata (Ravan, Kumbhkaran), Malini (Vibhishan) and Raka (Khar, Shurpanakha)."
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "vishrava",
   "name": "Vishrava",
   "aliases": [
    "Visrava"
   ],
   "category": "sage",
   "summary": "Sage, father of Ravan, Kumbhkaran, Vibhishan and Shurpanakha by Kaikasi, and of Kuber.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1896)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 279 (pdf p.1918)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Uttara Kanda, Section IX (Dutt)"
    }
   ],
   "variants": [
    {
     "source": "mahabharata-menon",
     "note": "A second form of Pulastya, created in anger to punish his son Vaisravana (Kuber). Father of Ravan and his siblings."
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "kuber",
   "name": "Kuber",
   "aliases": [
    "Vaishravana",
    "Kubera"
   ],
   "category": "deity",
   "summary": "God of wealth and ruler of the Yakshas. Brahma gives him Lanka and the Pushpaka chariot. Ravan, his half-brother, takes both, and Kuber curses him and withdraws to Gandhamadana.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1895)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 274 (pdf p.1898)"
    }
   ],
   "variants": [
    {
     "source": "mahabharata-menon",
     "note": "Here Kuber (Vaisravana) is a son of Pulastya, and Ravan his half-brother through Pulastya's duplicate Visrava."
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "mandodari",
   "name": "Mandodari",
   "category": "rakshasa",
   "summary": "Chief queen of Ravan and mother of Indrajit (Meghanada).",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 279 (pdf p.1918)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Uttara Kanda, Section XII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Yuddha Kanda, Section LXL (Dutt)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "indrajit",
   "name": "Indrajit",
   "aliases": [
    "Meghanada",
    "Meghnad"
   ],
   "category": "rakshasa",
   "summary": "Son of Ravan, a master of illusion and weapons who had defeated Indra. He wounds and binds Ram and Lakshman with arrows before Lakshman kills him.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 286 (pdf p.1936)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 287 (pdf p.1938)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 287 (pdf p.1939)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "tadka",
   "name": "Tadka",
   "aliases": [
    "Tadaka",
    "Tataka"
   ],
   "category": "rakshasa",
   "summary": "Yakshini of great strength, wife of Sunda and mother of Marich, who terrorises the forest. Ram kills her at Vishwamitr's request.",
   "attestations": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XXIV (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XXV (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XXVI (Dutt)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "marich",
   "name": "Marich",
   "aliases": [
    "Maricha",
    "Marica"
   ],
   "category": "rakshasa",
   "summary": "Rakshasa, son of Taraka and Sunda, and a friend of Ravan who had turned hermit out of fear of Ram. Forced by Ravan, he takes the shape of a golden deer to lure Ram from Sita, and is killed by Ram.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 276 (pdf p.1905)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 276 (pdf p.1906)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XXV (Dutt)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "kabandh",
   "name": "Kabandh",
   "aliases": [
    "Kabandha"
   ],
   "category": "rakshasa",
   "summary": "Headless, long-armed rakshasa (Kavandha in Dutt) whom Ram and Lakshman cut down. Freed from a curse, he points them to Sugriv.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 277 (pdf p.1910)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Aranya Kanda, Section LXIX (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Aranya Kanda, Section LXX (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Kishkindha Kanda, Section IV (Dutt)"
    }
   ],
   "variants": [
    {
     "source": "mahabharata-menon",
     "note": "Here the being is a Gandharva named Viswavasu, cursed by a Brahmana to become a rakshasa."
    },
    {
     "source": "valmiki-dutt",
     "note": "Dutt identifies him as Danu, a son of Diti who took rakshasa form by a curse (Kishkindha IV)."
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "pushpotkata",
   "name": "Pushpotkata",
   "category": "rakshasa",
   "summary": "Rakshasi sent by Kuber to wait on the sage Visrava. In the Mahabharata version she is the mother of Ravan and Kumbhkaran.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1896)"
    }
   ],
   "variants": [
    {
     "source": "mahabharata-menon",
     "note": "In Valmiki Kaikasi is the mother, and Raka and Pushpotkata are named as her sisters, children of Sumali (Uttara V)."
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "malini",
   "name": "Malini",
   "category": "rakshasa",
   "summary": "Rakshasi sent by Kuber to wait on the sage Visrava. In the Mahabharata version she is the mother of Vibhishan.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1896)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "raka",
   "name": "Raka",
   "category": "rakshasa",
   "summary": "Rakshasi sent by Kuber to wait on the sage Visrava. In the Mahabharata version she is the mother of the twins Khar and Shurpanakha.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1896)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "khar",
   "name": "Khar",
   "aliases": [
    "Khara"
   ],
   "category": "rakshasa",
   "summary": "Rakshasa archer, twin of Shurpanakha, who hates Brahmanas and lives at Janasthana. Ram kills him and his brother Dushana with their army of fourteen thousand rakshasas.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1896)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1903)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "trijata",
   "name": "Trijata",
   "category": "rakshasa",
   "summary": "Kind-hearted rakshasi among Sita's guards. She consoles Sita by telling a dream that foretells Ravan's fall and Vibhishan's rise.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1915-1916)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "avindhya",
   "name": "Avindhya",
   "category": "rakshasa",
   "summary": "Old, wise rakshasa minister of Ravan who wishes Ram well. He sends Sita word of hope, stops Ravan from killing her after Indrajit's death, and brings her out of Lanka after the war.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1915)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 287 (pdf p.1939-1940)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 289 (pdf p.1943)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "nalkuber",
   "name": "Nalkuber",
   "aliases": [
    "Nalakubara"
   ],
   "category": "deity",
   "summary": "Son of Kuber. His curse protects Sita: if Ravan forces an unwilling woman, his heads will shatter. Ravan had earlier ravished Rambha, whom Brahma calls his daughter-in-law.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1895)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1915)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 289 (pdf p.1945)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "hanuman",
   "name": "Hanuman",
   "aliases": [
    "Maruti",
    "Anjaneya",
    "Pavanputra",
    "Bajrangbali"
   ],
   "category": "vanara",
   "summary": "Greatest of Ram's vanara allies. Son of the wind-god Vayu by the wife of Kesari, he serves Sugriv, leaps across the sea to Lanka, finds Sita and burns the city. Elder half-brother of Bhim.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1912)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 280 (pdf p.1922)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Tirtha-yatra Parva, Cantos 146-147 (pdf p.1517)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Kishkindha Kanda, Section II (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Kishkindha Kanda, Section IV (Dutt)"
    }
   ],
   "variants": [
    {
     "source": "mahabharata-menon",
     "note": "The healing herb Visalya is applied by Sugriv in this version. In Valmiki Hanuman fetches the healing herbs from the mountain (Yuddha LXXIV)."
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan",
    "mahabharat"
   ]
  },
  {
   "id": "anjana",
   "name": "Anjana",
   "category": "vanara",
   "summary": "Wife of the vanara Kesari and mother of Hanuman. An apsara (Punjikasthala) cursed to be born among the monkeys.",
   "attestations": [
    {
     "source": "valmiki-dutt",
     "location": "Kishkindha Kanda, Section LXVI (Dutt)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "kesari",
   "name": "Kesari",
   "category": "vanara",
   "summary": "Husband of Hanuman's mother. In Hanuman's own words he was begotten by Vayu upon Kesari's wife.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Tirtha-yatra Parva, Cantos 146-147 (pdf p.1517)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "sugriv",
   "name": "Sugriv",
   "aliases": [
    "Sugriv"
   ],
   "category": "vanara",
   "summary": "Exiled vanara prince who befriends Ram. After Ram kills Vali he becomes king of Kishkindha, takes Tara, and sends search parties for Sita.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1912)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1914)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 280 (pdf p.1920)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XVII (Dutt)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "vali",
   "name": "Vali",
   "aliases": [
    "Vaali",
    "Bali"
   ],
   "category": "vanara",
   "summary": "Powerful king of Kishkindha and brother of Sugriv, whom he drove away. Ram shoots him with an arrow during his duel with Sugriv.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1913)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1914)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XVII (Dutt)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "tara",
   "name": "Tara",
   "category": "vanara",
   "summary": "Wife of Vali, noted for her wisdom. After his death she becomes the wife of Sugriv.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1913)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1914)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "angad",
   "name": "Angad",
   "aliases": [
    "Angad"
   ],
   "category": "vanara",
   "summary": "Son of Vali. Returns with Hanuman from the southern search, serves as Ram's envoy to Ravan, fights Indrajit, and is later made Yuvaraja of Kishkindha.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 280 (pdf p.1920)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 282 (pdf p.1928)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 289 (pdf p.1946)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "jambavan",
   "name": "Jambavan",
   "aliases": [
    "Jambavat"
   ],
   "category": "vanara",
   "summary": "King of the bears, born from Brahma's yawn, and a minister of Sugriv who joins Ram's army against Lanka.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1913)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 281 (pdf p.1923)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XVII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Kishkindha Kanda, Section XLI (Dutt)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "nal",
   "name": "Nal",
   "aliases": [
    "Nal"
   ],
   "category": "vanara",
   "summary": "Vanara engineer, son of Tvashta (Tashtri), the architect of the gods. Ram has him build the bridge to Lanka, known as Nalasetu.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 281 (pdf p.1925)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "jatayu",
   "name": "Jatayu",
   "category": "bird",
   "summary": "Vulture king, friend of Dashrath and brother of Sampati. He fights Ravan as Sita is carried off, has his wings cut off, and dies after telling Ram which way Ravan went. Ram performs his funeral.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 277 (pdf p.1908)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 277 (pdf p.1909)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Aranya Kanda, Section XIV (Dutt)"
    }
   ],
   "variants": [
    {
     "source": "mahabharata-menon",
     "note": "His father is named Arjuna in this translation, probably a spelling of Aruna. Valmiki says Jatayu and Sampati spring from Aruna, and calls Jatayu a son of Syeni (Aranya XIV)."
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "sampati",
   "name": "Sampati",
   "category": "bird",
   "summary": "Elder brother of Jatayu, whose wings were burnt when the two raced toward the sun. He tells the vanara search party that Sita is in Lanka.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 280 (pdf p.1921)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 280 (pdf p.1922)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "shabari",
   "name": "Shabari",
   "aliases": [
    "Sabari",
    "Savari"
   ],
   "category": "tribal",
   "summary": "Aged female ascetic (Savari) whose hermitage near Lake Pampa Ram and Lakshman visit.",
   "attestations": [
    {
     "source": "valmiki-dutt",
     "location": "Aranya Kanda, Section LXXIII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Aranya Kanda, Section LXXIV (Dutt)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "agastya",
   "name": "Agastya",
   "category": "sage",
   "summary": "Sage of the southern forest who gives Ram Vishnu's divine bow and arrows and, before the final duel, teaches him the Aditya Hridayam hymn.",
   "attestations": [
    {
     "source": "valmiki-dutt",
     "location": "Aranya Kanda, Section XII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Aranya Kanda, Section XIII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Yuddha Kanda, Section CVI (Dutt)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "valmiki",
   "name": "Valmiki",
   "aliases": [
    "Adi Kavi"
   ],
   "category": "sage",
   "summary": "Traditional author of the Ramayan. Shelters Sita in his hermitage, where Lav and Kush are born, and brings them up and educates them.",
   "attestations": [
    {
     "source": "rao-iconography",
     "location": "Dasavatara chapter (pdf p.372-373)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "nagara",
   "name": "Nagara",
   "aliases": [
    "Nāgara",
    "north Indian style"
   ],
   "category": "term",
   "summary": "The north Indian style of temple architecture, one of three styles named in the shilpa-shastras. Its shrine is crowned by a shikhara tower.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.157"
    },
    {
     "source": "hardy",
     "location": "pdf p.112"
    }
   ],
   "attested": {
    "by": 500,
    "evidence": "Gupta-period temple at Deogarh, c. 500"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "dravida",
   "name": "Dravida",
   "aliases": [
    "Drāviḍa",
    "south Indian style"
   ],
   "category": "term",
   "summary": "The south Indian style of temple architecture. Its shrine, the vimana, rises in storeys (talas) topped with a dome or barrel-roof.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.15"
    },
    {
     "source": "hardy",
     "location": "pdf p.18"
    }
   ],
   "attested": {
    "by": 730,
    "evidence": "Bhutanatha temple, Badami, c. 730"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "vesara",
   "name": "Vesara",
   "aliases": [
    "Vesara",
    "Veśara"
   ],
   "category": "term",
   "summary": "The third style named in the shilpa-shastras. It is considered a mixed style: its plan, at least in the neck and tower, is circular, oval or apsidal. Nagara and Dravida are the two pure styles.",
   "attestations": [
    {
     "source": "gravely-outline",
     "location": "pdf p.6"
    },
    {
     "source": "elements-indian-art",
     "location": "pdf p.31"
    },
    {
     "source": "elements-indian-art",
     "location": "pdf p.54"
    }
   ],
   "attested": {
    "by": 1300,
    "evidence": "Named in the shilpa-shastras, whose main texts date from the 7th to the 13th century"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "latina",
   "name": "Latina",
   "aliases": [
    "Latina",
    "Latinā"
   ],
   "category": "term",
   "summary": "A mode of Nagara shrine with a single curved shikhara whose central spine is called the lata.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.44"
    }
   ],
   "attested": {
    "by": 700,
    "evidence": "Galaganatha temple, Pattadakal, late 7th century"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "shekhari",
   "name": "Shekhari",
   "aliases": [
    "Śekharī",
    "Sekhari"
   ],
   "category": "term",
   "summary": "A mode of Nagara shrine with a clustered shikhara: the central tower is surrounded by half-spires and other embedded elements.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.127"
    },
    {
     "source": "hardy",
     "location": "pdf p.19-20"
    }
   ],
   "attested": {
    "by": 975,
    "evidence": "Sas-Bahu temple complex at Nagda (Vamana shrine), c. 975"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "bhumija",
   "name": "Bhumija",
   "aliases": [
    "Bhūmija"
   ],
   "category": "term",
   "summary": "A mode of Nagara shrine whose tower has continuous vertical chains of kuta-stambhas, giving it a grid of levels. The name probably refers to those levels (bhumis).",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.122"
    },
    {
     "source": "hardy",
     "location": "pdf p.105"
    }
   ],
   "attested": {
    "by": 1100,
    "evidence": "The Bhumija mode emerged in the 11th century; Gondeshvara temple, Sinnar, 12th century"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "phamsana",
   "name": "Phamsana",
   "aliases": [
    "Phāṃsanā",
    "Phamsana"
   ],
   "category": "term",
   "summary": "A type of Nagara shrine whose roof is a pyramid built of stacked eave mouldings.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.127"
    },
    {
     "source": "hardy",
     "location": "pdf p.110"
    }
   ],
   "attested": {
    "by": 750,
    "evidence": "Hardy notes that by the 8th century the three Nagara modes (phamsana, valabhi, latina) could be told apart"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "valabhi",
   "name": "Valabhi",
   "aliases": [
    "Valabhī"
   ],
   "category": "term",
   "summary": "A mode of Nagara shrine with a barrel-roofed, wagon-backed superstructure. Hardy suggests the form descends from the Buddhist chaitya hall.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.112"
    },
    {
     "source": "hardy",
     "location": "pdf p.114"
    }
   ],
   "attested": {
    "by": 600,
    "evidence": "Rajivalochana temple, Rajim, c. 600"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "garbhagriha",
   "name": "Garbhagriha",
   "aliases": [
    "Garbhagṛha",
    "garbha griha",
    "sanctum",
    "sanctum sanctorum",
    "womb chamber"
   ],
   "category": "term",
   "summary": "The sanctum, or 'womb chamber', at the heart of a temple, which houses the main image.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.253"
    },
    {
     "source": "hardy",
     "location": "pdf p.63"
    }
   ],
   "attested": {
    "by": 954,
    "evidence": "Lakshmana temple, Khajuraho, 954"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "antarala",
   "name": "Antarala",
   "aliases": [
    "Antarāla",
    "antechamber",
    "vestibule"
   ],
   "category": "term",
   "summary": "An antechamber lying in front of the sanctum.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.95"
    },
    {
     "source": "eita-north-2",
     "location": "pdf p.39"
    }
   ],
   "attested": {
    "by": 900,
    "evidence": "Temples of c. AD 700-900 described in the Encyclopaedia of Indian Temple Architecture"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "mandapa",
   "name": "Mandapa",
   "aliases": [
    "Maṇḍapa",
    "mantapa",
    "hall"
   ],
   "category": "term",
   "summary": "A hall before the shrine, where the deity is imagined to hold audience. Larger temples have several, such as the mahamandapa and the mukhamandapa.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.29"
    },
    {
     "source": "hardy",
     "location": "pdf p.104"
    }
   ],
   "attested": {
    "by": 1026,
    "evidence": "Surya temple, Modhera, 1026, with its open mandapa; mandapa at Padhaoli, 10th century"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "mukhamandapa",
   "name": "Mukhamandapa",
   "aliases": [
    "Mukhamaṇḍapa",
    "porch",
    "face hall",
    "mukhacatuski"
   ],
   "category": "term",
   "summary": "The entrance porch of a temple; the name means 'face hall'.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "eita-south",
     "location": "pdf p.26"
    }
   ],
   "attested": {
    "by": 1075,
    "evidence": "Chalukya temples, c. AD 550-1075, described in the Encyclopaedia of Indian Temple Architecture"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "mahamandapa",
   "name": "Mahamandapa",
   "aliases": [
    "Mahāmaṇḍapa",
    "main hall"
   ],
   "category": "term",
   "summary": "The main hall of a temple, in front of the shrine.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.102"
    },
    {
     "source": "hardy",
     "location": "pdf p.104"
    },
    {
     "source": "hardy",
     "location": "pdf p.29"
    }
   ],
   "attested": {
    "by": 1026,
    "evidence": "Surya temple, Modhera, 1026, with its open mandapa; mandapa at Padhaoli, 10th century"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "ardhamandapa",
   "name": "Ardhamandapa",
   "aliases": [
    "Ardhamaṇḍapa",
    "half hall"
   ],
   "category": "term",
   "summary": "A smaller hall or porch in front of the shrine. Chalukya temples sometimes have it in place of a closed hall (gudhamandapa).",
   "attestations": [
    {
     "source": "eita-south",
     "location": "pdf p.26"
    }
   ],
   "attested": {
    "by": 1075,
    "evidence": "Chalukya temples, c. AD 550-1075, described in the Encyclopaedia of Indian Temple Architecture"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "gudhamandapa",
   "name": "Gudhamandapa",
   "aliases": [
    "Gūḍhamaṇḍapa",
    "closed hall"
   ],
   "category": "term",
   "summary": "A closed hall in front of the shrine, usually fronted by a porch (mukhamandapa) in Chalukya temples.",
   "attestations": [
    {
     "source": "eita-south",
     "location": "pdf p.26"
    }
   ],
   "attested": {
    "by": 1075,
    "evidence": "Chalukya temples, c. AD 550-1075, described in the Encyclopaedia of Indian Temple Architecture"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "pradakshina-patha",
   "name": "Pradakshina-patha",
   "aliases": [
    "Pradakṣiṇāpatha",
    "ambulatory",
    "circumambulatory path"
   ],
   "category": "term",
   "summary": "A passage around the sanctum, used for ritual circumambulation. When it is built into the temple interior, the plan is called sandhara.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.101"
    },
    {
     "source": "hardy",
     "location": "pdf p.102"
    },
    {
     "source": "hardy",
     "location": "pdf p.104"
    }
   ],
   "attested": {
    "by": 1026,
    "evidence": "Surya temple, Modhera, 1026"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "sandhara",
   "name": "Sandhara",
   "aliases": [
    "Sāndhāra"
   ],
   "category": "term",
   "summary": "A temple plan with an internal ambulatory (pradakshina-patha) around the sanctum.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.101"
    },
    {
     "source": "hardy",
     "location": "pdf p.104"
    }
   ],
   "attested": {
    "by": 1026,
    "evidence": "Surya temple, Modhera, 1026"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "nirandhara",
   "name": "Nirandhara",
   "aliases": [
    "Nirandhāra"
   ],
   "category": "term",
   "summary": "A temple plan with no internal ambulatory around the sanctum.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.101"
    },
    {
     "source": "eita-south",
     "location": "pdf p.26"
    }
   ],
   "attested": {
    "by": 1075,
    "evidence": "Chalukya temples, c. AD 550-1075, described in the Encyclopaedia of Indian Temple Architecture"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "jagati",
   "name": "Jagati",
   "aliases": [
    "Jagatī",
    "platform"
   ],
   "category": "term",
   "summary": "The platform on which a temple stands. In a Dravida base it is also the name of the lowest moulding.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.103"
    },
    {
     "source": "hardy",
     "location": "pdf p.104-105"
    }
   ],
   "attested": {
    "by": 1200,
    "evidence": "Gondeshvara temple, Sinnar, 12th century, a five-shrine temple on a platform"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "prakara",
   "name": "Prakara",
   "aliases": [
    "Prākāra",
    "enclosure wall",
    "compound wall"
   ],
   "category": "term",
   "summary": "The enclosing wall around a temple, which Hardy stresses is part of the design and not just a boundary.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.103"
    },
    {
     "source": "hardy",
     "location": "pdf p.108"
    },
    {
     "source": "hardy",
     "location": "pdf p.132"
    }
   ],
   "attested": {
    "by": 750,
    "evidence": "Kailasanatha temple, Kanchipuram, early 8th century, with its enclosure wall"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "gopura",
   "name": "Gopura",
   "aliases": [
    "Gopuram",
    "gateway tower"
   ],
   "category": "term",
   "summary": "The gateway of a Dravida temple, treated as a barrel-roofed shala shrine split to let people through. Tamil: gopuram.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.107"
    },
    {
     "source": "hardy",
     "location": "pdf p.240"
    }
   ],
   "attested": {
    "by": 1200,
    "evidence": "A gateway (gopura) of the second enclosure shown, dated c. 1200"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "pratoli",
   "name": "Pratoli",
   "aliases": [
    "Pratolī",
    "gatehouse"
   ],
   "category": "term",
   "summary": "The gatehouse of north Indian temples. Hardy pairs it with the southern gopura.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.107"
    },
    {
     "source": "eita-south",
     "location": "pdf p.26"
    }
   ],
   "attested": {
    "by": 1075,
    "evidence": "Chalukya temples, c. AD 550-1075, described in the Encyclopaedia of Indian Temple Architecture"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "torana",
   "name": "Torana",
   "aliases": [
    "Toraṇa",
    "archway",
    "ornamental gateway"
   ],
   "category": "term",
   "summary": "A gateway or archway, and the arch motif used in temple decoration.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.117"
    }
   ],
   "attested": {
    "by": 1000,
    "evidence": "Pala-period archway, c. 10th century"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "stupa",
   "name": "Stupa",
   "aliases": [
    "Stūpa"
   ],
   "category": "term",
   "summary": "A dome-shaped Buddhist sacred monument. The earliest ones enclosed relics.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.78"
    }
   ],
   "attested": {
    "by": -1,
    "evidence": "Great Stupa, Sanchi, c. 1st century BCE"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "vimana",
   "name": "Vimana",
   "aliases": [
    "Vimāna"
   ],
   "category": "term",
   "summary": "The principal shrine building of a Dravida temple. Gravely points out that the shilpa-shastras use the word in all three styles, so it should not be used only for the south.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "gravely-outline",
     "location": "pdf p.6"
    },
    {
     "source": "hardy",
     "location": "pdf p.15"
    },
    {
     "source": "hardy",
     "location": "pdf p.18"
    }
   ],
   "attested": {
    "by": 730,
    "evidence": "Bhutanatha temple, Badami, c. 730"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "alpa-vimana",
   "name": "Alpa vimana",
   "aliases": [
    "Alpa vimāna",
    "minor vimana"
   ],
   "category": "term",
   "summary": "A minor, single-unit vimana. Small shrines of this kind are repeated in the upper tiers of larger Dravida shrines.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.20"
    },
    {
     "source": "hardy",
     "location": "pdf p.15"
    },
    {
     "source": "hardy",
     "location": "pdf p.18"
    }
   ],
   "attested": {
    "by": 730,
    "evidence": "Bhutanatha temple, Badami, c. 730"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "mula-prasada",
   "name": "Mula-prasada",
   "aliases": [
    "Mūlaprāsāda",
    "main shrine"
   ],
   "category": "term",
   "summary": "The core building of a Nagara temple that houses the sanctum, the counterpart of the Dravida vimana.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.19-20"
    }
   ],
   "attested": {
    "by": 975,
    "evidence": "Sas-Bahu temple complex at Nagda (Vamana shrine), c. 975"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "prasada",
   "name": "Prasada",
   "aliases": [
    "Prāsāda",
    "palace"
   ],
   "category": "term",
   "summary": "Literally 'palace': the word for a Nagara shrine.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.19-20"
    }
   ],
   "attested": {
    "by": 975,
    "evidence": "Sas-Bahu temple complex at Nagda (Vamana shrine), c. 975"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "shikhara",
   "name": "Shikhara",
   "aliases": [
    "Śikhara",
    "sikhara",
    "spire",
    "tower"
   ],
   "category": "term",
   "summary": "The tower or spire that rises over the sanctum of a Nagara temple.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.112"
    },
    {
     "source": "hardy",
     "location": "pdf p.157"
    }
   ],
   "attested": {
    "by": 500,
    "evidence": "Gupta-period temple at Deogarh, c. 500"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "amalaka",
   "name": "Amalaka",
   "aliases": [
    "Āmalaka",
    "amalasaraka"
   ],
   "category": "term",
   "summary": "A ribbed disc, named after the myrobolan fruit, that caps a full-size Nagara shrine and carries its finial.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.112"
    },
    {
     "source": "hardy",
     "location": "pdf p.44"
    }
   ],
   "attested": {
    "by": 700,
    "evidence": "Galaganatha temple, Pattadakal, late 7th century"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "kalasha",
   "name": "Kalasha",
   "aliases": [
    "Kalaśa",
    "stupi",
    "finial"
   ],
   "category": "term",
   "summary": "A 'pot': a rounded moulding in the Nagara base, and also the vase-shaped finial set above the amalaka.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.112"
    },
    {
     "source": "hardy",
     "location": "pdf p.149"
    },
    {
     "source": "hardy",
     "location": "pdf p.157"
    }
   ],
   "attested": {
    "by": 500,
    "evidence": "Gupta-period temple at Deogarh, c. 500, with a vedibandha base"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "lata",
   "name": "Lata",
   "aliases": [
    "Latā"
   ],
   "category": "term",
   "summary": "The 'creeper': the central spine of a Nagara shikhara, especially a Latina one.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.44"
    }
   ],
   "attested": {
    "by": 700,
    "evidence": "Galaganatha temple, Pattadakal, late 7th century"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "bhumi",
   "name": "Bhumi",
   "aliases": [
    "Bhūmi"
   ],
   "category": "term",
   "summary": "One level of the tower of a Nagara shrine. The height of a shikhara is counted in bhumis.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.118"
    },
    {
     "source": "hardy",
     "location": "pdf p.122"
    },
    {
     "source": "hardy",
     "location": "pdf p.105"
    }
   ],
   "attested": {
    "by": 1100,
    "evidence": "The Bhumija mode emerged in the 11th century; Gondeshvara temple, Sinnar, 12th century"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "urah-shringa",
   "name": "Urah-shringa",
   "aliases": [
    "Uraḥśṛṅga",
    "half-spire"
   ],
   "category": "term",
   "summary": "A half-spire embedded in the face of a Shekhari tower; the name means 'chest-sprouting'.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.127"
    }
   ],
   "attested": {
    "by": 1000,
    "evidence": "Khajuraho temples of the 10th century, whose large axial phamsana projections do the work of urah-shringas"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "venukosha",
   "name": "Venukosha",
   "aliases": [
    "Veṇukośa"
   ],
   "category": "term",
   "summary": "The 'bamboo sheath': a segment of a Nagara shikhara, especially at the corners, made of piled-up kutas.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.19-20"
    }
   ],
   "attested": {
    "by": 975,
    "evidence": "Sas-Bahu temple complex at Nagda (Vamana shrine), c. 975"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "kuta-stambha",
   "name": "Kuta-stambha",
   "aliases": [
    "Kūṭastambha"
   ],
   "category": "term",
   "summary": "A pillar or pilaster capped by a kuta. In Nagara work the cap may be a tiny Latina tower.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.20"
    },
    {
     "source": "hardy",
     "location": "pdf p.19-20"
    }
   ],
   "attested": {
    "by": 975,
    "evidence": "Sas-Bahu temple complex at Nagda (Vamana shrine), c. 975"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "shuka-nasa",
   "name": "Shuka-nasa",
   "aliases": [
    "Śukanāsā",
    "sukanasa",
    "fronton",
    "parrot's beak"
   ],
   "category": "term",
   "summary": "A fronton ('parrot's beak') projecting from the front of a temple tower. In Nagara temples an embedded valabhi forms it; in Dravida temples an end-on shala-topped shrine takes its place.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.136"
    }
   ],
   "attested": {
    "by": 1100,
    "evidence": "The Dravida form of the shuka-nasa was fully established in the 11th century"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "tala",
   "name": "Tala",
   "aliases": [
    "Tala",
    "tier"
   ],
   "category": "term",
   "summary": "One level of the stepped tower of a Dravida shrine.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.15"
    },
    {
     "source": "hardy",
     "location": "pdf p.18"
    }
   ],
   "attested": {
    "by": 730,
    "evidence": "Bhutanatha temple, Badami, c. 730"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "hara",
   "name": "Hara",
   "aliases": [
    "Hāra"
   ],
   "category": "term",
   "summary": "A band of pavilions that runs around a tier, usually in Dravida buildings.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.20"
    },
    {
     "source": "hardy",
     "location": "pdf p.15"
    },
    {
     "source": "hardy",
     "location": "pdf p.18"
    }
   ],
   "attested": {
    "by": 730,
    "evidence": "Bhutanatha temple, Badami, c. 730"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "harantara",
   "name": "Harantara",
   "aliases": [
    "Hārāntara"
   ],
   "category": "term",
   "summary": "The short connecting stretch of a hara that joins two of its pavilions.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.15"
    },
    {
     "source": "hardy",
     "location": "pdf p.18"
    }
   ],
   "attested": {
    "by": 730,
    "evidence": "Bhutanatha temple, Badami, c. 730"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "kuta",
   "name": "Kuta",
   "aliases": [
    "Kūṭa",
    "peak"
   ],
   "category": "term",
   "summary": "A 'peak': a crowning pavilion, especially the domed Dravida kind placed at the corners of tiers.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.20"
    },
    {
     "source": "hardy",
     "location": "pdf p.15"
    },
    {
     "source": "hardy",
     "location": "pdf p.18"
    }
   ],
   "attested": {
    "by": 730,
    "evidence": "Bhutanatha temple, Badami, c. 730"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "shala",
   "name": "Shala",
   "aliases": [
    "Śālā",
    "sala"
   ],
   "category": "term",
   "summary": "A Dravida pavilion with a barrel-vault roof, usually set at the middle of a tier.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.20"
    },
    {
     "source": "hardy",
     "location": "pdf p.15"
    },
    {
     "source": "hardy",
     "location": "pdf p.18"
    }
   ],
   "attested": {
    "by": 730,
    "evidence": "Bhutanatha temple, Badami, c. 730"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "panjara",
   "name": "Panjara",
   "aliases": [
    "Pañjara",
    "cage"
   ],
   "category": "term",
   "summary": "A 'cage': a Dravida pavilion whose barrel-vault gable ends in a gavaksha. It is the gable end of a shala seen face-on.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.15"
    },
    {
     "source": "hardy",
     "location": "pdf p.18"
    }
   ],
   "attested": {
    "by": 730,
    "evidence": "Bhutanatha temple, Badami, c. 730"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "kapota",
   "name": "Kapota",
   "aliases": [
    "Kapota",
    "cornice"
   ],
   "category": "term",
   "summary": "A rounded eave moulding in Dravida buildings, echoing the edge of a roof.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.15"
    },
    {
     "source": "hardy",
     "location": "pdf p.18"
    }
   ],
   "attested": {
    "by": 730,
    "evidence": "Bhutanatha temple, Badami, c. 730"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "gavaksha",
   "name": "Gavaksha",
   "aliases": [
    "Gavākṣa",
    "nasi",
    "horseshoe arch"
   ],
   "category": "term",
   "summary": "The 'cow eye': a horseshoe-arch motif used on temple superstructures and cornices. Nagara and Dravida temples developed it in different ways.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.160"
    },
    {
     "source": "hardy",
     "location": "pdf p.157"
    },
    {
     "source": "hardy",
     "location": "pdf p.112"
    }
   ],
   "attested": {
    "by": 500,
    "evidence": "Gupta-period temple at Deogarh, c. 500"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "adhishthana",
   "name": "Adhishthana",
   "aliases": [
    "Adhiṣṭhāna",
    "adhisthana",
    "plinth"
   ],
   "category": "term",
   "summary": "The moulded base on which a Dravida shrine, or a miniature shrine unit, stands.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.144"
    },
    {
     "source": "hardy",
     "location": "pdf p.15"
    },
    {
     "source": "hardy",
     "location": "pdf p.18"
    }
   ],
   "attested": {
    "by": 730,
    "evidence": "Bhutanatha temple, Badami, c. 730"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "vedibandha",
   "name": "Vedibandha",
   "aliases": [
    "Vedibandha"
   ],
   "category": "term",
   "summary": "The sequence of mouldings that forms the base of a Nagara temple, including the kumbha and the kalasha.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.148"
    },
    {
     "source": "hardy",
     "location": "pdf p.149"
    },
    {
     "source": "hardy",
     "location": "pdf p.157"
    }
   ],
   "attested": {
    "by": 500,
    "evidence": "Gupta-period temple at Deogarh, c. 500, with a vedibandha base"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "pitha",
   "name": "Pitha",
   "aliases": [
    "Pīṭha",
    "pedestal"
   ],
   "category": "term",
   "summary": "A raised pedestal beneath a Nagara temple, also called an upapitha.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.206"
    }
   ],
   "attested": {
    "by": 1250,
    "evidence": "Konarak, platform (pitha) of c. mid-13th century"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "stambha",
   "name": "Stambha",
   "aliases": [
    "Stambha",
    "pillar",
    "pillars"
   ],
   "category": "term",
   "summary": "A pillar. Pillar types in temples include the ghata-pallava ('sprouting vase') form.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.157"
    },
    {
     "source": "hardy",
     "location": "pdf p.112"
    }
   ],
   "attested": {
    "by": 500,
    "evidence": "Gupta-period temple at Deogarh, c. 500"
   },
   "status": "reviewed",
   "texts": [
    "temple"
   ]
  },
  {
   "id": "karnata-dravida",
   "name": "Karnata Dravida",
   "aliases": [
    "Karnāṭa Drāviḍa"
   ],
   "category": "term",
   "summary": "The regional tradition of Dravida temple building in Karnataka, which Hardy follows from the 7th to the 13th century through its Chalukya, Rashtrakuta and Hoysala phases.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.74"
    },
    {
     "source": "hardy",
     "location": "pdf p.249"
    },
    {
     "source": "hardy",
     "location": "pdf p.9"
    },
    {
     "source": "hardy",
     "location": "pdf p.18"
    }
   ],
   "attested": {
    "by": 730,
    "evidence": "Bhutanatha temple, Badami, c. 730"
   },
   "tags": [
    "karnata"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "kunda",
   "name": "Kunda",
   "aliases": [
    "Kuṇḍa",
    "temple tank"
   ],
   "category": "term",
   "summary": "A small reservoir with steps for ritual bathing. Chalukya sites have a few surviving examples.",
   "attestations": [
    {
     "source": "eita-south",
     "location": "pdf p.26"
    },
    {
     "source": "eita-south",
     "location": "pdf p.20"
    }
   ],
   "attested": {
    "by": 700,
    "evidence": "Chalukya temples of Badami, phase I, Karnata style, c. AD 550-700"
   },
   "tags": [
    "karnata"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "kandhara",
   "name": "Kandhara",
   "aliases": [
    "Kandharā",
    "neck"
   ],
   "category": "term",
   "summary": "The tall recess in the early Chalukya base (adhishthana), often filled with panels of ganas, narrative scenes and fantastic animals.",
   "attestations": [
    {
     "source": "eita-south",
     "location": "pdf p.26"
    },
    {
     "source": "eita-south",
     "location": "pdf p.20"
    }
   ],
   "attested": {
    "by": 700,
    "evidence": "Chalukya temples of Badami, phase I, Karnata style, c. AD 550-700"
   },
   "tags": [
    "karnata"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "kapotabandha",
   "name": "Kapotabandha",
   "aliases": [
    "Kapotabandha"
   ],
   "category": "term",
   "summary": "A kind of adhishthana base made of a sequence of mouldings capped by a kapota. A variety of it is common in early Chalukya temples.",
   "attestations": [
    {
     "source": "eita-south",
     "location": "pdf p.29"
    },
    {
     "source": "eita-south",
     "location": "pdf p.20"
    },
    {
     "source": "eita-south",
     "location": "pdf p.26"
    }
   ],
   "attested": {
    "by": 700,
    "evidence": "Chalukya temples of Badami, phase I, Karnata style, c. AD 550-700"
   },
   "tags": [
    "karnata"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "kapotapalika",
   "name": "Kapotapalika",
   "aliases": [
    "Kapotapālikā",
    "kapotapali"
   ],
   "category": "term",
   "summary": "A northern-type eave moulding. In the early Chalukya base it often tops the kandhara recess, in place of the southern kapota.",
   "attestations": [
    {
     "source": "eita-south",
     "location": "pdf p.26"
    },
    {
     "source": "eita-south",
     "location": "pdf p.20"
    }
   ],
   "attested": {
    "by": 700,
    "evidence": "Chalukya temples of Badami, phase I, Karnata style, c. AD 550-700"
   },
   "tags": [
    "karnata"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "alpanasi",
   "name": "Alpanasi",
   "aliases": [
    "Alpanāsī",
    "small gable ornament"
   ],
   "category": "term",
   "summary": "A small gable-like ornament on an eave moulding, in early Chalukya work most often with gandharva or kinnari heads in its hollow.",
   "attestations": [
    {
     "source": "eita-south",
     "location": "pdf p.26"
    },
    {
     "source": "eita-south",
     "location": "pdf p.20"
    }
   ],
   "attested": {
    "by": 700,
    "evidence": "Chalukya temples of Badami, phase I, Karnata style, c. AD 550-700"
   },
   "tags": [
    "karnata"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "makara-torana",
   "name": "Makara-torana",
   "aliases": [
    "Makaratoraṇa"
   ],
   "category": "term",
   "summary": "An arch ornament formed of makara (sea-monster) heads, used to crown niches and devakosthas in early Chalukya temples.",
   "attestations": [
    {
     "source": "eita-south",
     "location": "pdf p.29"
    },
    {
     "source": "eita-south",
     "location": "pdf p.20"
    },
    {
     "source": "eita-south",
     "location": "pdf p.26"
    }
   ],
   "attested": {
    "by": 700,
    "evidence": "Chalukya temples of Badami, phase I, Karnata style, c. AD 550-700"
   },
   "tags": [
    "karnata"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "devakostha",
   "name": "Devakostha",
   "aliases": [
    "Devakoṣṭha",
    "devakoshta",
    "niche"
   ],
   "category": "term",
   "summary": "A recess in a temple wall that holds the sculpture of a deity.",
   "attestations": [
    {
     "source": "eita-south",
     "location": "pdf p.29"
    },
    {
     "source": "eita-south",
     "location": "pdf p.20"
    },
    {
     "source": "eita-south",
     "location": "pdf p.26"
    }
   ],
   "attested": {
    "by": 700,
    "evidence": "Chalukya temples of Badami, phase I, Karnata style, c. AD 550-700"
   },
   "tags": [
    "karnata"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "jala",
   "name": "Jala",
   "aliases": [
    "Jāla",
    "gavaksha net",
    "lattice window"
   ],
   "category": "term",
   "summary": "A perforated stone screen or window. Early Chalukya temples use jalas to light the ambulatory and the hall, and Hardy describes gavaksha nets as a form of jala.",
   "attestations": [
    {
     "source": "eita-south",
     "location": "pdf p.29"
    },
    {
     "source": "hardy",
     "location": "pdf p.253"
    },
    {
     "source": "eita-south",
     "location": "pdf p.20"
    },
    {
     "source": "eita-south",
     "location": "pdf p.26"
    }
   ],
   "attested": {
    "by": 700,
    "evidence": "Chalukya temples of Badami, phase I, Karnata style, c. AD 550-700"
   },
   "tags": [
    "karnata"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "rucaka-pillar",
   "name": "Rucaka pillar",
   "aliases": [
    "Rucaka",
    "Ruchaka pillar"
   ],
   "category": "term",
   "summary": "A pillar with a heavy single-piece shaft, usually without a base, decorated with darpana medallions. It is typical of early Chalukya halls.",
   "attestations": [
    {
     "source": "eita-south",
     "location": "pdf p.26"
    },
    {
     "source": "eita-south",
     "location": "pdf p.32"
    },
    {
     "source": "eita-south",
     "location": "pdf p.20"
    }
   ],
   "attested": {
    "by": 700,
    "evidence": "Chalukya temples of Badami, phase I, Karnata style, c. AD 550-700"
   },
   "tags": [
    "karnata"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "darpana",
   "name": "Darpana",
   "aliases": [
    "Darpaṇa",
    "mirror medallion"
   ],
   "category": "term",
   "summary": "A mirror-like medallion carved on a pillar shaft, in half, three-quarter or full form, either left plain or filled with figures or motifs.",
   "attestations": [
    {
     "source": "eita-south",
     "location": "pdf p.32"
    },
    {
     "source": "eita-south",
     "location": "pdf p.20"
    },
    {
     "source": "eita-south",
     "location": "pdf p.26"
    }
   ],
   "attested": {
    "by": 700,
    "evidence": "Chalukya temples of Badami, phase I, Karnata style, c. AD 550-700"
   },
   "tags": [
    "karnata"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "nagasakha",
   "name": "Nagasakha",
   "aliases": [
    "Nāgaśākhā",
    "naga band"
   ],
   "category": "term",
   "summary": "A band of a doorframe carved with serpents (nagas). It occurs in structural temples but not in the earlier cave architecture.",
   "attestations": [
    {
     "source": "eita-south",
     "location": "pdf p.26"
    },
    {
     "source": "eita-south",
     "location": "pdf p.20"
    }
   ],
   "attested": {
    "by": 700,
    "evidence": "Chalukya temples of Badami, phase I, Karnata style, c. AD 550-700"
   },
   "tags": [
    "karnata"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "karna",
   "name": "Karna",
   "aliases": [
    "Karṇa",
    "corner projection"
   ],
   "category": "term",
   "summary": "A corner division of a temple's plan and wall. In a Latina plan the divisions are the bhadra and the karna.",
   "attestations": [
    {
     "source": "eita-south",
     "location": "pdf p.26"
    },
    {
     "source": "eita-south",
     "location": "pdf p.20"
    }
   ],
   "attested": {
    "by": 700,
    "evidence": "Chalukya temples of Badami, phase I, Karnata style, c. AD 550-700"
   },
   "tags": [
    "karnata"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "upapitha",
   "name": "Upapitha",
   "aliases": [
    "Upapīṭha",
    "sub-base"
   ],
   "category": "term",
   "summary": "A sub-base beneath the main base of a temple. Hardy's text pairs it with the Dravida base, as the early Chalukya sources do, though his glossary lists it for Nagara temples.",
   "attestations": [
    {
     "source": "eita-south",
     "location": "pdf p.26"
    },
    {
     "source": "hardy",
     "location": "pdf p.148"
    },
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "eita-south",
     "location": "pdf p.20"
    }
   ],
   "attested": {
    "by": 700,
    "evidence": "Chalukya temples of Badami, phase I, Karnata style, c. AD 550-700"
   },
   "tags": [
    "karnata"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "monolithic-temple",
   "name": "Monolithic temple",
   "aliases": [
    "rock-cut shrine in the round"
   ],
   "category": "term",
   "summary": "A temple carved completely in the round out of a single boulder or mountain. The most spectacular is the Kailasa at Ellora. Hardy counts these among Dravida and Nagara temples, not among caves.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.91"
    },
    {
     "source": "hardy",
     "location": "pdf p.33"
    },
    {
     "source": "hardy",
     "location": "pdf p.214"
    }
   ],
   "attested": {
    "by": 799,
    "evidence": "Monolithic temple at Masrur, c. late 8th century, and the Kailasa at Ellora, among the major Dravida temples of the 8th century"
   },
   "tags": [
    "late"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "ratha",
   "name": "Ratha",
   "aliases": [
    "Ratha",
    "ratha of Mahabalipuram"
   ],
   "category": "term",
   "summary": "A shrine carved from a single rock at Mahabalipuram. The 'five rathas', named for Draupadi, Arjun, Bhim, Dharmaraja and Nakul-Sahdev, show early Dravida roof forms: a plain hut, domed square shrines of two and three tiers, and barrel-roofed ones.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.212"
    }
   ],
   "attested": {
    "by": 700,
    "evidence": "The five rathas at Mahabalipuram, c. late 7th century"
   },
   "tags": [
    "late"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "dvi-tala",
   "name": "Dvi-tala",
   "aliases": [
    "two-tier shrine"
   ],
   "category": "term",
   "summary": "A two-storey Dravida shrine. The Iravataneshvara at Kanchipuram is a typical early example.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.214"
    }
   ],
   "attested": {
    "by": 750,
    "evidence": "Iravataneshvara temple, Kanchipuram, early 8th century"
   },
   "tags": [
    "late"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "chatus-tala",
   "name": "Chatus-tala",
   "aliases": [
    "four-tier shrine"
   ],
   "category": "term",
   "summary": "A four-tier Dravida shrine. The Kailasanatha at Kanchipuram was the first Dravida monument with as many as four tiers, and a five-projection, four-tier design became the grand temple type of the 11th and 12th centuries.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.216"
    },
    {
     "source": "hardy",
     "location": "pdf p.229"
    },
    {
     "source": "hardy",
     "location": "pdf p.215"
    }
   ],
   "attested": {
    "by": 725,
    "evidence": "Kailasanatha temple, Kanchipuram, early 8th century, with four tiers"
   },
   "tags": [
    "late"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "stellate-plan",
   "name": "Stellate plan",
   "aliases": [
    "star-shaped plan"
   ],
   "category": "term",
   "summary": "A star-shaped temple plan with many pointed projections. In Karnataka it appears around the 11th century. At Dambal the shrine is built on a 24-point star and its hall on a 32-point star.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.229"
    },
    {
     "source": "hardy",
     "location": "pdf p.231"
    }
   ],
   "attested": {
    "by": 1125,
    "evidence": "Doddabasappa temple, Dambal, early 12th century"
   },
   "tags": [
    "late"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "prati-bhadra",
   "name": "Prati-bhadra",
   "aliases": [
    "Pratibhadra",
    "intermediate projection"
   ],
   "category": "term",
   "summary": "The intermediate projection of a wall, between the central bhadra and the corner. In one 11th-century Karnata temple it takes the form of a panjara-stambha.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.228"
    }
   ],
   "attested": {
    "by": 1060,
    "evidence": "Jodu-Kalashada temple, Sudi, c. 1060"
   },
   "tags": [
    "late"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "panjara-stambha",
   "name": "Panjara-stambha",
   "aliases": [
    "Pañjarastambha"
   ],
   "category": "term",
   "summary": "A pillar or pilaster topped by a panjara.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.228"
    }
   ],
   "attested": {
    "by": 1060,
    "evidence": "Jodu-Kalashada temple, Sudi, c. 1060"
   },
   "tags": [
    "late"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "prati",
   "name": "Prati",
   "aliases": [
    "Prati"
   ],
   "category": "term",
   "summary": "A Dravida floor moulding. In the 10th-century Varahi temple at Chaurasi it is carved with makara heads, and later Karnata builders sometimes replaced it with a row of tiny kuta and panjara pavilions.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.230"
    },
    {
     "source": "hardy",
     "location": "pdf p.201"
    }
   ],
   "attested": {
    "by": 930,
    "evidence": "Varahi temple, Chaurasi, c. 930, with a prati moulding carved with makara heads"
   },
   "tags": [
    "late"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "double-staggered-shala",
   "name": "Double-staggered shala",
   "aliases": [
    "dvi-shala"
   ],
   "category": "term",
   "summary": "A central shala pavilion in which five barrel-roofed forms emerge one from another. In the 11th century it became the standard central feature of Karnata Dravida temples.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.229"
    },
    {
     "source": "hardy",
     "location": "pdf p.228"
    }
   ],
   "attested": {
    "by": 1050,
    "evidence": "Yellama Gudi, Badami, c. early 11th century; the form became standard in the 11th century"
   },
   "tags": [
    "late"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "mishraka",
   "name": "Mishraka",
   "aliases": [
    "Miśraka",
    "mixed form"
   ],
   "category": "term",
   "summary": "A 'mixed' form: in the 11th and 12th centuries Karnata builders deliberately combined Nagara and Dravida parts, for example by projecting a Nagara tower from the body of a Dravida shrine.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.230"
    }
   ],
   "attested": {
    "by": 1100,
    "evidence": "Karnata Dravida experiments with mixed forms in the 11th and 12th centuries"
   },
   "tags": [
    "late"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "hoysala-style",
   "name": "Hoysala style",
   "aliases": [
    "Hoysala temples"
   ],
   "category": "term",
   "summary": "The temple style of the Hoysalas of southern Karnataka, an offshoot of the Karnata Dravida tradition. About 300 temples survive. They are usually simpler in design than those of northern Karnataka but richly carved in soapstone, often with stellate plans, on a platform (jagati).",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.231"
    }
   ],
   "attested": {
    "by": 1160,
    "evidence": "Hoysaleshvara temple, Halebid, completed c. 1160"
   },
   "tags": [
    "late"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "kumbha",
   "name": "Kumbha",
   "aliases": [
    "Kumbha",
    "pot"
   ],
   "category": "term",
   "summary": "The 'pot': the lowest of the three standard mouldings of a Nagara base (vedibandha).",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.148"
    }
   ],
   "attested": {
    "by": 500,
    "evidence": "Gupta-period temple at Deogarh, c. 500, with a vedibandha of kumbha, kalasha and kapotali"
   },
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "kapotali",
   "name": "Kapotali",
   "aliases": [
    "Kapotālī",
    "abode of doves"
   ],
   "category": "term",
   "summary": "The 'abode of doves': a double-curved eave moulding of Nagara temples. It tops the base, caps the wall cornice, and starts each tier of the tower.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.148"
    },
    {
     "source": "hardy",
     "location": "pdf p.149"
    }
   ],
   "attested": {
    "by": 500,
    "evidence": "Gupta-period temple at Deogarh, c. 500, with a vedibandha of kumbha, kalasha and kapotali"
   },
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "khura",
   "name": "Khura",
   "aliases": [
    "Khura",
    "hoof"
   ],
   "category": "term",
   "summary": "The 'hoof': the foot of the kumbha moulding, which by the 12th century had become a separate course.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.149"
    }
   ],
   "attested": {
    "by": 1200,
    "evidence": "Gondeshvara temple, Sinnar, 12th century"
   },
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "varandika",
   "name": "Varandika",
   "aliases": [
    "Varaṇḍikā",
    "cornice zone"
   ],
   "category": "term",
   "summary": "The cornice zone: the band of mouldings between the wall and the tower of a Nagara temple, beginning with a kapotali.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.149"
    }
   ],
   "attested": {
    "by": 750,
    "evidence": "Rameshvara Mahadeva temple, Amrol, c. 725-50"
   },
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "chippika",
   "name": "Chippika",
   "aliases": [
    "Cippikā"
   ],
   "category": "term",
   "summary": "A minor cyma moulding, often carved with lotus petals, in the Nagara wall cornice. It matches the Dravida vedika.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.149"
    }
   ],
   "attested": {
    "by": 750,
    "evidence": "Rameshvara Mahadeva temple, Amrol, c. 725-50"
   },
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "vedika",
   "name": "Vedika",
   "aliases": [
    "Vedikā",
    "railing"
   ],
   "category": "term",
   "summary": "A railing, or the moulding that imitates one. In 12th-century Nagara work it is a double-curved rail moulding.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.149"
    }
   ],
   "attested": {
    "by": 1200,
    "evidence": "Gondeshvara temple, Sinnar, 12th century"
   },
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "pattika",
   "name": "Pattika",
   "aliases": [
    "Paṭṭikā",
    "fillet"
   ],
   "category": "term",
   "summary": "A plain fillet moulding.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.149"
    }
   ],
   "attested": {
    "by": 750,
    "evidence": "Rameshvara Mahadeva temple, Amrol, c. 725-50"
   },
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "tula-pitha",
   "name": "Tula-pitha",
   "aliases": [
    "Tulāpīṭha"
   ],
   "category": "term",
   "summary": "A moulding that represents the ends of floor joists, set under the upper kapotali of the cornice.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.149"
    }
   ],
   "attested": {
    "by": 750,
    "evidence": "Rameshvara Mahadeva temple, Amrol, c. 725-50"
   },
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "kinkinika-mala",
   "name": "Kinkinika-mala",
   "aliases": [
    "Kiṅkiṇikāmālā"
   ],
   "category": "term",
   "summary": "A band of swags at the head of a wall, named after the small bells (kinkinikas) it imitates.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.149"
    }
   ],
   "attested": {
    "by": 750,
    "evidence": "Rameshvara Mahadeva temple, Amrol, c. 725-50"
   },
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "jangha",
   "name": "Jangha",
   "aliases": [
    "Jaṅghā",
    "thigh"
   ],
   "category": "term",
   "summary": "The 'thigh': the wall of a Nagara temple above its base. Its projections can take the form of pillars.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.149"
    }
   ],
   "attested": {
    "by": 1200,
    "evidence": "Gondeshvara temple, Sinnar, 12th century"
   },
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "chhadya",
   "name": "Chhadya",
   "aliases": [
    "Chādya",
    "chadya",
    "stone canopy"
   ],
   "category": "term",
   "summary": "A stone canopy: a continuous projecting band that shelters the wall and separates it from the cornice.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.149"
    }
   ],
   "attested": {
    "by": 1200,
    "evidence": "Gondeshvara temple, Sinnar, 12th century"
   },
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "bhadra",
   "name": "Bhadra",
   "aliases": [
    "Bhadra",
    "central projection"
   ],
   "category": "term",
   "summary": "The main projection of a temple wall and tower, normally centred on a cardinal axis.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.149"
    }
   ],
   "attested": {
    "by": 750,
    "evidence": "Rameshvara Mahadeva temple, Amrol, c. 725-50"
   },
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "bhitta",
   "name": "Bhitta",
   "aliases": [
    "Bhitta"
   ],
   "category": "term",
   "summary": "The plain base course of a wall, beneath the mouldings of the base.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.148"
    }
   ],
   "attested": {
    "by": 500,
    "evidence": "Gupta-period temple at Deogarh, c. 500, with a vedibandha of kumbha, kalasha and kapotali"
   },
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "antarapatta",
   "name": "Antarapatta",
   "aliases": [
    "Antarapaṭṭa",
    "antara-patta"
   ],
   "category": "term",
   "summary": "A recessed band under the eave in the mouldings of a sub-base (pitha).",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.149"
    }
   ],
   "attested": {
    "by": 1200,
    "evidence": "Navalakha temple, Sejakpur, 12th century"
   },
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "grasa-mukha",
   "name": "Grasa-mukha",
   "aliases": [
    "Grāsamukha",
    "kirti-mukha",
    "monster face"
   ],
   "category": "term",
   "summary": "The 'monster face': a frieze of fantastic faces in a temple base, also called kirti-mukha. A frieze of them is a grasa-patti.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.149"
    },
    {
     "source": "hardy",
     "location": "pdf p.253"
    }
   ],
   "attested": {
    "by": 1200,
    "evidence": "Navalakha temple, Sejakpur, 12th century"
   },
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "gaja-pitha",
   "name": "Gaja-pitha",
   "aliases": [
    "Gajapīṭha"
   ],
   "category": "term",
   "summary": "A band of carved elephants in the sub-base of a temple.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.149"
    }
   ],
   "attested": {
    "by": 1200,
    "evidence": "Navalakha temple, Sejakpur, 12th century"
   },
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "nara-pitha",
   "name": "Nara-pitha",
   "aliases": [
    "Narapīṭha"
   ],
   "category": "term",
   "summary": "A band of carved men, set above the elephants in the sub-base of a temple.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.149"
    }
   ],
   "attested": {
    "by": 1200,
    "evidence": "Navalakha temple, Sejakpur, 12th century"
   },
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "rekha-deul",
   "name": "Rekha deul",
   "aliases": [
    "Rekha deula"
   ],
   "category": "term",
   "summary": "The Orissan name for the Latina type: a sanctum crowned by a curved tower. The Parasurameshvara at Bhuvaneshvara (c. 650) is an early example, and the type still shaped the great towers of Puri and Konarak in the 12th and 13th centuries.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.118"
    },
    {
     "source": "hardy",
     "location": "pdf p.199"
    }
   ],
   "attested": {
    "by": 650,
    "evidence": "Parasurameshvara temple, Bhuvaneshvara, c. 650"
   },
   "tags": [
    "orissan"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "pidha-deul",
   "name": "Pidha deul",
   "aliases": [
    "Bhadra deul",
    "Pidha deula"
   ],
   "category": "term",
   "summary": "The Orissan name for the Phamsana type, a roof of stepped eaves. From the 10th century it replaced the older slab-roofed jagamohana, and it is capped by a massive bell.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.127"
    },
    {
     "source": "hardy",
     "location": "pdf p.203"
    }
   ],
   "attested": {
    "by": 1000,
    "evidence": "The Orissan Pidha Deul replaced the slab-roofed jagamohana in the 10th century"
   },
   "tags": [
    "orissan"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "jagamohana",
   "name": "Jagamohana",
   "aliases": [
    "Jagamohana"
   ],
   "category": "term",
   "summary": "The Orissan word for the hall (mandapa) in front of the sanctum. At first it had a plain slab roof, later a pidha deul roof.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.127"
    },
    {
     "source": "hardy",
     "location": "pdf p.203"
    }
   ],
   "attested": {
    "by": 1000,
    "evidence": "The Orissan Pidha Deul replaced the slab-roofed jagamohana in the 10th century"
   },
   "tags": [
    "orissan"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "khakhara",
   "name": "Khakhara",
   "aliases": [
    "Khakara",
    "Khākarā"
   ],
   "category": "term",
   "summary": "The Orissan name for the Valabhi: a rectangular, barrel-roofed shrine, normally for a goddess. Hardy distinguishes three kinds, the earliest at Baideshvara (early 8th century), a second at the Vaital Deul (c. 750), and a third at Chaurasi (c. 930).",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.200"
    },
    {
     "source": "hardy",
     "location": "pdf p.201"
    }
   ],
   "attested": {
    "by": 750,
    "evidence": "Vaital Deul, Bhuvaneshvara, c. 750, and the Durga temple, Baideshvara, early 8th century"
   },
   "tags": [
    "orissan"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "ghanta",
   "name": "Ghanta",
   "aliases": [
    "Ghaṇṭā",
    "bell",
    "ribbed bell"
   ],
   "category": "term",
   "summary": "The ribbed bell that crowns the roofs of later Nagara halls, including the Orissan pidha deul.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.124"
    },
    {
     "source": "hardy",
     "location": "pdf p.127"
    }
   ],
   "attested": {
    "by": 1000,
    "evidence": "The Orissan Pidha Deul replaced the slab-roofed jagamohana in the 10th century"
   },
   "tags": [
    "orissan"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "samvarana",
   "name": "Samvarana",
   "aliases": [
    "Saṃvaraṇā"
   ],
   "category": "term",
   "summary": "A composite Phamsana roof for a hall: a stepped pile crowned by a bell, with valabhi projections on its axes and tiny bells on its corners. It steps up to the middle, which suits a porch junction.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.127"
    },
    {
     "source": "hardy",
     "location": "pdf p.149"
    }
   ],
   "attested": {
    "by": 1200,
    "evidence": "Navalakha temple, Sejakpur, 12th century, with Samvarana roofs"
   },
   "tags": [
    "orissan"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  },
  {
   "id": "ghata-pallava",
   "name": "Ghata-pallava",
   "aliases": [
    "Ghaṭapallava",
    "sprouting vase"
   ],
   "category": "term",
   "summary": "The 'sprouting vase': a pillar or pilaster form whose capital or base is a vase with foliage. Early examples include a pilaster at the Gupta temple at Deogarh.",
   "attestations": [
    {
     "source": "hardy",
     "location": "pdf p.253"
    },
    {
     "source": "hardy",
     "location": "pdf p.157"
    }
   ],
   "attested": {
    "by": 500,
    "evidence": "Gupta-period temple at Deogarh, c. 500, with a ghata-pallava pilaster"
   },
   "tags": [
    "orissan"
   ],
   "texts": [
    "temple"
   ],
   "status": "reviewed"
  }
 ],
 "relations": [
  {
   "from": "bhoj",
   "type": "authored",
   "to": "samarangana-sutradhara",
   "source": "elements-indian-art",
   "location": "pdf p.54",
   "confidence": "high",
   "checked_in": [
    {
     "source": "elements-indian-art",
     "location": "pdf p.54"
    }
   ]
  },
  {
   "from": "someshvar-iii",
   "type": "authored",
   "to": "abhilashitartha-chintamani",
   "source": "elements-indian-art",
   "location": "pdf p.54",
   "confidence": "high",
   "checked_in": [
    {
     "source": "elements-indian-art",
     "location": "pdf p.54"
    }
   ]
  },
  {
   "from": "bhuvandev",
   "type": "authored",
   "to": "aparajitaprccha",
   "source": "elements-indian-art",
   "location": "pdf p.54",
   "confidence": "high",
   "checked_in": [
    {
     "source": "elements-indian-art",
     "location": "pdf p.54"
    }
   ]
  },
  {
   "from": "hemadri",
   "type": "authored",
   "to": "chaturvarga-chintamani",
   "source": "elements-indian-art",
   "location": "pdf p.54",
   "confidence": "high",
   "checked_in": [
    {
     "source": "elements-indian-art",
     "location": "pdf p.54"
    }
   ]
  },
  {
   "from": "kirttivarman-i",
   "type": "sibling_of",
   "to": "mangalesh",
   "source": "epigraphia-indica",
   "location": "Vol. 7, appendix, Kielhorn's list of southern inscriptions (Badami cave inscription)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "epigraphia-indica",
     "location": "Vol. 7, appendix, Kielhorn's list of southern inscriptions (Badami cave inscription)"
    }
   ]
  },
  {
   "from": "shantanu",
   "type": "parent_of",
   "to": "bhishm",
   "source": "mahabharata-menon",
   "location": "Sambhava Parva, Canto 95 (pdf p.391-392)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.391-392)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ]
  },
  {
   "from": "ganga",
   "type": "parent_of",
   "to": "bhishm",
   "source": "mahabharata-menon",
   "location": "Sambhava Parva, Canto 95 (pdf p.391-392)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.391-392)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ]
  },
  {
   "from": "shantanu",
   "type": "spouse_of",
   "to": "ganga",
   "source": "mahabharata-menon",
   "location": "Sambhava Parva, Canto 95 (pdf p.391-392)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.391-392)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ]
  },
  {
   "from": "shantanu",
   "type": "spouse_of",
   "to": "satyavati",
   "source": "mahabharata-menon",
   "location": "Sambhava Parva, Canto 101 (pdf p.418)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 101 (pdf p.418)"
    }
   ]
  },
  {
   "from": "shantanu",
   "type": "parent_of",
   "to": "chitrangad",
   "source": "mahabharata-menon",
   "location": "Sambhava Parva, Canto 101 (pdf p.418)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 101 (pdf p.418)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ]
  },
  {
   "from": "satyavati",
   "type": "parent_of",
   "to": "chitrangad",
   "source": "mahabharata-menon",
   "location": "Sambhava Parva, Canto 101 (pdf p.418)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 101 (pdf p.418)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ]
  },
  {
   "from": "shantanu",
   "type": "parent_of",
   "to": "vichitravirya",
   "source": "mahabharata-menon",
   "location": "Sambhava Parva, Canto 101 (pdf p.418)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 101 (pdf p.418)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ]
  },
  {
   "from": "satyavati",
   "type": "parent_of",
   "to": "vichitravirya",
   "source": "mahabharata-menon",
   "location": "Sambhava Parva, Canto 101 (pdf p.418)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 101 (pdf p.418)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ]
  },
  {
   "from": "parashar",
   "type": "parent_of",
   "to": "vyas",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.255)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.255)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ]
  },
  {
   "from": "satyavati",
   "type": "parent_of",
   "to": "vyas",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.255)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.255)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ]
  },
  {
   "from": "vyas",
   "type": "parent_of",
   "to": "dhritarashtr",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ]
  },
  {
   "from": "vyas",
   "type": "parent_of",
   "to": "pandu",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ]
  },
  {
   "from": "vyas",
   "type": "parent_of",
   "to": "vidur",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ]
  },
  {
   "from": "ambika",
   "type": "parent_of",
   "to": "dhritarashtr",
   "source": "mahabharata-menon",
   "location": "Sambhava Parva, Canto 106 (pdf p.437-438)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 106 (pdf p.437-438)"
    }
   ]
  },
  {
   "from": "ambalika",
   "type": "parent_of",
   "to": "pandu",
   "source": "mahabharata-menon",
   "location": "Sambhava Parva, Canto 106 (pdf p.437-438)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 106 (pdf p.437-438)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 106"
    }
   ]
  },
  {
   "from": "vichitravirya",
   "type": "spouse_of",
   "to": "ambika",
   "source": "mahabharata-menon",
   "location": "Sambhava Parva, Canto 106 (pdf p.437-438)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 106 (pdf p.437-438)"
    }
   ]
  },
  {
   "from": "vichitravirya",
   "type": "spouse_of",
   "to": "ambalika",
   "source": "mahabharata-menon",
   "location": "Sambhava Parva, Canto 106 (pdf p.437-438)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 106 (pdf p.437-438)"
    }
   ]
  },
  {
   "from": "dharma",
   "type": "avatar_of",
   "to": "vidur",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    }
   ]
  },
  {
   "from": "dhritarashtr",
   "type": "spouse_of",
   "to": "gandhari",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    }
   ]
  },
  {
   "from": "dhritarashtr",
   "type": "parent_of",
   "to": "duryodhan",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    }
   ]
  },
  {
   "from": "dhritarashtr",
   "type": "parent_of",
   "to": "dushasan",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    }
   ]
  },
  {
   "from": "dhritarashtr",
   "type": "parent_of",
   "to": "yuyutsu",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ]
  },
  {
   "from": "gandhari",
   "type": "parent_of",
   "to": "duryodhan",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    }
   ]
  },
  {
   "from": "gandhari",
   "type": "parent_of",
   "to": "dushasan",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    }
   ]
  },
  {
   "from": "subal",
   "type": "parent_of",
   "to": "gandhari",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ]
  },
  {
   "from": "subal",
   "type": "parent_of",
   "to": "shakuni",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ]
  },
  {
   "from": "shakuni",
   "type": "sibling_of",
   "to": "gandhari",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ]
  },
  {
   "from": "duryodhan",
   "type": "sibling_of",
   "to": "dushasan",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    }
   ]
  },
  {
   "from": "pandu",
   "type": "spouse_of",
   "to": "kunti",
   "source": "mahabharata-menon",
   "location": "Sambhava Parva, Canto 95 (pdf p.391-392)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.391-392)"
    }
   ]
  },
  {
   "from": "pandu",
   "type": "spouse_of",
   "to": "madri",
   "source": "mahabharata-menon",
   "location": "Sambhava Parva, Canto 95 (pdf p.391-392)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.391-392)"
    }
   ]
  },
  {
   "from": "kunti",
   "type": "parent_of",
   "to": "yudhishthir",
   "source": "mahabharata-menon",
   "location": "Sambhava Parva, Canto 95 (pdf p.391-392)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.391-392)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ]
  },
  {
   "from": "kunti",
   "type": "parent_of",
   "to": "bhim",
   "source": "mahabharata-menon",
   "location": "Sambhava Parva, Canto 95 (pdf p.391-392)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.391-392)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ]
  },
  {
   "from": "kunti",
   "type": "parent_of",
   "to": "arjun",
   "source": "mahabharata-menon",
   "location": "Sambhava Parva, Canto 95 (pdf p.391-392)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.391-392)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ]
  },
  {
   "from": "kunti",
   "type": "parent_of",
   "to": "karn",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ]
  },
  {
   "from": "dharma",
   "type": "parent_of",
   "to": "yudhishthir",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ]
  },
  {
   "from": "indra",
   "type": "parent_of",
   "to": "arjun",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ]
  },
  {
   "from": "surya",
   "type": "parent_of",
   "to": "karn",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ]
  },
  {
   "from": "madri",
   "type": "parent_of",
   "to": "nakul",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ]
  },
  {
   "from": "madri",
   "type": "parent_of",
   "to": "sahdev",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ]
  },
  {
   "from": "ashwins",
   "type": "parent_of",
   "to": "nakul",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ]
  },
  {
   "from": "ashwins",
   "type": "parent_of",
   "to": "sahdev",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ]
  },
  {
   "from": "pandu",
   "type": "parent_of",
   "to": "yudhishthir",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ]
  },
  {
   "from": "pandu",
   "type": "parent_of",
   "to": "bhim",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ]
  },
  {
   "from": "pandu",
   "type": "parent_of",
   "to": "arjun",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ]
  },
  {
   "from": "pandu",
   "type": "parent_of",
   "to": "nakul",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ]
  },
  {
   "from": "pandu",
   "type": "parent_of",
   "to": "sahdev",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ]
  },
  {
   "from": "yudhishthir",
   "type": "sibling_of",
   "to": "bhim",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    }
   ]
  },
  {
   "from": "yudhishthir",
   "type": "sibling_of",
   "to": "arjun",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    }
   ]
  },
  {
   "from": "yudhishthir",
   "type": "sibling_of",
   "to": "nakul",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    }
   ]
  },
  {
   "from": "yudhishthir",
   "type": "sibling_of",
   "to": "sahdev",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    }
   ]
  },
  {
   "from": "bhim",
   "type": "sibling_of",
   "to": "arjun",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    }
   ]
  },
  {
   "from": "bhim",
   "type": "sibling_of",
   "to": "nakul",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    }
   ]
  },
  {
   "from": "bhim",
   "type": "sibling_of",
   "to": "sahdev",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    }
   ]
  },
  {
   "from": "arjun",
   "type": "sibling_of",
   "to": "nakul",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    }
   ]
  },
  {
   "from": "arjun",
   "type": "sibling_of",
   "to": "sahdev",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    }
   ]
  },
  {
   "from": "nakul",
   "type": "sibling_of",
   "to": "sahdev",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    }
   ]
  },
  {
   "from": "karn",
   "type": "sibling_of",
   "to": "arjun",
   "source": "mahabharata-menon",
   "location": "Introduction, Sanjay's lament (pdf p.35)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.35)"
    }
   ]
  },
  {
   "from": "draupadi",
   "type": "spouse_of",
   "to": "yudhishthir",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 2"
    }
   ]
  },
  {
   "from": "draupadi",
   "type": "spouse_of",
   "to": "bhim",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 2"
    }
   ]
  },
  {
   "from": "draupadi",
   "type": "spouse_of",
   "to": "arjun",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 2"
    }
   ]
  },
  {
   "from": "draupadi",
   "type": "spouse_of",
   "to": "nakul",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 2"
    }
   ]
  },
  {
   "from": "draupadi",
   "type": "spouse_of",
   "to": "sahdev",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 2"
    }
   ]
  },
  {
   "from": "drupad",
   "type": "parent_of",
   "to": "draupadi",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    }
   ]
  },
  {
   "from": "drupad",
   "type": "parent_of",
   "to": "dhrishtadyumn",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    }
   ]
  },
  {
   "from": "drupad",
   "type": "parent_of",
   "to": "shikhandi",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ]
  },
  {
   "from": "draupadi",
   "type": "sibling_of",
   "to": "dhrishtadyumn",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    }
   ]
  },
  {
   "from": "draupadi",
   "type": "sibling_of",
   "to": "shikhandi",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    }
   ]
  },
  {
   "from": "devaki",
   "type": "parent_of",
   "to": "krishna",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ]
  },
  {
   "from": "vasudev",
   "type": "parent_of",
   "to": "krishna",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ]
  },
  {
   "from": "vishnu",
   "type": "avatar_of",
   "to": "krishna",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ]
  },
  {
   "from": "balram",
   "type": "sibling_of",
   "to": "krishna",
   "source": "mahabharata-menon",
   "location": "Senodyoga Parva, Canto 1 (pdf p.2211)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Senodyoga Parva, Canto 1 (pdf p.2211)"
    }
   ]
  },
  {
   "from": "krishna",
   "type": "sibling_of",
   "to": "subhadra",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ]
  },
  {
   "from": "arjun",
   "type": "parent_of",
   "to": "abhimanyu",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ]
  },
  {
   "from": "subhadra",
   "type": "parent_of",
   "to": "abhimanyu",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ]
  },
  {
   "from": "bhim",
   "type": "parent_of",
   "to": "ghatotkach",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 61"
    }
   ]
  },
  {
   "from": "hidimbi",
   "type": "parent_of",
   "to": "ghatotkach",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 61"
    }
   ]
  },
  {
   "from": "dron",
   "type": "spouse_of",
   "to": "kripi",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    }
   ]
  },
  {
   "from": "dron",
   "type": "parent_of",
   "to": "ashwatthama",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    }
   ]
  },
  {
   "from": "kripi",
   "type": "parent_of",
   "to": "ashwatthama",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    }
   ]
  },
  {
   "from": "krip",
   "type": "sibling_of",
   "to": "kripi",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    }
   ]
  },
  {
   "from": "abhimanyu",
   "type": "spouse_of",
   "to": "uttara",
   "source": "mahabharata-menon",
   "location": "Sambhava Parva, Canto 95 (pdf p.393)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.393)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.51)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ]
  },
  {
   "from": "sanjay",
   "type": "serves",
   "to": "dhritarashtr",
   "source": "mahabharata-menon",
   "location": "Introduction, Dhritarashtr's lament (pdf p.36)",
   "confidence": "medium",
   "note": "Reports the war to him",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Dhritarashtr's lament (pdf p.36)"
    }
   ]
  },
  {
   "from": "bhishm",
   "type": "helped",
   "to": "shantanu",
   "source": "mahabharata-menon",
   "location": "Sambhava Parva, Canto 95 (pdf p.391-392)",
   "confidence": "high",
   "note": "Helps his father marry Satyavati",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.391-392)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ]
  },
  {
   "from": "vidur",
   "type": "helped",
   "to": "dhritarashtr",
   "source": "mahabharata-menon",
   "location": "Introduction, summary of the Parvas (pdf p.55)",
   "confidence": "high",
   "note": "Consoles him with a discourse on dharma after the war",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.55)"
    }
   ]
  },
  {
   "from": "krishna",
   "type": "helped",
   "to": "arjun",
   "source": "mahabharata-menon",
   "location": "Introduction, Sanjay's lament (pdf p.33)",
   "confidence": "high",
   "note": "Charioteer and counsellor",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.33)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Senodyoga Parva, Canto 8 (pdf p.2227)"
    }
   ]
  },
  {
   "from": "arjun",
   "type": "killed",
   "to": "jayadrath",
   "source": "mahabharata-menon",
   "location": "Introduction, Sanjay's lament (pdf p.34)",
   "confidence": "high",
   "note": "Fulfils a vow made after Abhimanyu's death",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.34)"
    }
   ]
  },
  {
   "from": "arjun",
   "type": "killed",
   "to": "karn",
   "source": "mahabharata-menon",
   "location": "Introduction, Sanjay's lament (pdf p.35)",
   "confidence": "high",
   "note": "In single combat",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.35)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.53)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Karna Parva, Section 5"
    }
   ]
  },
  {
   "from": "bhim",
   "type": "killed",
   "to": "dushasan",
   "source": "mahabharata-menon",
   "location": "Introduction, Sanjay's lament (pdf p.35)",
   "confidence": "high",
   "note": "Tears open his chest and drinks his blood, keeping a vow",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.35)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.53)"
    }
   ]
  },
  {
   "from": "bhim",
   "type": "killed",
   "to": "duryodhan",
   "source": "mahabharata-menon",
   "location": "Introduction, summary of the Parvas (pdf p.53)",
   "confidence": "medium",
   "note": "Breaks his thighs in a mace duel; Duryodhan is left to die of the wound",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.53)"
    }
   ]
  },
  {
   "from": "dhrishtadyumn",
   "type": "killed",
   "to": "dron",
   "source": "mahabharata-menon",
   "location": "Introduction, Sanjay's lament (pdf p.34)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.34)"
    }
   ]
  },
  {
   "from": "sahdev",
   "type": "killed",
   "to": "shakuni",
   "source": "mahabharata-menon",
   "location": "Introduction, Sanjay's lament (pdf p.35)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.35)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.53)"
    }
   ]
  },
  {
   "from": "yudhishthir",
   "type": "killed",
   "to": "shalya",
   "source": "mahabharata-menon",
   "location": "Introduction, Sanjay's lament (pdf p.35)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.35)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.53)"
    }
   ]
  },
  {
   "from": "karn",
   "type": "killed",
   "to": "ghatotkach",
   "source": "mahabharata-menon",
   "location": "Introduction, Sanjay's lament (pdf p.34)",
   "confidence": "medium",
   "note": "Uses Indra's Sakti on him; the text lists Ghatotkach's death in the Dron Parva",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.34)"
    }
   ]
  },
  {
   "from": "ashwatthama",
   "type": "killed",
   "to": "dhrishtadyumn",
   "source": "mahabharata-menon",
   "location": "Introduction, summary of the Parvas (pdf p.54)",
   "confidence": "high",
   "note": "With Krip and Kritavarma, in the night attack on the sleeping camp",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.54)"
    }
   ]
  },
  {
   "from": "karn",
   "type": "ally_of",
   "to": "duryodhan",
   "source": "mahabharata-menon",
   "location": "Sambhava Parva, Canto 138 (pdf p.553)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 138 (pdf p.553)"
    }
   ]
  },
  {
   "from": "shalya",
   "type": "serves",
   "to": "karn",
   "source": "mahabharata-menon",
   "location": "Senodyoga Parva, Canto 8 (pdf p.2227)",
   "confidence": "high",
   "note": "As his charioteer",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Senodyoga Parva, Canto 8 (pdf p.2227)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.53)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Udyoga Parva, Section 18"
    }
   ]
  },
  {
   "from": "jayadrath",
   "type": "abducted",
   "to": "draupadi",
   "source": "mahabharata-menon",
   "location": "Introduction, summary of the Parvas (pdf p.50)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.50)"
    }
   ]
  },
  {
   "from": "arjun",
   "type": "ally_of",
   "to": "krishna",
   "source": "mahabharata-menon",
   "location": "Introduction, Sanjay's lament (pdf p.33)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.33)"
    }
   ]
  },
  {
   "from": "bhishm",
   "type": "enemy_of",
   "to": "arjun",
   "source": "mahabharata-menon",
   "location": "Introduction, Sanjay's lament (pdf p.33)",
   "confidence": "medium",
   "note": "On opposing sides in the war; Arjun fells him with Shikhandi before him",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.33)"
    }
   ]
  },
  {
   "from": "bhishm",
   "type": "abducted",
   "to": "amba",
   "source": "mahabharata-menon",
   "location": "Ambopakhyana Parva, Canto 175 (pdf p.2694)",
   "confidence": "high",
   "note": "Carries off the Kasi princesses as brides for Vichitravirya",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ambopakhyana Parva, Canto 175 (pdf p.2694)"
    }
   ]
  },
  {
   "from": "amba",
   "type": "reborn_as",
   "to": "shikhandi",
   "source": "mahabharata-menon",
   "location": "Ambopakhyana Parva, Canto 195 (pdf p.2743)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ambopakhyana Parva, Canto 195 (pdf p.2743)"
    }
   ]
  },
  {
   "from": "dron",
   "type": "teacher_of",
   "to": "eklavya",
   "source": "mahabharata-menon",
   "location": "Sambhava Parva, Canto 134 (pdf p.538)",
   "confidence": "medium",
   "note": "Eklavya claims him as guru; Dron asks for his thumb as fee",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 134 (pdf p.538)"
    }
   ]
  },
  {
   "from": "bhim",
   "type": "killed",
   "to": "kichak",
   "source": "mahabharata-menon",
   "location": "Kichaka-Vadha Parva, Canto 22 (pdf p.2076)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Kichaka-Vadha Parva, Canto 22 (pdf p.2076)"
    }
   ]
  },
  {
   "from": "bhim",
   "type": "killed",
   "to": "hidimb",
   "source": "mahabharata-menon",
   "location": "Introduction, summary of the Parvas (pdf p.46)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.46)"
    }
   ]
  },
  {
   "from": "bhim",
   "type": "killed",
   "to": "baka",
   "source": "mahabharata-menon",
   "location": "Sambhava Parva, Canto 95 (pdf p.393)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.393)"
    }
   ]
  },
  {
   "from": "vishnu",
   "type": "avatar_of",
   "to": "varaha",
   "source": "mahabharata-menon",
   "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1889)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1889)"
    }
   ]
  },
  {
   "from": "vishnu",
   "type": "avatar_of",
   "to": "narasimha",
   "source": "mahabharata-menon",
   "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1889)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1889)"
    }
   ]
  },
  {
   "from": "vishnu",
   "type": "avatar_of",
   "to": "vamana",
   "source": "mahabharata-menon",
   "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1889)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1889)"
    }
   ]
  },
  {
   "from": "narasimha",
   "type": "killed",
   "to": "hiranyakashipu",
   "source": "mahabharata-menon",
   "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1889)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1889)"
    }
   ]
  },
  {
   "from": "kashyap",
   "type": "parent_of",
   "to": "vamana",
   "source": "mahabharata-menon",
   "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1889)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1889)"
    }
   ]
  },
  {
   "from": "aditi",
   "type": "parent_of",
   "to": "vamana",
   "source": "mahabharata-menon",
   "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1889)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1889)"
    }
   ]
  },
  {
   "from": "brihaspati",
   "type": "helped",
   "to": "vamana",
   "source": "mahabharata-menon",
   "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1890)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1890)"
    }
   ]
  },
  {
   "from": "aswapati",
   "type": "parent_of",
   "to": "savitri",
   "source": "mahabharata-ganguli",
   "location": "Vana Parva, Section 293",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-ganguli",
     "location": "Vana Parva, Section 293"
    }
   ]
  },
  {
   "from": "savitri",
   "type": "spouse_of",
   "to": "satyavan",
   "source": "mahabharata-ganguli",
   "location": "Vana Parva, Section 295",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-ganguli",
     "location": "Vana Parva, Section 295"
    }
   ]
  },
  {
   "from": "dharma",
   "type": "helped",
   "to": "draupadi",
   "source": "mahabharata-ganguli",
   "location": "Sabha Parva, Section 66",
   "confidence": "high",
   "note": "Unseen, he covers her with clothes as hers are dragged off",
   "checked_in": [
    {
     "source": "mahabharata-ganguli",
     "location": "Sabha Parva, Section 66"
    }
   ]
  },
  {
   "from": "dashrath",
   "type": "parent_of",
   "to": "ram",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    }
   ]
  },
  {
   "from": "kaushalya",
   "type": "parent_of",
   "to": "ram",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    }
   ]
  },
  {
   "from": "dashrath",
   "type": "parent_of",
   "to": "bharat",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    }
   ]
  },
  {
   "from": "kaikeyi",
   "type": "parent_of",
   "to": "bharat",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    }
   ]
  },
  {
   "from": "dashrath",
   "type": "parent_of",
   "to": "lakshman",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    }
   ]
  },
  {
   "from": "sumitra",
   "type": "parent_of",
   "to": "lakshman",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    }
   ]
  },
  {
   "from": "dashrath",
   "type": "parent_of",
   "to": "shatrughn",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    }
   ]
  },
  {
   "from": "sumitra",
   "type": "parent_of",
   "to": "shatrughn",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    }
   ]
  },
  {
   "from": "dashrath",
   "type": "spouse_of",
   "to": "kaushalya",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    }
   ]
  },
  {
   "from": "dashrath",
   "type": "spouse_of",
   "to": "kaikeyi",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    }
   ]
  },
  {
   "from": "dashrath",
   "type": "spouse_of",
   "to": "sumitra",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    }
   ]
  },
  {
   "from": "ram",
   "type": "sibling_of",
   "to": "lakshman",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    }
   ]
  },
  {
   "from": "ram",
   "type": "sibling_of",
   "to": "bharat",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    }
   ]
  },
  {
   "from": "ram",
   "type": "sibling_of",
   "to": "shatrughn",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    }
   ]
  },
  {
   "from": "bharat",
   "type": "sibling_of",
   "to": "shatrughn",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    }
   ]
  },
  {
   "from": "lakshman",
   "type": "sibling_of",
   "to": "shatrughn",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "note": "Twins",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    }
   ]
  },
  {
   "from": "bharat",
   "type": "sibling_of",
   "to": "lakshman",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    }
   ]
  },
  {
   "from": "manthara",
   "type": "serves",
   "to": "kaikeyi",
   "source": "valmiki",
   "location": "Ayodhya",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 275 (pdf p.1902)"
    }
   ]
  },
  {
   "from": "ram",
   "type": "spouse_of",
   "to": "sita",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    }
   ]
  },
  {
   "from": "lakshman",
   "type": "spouse_of",
   "to": "urmila",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section LXXII (Dutt)"
    }
   ]
  },
  {
   "from": "ram",
   "type": "parent_of",
   "to": "lav",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "high",
   "note": "Uttara Kanda is regarded by many scholars as a later addition",
   "checked_in": [
    {
     "source": "rao-iconography",
     "location": "Dasavatara chapter (pdf p.373)"
    }
   ]
  },
  {
   "from": "sita",
   "type": "parent_of",
   "to": "lav",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "high",
   "checked_in": [
    {
     "source": "rao-iconography",
     "location": "Dasavatara chapter (pdf p.373)"
    }
   ]
  },
  {
   "from": "ram",
   "type": "parent_of",
   "to": "kush",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "high",
   "checked_in": [
    {
     "source": "rao-iconography",
     "location": "Dasavatara chapter (pdf p.373)"
    }
   ]
  },
  {
   "from": "sita",
   "type": "parent_of",
   "to": "kush",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "high",
   "checked_in": [
    {
     "source": "rao-iconography",
     "location": "Dasavatara chapter (pdf p.373)"
    }
   ]
  },
  {
   "from": "lav",
   "type": "sibling_of",
   "to": "kush",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "high",
   "note": "Twins",
   "checked_in": [
    {
     "source": "rao-iconography",
     "location": "Dasavatara chapter (pdf p.373)"
    }
   ]
  },
  {
   "from": "janak",
   "type": "parent_of",
   "to": "sita",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "note": "Foster father; Sita was found in a furrow, so earth (Bhumi) is traditionally called her mother",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    }
   ]
  },
  {
   "from": "janak",
   "type": "parent_of",
   "to": "urmila",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section LXXI (Dutt)"
    }
   ]
  },
  {
   "from": "sita",
   "type": "sibling_of",
   "to": "urmila",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Ayodhya Kanda, Section CXVIII (Dutt)"
    }
   ]
  },
  {
   "from": "janak",
   "type": "rules",
   "to": "mithila",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XIII (Dutt)"
    }
   ]
  },
  {
   "from": "dashrath",
   "type": "rules",
   "to": "ayodhya",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section VI (Dutt)"
    }
   ]
  },
  {
   "from": "ram",
   "type": "rules",
   "to": "ayodhya",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 289 (pdf p.1946)"
    }
   ]
  },
  {
   "from": "vishnu",
   "type": "avatar_of",
   "to": "ram",
   "source": "valmiki",
   "location": "Bala, Uttara",
   "confidence": "high",
   "note": "Ram is called Vishnu's avatar in the Bala and Uttara kandas, which many scholars treat as later additions. Core kandas portray him as a human hero.",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 274 (pdf p.1899)"
    },
    {
     "source": "rao-iconography",
     "location": "Dasavatara chapter (pdf p.371-372)"
    }
   ]
  },
  {
   "from": "lakshmi",
   "type": "avatar_of",
   "to": "sita",
   "source": "valmiki",
   "location": "Yuddha, Uttara",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Yuddha Kanda, Section CXIX (Dutt)"
    }
   ]
  },
  {
   "from": "shesh",
   "type": "avatar_of",
   "to": "lakshman",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "medium",
   "checked_in": [
    {
     "source": "temple-rituals-murty",
     "location": "Tirunakshatra Utsavas (pdf p.21)"
    }
   ]
  },
  {
   "from": "vishnu",
   "type": "avatar_of",
   "to": "parshuram",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "rao-iconography",
     "location": "Dasavatara chapter (pdf p.371)"
    }
   ]
  },
  {
   "from": "vishnu",
   "type": "spouse_of",
   "to": "lakshmi",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high"
  },
  {
   "from": "surya",
   "type": "parent_of",
   "to": "sugriv",
   "source": "valmiki",
   "location": "Bala, Kishkindha",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XVII (Dutt)"
    }
   ]
  },
  {
   "from": "indra",
   "type": "parent_of",
   "to": "vali",
   "source": "valmiki",
   "location": "Bala, Kishkindha",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XVII (Dutt)"
    }
   ]
  },
  {
   "from": "vayu",
   "type": "parent_of",
   "to": "hanuman",
   "source": "valmiki",
   "location": "Kishkindha",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 280 (pdf p.1922)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Kishkindha Kanda, Section IV (Dutt)"
    }
   ]
  },
  {
   "from": "brahma",
   "type": "parent_of",
   "to": "jambavan",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "medium",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XVII (Dutt)"
    }
   ]
  },
  {
   "from": "vashishth",
   "type": "teacher_of",
   "to": "ram",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Ayodhya Kanda, Section CXI (Dutt)"
    }
   ]
  },
  {
   "from": "vishwamitr",
   "type": "teacher_of",
   "to": "ram",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "note": "Taught divine weapons",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XXVII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XXVIII (Dutt)"
    }
   ]
  },
  {
   "from": "vishwamitr",
   "type": "teacher_of",
   "to": "lakshman",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high"
  },
  {
   "from": "rishyashring",
   "type": "helped",
   "to": "dashrath",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "note": "Performed the sacrifice for sons",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XIII (Dutt)"
    }
   ]
  },
  {
   "from": "gautam",
   "type": "spouse_of",
   "to": "ahalya",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XLVIII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XLIX (Dutt)"
    }
   ]
  },
  {
   "from": "gautam",
   "type": "cursed",
   "to": "ahalya",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XLVIII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XLIX (Dutt)"
    }
   ]
  },
  {
   "from": "ram",
   "type": "helped",
   "to": "ahalya",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "note": "His arrival ends her curse",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XLVIII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XLIX (Dutt)"
    }
   ]
  },
  {
   "from": "agastya",
   "type": "helped",
   "to": "ram",
   "source": "valmiki",
   "location": "Aranya, Yuddha",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Aranya Kanda, Section XII (Dutt)"
    }
   ]
  },
  {
   "from": "valmiki",
   "type": "teacher_of",
   "to": "lav",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "high",
   "checked_in": [
    {
     "source": "rao-iconography",
     "location": "Dasavatara chapter (pdf p.373)"
    }
   ]
  },
  {
   "from": "valmiki",
   "type": "teacher_of",
   "to": "kush",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "high",
   "checked_in": [
    {
     "source": "rao-iconography",
     "location": "Dasavatara chapter (pdf p.373)"
    }
   ]
  },
  {
   "from": "valmiki",
   "type": "helped",
   "to": "sita",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "high",
   "note": "Shelters her in his hermitage",
   "checked_in": [
    {
     "source": "rao-iconography",
     "location": "Dasavatara chapter (pdf p.373)"
    }
   ]
  },
  {
   "from": "ram",
   "type": "ally_of",
   "to": "guh",
   "source": "valmiki",
   "location": "Ayodhya",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Ayodhya Kanda, Section L (Dutt)"
    }
   ]
  },
  {
   "from": "ram",
   "type": "helped",
   "to": "shabari",
   "source": "valmiki",
   "location": "Aranya",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Aranya Kanda, Sections LXXIV-LXXV (Dutt)"
    }
   ]
  },
  {
   "from": "shabari",
   "type": "helped",
   "to": "ram",
   "source": "valmiki",
   "location": "Aranya",
   "confidence": "high",
   "note": "Welcomes and hosts him at her hermitage by Lake Pampa",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Aranya Kanda, Section LXXIV (Dutt)"
    }
   ]
  },
  {
   "from": "vali",
   "type": "sibling_of",
   "to": "sugriv",
   "source": "valmiki",
   "location": "Kishkindha",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1913)"
    }
   ]
  },
  {
   "from": "vali",
   "type": "spouse_of",
   "to": "tara",
   "source": "valmiki",
   "location": "Kishkindha",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1913)"
    }
   ]
  },
  {
   "from": "vali",
   "type": "parent_of",
   "to": "angad",
   "source": "valmiki",
   "location": "Kishkindha",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 280 (pdf p.1920)"
    }
   ]
  },
  {
   "from": "tara",
   "type": "parent_of",
   "to": "angad",
   "source": "valmiki",
   "location": "Kishkindha",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Kishkindha Kanda, Section XXII (Dutt)"
    }
   ]
  },
  {
   "from": "sugriv",
   "type": "spouse_of",
   "to": "tara",
   "source": "valmiki",
   "location": "Yuddha",
   "confidence": "high",
   "note": "Takes Tara as wife after Vali's death; accounts differ on emphasis",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1914)"
    }
   ]
  },
  {
   "from": "kesari",
   "type": "spouse_of",
   "to": "anjana",
   "source": "valmiki",
   "location": "Kishkindha",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Kishkindha Kanda, Section LXVI (Dutt)"
    }
   ]
  },
  {
   "from": "anjana",
   "type": "parent_of",
   "to": "hanuman",
   "source": "valmiki",
   "location": "Kishkindha",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Kishkindha Kanda, Section LXVI (Dutt)"
    }
   ]
  },
  {
   "from": "kesari",
   "type": "parent_of",
   "to": "hanuman",
   "source": "valmiki",
   "location": "Kishkindha",
   "confidence": "medium",
   "note": "Kesari is the legal father; Vayu begot Hanuman by Anjana",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Tirtha-yatra Parva, Cantos 146-147 (pdf p.1517)"
    }
   ]
  },
  {
   "from": "vayu",
   "type": "parent_of",
   "to": "bhim",
   "source": "draft-seed",
   "location": "Mahabharata",
   "confidence": "high",
   "note": "Cross-epic link: Hanuman and Bhim are half-brothers through Vayu",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Tirtha-yatra Parva, Cantos 146-147 (pdf p.1517)"
    }
   ]
  },
  {
   "from": "hanuman",
   "type": "sibling_of",
   "to": "bhim",
   "source": "draft-seed",
   "location": "Mahabharata, Vana Parva",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Tirtha-yatra Parva, Cantos 146-147 (pdf p.1517)"
    }
   ]
  },
  {
   "from": "vali",
   "type": "rules",
   "to": "kishkindha",
   "source": "valmiki",
   "location": "Kishkindha",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1913)"
    }
   ]
  },
  {
   "from": "sugriv",
   "type": "rules",
   "to": "kishkindha",
   "source": "valmiki",
   "location": "Kishkindha",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1914)"
    }
   ]
  },
  {
   "from": "ram",
   "type": "killed",
   "to": "vali",
   "source": "valmiki",
   "location": "Kishkindha",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1914)"
    }
   ]
  },
  {
   "from": "ram",
   "type": "ally_of",
   "to": "sugriv",
   "source": "valmiki",
   "location": "Kishkindha",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1913)"
    }
   ]
  },
  {
   "from": "hanuman",
   "type": "serves",
   "to": "sugriv",
   "source": "valmiki",
   "location": "Kishkindha",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1912)"
    }
   ]
  },
  {
   "from": "hanuman",
   "type": "serves",
   "to": "ram",
   "source": "valmiki",
   "location": "Kishkindha, Sundara, Yuddha",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 280 (pdf p.1922)"
    }
   ]
  },
  {
   "from": "hanuman",
   "type": "helped",
   "to": "sita",
   "source": "valmiki",
   "location": "Sundara",
   "confidence": "high",
   "note": "Finds her in Lanka and returns with her jewel as proof",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 280 (pdf p.1922)"
    }
   ]
  },
  {
   "from": "jambavan",
   "type": "ally_of",
   "to": "ram",
   "source": "valmiki",
   "location": "Kishkindha, Yuddha",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 281 (pdf p.1923)"
    }
   ]
  },
  {
   "from": "nal",
   "type": "helped",
   "to": "ram",
   "source": "valmiki",
   "location": "Yuddha",
   "confidence": "high",
   "note": "Builds the bridge to Lanka",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 281 (pdf p.1925)"
    }
   ]
  },
  {
   "from": "angad",
   "type": "serves",
   "to": "ram",
   "source": "valmiki",
   "location": "Yuddha",
   "confidence": "high",
   "note": "Envoy to Ravan",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 281 (pdf p.1926)"
    }
   ]
  },
  {
   "from": "sampati",
   "type": "sibling_of",
   "to": "jatayu",
   "source": "valmiki",
   "location": "Kishkindha",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 277 (pdf p.1908)"
    }
   ]
  },
  {
   "from": "sampati",
   "type": "helped",
   "to": "ram",
   "source": "valmiki",
   "location": "Kishkindha",
   "confidence": "high",
   "note": "Tells the vanaras where Sita is",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 280 (pdf p.1922)"
    }
   ]
  },
  {
   "from": "jatayu",
   "type": "ally_of",
   "to": "dashrath",
   "source": "valmiki",
   "location": "Aranya",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 277 (pdf p.1908)"
    }
   ]
  },
  {
   "from": "jatayu",
   "type": "helped",
   "to": "sita",
   "source": "valmiki",
   "location": "Aranya",
   "confidence": "high",
   "note": "Fights Ravan during the abduction",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 277 (pdf p.1908)"
    }
   ]
  },
  {
   "from": "kabandh",
   "type": "helped",
   "to": "ram",
   "source": "valmiki",
   "location": "Aranya",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Kishkindha Kanda, Section IV (Dutt)"
    }
   ]
  },
  {
   "from": "vishrava",
   "type": "parent_of",
   "to": "ravan",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 279 (pdf p.1918)"
    }
   ]
  },
  {
   "from": "kaikasi",
   "type": "parent_of",
   "to": "ravan",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Uttara Kanda, Section IX (Dutt)"
    }
   ]
  },
  {
   "from": "vishrava",
   "type": "parent_of",
   "to": "kumbhkaran",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1896)"
    }
   ]
  },
  {
   "from": "kaikasi",
   "type": "parent_of",
   "to": "kumbhkaran",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Uttara Kanda, Section IX (Dutt)"
    }
   ]
  },
  {
   "from": "vishrava",
   "type": "parent_of",
   "to": "vibhishan",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1896)"
    }
   ]
  },
  {
   "from": "kaikasi",
   "type": "parent_of",
   "to": "vibhishan",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Uttara Kanda, Section IX (Dutt)"
    }
   ]
  },
  {
   "from": "vishrava",
   "type": "parent_of",
   "to": "shurpanakha",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1896)"
    }
   ]
  },
  {
   "from": "kaikasi",
   "type": "parent_of",
   "to": "shurpanakha",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Uttara Kanda, Section IX (Dutt)"
    }
   ]
  },
  {
   "from": "vishrava",
   "type": "parent_of",
   "to": "kuber",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Uttara Kanda, Section IX (Dutt)"
    }
   ]
  },
  {
   "from": "vishrava",
   "type": "spouse_of",
   "to": "kaikasi",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Uttara Kanda, Section IX (Dutt)"
    }
   ]
  },
  {
   "from": "ravan",
   "type": "sibling_of",
   "to": "kumbhkaran",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1896)"
    }
   ]
  },
  {
   "from": "ravan",
   "type": "sibling_of",
   "to": "vibhishan",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1896)"
    }
   ]
  },
  {
   "from": "ravan",
   "type": "sibling_of",
   "to": "shurpanakha",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1903)"
    }
   ]
  },
  {
   "from": "kumbhkaran",
   "type": "sibling_of",
   "to": "vibhishan",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1896)"
    }
   ]
  },
  {
   "from": "ravan",
   "type": "sibling_of",
   "to": "kuber",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "high",
   "note": "Half-siblings through Vishrava",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 274 (pdf p.1898)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Uttara Kanda, Section IX (Dutt)"
    }
   ]
  },
  {
   "from": "ravan",
   "type": "spouse_of",
   "to": "mandodari",
   "source": "valmiki",
   "location": "Sundara, Yuddha",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 279 (pdf p.1918)"
    }
   ]
  },
  {
   "from": "ravan",
   "type": "parent_of",
   "to": "indrajit",
   "source": "valmiki",
   "location": "Sundara, Yuddha",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 286 (pdf p.1936)"
    }
   ]
  },
  {
   "from": "mandodari",
   "type": "parent_of",
   "to": "indrajit",
   "source": "valmiki",
   "location": "Sundara, Yuddha",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Uttara Kanda, Section XII (Dutt)"
    }
   ]
  },
  {
   "from": "ravan",
   "type": "rules",
   "to": "lanka",
   "source": "valmiki",
   "location": "Sundara, Yuddha",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 274 (pdf p.1898)"
    }
   ]
  },
  {
   "from": "kuber",
   "type": "rules",
   "to": "lanka",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "high",
   "note": "Ruled before Ravan seized it",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1895)"
    }
   ]
  },
  {
   "from": "vibhishan",
   "type": "rules",
   "to": "lanka",
   "source": "valmiki",
   "location": "Yuddha",
   "confidence": "high",
   "note": "Crowned after the war",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 289 (pdf p.1943)"
    }
   ]
  },
  {
   "from": "vibhishan",
   "type": "ally_of",
   "to": "ram",
   "source": "valmiki",
   "location": "Yuddha",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 281 (pdf p.1925)"
    }
   ]
  },
  {
   "from": "brahma",
   "type": "helped",
   "to": "ravan",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "high",
   "note": "Granted boons",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1897)"
    }
   ]
  },
  {
   "from": "ravan",
   "type": "enemy_of",
   "to": "ram",
   "source": "valmiki",
   "location": "Aranya, Yuddha",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 288 (pdf p.1942)"
    }
   ]
  },
  {
   "from": "ram",
   "type": "killed",
   "to": "ravan",
   "source": "valmiki",
   "location": "Yuddha",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 288 (pdf p.1942)"
    }
   ]
  },
  {
   "from": "ram",
   "type": "killed",
   "to": "kumbhkaran",
   "source": "valmiki",
   "location": "Yuddha",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Yuddha Kanda, Section LXVIII (Dutt)"
    }
   ],
   "variant": true,
   "note": "In the Mahabharata version Lakshman kills him instead"
  },
  {
   "from": "lakshman",
   "type": "killed",
   "to": "indrajit",
   "source": "valmiki",
   "location": "Yuddha",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 287 (pdf p.1939)"
    }
   ]
  },
  {
   "from": "ram",
   "type": "killed",
   "to": "tadka",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XXVI (Dutt)"
    }
   ]
  },
  {
   "from": "ram",
   "type": "killed",
   "to": "marich",
   "source": "valmiki",
   "location": "Aranya",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 276 (pdf p.1906)"
    }
   ]
  },
  {
   "from": "tadka",
   "type": "parent_of",
   "to": "marich",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XXV (Dutt)"
    }
   ]
  },
  {
   "from": "lakshman",
   "type": "enemy_of",
   "to": "shurpanakha",
   "source": "valmiki",
   "location": "Aranya",
   "confidence": "high",
   "note": "Mutilates her after she attacks Sita",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1903)"
    }
   ]
  },
  {
   "from": "marich",
   "type": "serves",
   "to": "ravan",
   "source": "valmiki",
   "location": "Aranya",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 276 (pdf p.1905)"
    }
   ]
  },
  {
   "from": "ravan",
   "type": "abducted",
   "to": "sita",
   "source": "valmiki",
   "location": "Aranya",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 276 (pdf p.1907)"
    }
   ]
  },
  {
   "from": "vishwamitr",
   "type": "helped",
   "to": "ram",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XXVII (Dutt)"
    }
   ]
  },
  {
   "from": "parshuram",
   "type": "enemy_of",
   "to": "ram",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "medium",
   "note": "A brief confrontation after the bow is broken; he yields and withdraws",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section LXXIV (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section LXXVI (Dutt)"
    }
   ]
  },
  {
   "from": "gautam",
   "type": "cursed",
   "to": "indra",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XLVIII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XLIX (Dutt)"
    }
   ]
  },
  {
   "from": "pushpotkata",
   "type": "parent_of",
   "to": "ravan",
   "source": "mahabharata-menon",
   "location": "Ramopakhyana Parva, Canto 273 (pdf p.1896)",
   "confidence": "high",
   "variant": true,
   "note": "Valmiki's tradition gives Kaikasi as the mother (not checked here)",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1896)"
    }
   ]
  },
  {
   "from": "pushpotkata",
   "type": "parent_of",
   "to": "kumbhkaran",
   "source": "mahabharata-menon",
   "location": "Ramopakhyana Parva, Canto 273 (pdf p.1896)",
   "confidence": "high",
   "variant": true,
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1896)"
    }
   ]
  },
  {
   "from": "malini",
   "type": "parent_of",
   "to": "vibhishan",
   "source": "mahabharata-menon",
   "location": "Ramopakhyana Parva, Canto 273 (pdf p.1896)",
   "confidence": "high",
   "variant": true,
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1896)"
    }
   ]
  },
  {
   "from": "raka",
   "type": "parent_of",
   "to": "khar",
   "source": "mahabharata-menon",
   "location": "Ramopakhyana Parva, Canto 273 (pdf p.1896)",
   "confidence": "high",
   "variant": true,
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1896)"
    }
   ]
  },
  {
   "from": "raka",
   "type": "parent_of",
   "to": "shurpanakha",
   "source": "mahabharata-menon",
   "location": "Ramopakhyana Parva, Canto 273 (pdf p.1896)",
   "confidence": "high",
   "variant": true,
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1896)"
    }
   ]
  },
  {
   "from": "vishrava",
   "type": "parent_of",
   "to": "khar",
   "source": "mahabharata-menon",
   "location": "Ramopakhyana Parva, Canto 273 (pdf p.1896)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1896)"
    }
   ]
  },
  {
   "from": "khar",
   "type": "sibling_of",
   "to": "shurpanakha",
   "source": "mahabharata-menon",
   "location": "Ramopakhyana Parva, Canto 273 (pdf p.1896)",
   "confidence": "high",
   "note": "Twins",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1896)"
    }
   ]
  },
  {
   "from": "ram",
   "type": "killed",
   "to": "khar",
   "source": "mahabharata-menon",
   "location": "Ramopakhyana Parva, Canto 272 (pdf p.1903)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1903)"
    }
   ]
  },
  {
   "from": "lakshman",
   "type": "killed",
   "to": "kumbhkaran",
   "source": "mahabharata-menon",
   "location": "Ramopakhyana Parva, Canto 285 (pdf p.1935)",
   "confidence": "high",
   "variant": true,
   "note": "With a Brahmastra. The Valmiki tradition has Ram kill him (not checked here)",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 285 (pdf p.1935)"
    }
   ]
  },
  {
   "from": "kuber",
   "type": "cursed",
   "to": "ravan",
   "source": "mahabharata-menon",
   "location": "Ramopakhyana Parva, Canto 274 (pdf p.1898)",
   "confidence": "high",
   "note": "For seizing the Pushpaka chariot: it will carry only the man who kills him",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 274 (pdf p.1898)"
    }
   ]
  },
  {
   "from": "kuber",
   "type": "parent_of",
   "to": "nalkuber",
   "source": "mahabharata-menon",
   "location": "Ramopakhyana Parva, Canto 272 (pdf p.1895)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1895)"
    }
   ]
  },
  {
   "from": "nalkuber",
   "type": "cursed",
   "to": "ravan",
   "source": "mahabharata-menon",
   "location": "Ramopakhyana Parva, Canto 278 (pdf p.1915)",
   "confidence": "high",
   "note": "A curse that protects Sita",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1915)"
    }
   ]
  },
  {
   "from": "trijata",
   "type": "helped",
   "to": "sita",
   "source": "mahabharata-menon",
   "location": "Ramopakhyana Parva, Canto 278 (pdf p.1915)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1915)"
    }
   ]
  },
  {
   "from": "avindhya",
   "type": "helped",
   "to": "sita",
   "source": "mahabharata-menon",
   "location": "Ramopakhyana Parva, Canto 278 (pdf p.1915)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1915)"
    }
   ]
  },
  {
   "from": "avindhya",
   "type": "serves",
   "to": "ravan",
   "source": "mahabharata-menon",
   "location": "Ramopakhyana Parva, Canto 287 (pdf p.1939)",
   "confidence": "high",
   "note": "Minister, but wishes Ram well",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 287 (pdf p.1939)"
    }
   ]
  },
  {
   "from": "vayu",
   "type": "helped",
   "to": "sita",
   "source": "mahabharata-menon",
   "location": "Ramopakhyana Parva, Canto 289 (pdf p.1944)",
   "confidence": "high",
   "note": "Speaks from the sky to vouch for her purity",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 289 (pdf p.1944)"
    }
   ]
  },
  {
   "from": "latina",
   "type": "type_of",
   "to": "nagara",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "shekhari",
   "type": "type_of",
   "to": "nagara",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "bhumija",
   "type": "type_of",
   "to": "nagara",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "phamsana",
   "type": "type_of",
   "to": "nagara",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "valabhi",
   "type": "type_of",
   "to": "nagara",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "shikhara",
   "type": "used_in",
   "to": "nagara",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "amalaka",
   "type": "used_in",
   "to": "nagara",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "kalasha",
   "type": "used_in",
   "to": "nagara",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "lata",
   "type": "used_in",
   "to": "nagara",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "bhumi",
   "type": "used_in",
   "to": "nagara",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "urah-shringa",
   "type": "used_in",
   "to": "nagara",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "venukosha",
   "type": "used_in",
   "to": "nagara",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "kuta-stambha",
   "type": "used_in",
   "to": "nagara",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "vedibandha",
   "type": "used_in",
   "to": "nagara",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "pitha",
   "type": "used_in",
   "to": "nagara",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "mula-prasada",
   "type": "used_in",
   "to": "nagara",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "prasada",
   "type": "used_in",
   "to": "nagara",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "vimana",
   "type": "used_in",
   "to": "dravida",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "alpa-vimana",
   "type": "used_in",
   "to": "dravida",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "tala",
   "type": "used_in",
   "to": "dravida",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "hara",
   "type": "used_in",
   "to": "dravida",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "harantara",
   "type": "used_in",
   "to": "dravida",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "kuta",
   "type": "used_in",
   "to": "dravida",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "shala",
   "type": "used_in",
   "to": "dravida",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "panjara",
   "type": "used_in",
   "to": "dravida",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "kapota",
   "type": "used_in",
   "to": "dravida",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "adhishthana",
   "type": "used_in",
   "to": "dravida",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "gopura",
   "type": "used_in",
   "to": "dravida",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "urah-shringa",
   "type": "used_in",
   "to": "shekhari",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "lata",
   "type": "used_in",
   "to": "latina",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "amalaka",
   "type": "part_of",
   "to": "shikhara",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.112"
    }
   ]
  },
  {
   "from": "lata",
   "type": "part_of",
   "to": "shikhara",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "bhumi",
   "type": "part_of",
   "to": "shikhara",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.118"
    }
   ]
  },
  {
   "from": "urah-shringa",
   "type": "part_of",
   "to": "shikhara",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "venukosha",
   "type": "part_of",
   "to": "shikhara",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "tala",
   "type": "part_of",
   "to": "vimana",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "hara",
   "type": "part_of",
   "to": "vimana",
   "source": "hardy",
   "location": "pdf p.20",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.20"
    }
   ]
  },
  {
   "from": "harantara",
   "type": "part_of",
   "to": "hara",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "kuta",
   "type": "part_of",
   "to": "hara",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.20"
    }
   ]
  },
  {
   "from": "shala",
   "type": "part_of",
   "to": "hara",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.20"
    }
   ]
  },
  {
   "from": "panjara",
   "type": "part_of",
   "to": "hara",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    },
    {
     "source": "hardy",
     "location": "pdf p.20"
    }
   ]
  },
  {
   "from": "panjara",
   "type": "type_of",
   "to": "shala",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "note": "The panjara is the end of a shala",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "mukhamandapa",
   "type": "type_of",
   "to": "mandapa",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "mahamandapa",
   "type": "type_of",
   "to": "mandapa",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "ardhamandapa",
   "type": "type_of",
   "to": "mandapa",
   "source": "eita-south",
   "location": "pdf p.26",
   "confidence": "high",
   "checked_in": [
    {
     "source": "eita-south",
     "location": "pdf p.26"
    }
   ]
  },
  {
   "from": "gudhamandapa",
   "type": "type_of",
   "to": "mandapa",
   "source": "eita-south",
   "location": "pdf p.26",
   "confidence": "high",
   "checked_in": [
    {
     "source": "eita-south",
     "location": "pdf p.26"
    }
   ]
  },
  {
   "from": "antarala",
   "type": "in_front_of",
   "to": "garbhagriha",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "mandapa",
   "type": "in_front_of",
   "to": "garbhagriha",
   "source": "hardy",
   "location": "pdf p.20",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.20"
    }
   ]
  },
  {
   "from": "antarala",
   "type": "in_front_of",
   "to": "mandapa",
   "source": "hardy",
   "location": "pdf p.95",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.95"
    }
   ]
  },
  {
   "from": "sandhara",
   "type": "equivalent_to",
   "to": "nirandhara",
   "source": "hardy",
   "location": "pdf p.101",
   "confidence": "high",
   "note": "Opposites: a sandhara plan has an internal ambulatory, a nirandhara one has none",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.101"
    }
   ]
  },
  {
   "from": "gopura",
   "type": "equivalent_to",
   "to": "pratoli",
   "source": "hardy",
   "location": "pdf p.107",
   "confidence": "high",
   "note": "Hardy treats the northern pratoli and the southern gopura as counterparts",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.107"
    }
   ]
  },
  {
   "from": "shuka-nasa",
   "type": "used_in",
   "to": "nagara",
   "source": "hardy",
   "location": "pdf p.136",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.136"
    }
   ]
  },
  {
   "from": "shuka-nasa",
   "type": "used_in",
   "to": "dravida",
   "source": "hardy",
   "location": "pdf p.136",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.136"
    }
   ]
  },
  {
   "from": "mula-prasada",
   "type": "equivalent_to",
   "to": "vimana",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "note": "The core shrine building: mula-prasada in Nagara, vimana in Dravida",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "pradakshina-patha",
   "type": "part_of",
   "to": "sandhara",
   "source": "hardy",
   "location": "pdf p.101",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.101"
    }
   ]
  },
  {
   "from": "jagati",
   "type": "used_in",
   "to": "dravida",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "note": "Also the lowest moulding of a Dravida adhishthana",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "kuta-stambha",
   "type": "used_in",
   "to": "bhumija",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "gavaksha",
   "type": "part_of",
   "to": "panjara",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "kuta-stambha",
   "type": "type_of",
   "to": "stambha",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "ratha",
   "type": "used_in",
   "to": "dravida",
   "source": "hardy",
   "location": "pdf p.212",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.212"
    }
   ]
  },
  {
   "from": "dvi-tala",
   "type": "used_in",
   "to": "dravida",
   "source": "hardy",
   "location": "pdf p.214",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.214"
    }
   ]
  },
  {
   "from": "chatus-tala",
   "type": "used_in",
   "to": "dravida",
   "source": "hardy",
   "location": "pdf p.216",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.216"
    }
   ]
  },
  {
   "from": "prati",
   "type": "used_in",
   "to": "dravida",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "monolithic-temple",
   "type": "used_in",
   "to": "dravida",
   "source": "hardy",
   "location": "pdf p.91",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.91"
    }
   ]
  },
  {
   "from": "monolithic-temple",
   "type": "used_in",
   "to": "nagara",
   "source": "hardy",
   "location": "pdf p.91",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.91"
    }
   ]
  },
  {
   "from": "stellate-plan",
   "type": "used_in",
   "to": "karnata-dravida",
   "source": "hardy",
   "location": "pdf p.229",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.229"
    }
   ]
  },
  {
   "from": "stellate-plan",
   "type": "used_in",
   "to": "bhumija",
   "source": "hardy",
   "location": "pdf p.229",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.229"
    },
    {
     "source": "hardy",
     "location": "pdf p.231"
    }
   ]
  },
  {
   "from": "stellate-plan",
   "type": "used_in",
   "to": "hoysala-style",
   "source": "hardy",
   "location": "pdf p.231",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.231"
    }
   ]
  },
  {
   "from": "jagati",
   "type": "used_in",
   "to": "hoysala-style",
   "source": "hardy",
   "location": "pdf p.231",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.231"
    }
   ]
  },
  {
   "from": "prati-bhadra",
   "type": "used_in",
   "to": "karnata-dravida",
   "source": "hardy",
   "location": "pdf p.228",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.228"
    }
   ]
  },
  {
   "from": "panjara-stambha",
   "type": "type_of",
   "to": "stambha",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "double-staggered-shala",
   "type": "type_of",
   "to": "shala",
   "source": "hardy",
   "location": "pdf p.229",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.229"
    }
   ]
  },
  {
   "from": "mishraka",
   "type": "used_in",
   "to": "karnata-dravida",
   "source": "hardy",
   "location": "pdf p.230",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.230"
    }
   ]
  },
  {
   "from": "hoysala-style",
   "type": "type_of",
   "to": "karnata-dravida",
   "source": "hardy",
   "location": "pdf p.231",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.231"
    }
   ]
  },
  {
   "from": "kumbha",
   "type": "part_of",
   "to": "vedibandha",
   "source": "hardy",
   "location": "pdf p.148",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.148"
    }
   ]
  },
  {
   "from": "kalasha",
   "type": "part_of",
   "to": "vedibandha",
   "source": "hardy",
   "location": "pdf p.148",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.148"
    }
   ]
  },
  {
   "from": "kapotali",
   "type": "part_of",
   "to": "vedibandha",
   "source": "hardy",
   "location": "pdf p.148",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.148"
    }
   ]
  },
  {
   "from": "khura",
   "type": "part_of",
   "to": "kumbha",
   "source": "hardy",
   "location": "pdf p.149",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.149"
    }
   ]
  },
  {
   "from": "chippika",
   "type": "part_of",
   "to": "varandika",
   "source": "hardy",
   "location": "pdf p.149",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.149"
    }
   ]
  },
  {
   "from": "pattika",
   "type": "part_of",
   "to": "varandika",
   "source": "hardy",
   "location": "pdf p.149",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.149"
    }
   ]
  },
  {
   "from": "tula-pitha",
   "type": "part_of",
   "to": "varandika",
   "source": "hardy",
   "location": "pdf p.149",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.149"
    }
   ]
  },
  {
   "from": "kapotali",
   "type": "part_of",
   "to": "varandika",
   "source": "hardy",
   "location": "pdf p.149",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.149"
    }
   ]
  },
  {
   "from": "chippika",
   "type": "equivalent_to",
   "to": "vedika",
   "source": "hardy",
   "location": "pdf p.149",
   "confidence": "high",
   "note": "Hardy: the chippika matches the Dravida vedika",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.149"
    }
   ]
  },
  {
   "from": "antarapatta",
   "type": "part_of",
   "to": "pitha",
   "source": "hardy",
   "location": "pdf p.149",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.149"
    }
   ]
  },
  {
   "from": "grasa-mukha",
   "type": "part_of",
   "to": "pitha",
   "source": "hardy",
   "location": "pdf p.149",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.149"
    }
   ]
  },
  {
   "from": "gaja-pitha",
   "type": "part_of",
   "to": "pitha",
   "source": "hardy",
   "location": "pdf p.149",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.149"
    }
   ]
  },
  {
   "from": "nara-pitha",
   "type": "part_of",
   "to": "pitha",
   "source": "hardy",
   "location": "pdf p.149",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.149"
    }
   ]
  },
  {
   "from": "jangha",
   "type": "used_in",
   "to": "nagara",
   "source": "hardy",
   "location": "pdf p.149",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.149"
    }
   ]
  },
  {
   "from": "bhitta",
   "type": "part_of",
   "to": "vedibandha",
   "source": "hardy",
   "location": "pdf p.148",
   "confidence": "high",
   "note": "The plain course beneath the three standard mouldings",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.148"
    }
   ]
  },
  {
   "from": "rekha-deul",
   "type": "equivalent_to",
   "to": "latina",
   "source": "hardy",
   "location": "pdf p.118",
   "confidence": "high",
   "note": "Orissan name for the Latina",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.118"
    }
   ]
  },
  {
   "from": "pidha-deul",
   "type": "equivalent_to",
   "to": "phamsana",
   "source": "hardy",
   "location": "pdf p.127",
   "confidence": "high",
   "note": "Orissan name for the Phamsana",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.127"
    }
   ]
  },
  {
   "from": "jagamohana",
   "type": "equivalent_to",
   "to": "mandapa",
   "source": "hardy",
   "location": "pdf p.203",
   "confidence": "high",
   "note": "Orissan name for the hall",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.203"
    }
   ]
  },
  {
   "from": "khakhara",
   "type": "equivalent_to",
   "to": "valabhi",
   "source": "hardy",
   "location": "pdf p.200",
   "confidence": "high",
   "note": "Orissan name for the Valabhi",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.200"
    }
   ]
  },
  {
   "from": "ghanta",
   "type": "used_in",
   "to": "pidha-deul",
   "source": "hardy",
   "location": "pdf p.127",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.127"
    }
   ]
  },
  {
   "from": "samvarana",
   "type": "type_of",
   "to": "phamsana",
   "source": "hardy",
   "location": "pdf p.149",
   "confidence": "high",
   "note": "A composite Phamsana roof",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.149"
    },
    {
     "source": "hardy",
     "location": "pdf p.127"
    }
   ]
  },
  {
   "from": "ghata-pallava",
   "type": "type_of",
   "to": "stambha",
   "source": "hardy",
   "location": "pdf p.157",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.157"
    }
   ]
  },
  {
   "from": "kandhara",
   "type": "part_of",
   "to": "adhishthana",
   "source": "eita-south",
   "location": "pdf p.26",
   "confidence": "high",
   "checked_in": [
    {
     "source": "eita-south",
     "location": "pdf p.26"
    }
   ]
  },
  {
   "from": "kapotabandha",
   "type": "type_of",
   "to": "adhishthana",
   "source": "eita-south",
   "location": "pdf p.29",
   "confidence": "high",
   "checked_in": [
    {
     "source": "eita-south",
     "location": "pdf p.29"
    }
   ]
  },
  {
   "from": "darpana",
   "type": "part_of",
   "to": "rucaka-pillar",
   "source": "eita-south",
   "location": "pdf p.32",
   "confidence": "high",
   "checked_in": [
    {
     "source": "eita-south",
     "location": "pdf p.32"
    }
   ]
  },
  {
   "from": "rucaka-pillar",
   "type": "type_of",
   "to": "stambha",
   "source": "eita-south",
   "location": "pdf p.26",
   "confidence": "high",
   "checked_in": [
    {
     "source": "eita-south",
     "location": "pdf p.26"
    },
    {
     "source": "eita-south",
     "location": "pdf p.32"
    }
   ]
  },
  {
   "from": "karna",
   "type": "used_in",
   "to": "latina",
   "source": "eita-south",
   "location": "pdf p.26",
   "confidence": "high",
   "checked_in": [
    {
     "source": "eita-south",
     "location": "pdf p.26"
    }
   ]
  },
  {
   "from": "upapitha",
   "type": "equivalent_to",
   "to": "pitha",
   "source": "hardy",
   "location": "pdf p.248 (glossary)",
   "confidence": "high",
   "note": "Hardy's glossary lists both for Nagara; the text and the early Chalukya sources tie upapitha to the Dravida base",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.248 (glossary)"
    }
   ]
  },
  {
   "from": "karnata-dravida",
   "type": "type_of",
   "to": "dravida",
   "source": "hardy",
   "location": "pdf p.74",
   "confidence": "high",
   "checked_in": [
    {
     "source": "hardy",
     "location": "pdf p.74"
    }
   ]
  },
  {
   "from": "makara-torana",
   "type": "part_of",
   "to": "devakostha",
   "source": "eita-south",
   "location": "pdf p.29",
   "confidence": "high",
   "checked_in": [
    {
     "source": "eita-south",
     "location": "pdf p.29"
    }
   ]
  }
 ],
 "stories": [
  {
   "id": "bhishm-vow",
   "title": "Shantanu, Ganga and Bhishm's vow",
   "kanda": "Sambhava Parva",
   "summary": "Shantanu marries Ganga, who bears Devavrata and then leaves him. Devavrata, later called Bhishm for his solemn vow, helps his father marry Satyavati.",
   "characters": [
    "shantanu",
    "ganga",
    "bhishm",
    "satyavati"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.391-392)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "vyas-widows",
   "title": "Vyas fathers the heirs",
   "kanda": "Sambhava Parva",
   "summary": "After Vichitravirya's death Satyavati asks Vyas to father heirs on his widows. Ambika bears the blind Dhritarashtr, and Ambalika, who turns pale at the sight of Vyas, bears Pandu.",
   "characters": [
    "satyavati",
    "vyas",
    "vichitravirya",
    "ambika",
    "ambalika",
    "dhritarashtr",
    "pandu"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 106 (pdf p.437-438)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "pandavas-birth",
   "title": "The birth of the Pandavas and the death of Pandu",
   "kanda": "Sambhava Parva",
   "summary": "Under a curse, Pandu asks Kunti to bear sons by gods. She bears Yudhishthir by Dharma, Bhim by Vayu and Arjun by Indra, and Madri bears the twins by the Ashwins. Pandu dies when he embraces Madri, and Madri burns herself on his pyre.",
   "characters": [
    "pandu",
    "kunti",
    "madri",
    "dharma",
    "vayu",
    "indra",
    "ashwins",
    "yudhishthir",
    "bhim",
    "arjun",
    "nakul",
    "sahdev"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.391-392)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 95"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "karn-secret",
   "title": "Karn's secret birth",
   "kanda": "Sambhava Parva and Stri Parva",
   "summary": "Kunti, still a maiden, bears Karn to the sun-god Surya, born with natural armour and earrings. Raised as a charioteer's son, he stands with Duryodhan. Only after the war does Kunti reveal that he was her son.",
   "characters": [
    "kunti",
    "surya",
    "karn",
    "duryodhan",
    "arjun"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 138 (pdf p.553)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.55)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "draupadi-wedding",
   "title": "Draupadi and her five husbands",
   "kanda": "Adi Parva",
   "summary": "Draupadi and her brother Dhrishtadyumn come from Drupad's sacrificial fire. Drupad is horrified to learn she will marry five husbands, and Vyas tells him the story of the five Indras to explain it.",
   "characters": [
    "drupad",
    "draupadi",
    "dhrishtadyumn",
    "vyas",
    "yudhishthir",
    "bhim",
    "arjun",
    "nakul",
    "sahdev"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.46-47)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 63"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Adi Parva, Section 2"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "jayadrath-abduction",
   "title": "Jayadrath abducts Draupadi",
   "kanda": "Vana Parva",
   "summary": "Jayadrath, king of Sindhu, abducts Draupadi from the Pandavas' hermitage. The Pandavas defeat him and rescue her, and he goes home shamed with his head shaved. Yudhishthir asks the sage Markandeya whether anyone has suffered as he has, and Markandeya answers with the story of Ram.",
   "characters": [
    "jayadrath",
    "draupadi",
    "yudhishthir",
    "bhim",
    "arjun",
    "ram",
    "sita"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 271 (pdf p.1892)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1894)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "bhishm-falls",
   "title": "The fall of Bhishm",
   "kanda": "Bhishma Parva",
   "summary": "Bhishm tells the Pandavas how he can be killed. Arjun places Shikhandi before him and pierces him with a storm of arrows, and Bhishm rests upon a bed made of arrows. From it he later teaches Yudhishthir the dharma of kings.",
   "characters": [
    "bhishm",
    "arjun",
    "shikhandi",
    "yudhishthir",
    "krishna"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.33)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.55)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "abhimanyu-chakravyuha",
   "title": "Abhimanyu in the chakravyuha",
   "kanda": "Drona Parva",
   "summary": "The Pandava forces press on the chakravyuha made by Dron. Abhimanyu breaks in alone, is surrounded by the Kaurava maharathas and killed. Arjun then vows to kill Jayadrath, and does.",
   "characters": [
    "abhimanyu",
    "dron",
    "arjun",
    "jayadrath",
    "subhadra"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.34)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Abhimanyu-Vadha Parva, Canto 32 (pdf p.3385)"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Drona Parva, Section 31"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "karn-falls",
   "title": "Karn, Ghatotkach and Arjun",
   "kanda": "Drona and Karna Parvas",
   "summary": "Krishna's cunning makes Karn use Indra's Sakti on the rakshasa Ghatotkach, though it could have killed Arjun. Karn later has Bhim at his mercy and lets him go. At last Arjun kills Karn in single combat.",
   "characters": [
    "karn",
    "ghatotkach",
    "bhim",
    "arjun",
    "krishna"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.34)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.35)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.53)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "mace-duel",
   "title": "The mace duel",
   "kanda": "Shalya Parva",
   "summary": "With the Kaurava army destroyed, Duryodhan hides in a lake. The Pandavas taunt him out, and in a mace duel Bhim breaks his thighs while Balram looks on.",
   "characters": [
    "duryodhan",
    "bhim",
    "yudhishthir",
    "balram",
    "krishna",
    "sahdev",
    "shakuni",
    "shalya"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.53)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.35)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "night-massacre",
   "title": "The night massacre",
   "kanda": "Sauptika Parva",
   "summary": "Ashwatthama, with Krip and Kritavarma, enters the Pandava camp at night and kills Dhrishtadyumn, the Panchalas and Draupadi's sons while they sleep. The five Pandavas and Satyaki survive because Krishna told them to sleep elsewhere. Vyas and Krishna curse Ashwatthama.",
   "characters": [
    "ashwatthama",
    "krip",
    "dhrishtadyumn",
    "draupadi",
    "krishna",
    "vyas",
    "arjun",
    "bhim"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.54)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "krishna-peace-mission",
   "title": "Krishna's peace mission",
   "kanda": "Udyoga Parva",
   "summary": "Before the war Krishna goes to the Kauravas as peacemaker and asks that half the kingdom be given to Yudhishthir. He fails. Karn and Duryodhan plan to take him prisoner, but he shows his universal form. As he leaves Hastinapur, Kunti stands sorrowing by his chariot and he comforts her.",
   "characters": [
    "krishna",
    "yudhishthir",
    "duryodhan",
    "karn",
    "kunti"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.33)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Senodyoga Parva, Canto 1 (pdf p.2211)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "arjun-doubt-gita",
   "title": "Arjun's doubt and the Gita",
   "kanda": "Bhishma Parva",
   "summary": "On the field Arjun is struck by pity and doubt and is ready to put down his bow. Krishna answers by revealing the whole universe within himself, and Arjun fights on. The Bhagavad Gita is this conversation between Krishna and Arjun.",
   "characters": [
    "arjun",
    "krishna",
    "sanjay"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjay's lament (pdf p.33)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "eklavya-thumb",
   "title": "Eklavya and Dron's fee",
   "kanda": "Adi Parva",
   "summary": "The Nishada youth Eklavya comes to Dron, bows to his feet and says he is his disciple. Dron tells him that a true disciple must pay a teaching fee and asks him for his thumb.",
   "characters": [
    "eklavya",
    "dron"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 134 (pdf p.538)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "kichak-vadh",
   "title": "The death of Kichak",
   "kanda": "Virat Parva",
   "summary": "In the year of hiding at King Virat's court, Draupadi is outraged by Kichak, the commander of the army, while Yudhishthir and Bhim watch helplessly. Draupadi urges Bhim to deal with him quietly, so that the Pandavas are not discovered. Bhim goes in her place to the meeting-place at night and kills Kichak.",
   "characters": [
    "kichak",
    "draupadi",
    "bhim",
    "yudhishthir"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Kichaka-Vadha Parva, Canto 16 (pdf p.2060)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Kichaka-Vadha Parva, Canto 22 (pdf p.2076)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "amba-shikhandi",
   "title": "Amba, Bhishm and Shikhandi",
   "kanda": "Udyoga Parva",
   "summary": "Bhishm carries off the princesses of Kasi as brides for his half-brother Vichitravirya. Amba, the eldest, says she has already given her heart to the Salva king. She is later reborn as Shikhandi, the child of Drupad, and Bhishm, who has vowed never to fight a woman, says he will not raise a weapon against Shikhandi.",
   "characters": [
    "amba",
    "bhishm",
    "vichitravirya",
    "shikhandi",
    "drupad"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ambopakhyana Parva, Canto 175 (pdf p.2694)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ambopakhyana Parva, Canto 195 (pdf p.2743)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "lac-house",
   "title": "The house of lac",
   "kanda": "Adi Parva",
   "summary": "Warned by Vidur, Kunti and her sons go to Varanavrata, where Duryodhan's agent Purochan has built a palace of lac. They live on their guard for a year while Vidur sends a tunneller, and they escape through a tunnel as the house is set alight, leaving another family in it to burn.",
   "characters": [
    "kunti",
    "vidur",
    "duryodhan",
    "yudhishthir",
    "bhim",
    "arjun",
    "nakul",
    "sahdev"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 61 (pdf p.242)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.393)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.46)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "hidimb-baka",
   "title": "Hidimb, Hidimbi and Baka",
   "kanda": "Adi Parva",
   "summary": "In the forest after their escape, the Pandavas meet the rakshasi Hidimbi. Bhim kills her brother Hidimb, and their son is Ghatotkach. Vyasa sends the Pandavas to live at Ekachakra, where Bhim kills the rakshasa Baka. They then go to Panchal and win Draupadi.",
   "characters": [
    "bhim",
    "hidimbi",
    "hidimb",
    "ghatotkach",
    "baka",
    "vyas",
    "draupadi"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.393)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.46)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "ghosh-yatra",
   "title": "Duryodhan's cattle expedition",
   "kanda": "Vana Parva",
   "summary": "Duryodhan goes with his brothers to view the cattle camps and flaunt his fortune before the exiled Pandavas. The Gandharva king Chitrasen seizes him in battle, and Dushasan is also captured. Arjun rescues Duryodhan, a humiliation he cannot forget.",
   "characters": [
    "duryodhan",
    "dushasan",
    "arjun",
    "yudhishthir"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ghosha Yatra Parva, Canto 240 (pdf p.1814)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.50)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "narayan-creation",
   "title": "Narayan on Shesh, and the first lotus",
   "kanda": "Vana Parva",
   "summary": "At the end of an age the universe is one ocean, and the serpent Shesh serves as the couch on which Narayan rests. When the urge to create stirs in him he wakes, and a lotus grows from his navel. Four-faced Brahma comes out of it and, finding the world empty, creates nine great sages, among them Marichi, through whom beings of every kind come into the world.",
   "characters": [
    "vishnu",
    "shesh",
    "brahma"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1888)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1889)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "varaha-earth",
   "title": "Varaha lifts the Earth",
   "kanda": "Vana Parva",
   "summary": "When the world is one vast sea, Vishnu searches for firm ground from which to begin creation. He takes the form of a huge boar, dives deep, raises the submerged Earth on one tusk, and sets her back in her place.",
   "characters": [
    "vishnu",
    "varaha"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1889)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "narasimha-hiranyakashipu",
   "title": "Narasimha and Hiranyakashipu",
   "kanda": "Vana Parva",
   "summary": "Vishnu takes the form of a half-man, half-lion and approaches the Daitya king Hiranyakashipu in his hall. The king, enemy of the gods, takes up his trident and charges at the strange creature. Narasimha leaps into the air and tears him apart with his claws.",
   "characters": [
    "vishnu",
    "narasimha",
    "hiranyakashipu"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1889)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "vamana-bali",
   "title": "Vamana and Bali's three paces",
   "kanda": "Vana Parva",
   "summary": "Vishnu is born again from Aditi as the dwarf Vamana, a son of Kashyap. With Brihaspati's help he enters the sacrificial hall of the Danava king Bali, and asks for land that three paces will cover. Bali agrees gladly. Vamana takes on his universal form, covers the Earth in three steps, and gives it to Indra.",
   "characters": [
    "vamana",
    "bali",
    "brihaspati",
    "aditi",
    "kashyap",
    "indra",
    "vishnu"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1889)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Vana Parva, Jayadrath episode just before Canto 271 (pdf p.1890)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "dice-game",
   "title": "The dice game and Draupadi in the assembly",
   "kanda": "Sabha Parva",
   "summary": "Urged on by gamblers, Yudhishthir loses everything, then himself, and then stakes Draupadi. Dushasan drags her by the hair into the assembly. As her clothes are pulled away, new ones appear one after another. She calls on Krishna, but the text says that Dharma, unseen, covers her.",
   "characters": [
    "yudhishthir",
    "draupadi",
    "dushasan",
    "dharma",
    "krishna"
   ],
   "source": "mahabharata-ganguli",
   "checked_in": [
    {
     "source": "mahabharata-ganguli",
     "location": "Sabha Parva, Section 66"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "karn-armour",
   "title": "Karn gives his armour to Indra",
   "kanda": "Vana Parva",
   "summary": "Surya warns Karn in a dream that Indra will come to him disguised as a Brahmin to beg for his natural armour and ear-rings, which make him invincible, and tells him to ask in return for a dart that never fails. When Indra comes, Karn cuts the armour and ear-rings from his own body and gives them away, and receives the dart.",
   "characters": [
    "karn",
    "surya",
    "indra",
    "arjun"
   ],
   "source": "mahabharata-ganguli",
   "checked_in": [
    {
     "source": "mahabharata-ganguli",
     "location": "Vana Parva, Section 298"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Vana Parva, Section 299"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Vana Parva, Section 300"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Vana Parva, Section 308"
    },
    {
     "source": "mahabharata-menon",
     "location": "Kundala Harana Parva, Canto 298 (pdf p.1974)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Kundala Harana Parva, Canto 300 (pdf p.1979)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "savitri-satyavan",
   "title": "Savitri and Satyavan",
   "kanda": "Vana Parva",
   "summary": "Aswapati of Madra offers his daughter Savitri as bride to a royal sage's son, Satyavan. When Satyavan's days run out, Yama draws out his life and binds it in a noose. Savitri follows Yama south and, by her devotion and wise words, wins boon after boon. Yama releases Satyavan, promising him four hundred years of life and a hundred sons by Savitri.",
   "characters": [
    "savitri",
    "satyavan",
    "aswapati",
    "dharma"
   ],
   "source": "mahabharata-ganguli",
   "checked_in": [
    {
     "source": "mahabharata-ganguli",
     "location": "Vana Parva, Section 293"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Vana Parva, Section 295"
    },
    {
     "source": "mahabharata-menon",
     "location": "Pativrata Mahatmya Parva, Canto 291 (pdf p.1950)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "yaksha-prashna",
   "title": "The Yaksha's questions",
   "kanda": "Vana Parva",
   "summary": "The Pandavas, tormented by thirst, come to a lake guarded by an unseen Yaksha. He tells them that anyone who drinks without first answering his questions will die, and Arjun shoots blindly at the voice. Yudhishthir answers the Yaksha's questions, about what makes a person happy, what is most wonderful, what the path is and what the news is, and the Yaksha offers to revive his dead brothers.",
   "characters": [
    "yudhishthir",
    "arjun",
    "bhim",
    "nakul",
    "sahdev"
   ],
   "source": "mahabharata-ganguli",
   "checked_in": [
    {
     "source": "mahabharata-ganguli",
     "location": "Vana Parva, Section 310"
    },
    {
     "source": "mahabharata-ganguli",
     "location": "Vana Parva, Section 311"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "putrakameshti",
   "title": "The sacrifice for sons",
   "kanda": "Bala",
   "summary": "Childless Dashrath holds a great sacrifice with Rishyashring and Vasishtha officiating. The gods ask Vishnu to be born as his sons, and his three queens bear Ram, Bharat, Lakshman and Shatrughn.",
   "characters": [
    "dashrath",
    "rishyashring",
    "kaushalya",
    "kaikeyi",
    "sumitra",
    "ram",
    "bharat",
    "lakshman",
    "shatrughn"
   ],
   "source": "valmiki",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section IX (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XIII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XV (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XVI (Dutt)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "tadka-vadha",
   "title": "Ram kills Tadka",
   "kanda": "Bala",
   "summary": "Vishwamitr takes Ram and Lakshman to guard his sacrifice and asks Ram to kill the Yakshini Taraka. He then gives Ram divine weapons and the mantras to withdraw them.",
   "characters": [
    "vishwamitr",
    "ram",
    "lakshman",
    "tadka",
    "marich"
   ],
   "source": "valmiki",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XXIV (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XXV (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XXVI (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XXVII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XXVIII (Dutt)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "ahalya-redeemed",
   "title": "Ahalya freed from her curse",
   "kanda": "Bala",
   "summary": "On the way to Mithila, Ram arrives at the abandoned hermitage of Gautam. Ahalya, cursed after Indra's trick, is freed by his presence.",
   "characters": [
    "ram",
    "lakshman",
    "vishwamitr",
    "ahalya",
    "gautam",
    "indra"
   ],
   "source": "valmiki",
   "variants": [
    {
     "source": "valmiki",
     "note": "Ahalya is restored by Ram's arrival and hospitality"
    }
   ],
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XLVIII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XLIX (Dutt)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "shiva-bow",
   "title": "The breaking of Shiva's bow",
   "kanda": "Bala",
   "summary": "Janak offers Sita, whom he found while ploughing, to whoever can pass the test of the great bow of the god of gods. Ram breaks it, and he and his brothers marry Sita, Urmila and Janak's niece. Parshuram then challenges Ram, is overcome, and withdraws to Mount Mahendra.",
   "characters": [
    "janak",
    "sita",
    "ram",
    "lakshman",
    "bharat",
    "shatrughn",
    "urmila",
    "vishwamitr",
    "parshuram"
   ],
   "source": "valmiki",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section III (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section LXVI (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section LXVII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section LXXI (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section LXXII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section LXXIV (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section LXXVI (Dutt)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "kaikeyi-boons",
   "title": "Kaikeyi's two boons and Ram's exile",
   "kanda": "Ayodhya",
   "summary": "Manthara turns Kaikeyi against Ram's coronation. She holds Dashrath to an old promise and demands Ram's fourteen-year exile and Bharat's throne. Ram, Sita and Lakshman leave for the forest, and Dashrath dies after Ram leaves.",
   "characters": [
    "manthara",
    "kaikeyi",
    "dashrath",
    "ram",
    "sita",
    "lakshman",
    "bharat"
   ],
   "source": "valmiki",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 275 (pdf p.1902)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1903)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Ayodhya Kanda, Section IX (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Ayodhya Kanda, Section LXIV (Dutt)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "bharat-sandals",
   "title": "Bharat and the sandals",
   "kanda": "Ayodhya",
   "summary": "Bharat condemns his mother's plan, follows Ram to Chitrakuta with Shatrughn, the queens and Vasishtha, and, when Ram will not return, rules from Nandigrama with Ram's sandals before him.",
   "characters": [
    "bharat",
    "ram",
    "kaikeyi",
    "vashishth"
   ],
   "source": "valmiki",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1903)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Ayodhya Kanda, Section CXII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Ayodhya Kanda, Section CXV (Dutt)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "golden-deer",
   "title": "The golden deer and the abduction",
   "kanda": "Aranya",
   "summary": "After Shurpanakha's humiliation, Ravan has his friend Marich take the shape of a golden deer to lure Ram away from Sita. Marich's mimicked cry makes Sita send Lakshman after him, and Ravan carries her off. Jatayu is cut down trying to stop him.",
   "characters": [
    "shurpanakha",
    "ravan",
    "marich",
    "ram",
    "lakshman",
    "sita",
    "jatayu"
   ],
   "source": "valmiki",
   "variants": [
    {
     "source": "valmiki",
     "note": "Sita sends Lakshman after hearing a cry she takes to be Ram's; there is no drawn line of protection"
    },
    {
     "source": "mahabharata-menon",
     "note": "Sita angrily sends Lakshman after the mimicked cry. No protective line is drawn here either."
    },
    {
     "source": "valmiki-dutt",
     "note": "A text search of the Dutt translation of the Aranya Kanda finds no protective line drawn by Lakshman."
    }
   ],
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 276 (pdf p.1905)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 276 (pdf p.1906)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 277 (pdf p.1908)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Aranya Kanda, Section LVII (Dutt)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "kishkindha-alliance",
   "title": "Ram and Sugriv",
   "kanda": "Kishkindha",
   "summary": "Ram and Sugriv pledge friendship. Ram kills Vali during his duel with Sugriv, Sugriv becomes king and takes Tara, and he sends search parties for Sita.",
   "characters": [
    "ram",
    "sugriv",
    "vali",
    "tara",
    "angad",
    "hanuman"
   ],
   "source": "valmiki",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1912)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1913)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1914)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 280 (pdf p.1920)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "sampati-news",
   "title": "Sampati names Lanka",
   "kanda": "Kishkindha",
   "summary": "Searching south, the vanara party meets the old vulture Sampati, brother of Jatayu, who sees Lanka and tells them where Sita is. Hanuman then invokes the power of his father Vayu to cross the sea.",
   "characters": [
    "sampati",
    "jatayu",
    "angad",
    "hanuman",
    "vayu"
   ],
   "source": "valmiki",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 280 (pdf p.1921)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 280 (pdf p.1922)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "lanka-search",
   "title": "Hanuman in Lanka",
   "kanda": "Sundara",
   "summary": "Hanuman crosses the sea, finds Sita in Ravan's ashoka grove, takes her jewel as proof, and sets fire to Lanka before returning.",
   "characters": [
    "hanuman",
    "sita",
    "ravan",
    "ram"
   ],
   "source": "valmiki",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 280 (pdf p.1922)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section III (Dutt)"
    }
   ],
   "variants": [
    {
     "source": "valmiki-dutt",
     "note": "In Valmiki, Ram has given Hanuman his ring to show Sita (Bala III, summary of the epic)."
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "vibhishan-defects",
   "title": "Vibhishan joins Ram",
   "kanda": "Yuddha",
   "summary": "Vibhishan comes to Ram before the crossing. Sugriv fears a spy, but Ram accepts him and installs him as sovereign of the rakshasas.",
   "characters": [
    "vibhishan",
    "ravan",
    "ram"
   ],
   "source": "valmiki",
   "variants": [
    {
     "source": "valmiki-dutt",
     "note": "In Valmiki he first urges Ravan to give Sita back (Yuddha XV) and then comes to Ram (Yuddha XVII)."
    }
   ],
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 281 (pdf p.1925)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Yuddha Kanda, Section XV (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Yuddha Kanda, Section XVII (Dutt)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "setu",
   "title": "The bridge to Lanka",
   "kanda": "Yuddha",
   "summary": "Ram fasts on the shore. The Ocean appears and tells him that Nal, son of the gods' architect, can build a bridge that the water will bear. The vanaras build it, and the army crosses into Lanka.",
   "characters": [
    "ram",
    "nal",
    "sugriv",
    "hanuman"
   ],
   "source": "valmiki",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 281 (pdf p.1924)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 281 (pdf p.1925)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "war-lanka",
   "title": "The war in Lanka",
   "kanda": "Yuddha",
   "summary": "Ram's army fights Ravan's. Lakshman kills Kumbhkaran and Indrajit, and Ram kills Ravan with the Brahmastra from Indra's chariot, driven by Matali. Ram gives Lanka to Vibhishan.",
   "characters": [
    "ram",
    "lakshman",
    "ravan",
    "kumbhkaran",
    "indrajit",
    "hanuman",
    "vibhishan",
    "sugriv",
    "angad"
   ],
   "source": "valmiki",
   "variants": [
    {
     "source": "valmiki-dutt",
     "note": "In Valmiki Ram kills Kumbhkaran (Yuddha LXVIII), Hanuman fetches the healing herbs (Yuddha LXXIV), and Agastya teaches Ram the Aditya Hridayam (Yuddha CVI)."
    }
   ],
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 285 (pdf p.1935)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 287 (pdf p.1939)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 288 (pdf p.1942)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 289 (pdf p.1943)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Yuddha Kanda, Section LXVIII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Yuddha Kanda, Section LXXIV (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Yuddha Kanda, Section CVI (Dutt)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "sita-trial",
   "title": "Sita's trial by fire",
   "kanda": "Yuddha",
   "summary": "After the war Ram harshly refuses to take Sita back, doubting her. Sita swears to her purity, and the gods Vayu, Agni, Varuna and Brahma, and Dashrath, vouch for her. Ram accepts her.",
   "characters": [
    "sita",
    "ram",
    "lakshman"
   ],
   "source": "mahabharata-menon",
   "variants": [
    {
     "source": "valmiki",
     "note": "Sita herself enters the flames, and the gods protest to Ram (Yuddha CXVIII-CXIX)"
    },
    {
     "source": "mahabharata-menon",
     "note": "Sita is vindicated by the gods' words, with no ordeal by fire in this version."
    }
   ],
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 289 (pdf p.1943)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 289 (pdf p.1944)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 289 (pdf p.1945)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Yuddha Kanda, Section CXVIII (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Yuddha Kanda, Section CXIX (Dutt)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "lav-kush",
   "title": "Sita in Valmiki's hermitage",
   "kanda": "Uttara",
   "summary": "Banished while pregnant, Sita lives at Valmiki's hermitage, where Lav and Kush are born and educated. She later returns into the earth.",
   "characters": [
    "sita",
    "valmiki",
    "lav",
    "kush",
    "ram"
   ],
   "source": "valmiki",
   "note": "Uttara Kanda is regarded by many scholars as a later addition.",
   "checked_in": [
    {
     "source": "rao-iconography",
     "location": "Dasavatara chapter (pdf p.373)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "hanuman-bhim",
   "title": "Hanuman meets Bhim",
   "kanda": "Mahabharata (Vana Parva)",
   "summary": "In the Mahabharata, Bhim meets an old monkey blocking his path who turns out to be his elder half-brother Hanuman. Hanuman tells him of his birth to Vayu and of Ram's story.",
   "characters": [
    "hanuman",
    "bhim",
    "vayu"
   ],
   "source": "draft-seed",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Tirtha-yatra Parva, Cantos 145-148 (pdf p.1513-1522)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "hanuman-meets-ram",
   "title": "Hanuman meets Ram and Lakshman",
   "kanda": "Kishkindha",
   "summary": "Watching from Mount Rishyamuka, Sugriv fears two armed strangers and sends Hanuman to learn who they are. Hanuman gives up his monkey shape, disguises himself as a wandering ascetic and greets the brothers with such courtesy that they trust him. He then takes them to Sugriv, and the friendship that will find Sita begins.",
   "characters": [
    "hanuman",
    "ram",
    "lakshman",
    "sugriv"
   ],
   "source": "valmiki-dutt",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Kishkindha Kanda, Section II (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Kishkindha Kanda, Section III (Dutt)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1912)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "kabandh-shabari",
   "title": "Kabandh and Shabari",
   "kanda": "Aranya",
   "summary": "Deep in the forest a headless, long-armed rakshasa seizes Lakshman. Ram and Lakshman cut off his arms, and the creature, freed from a curse, tells them to go to Sugriv. On the way they reach Lake Pampa and the hermitage of the aged ascetic Shabari, who receives them and afterwards goes to heaven.",
   "characters": [
    "kabandh",
    "ram",
    "lakshman",
    "shabari",
    "sugriv"
   ],
   "source": "valmiki-dutt",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Aranya Kanda, Section LXIX (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Aranya Kanda, Section LXX (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Aranya Kanda, Section LXXIV (Dutt)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Aranya Kanda, Section LXXV (Dutt)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 277 (pdf p.1910)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "shurpanakha-insult",
   "title": "Shurpanakha and the fall of Janasthan",
   "kanda": "Aranya",
   "summary": "Shurpanakha's pursuit of Ram ends with Lakshman disfiguring her. Through her the rakshasas of Janasthan, led by Khar and Dushan, are drawn into battle, and Ram destroys them. She flies to Lanka and shows her brother Ravan what has been done to her, and he decides to take revenge through Sita.",
   "characters": [
    "shurpanakha",
    "ram",
    "lakshman",
    "khar",
    "ravan"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1903)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 272 (pdf p.1904)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Aranya Kanda, Section XIX (Dutt)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "jatayu-last-fight",
   "title": "Jatayu's last fight",
   "kanda": "Aranya",
   "summary": "Seeing Sita in Ravan's grasp, the vulture king Jatayu, a friend of Dashrath, tears at him with beak and talons. Ravan cuts off his wings and flies on. Ram and Lakshman find the dying bird, who tells them what happened and which way Ravan went. Ram performs his funeral rites and the brothers turn south.",
   "characters": [
    "jatayu",
    "ravan",
    "sita",
    "ram",
    "lakshman",
    "dashrath"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 277 (pdf p.1908)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 277 (pdf p.1909)"
    },
    {
     "source": "valmiki-dutt",
     "location": "Aranya Kanda, Section XIV (Dutt)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "ravan-boons",
   "title": "Ravan's penance and boons",
   "kanda": "Uttara and Ramopakhyana",
   "summary": "Ravan, Kumbhkaran and Vibhishan perform severe austerities. Brahma grants Ravan safety from every being except man, Kumbhkaran a long sleep, and Vibhishan steadiness in dharma. Ravan then defeats his half-brother Kuber, takes Lanka and the Pushpak chariot, and is cursed by Kuber.",
   "characters": [
    "ravan",
    "kumbhkaran",
    "vibhishan",
    "brahma",
    "kuber"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1896)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1897)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 274 (pdf p.1898)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "kumbhkaran-wakes",
   "title": "Kumbhkaran is woken",
   "kanda": "Yuddha",
   "summary": "After Prahasta falls, Ravan has his giant brother Kumbhkaran woken from his long sleep with loud instruments and sends him out to fight. Kumbhkaran is killed in the battle, by Lakshman in the Mahabharat version and by Ram in Valmiki.",
   "characters": [
    "ravan",
    "kumbhkaran",
    "lakshman",
    "ram"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Yuddha Kanda, Section LX (Dutt)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 284 (pdf p.1933)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 285 (pdf p.1935)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "indrajit-binds",
   "title": "Indrajit binds Ram and Lakshman",
   "kanda": "Yuddha",
   "summary": "Ravan's son Indrajit becomes invisible and showers Ram and Lakshman with arrows until they fall, bound in a net of weapons. Vibhishan revives them, and Kuber's gift of water lets them see the unseen. Lakshman later kills Indrajit.",
   "characters": [
    "indrajit",
    "ravan",
    "ram",
    "lakshman",
    "vibhishan",
    "sugriv",
    "kuber"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "valmiki-dutt",
     "location": "Yuddha Kanda, Section XLV (Dutt)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 286 (pdf p.1937)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 287 (pdf p.1938)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 287 (pdf p.1939)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "trijata-dream",
   "title": "Trijata's dream",
   "kanda": "Ramopakhyana",
   "summary": "Among the rakshasis who guard Sita in Lanka, Trijata is kind to her. She tells Sita a dream in which Ravan is shaved and dancing on a chariot of donkeys while Vibhishan wears a white parasol, and she reads it as the fall of Ravan and Ram's victory.",
   "characters": [
    "trijata",
    "sita",
    "ravan",
    "vibhishan",
    "ram"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1915)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 278 (pdf p.1916)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "sita-exile",
   "title": "Sita's banishment and return to the earth",
   "kanda": "Uttara",
   "summary": "Out of deference to public opinion, Ram banishes Sita while she is with child. Valmiki takes her in, and she bears the twins Lav and Kush, whom he raises and educates. When Ram's sacrificial horse is stopped by the boys, a battle follows, and Ram acknowledges them as his sons. Sita passes into the earth, her mother, and Ram hands the kingdom to his sons before he leaves the world.",
   "characters": [
    "sita",
    "ram",
    "valmiki",
    "lav",
    "kush"
   ],
   "source": "rao-iconography",
   "checked_in": [
    {
     "source": "rao-iconography",
     "location": "Dasavatara chapter (pdf p.373)"
    }
   ],
   "status": "reviewed"
  }
 ]
};
