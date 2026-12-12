window.DATA = {
 "vocab": {
  "texts": {
   "ramayan": "Ramayan",
   "mahabharat": "Mahabharat"
  },
  "categories": {
   "deity": "A god or goddess",
   "avatar": "A deity in an earthly form (for example Rama as Vishnu's avatar)",
   "sage": "A rishi or muni",
   "human": "A human king, queen, prince or ordinary person",
   "vanara": "A monkey/forest-dweller of Kishkindha",
   "rakshasa": "A rakshasa (including those friendly to Rama)",
   "bird": "A divine or speaking bird",
   "tribal": "A forest-dweller or tribal king",
   "place": "A place that matters to the stories"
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
  "ramcharitmanas": {
   "id": "ramcharitmanas",
   "title": "Ramcharitmanas (Tulsidas)",
   "kind": "text",
   "note": "16th-century Awadhi retelling. Devotional; differs from Valmiki on several episodes."
  },
  "adhyatma": {
   "id": "adhyatma",
   "title": "Adhyatma Ramayan",
   "kind": "text",
   "note": "Medieval Sanskrit retelling inside the Brahmanda Purana tradition. Source of several later variants (for example Maya-Sita)."
  },
  "lokageet": {
   "id": "lokageet",
   "title": "Lokageet Ramayan (Marathi folk songs)",
   "kind": "book",
   "note": "Marathi folk-song version of the Ramayan. Not yet read for this database."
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
   "note": "The Ramopakhyana Parva (Vana Parva, Cantos 271-290 in this edition's numbering; pdf pages 1892-1949) retells the Ramayan to Yudhishthira. The Hanuman-Bhim meeting is in Cantos 145-149 (pdf pages 1513-1523). Locations give the canto and the page number of the copy used. Its version differs from Valmiki in places, and those differences are recorded as variants.\n"
  },
  "rao-iconography": {
   "id": "rao-iconography",
   "local": true,
   "title": "Elements of Hindu Iconography, T. A. Gopinatha Rao, Vol 1 Part 1",
   "kind": "book",
   "note": "Standard reference on temple images. The Dasavatara chapter (PDF pages 371-373) summarises Rama and Parashurama as avatars of Vishnu."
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
   "kind": "text",
   "note": "Public-domain prose translation (Project Gutenberg eBooks 57265, 57826, 60188 and 62496). Locations give the kanda and section number as printed in that translation. Dutt follows one recension of the Valmiki text, so numbering and some details differ in other editions.\n"
  }
 },
 "entities": [
  {
   "id": "shantanu",
   "name": "Shantanu",
   "category": "human",
   "summary": "King of the Kurus, son of Prateepa. He marries Ganga, who bears Devavrata (Bhishma), and later marries Satyavati.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.391-392)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 101 (pdf p.418)"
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
   "summary": "River goddess, wife of Shantanu and mother of Bhishma. She leaves Shantanu after his son is born.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.391-392)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "bhishma",
   "name": "Bhishma",
   "aliases": [
    "Devavrata",
    "Gangaputra"
   ],
   "category": "human",
   "summary": "Son of Shantanu and Ganga, a partial incarnation of the Vasus, known for his solemn vow. He helps his father marry Satyavati and later leads the Kuru army. Arjun brings him down with arrows, with Shikhandin placed before him, and from that bed he teaches the dharma of kings.",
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
     "location": "Introduction, Sanjaya's lament (pdf p.33)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.55)"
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
   "summary": "Fisher-born woman who bears the sage Vyasa to Parashara, then marries Shantanu and bears Chitrangada and Vichitravirya. She asks Vyasa to father heirs for her widowed daughters-in-law.",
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
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "parashara",
   "name": "Parashara",
   "category": "sage",
   "summary": "Sage who fathers Vyasa on Satyavati on a river island.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.255)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "vyasa",
   "name": "Vyasa",
   "aliases": [
    "Dwaipayana",
    "Krishna Dwaipayana",
    "Veda Vyasa"
   ],
   "category": "sage",
   "summary": "Island-born son of Satyavati and Parashara. He divides the Veda into four, composes the Mahabharat, and fathers Dhritarashtra and Pandu on Vichitravirya's widows and Vidura on a Shudra woman.",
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
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "chitrangada",
   "name": "Chitrangada",
   "category": "human",
   "summary": "Son of Shantanu and Satyavati.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 101 (pdf p.418)"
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
   "summary": "Younger son of Shantanu and Satyavati. His two widows, Ambika and Ambalika, bear sons by Vyasa.",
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
   "summary": "Widow of Vichitravirya, who bears the blind Dhritarashtra by Vyasa.",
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
   "summary": "Widow of Vichitravirya, who turns pale at the sight of Vyasa and bears Pandu, the pale one.",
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
   "id": "dhritarashtra",
   "name": "Dhritarashtra",
   "category": "human",
   "summary": "Blind king of the Kurus, son of Vyasa and Ambika. He has a hundred sons by Gandhari, led by Duryodhana, and Yuyutsu by a Vaishya woman. After the war he mourns his sons.",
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
   "summary": "Pale son of Vyasa and Ambalika, king of the Kurus. He has five sons through his wives Kunti and Madri, and dies after embracing Madri, under a curse.",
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
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "vidura",
   "name": "Vidura",
   "category": "human",
   "summary": "Wise counsellor, son of Vyasa by a Shudra woman. He is Dharma reborn through the curse of the sage Animandavya, and later consoles Dhritarashtra after the war.",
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
   "summary": "God of justice and father of Yudhishthira. Born on earth as Vidura through Animandavya's curse.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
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
   "summary": "Daughter of Subala, wife of Dhritarashtra and mother of the Kaurava brothers led by Duryodhana. After the war she grieves for her sons and grandsons.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.35)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.55)"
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
   "summary": "Wife of Pandu. By gods she bears Yudhishthira, Bhim and Arjun, and as a maiden she bears Karna to Surya. She reveals Karna's birth only after the war.",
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
   "summary": "Second wife of Pandu and mother of twin sons, Nakula and Sahadeva, born by the Ashwins through Kunti's mantra. She burns herself on Pandu's pyre.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.391-392)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "yudhishthira",
   "name": "Yudhishthira",
   "aliases": [
    "Dharmaraja",
    "Dharmaputra",
    "Yudhishthir"
   ],
   "category": "human",
   "summary": "Eldest Pandava, son of Kunti and Dharma. In the war he kills Shalya. Afterwards he grieves for the kin he has killed and hears Bhishma's teaching.",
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
   "summary": "Third Pandava, son of Kunti and Indra, and the greatest archer. Krishna is his charioteer and counsellor. In the war he fells Bhishma, kills Jayadratha as he had vowed, and kills Karna.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.33)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.34)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.35)"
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
   "id": "nakula",
   "name": "Nakula",
   "aliases": [
    "Nakul"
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
     "location": "Introduction, Sanjaya's lament (pdf p.34)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "sahadeva",
   "name": "Sahadeva",
   "aliases": [
    "Sahadev"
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
   "summary": "Twin gods, fathers of Nakula and Sahadeva.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.391-392)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "duryodhana",
   "name": "Duryodhana",
   "category": "human",
   "summary": "Eldest of Dhritarashtra's hundred sons and the leader of the Kauravas. At the end of the war he hides in a lake, is challenged by the Pandavas, and has his thighs broken by Bhim in a mace duel.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.35)"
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
   "id": "dushasana",
   "name": "Dushasana",
   "aliases": [
    "Duhshasana"
   ],
   "category": "human",
   "summary": "Brother of Duryodhana. Bhim tears open his chest and drinks his blood, keeping a vow.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.35)"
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
   "summary": "Son of Dhritarashtra by a Vaishya woman, counted outside the hundred sons of Gandhari.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "karna",
   "name": "Karna",
   "aliases": [
    "Radheya",
    "Karn"
   ],
   "category": "human",
   "summary": "Son of Kunti and the sun-god Surya, born with natural armour and earrings and raised as a charioteer's son. He stands with Duryodhana and is killed by Arjun in the war.",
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
   "summary": "Son of Subala and brother of Gandhari, called the root of the dice game and of the feud. Killed by Sahadeva.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.35)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "subala",
   "name": "Subala",
   "category": "human",
   "summary": "Father of Shakuni and Gandhari.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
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
   "summary": "Born from a sacrificial fire as a daughter of Drupada, and wife of all five Pandavas. Her humiliation helps bring on the war. Each Pandava has a son by her, and these sons are killed in their sleep by Ashwatthama.",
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
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "drupada",
   "name": "Drupada",
   "category": "human",
   "summary": "King of Panchala and father of Draupadi, Dhrishtadyumna and Shikhandin. He is killed in the war.",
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
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "dhrishtadyumna",
   "name": "Dhrishtadyumna",
   "category": "human",
   "summary": "Born from a sacrificial fire to be the death of Drona, and brother of Draupadi. He kills Drona in the war and is himself killed in his sleep by Ashwatthama.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.34)"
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
   "id": "shikhandin",
   "name": "Shikhandin",
   "aliases": [
    "Shikhandi"
   ],
   "category": "human",
   "summary": "Child of Drupada born a girl and changed into a boy with help from the Yaksha Sthuna. Arjun shoots Bhishma with Shikhandin placed in front of him.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.33)"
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
   "summary": "Vishnu born to Devaki and Vasudeva in the Vrishni line. Arjun's charioteer and counsellor; he tries to prevent the war, shows his universal form, and reveals the whole universe in his body to Arjun.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.33)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Senodyoga Parva, Canto 8 (pdf p.2227)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "vasudeva",
   "name": "Vasudeva",
   "category": "human",
   "summary": "Father of Krishna.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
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
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "balarama",
   "name": "Balarama",
   "category": "deity",
   "summary": "Krishna's elder brother. He arrives at the mace duel between Duryodhana and Bhim.",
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
     "location": "Introduction, Sanjaya's lament (pdf p.34)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Abhimanyu-Vadha Parva, Canto 32 (pdf p.3385)"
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
     "location": "Introduction, Sanjaya's lament (pdf p.35)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.51)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Sambhava Parva, Canto 95 (pdf p.393)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "drona",
   "name": "Drona",
   "aliases": [
    "Dronacharya"
   ],
   "category": "human",
   "summary": "Born from Bharadwaja's seed in a pot, teacher of the Kuru princes and husband of Kripi. He commands the Kauravas and is killed by Dhrishtadyumna.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.34)"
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
   "id": "kripa",
   "name": "Kripa",
   "category": "human",
   "summary": "Twin brother of Kripi, born from the seed of the sage Gautama. He survives the war with Ashwatthama and Kritavarma.",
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
   "summary": "Twin sister of Kripa, wife of Drona and mother of Ashwatthama.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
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
   "summary": "Son of Drona and Kripi. After his father's death he looses the Narayanastra, and in revenge he kills the Panchalas and Draupadi's sons while they sleep. Vyasa and Krishna curse him.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.256)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.35)"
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
   "id": "hidimbi",
   "name": "Hidimbi",
   "category": "rakshasa",
   "summary": "Rakshasi of the forest who bears Ghatotkacha to Bhim. Bhim kills her brother Hidimba.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.46-47)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "ghatotkacha",
   "name": "Ghatotkacha",
   "category": "rakshasa",
   "summary": "Rakshasa prince, son of Bhim and Hidimbi. Karna is made to use on him the divine Sakti that was meant for Arjun.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.257)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.34)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "jayadratha",
   "name": "Jayadratha",
   "aliases": [
    "Saindhava"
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
     "location": "Introduction, Sanjaya's lament (pdf p.34)"
    }
   ],
   "status": "reviewed",
   "texts": [
    "mahabharat"
   ]
  },
  {
   "id": "sanjaya",
   "name": "Sanjaya",
   "category": "human",
   "summary": "The bard who tells Dhritarashtra of the war as it happens.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.33)"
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
   "summary": "King of Madra who becomes Karna's charioteer and later commander of the Kauravas. Yudhishthira kills him.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Senodyoga Parva, Canto 8 (pdf p.2227)"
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
   "id": "dasharatha",
   "name": "Dasharatha",
   "aliases": [
    "Dasaratha"
   ],
   "category": "human",
   "summary": "King of Ayodhya in the Ikshvaku line, son of Aja, and father of Rama, Lakshmana, Bharata and Shatrughna. Held to an old promise to Kaikeyi, he lets Rama be exiled and dies after Rama leaves.",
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
   "id": "kausalya",
   "name": "Kausalya",
   "category": "human",
   "summary": "Queen of Dasharatha and mother of Rama.",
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
   "summary": "Queen of Dasharatha and mother of Bharata. Prompted by her maid Manthara, she holds Dasharatha to an old promise and demands Bharata's coronation and Rama's fourteen-year exile.",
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
     "note": "Told here as one old promise with two demands. Valmiki tells of two boons that Dasharatha granted her long before (Ayodhya IX)."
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
   "summary": "Queen of Dasharatha and mother of the twins Lakshmana and Shatrughna.",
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
   "summary": "Kaikeyi's hunchbacked maid, who turns the queen against Rama's coronation.",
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
     "note": "Brahma sends the Gandharvi Dundubhi to earth, where she is born as the hunchbacked Manthara to stir up the quarrel that brings about Ravana's fall."
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "rama",
   "name": "Rama",
   "aliases": [
    "Ramachandra",
    "Raghava",
    "Dasharathi",
    "Kakutstha",
    "Raghunatha"
   ],
   "category": "avatar",
   "summary": "Eldest son of Dasharatha and hero of the Ramayan. Goes into forest exile, loses Sita to Ravana, and kills Ravana with the help of the vanara army. Regarded as an avatar of Vishnu.",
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
   "id": "lakshmana",
   "name": "Lakshmana",
   "aliases": [
    "Lakshman",
    "Saumitri"
   ],
   "category": "human",
   "summary": "Rama's devoted younger brother and companion in exile, twin of Shatrughna. Kills Indrajit. Traditionally regarded as an incarnation of Shesha.",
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
   "id": "bharata",
   "name": "Bharata",
   "category": "human",
   "summary": "Son of Kaikeyi. Condemns his mother's plan, follows Rama to Chitrakuta, and when Rama will not return, rules from Nandigrama with Rama's sandals before him until Rama comes back.",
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
   "id": "shatrughna",
   "name": "Shatrughna",
   "category": "human",
   "summary": "Twin brother of Lakshmana, who goes with Bharata to Chitrakuta and stays with him.",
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
   "id": "janaka",
   "name": "Janaka",
   "aliases": [
    "Seeradhwaja"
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
     "note": "Sita is said to have been created by Tvashta to be Rama's wife."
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
   "summary": "Wife of Rama and daughter of Janaka, who found her while ploughing. Abducted by Ravana and held in Lanka, she is rescued after his death and proves her purity. In the Uttara Kanda she is later banished, bears twin sons in Valmiki's care, and returns into the earth. In the gods' praise of Rama after the war she is named Lakshmi.",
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
     "note": "Created by Tvashta to be Rama's wife."
    },
    {
     "source": "mahabharata-menon",
     "note": "After the war Rama harshly doubts her, and the gods Vayu, Agni, Varuna and Brahma vouch for her purity."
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
   "summary": "Daughter of Janaka, younger sister of Sita, and wife of Lakshmana.",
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
   "id": "lava",
   "name": "Lava",
   "category": "human",
   "summary": "One of the twin sons of Rama and Sita, born under Valmiki's care and raised and educated by him.",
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
   "id": "kusha",
   "name": "Kusha",
   "category": "human",
   "summary": "The other twin son of Rama and Sita, born under Valmiki's care and raised and educated by him.",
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
   "id": "vashishtha",
   "name": "Vashishtha",
   "aliases": [
    "Vasishtha"
   ],
   "category": "sage",
   "summary": "Royal preceptor (kulaguru) of the Ikshvaku house, who helps crown Rama.",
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
   "id": "vishvamitra",
   "name": "Vishvamitra",
   "aliases": [
    "Visvamitra"
   ],
   "category": "sage",
   "summary": "Sage who takes the young Rama and Lakshmana to protect his sacrifice from rakshasas, teaches them divine weapons, and takes them to Mithila.",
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
   "id": "rishyasringa",
   "name": "Rishyasringa",
   "aliases": [
    "Rishyashringa",
    "Rhishyasringa"
   ],
   "category": "sage",
   "summary": "Young sage, son of Vibhandaka, brought to Dasharatha's court as the husband of Santa. With Vasishtha he officiates at the sacrifice that brings Dasharatha his sons.",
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
   "id": "gautama",
   "name": "Gautama",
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
   "summary": "Wife of Gautama, cursed after Indra's deception and delivered from the curse when Rama and Lakshmana enter the hermitage.",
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
   "id": "parashurama",
   "name": "Parashurama",
   "category": "avatar",
   "summary": "Warrior-sage of Bhrigu's line and an avatar of Vishnu, who confronts Rama after the bow is broken and withdraws to Mount Mahendra.",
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
   "id": "guha",
   "name": "Guha",
   "category": "tribal",
   "summary": "Nishada king of Sringaverapura and a dear friend of Rama, who welcomes him on the bank of the Ganga and prepares a resting place for him.",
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
   "summary": "Preserver god. Brahma says Vishnu will bring about Ravana's death, and he is born as Rama.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 274 (pdf p.1899)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Vana Parva, Jayadratha episode just before Canto 271 (pdf p.1889)"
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
   "summary": "Goddess of fortune. In the gods' praise of Rama after the war, Sita is named Lakshmi and Rama Vishnu.",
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
   "id": "shesha",
   "name": "Shesha",
   "aliases": [
    "Adishesha",
    "Ananta"
   ],
   "category": "deity",
   "summary": "Serpent on which Vishnu rests between ages. Lakshmana is regarded as his incarnation.",
   "attestations": [
    {
     "source": "mahabharata-menon",
     "location": "Vana Parva, Jayadratha episode just before Canto 271 (pdf p.1888)"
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
   "summary": "Creator god who grants Ravana his boons, creates Jambavan from his yawn, and vouches for Sita's purity after the war.",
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
   "summary": "The sun-god and father of Sugriva.",
   "attestations": [
    {
     "source": "valmiki-dutt",
     "location": "Bala Kanda, Section XVII (Dutt)"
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
   "summary": "Second son of Kunti and Vayu among the Pandavas. In the forest he meets an old monkey blocking his path, who proves to be his elder half-brother Hanuman. By Hidimbi he is father of Ghatotkacha. In the war he tears open Dushasana's chest and breaks Duryodhana's thighs with his mace.",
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
   "summary": "Capital city of the Ikshvaku kings of Kosala, where Rama is crowned king.",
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
   "summary": "Capital of Janaka's kingdom of Videha and home of Sita.",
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
   "summary": "Island city of Ravana across the ocean, built by Vishvakarma. It first belonged to Kubera.",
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
   "summary": "Vanara kingdom ruled first by Vali and then Sugriva.",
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
   "id": "ravana",
   "name": "Ravana",
   "aliases": [
    "Dashagriva",
    "Dashanana",
    "Lankesha",
    "Ravan"
   ],
   "category": "rakshasa",
   "summary": "Ten-headed king of Lanka. Wins a boon from Brahma that no god, demon or beast can kill him, only a man. Seizes Lanka and the Pushpaka chariot from his half-brother Kubera, abducts Sita, and is killed by Rama.",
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
   "id": "kumbhakarna",
   "name": "Kumbhakarna",
   "category": "rakshasa",
   "summary": "Giant brother of Ravana who asks Brahma for long sleep. Woken to fight, he is killed.",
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
     "note": "Killed by Lakshmana with a Brahmastra. In Valmiki Rama kills him (Yuddha LXVII-LXVIII)."
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "vibhishana",
   "name": "Vibhishana",
   "aliases": [
    "Bibhishana"
   ],
   "category": "rakshasa",
   "summary": "Righteous brother of Ravana who asks Brahma only to stay on the path of dharma. He follows Kubera, joins Rama before the crossing to Lanka, is installed king of the rakshasas, and is given Lanka after the war.",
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
   "summary": "Sister of Ravana, mutilated by Lakshmana. She flies to Ravana, whose anger sets the abduction of Sita in motion.",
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
     "note": "Daughter of Raka and twin of Khara."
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
   "summary": "Rakshasi daughter of Sumali, wife of the sage Visrava, and mother of Ravana, Kumbhakarna, Surpanakha and Vibhishana.",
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
     "note": "Not mentioned in the Mahabharata version, where the mothers are Pushpotkata (Ravana, Kumbhakarna), Malini (Vibhishana) and Raka (Khara, Shurpanakha)."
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
   "summary": "Sage, father of Ravana, Kumbhakarna, Vibhishana and Shurpanakha by Kaikasi, and of Kubera.",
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
     "note": "A second form of Pulastya, created in anger to punish his son Vaisravana (Kubera). Father of Ravana and his siblings."
    }
   ],
   "status": "reviewed",
   "texts": [
    "ramayan"
   ]
  },
  {
   "id": "kubera",
   "name": "Kubera",
   "aliases": [
    "Vaishravana"
   ],
   "category": "deity",
   "summary": "God of wealth and ruler of the Yakshas. Brahma gives him Lanka and the Pushpaka chariot. Ravana, his half-brother, takes both, and Kubera curses him and withdraws to Gandhamadana.",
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
     "note": "Here Kubera (Vaisravana) is a son of Pulastya, and Ravana his half-brother through Pulastya's duplicate Visrava."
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
   "summary": "Chief queen of Ravana and mother of Indrajit (Meghanada).",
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
   "summary": "Son of Ravana, a master of illusion and weapons who had defeated Indra. He wounds and binds Rama and Lakshmana with arrows before Lakshmana kills him.",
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
   "id": "tataka",
   "name": "Tataka",
   "aliases": [
    "Tadaka"
   ],
   "category": "rakshasa",
   "summary": "Yakshini of great strength, wife of Sunda and mother of Marica, who terrorises the forest. Rama kills her at Vishvamitra's request.",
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
   "id": "marica",
   "name": "Marica",
   "aliases": [
    "Maricha"
   ],
   "category": "rakshasa",
   "summary": "Rakshasa, son of Taraka and Sunda, and a friend of Ravana who had turned hermit out of fear of Rama. Forced by Ravana, he takes the shape of a golden deer to lure Rama from Sita, and is killed by Rama.",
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
   "id": "kabandha",
   "name": "Kabandha",
   "category": "rakshasa",
   "summary": "Headless, long-armed rakshasa (Kavandha in Dutt) whom Rama and Lakshmana cut down. Freed from a curse, he points them to Sugriva.",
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
   "summary": "Rakshasi sent by Kubera to wait on the sage Visrava. In the Mahabharata version she is the mother of Ravana and Kumbhakarna.",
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
   "summary": "Rakshasi sent by Kubera to wait on the sage Visrava. In the Mahabharata version she is the mother of Vibhishana.",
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
   "summary": "Rakshasi sent by Kubera to wait on the sage Visrava. In the Mahabharata version she is the mother of the twins Khara and Shurpanakha.",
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
   "id": "khara",
   "name": "Khara",
   "category": "rakshasa",
   "summary": "Rakshasa archer, twin of Shurpanakha, who hates Brahmanas and lives at Janasthana. Rama kills him and his brother Dushana with their army of fourteen thousand rakshasas.",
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
   "summary": "Kind-hearted rakshasi among Sita's guards. She consoles Sita by telling a dream that foretells Ravana's fall and Vibhishana's rise.",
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
   "summary": "Old, wise rakshasa minister of Ravana who wishes Rama well. He sends Sita word of hope, stops Ravana from killing her after Indrajit's death, and brings her out of Lanka after the war.",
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
   "id": "nalakubara",
   "name": "Nalakubara",
   "category": "deity",
   "summary": "Son of Kubera. His curse protects Sita: if Ravana forces an unwilling woman, his heads will shatter. Ravana had earlier ravished Rambha, whom Brahma calls his daughter-in-law.",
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
   "summary": "Greatest of Rama's vanara allies. Son of the wind-god Vayu by the wife of Kesari, he serves Sugriva, leaps across the sea to Lanka, finds Sita and burns the city. Elder half-brother of Bhim.",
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
     "note": "The healing herb Visalya is applied by Sugriva in this version. In Valmiki Hanuman fetches the healing herbs from the mountain (Yuddha LXXIV)."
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
   "id": "sugriva",
   "name": "Sugriva",
   "category": "vanara",
   "summary": "Exiled vanara prince who befriends Rama. After Rama kills Vali he becomes king of Kishkindha, takes Tara, and sends search parties for Sita.",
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
   "summary": "Powerful king of Kishkindha and brother of Sugriva, whom he drove away. Rama shoots him with an arrow during his duel with Sugriva.",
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
   "summary": "Wife of Vali, noted for her wisdom. After his death she becomes the wife of Sugriva.",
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
   "id": "angada",
   "name": "Angada",
   "category": "vanara",
   "summary": "Son of Vali. Returns with Hanuman from the southern search, serves as Rama's envoy to Ravana, fights Indrajit, and is later made Yuvaraja of Kishkindha.",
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
   "summary": "King of the bears, born from Brahma's yawn, and a minister of Sugriva who joins Rama's army against Lanka.",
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
   "id": "nala",
   "name": "Nala",
   "category": "vanara",
   "summary": "Vanara engineer, son of Tvashta (Tashtri), the architect of the gods. Rama has him build the bridge to Lanka, known as Nalasetu.",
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
   "summary": "Vulture king, friend of Dasharatha and brother of Sampati. He fights Ravana as Sita is carried off, has his wings cut off, and dies after telling Rama which way Ravana went. Rama performs his funeral.",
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
   "summary": "Aged female ascetic (Savari) whose hermitage near Lake Pampa Rama and Lakshmana visit.",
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
   "summary": "Sage of the southern forest who gives Rama Vishnu's divine bow and arrows and, before the final duel, teaches him the Aditya Hridayam hymn.",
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
   "summary": "Traditional author of the Ramayan. Shelters Sita in his hermitage, where Lava and Kusha are born, and brings them up and educates them.",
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
  }
 ],
 "relations": [
  {
   "from": "shantanu",
   "type": "parent_of",
   "to": "bhishma",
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
   "from": "ganga",
   "type": "parent_of",
   "to": "bhishma",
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
   "to": "chitrangada",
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
   "from": "satyavati",
   "type": "parent_of",
   "to": "chitrangada",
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
   "to": "vichitravirya",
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
    }
   ]
  },
  {
   "from": "parashara",
   "type": "parent_of",
   "to": "vyasa",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.255)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.255)"
    }
   ]
  },
  {
   "from": "satyavati",
   "type": "parent_of",
   "to": "vyasa",
   "source": "mahabharata-menon",
   "location": "Adivamsavatarana Parva, Canto 63 (pdf p.255)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Adivamsavatarana Parva, Canto 63 (pdf p.255)"
    }
   ]
  },
  {
   "from": "vyasa",
   "type": "parent_of",
   "to": "dhritarashtra",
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
   "from": "vyasa",
   "type": "parent_of",
   "to": "pandu",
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
   "from": "vyasa",
   "type": "parent_of",
   "to": "vidura",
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
   "from": "ambika",
   "type": "parent_of",
   "to": "dhritarashtra",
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
   "to": "vidura",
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
   "from": "dhritarashtra",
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
   "from": "dhritarashtra",
   "type": "parent_of",
   "to": "duryodhana",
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
   "from": "dhritarashtra",
   "type": "parent_of",
   "to": "dushasana",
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
   "from": "dhritarashtra",
   "type": "parent_of",
   "to": "yuyutsu",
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
   "to": "duryodhana",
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
   "to": "dushasana",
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
   "from": "subala",
   "type": "parent_of",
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
   "from": "subala",
   "type": "parent_of",
   "to": "shakuni",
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
    }
   ]
  },
  {
   "from": "duryodhana",
   "type": "sibling_of",
   "to": "dushasana",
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
   "to": "yudhishthira",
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
   "to": "bhim",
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
   "to": "arjun",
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
   "to": "karna",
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
   "from": "dharma",
   "type": "parent_of",
   "to": "yudhishthira",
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
    }
   ]
  },
  {
   "from": "surya",
   "type": "parent_of",
   "to": "karna",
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
   "from": "madri",
   "type": "parent_of",
   "to": "nakula",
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
   "from": "madri",
   "type": "parent_of",
   "to": "sahadeva",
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
   "from": "ashwins",
   "type": "parent_of",
   "to": "nakula",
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
   "from": "ashwins",
   "type": "parent_of",
   "to": "sahadeva",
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
   "type": "parent_of",
   "to": "yudhishthira",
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
   "type": "parent_of",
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
    }
   ]
  },
  {
   "from": "pandu",
   "type": "parent_of",
   "to": "nakula",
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
   "type": "parent_of",
   "to": "sahadeva",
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
   "from": "yudhishthira",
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
   "from": "yudhishthira",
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
   "from": "yudhishthira",
   "type": "sibling_of",
   "to": "nakula",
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
   "from": "yudhishthira",
   "type": "sibling_of",
   "to": "sahadeva",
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
   "to": "nakula",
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
   "to": "sahadeva",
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
   "to": "nakula",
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
   "to": "sahadeva",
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
   "from": "nakula",
   "type": "sibling_of",
   "to": "sahadeva",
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
   "from": "karna",
   "type": "sibling_of",
   "to": "arjun",
   "source": "mahabharata-menon",
   "location": "Introduction, Sanjaya's lament (pdf p.35)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.35)"
    }
   ]
  },
  {
   "from": "draupadi",
   "type": "spouse_of",
   "to": "yudhishthira",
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
    }
   ]
  },
  {
   "from": "draupadi",
   "type": "spouse_of",
   "to": "nakula",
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
   "from": "draupadi",
   "type": "spouse_of",
   "to": "sahadeva",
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
   "from": "drupada",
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
   "from": "drupada",
   "type": "parent_of",
   "to": "dhrishtadyumna",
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
   "from": "drupada",
   "type": "parent_of",
   "to": "shikhandin",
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
   "from": "draupadi",
   "type": "sibling_of",
   "to": "dhrishtadyumna",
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
   "to": "shikhandin",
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
    }
   ]
  },
  {
   "from": "vasudeva",
   "type": "parent_of",
   "to": "krishna",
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
    }
   ]
  },
  {
   "from": "balarama",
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
    }
   ]
  },
  {
   "from": "bhim",
   "type": "parent_of",
   "to": "ghatotkacha",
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
   "from": "hidimbi",
   "type": "parent_of",
   "to": "ghatotkacha",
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
   "from": "drona",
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
   "from": "drona",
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
    }
   ]
  },
  {
   "from": "kripa",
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
    }
   ]
  },
  {
   "from": "sanjaya",
   "type": "serves",
   "to": "dhritarashtra",
   "source": "mahabharata-menon",
   "location": "Introduction, Dhritarashtra's lament (pdf p.36)",
   "confidence": "medium",
   "note": "Reports the war to him",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Dhritarashtra's lament (pdf p.36)"
    }
   ]
  },
  {
   "from": "bhishma",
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
    }
   ]
  },
  {
   "from": "vidura",
   "type": "helped",
   "to": "dhritarashtra",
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
   "location": "Introduction, Sanjaya's lament (pdf p.33)",
   "confidence": "high",
   "note": "Charioteer and counsellor",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.33)"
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
   "to": "jayadratha",
   "source": "mahabharata-menon",
   "location": "Introduction, Sanjaya's lament (pdf p.34)",
   "confidence": "high",
   "note": "Fulfils a vow made after Abhimanyu's death",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.34)"
    }
   ]
  },
  {
   "from": "arjun",
   "type": "killed",
   "to": "karna",
   "source": "mahabharata-menon",
   "location": "Introduction, Sanjaya's lament (pdf p.35)",
   "confidence": "high",
   "note": "In single combat",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.35)"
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
   "to": "dushasana",
   "source": "mahabharata-menon",
   "location": "Introduction, Sanjaya's lament (pdf p.35)",
   "confidence": "high",
   "note": "Tears open his chest and drinks his blood, keeping a vow",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.35)"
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
   "to": "duryodhana",
   "source": "mahabharata-menon",
   "location": "Introduction, summary of the Parvas (pdf p.53)",
   "confidence": "medium",
   "note": "Breaks his thighs in a mace duel; Duryodhana is left to die of the wound",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.53)"
    }
   ]
  },
  {
   "from": "dhrishtadyumna",
   "type": "killed",
   "to": "drona",
   "source": "mahabharata-menon",
   "location": "Introduction, Sanjaya's lament (pdf p.34)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.34)"
    }
   ]
  },
  {
   "from": "sahadeva",
   "type": "killed",
   "to": "shakuni",
   "source": "mahabharata-menon",
   "location": "Introduction, Sanjaya's lament (pdf p.35)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.35)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.53)"
    }
   ]
  },
  {
   "from": "yudhishthira",
   "type": "killed",
   "to": "shalya",
   "source": "mahabharata-menon",
   "location": "Introduction, Sanjaya's lament (pdf p.35)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.35)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.53)"
    }
   ]
  },
  {
   "from": "karna",
   "type": "killed",
   "to": "ghatotkacha",
   "source": "mahabharata-menon",
   "location": "Introduction, Sanjaya's lament (pdf p.34)",
   "confidence": "medium",
   "note": "Uses Indra's Sakti on him; the text lists Ghatotkacha's death in the Drona Parva",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.34)"
    }
   ]
  },
  {
   "from": "ashwatthama",
   "type": "killed",
   "to": "dhrishtadyumna",
   "source": "mahabharata-menon",
   "location": "Introduction, summary of the Parvas (pdf p.54)",
   "confidence": "high",
   "note": "With Kripa and Kritavarma, in the night attack on the sleeping camp",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, summary of the Parvas (pdf p.54)"
    }
   ]
  },
  {
   "from": "karna",
   "type": "ally_of",
   "to": "duryodhana",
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
   "to": "karna",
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
    }
   ]
  },
  {
   "from": "jayadratha",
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
   "location": "Introduction, Sanjaya's lament (pdf p.33)",
   "confidence": "high",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.33)"
    }
   ]
  },
  {
   "from": "bhishma",
   "type": "enemy_of",
   "to": "arjun",
   "source": "mahabharata-menon",
   "location": "Introduction, Sanjaya's lament (pdf p.33)",
   "confidence": "medium",
   "note": "On opposing sides in the war; Arjun fells him with Shikhandin before him",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.33)"
    }
   ]
  },
  {
   "from": "dasharatha",
   "type": "parent_of",
   "to": "rama",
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
   "from": "kausalya",
   "type": "parent_of",
   "to": "rama",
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
   "from": "dasharatha",
   "type": "parent_of",
   "to": "bharata",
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
   "to": "bharata",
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
   "from": "dasharatha",
   "type": "parent_of",
   "to": "lakshmana",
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
   "to": "lakshmana",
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
   "from": "dasharatha",
   "type": "parent_of",
   "to": "shatrughna",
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
   "to": "shatrughna",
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
   "from": "dasharatha",
   "type": "spouse_of",
   "to": "kausalya",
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
   "from": "dasharatha",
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
   "from": "dasharatha",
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
   "from": "rama",
   "type": "sibling_of",
   "to": "lakshmana",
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
   "from": "rama",
   "type": "sibling_of",
   "to": "bharata",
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
   "from": "rama",
   "type": "sibling_of",
   "to": "shatrughna",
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
   "from": "bharata",
   "type": "sibling_of",
   "to": "shatrughna",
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
   "from": "lakshmana",
   "type": "sibling_of",
   "to": "shatrughna",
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
   "from": "bharata",
   "type": "sibling_of",
   "to": "lakshmana",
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
   "from": "rama",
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
   "from": "lakshmana",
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
   "from": "rama",
   "type": "parent_of",
   "to": "lava",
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
   "to": "lava",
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
   "from": "rama",
   "type": "parent_of",
   "to": "kusha",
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
   "to": "kusha",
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
   "from": "lava",
   "type": "sibling_of",
   "to": "kusha",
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
   "from": "janaka",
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
   "from": "janaka",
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
   "from": "janaka",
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
   "from": "dasharatha",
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
   "from": "rama",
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
   "to": "rama",
   "source": "valmiki",
   "location": "Bala, Uttara",
   "confidence": "high",
   "note": "Rama is called Vishnu's avatar in the Bala and Uttara kandas, which many scholars treat as later additions. Core kandas portray him as a human hero.",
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
   "from": "shesha",
   "type": "avatar_of",
   "to": "lakshmana",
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
   "to": "parashurama",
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
   "to": "sugriva",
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
   "from": "vashishtha",
   "type": "teacher_of",
   "to": "rama",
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
   "from": "vishvamitra",
   "type": "teacher_of",
   "to": "rama",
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
   "from": "vishvamitra",
   "type": "teacher_of",
   "to": "lakshmana",
   "source": "valmiki",
   "location": "Bala",
   "confidence": "high"
  },
  {
   "from": "rishyasringa",
   "type": "helped",
   "to": "dasharatha",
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
   "from": "gautama",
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
   "from": "gautama",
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
   "from": "rama",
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
   "to": "rama",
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
   "to": "lava",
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
   "to": "kusha",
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
   "from": "rama",
   "type": "ally_of",
   "to": "guha",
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
   "from": "rama",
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
   "to": "rama",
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
   "to": "sugriva",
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
   "to": "angada",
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
   "to": "angada",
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
   "from": "sugriva",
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
   "from": "sugriva",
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
   "from": "rama",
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
   "from": "rama",
   "type": "ally_of",
   "to": "sugriva",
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
   "to": "sugriva",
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
   "to": "rama",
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
   "to": "rama",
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
   "from": "nala",
   "type": "helped",
   "to": "rama",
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
   "from": "angada",
   "type": "serves",
   "to": "rama",
   "source": "valmiki",
   "location": "Yuddha",
   "confidence": "high",
   "note": "Envoy to Ravana",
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
   "to": "rama",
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
   "to": "dasharatha",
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
   "note": "Fights Ravana during the abduction",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 277 (pdf p.1908)"
    }
   ]
  },
  {
   "from": "kabandha",
   "type": "helped",
   "to": "rama",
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
   "to": "ravana",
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
   "to": "ravana",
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
   "to": "kumbhakarna",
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
   "to": "kumbhakarna",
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
   "to": "vibhishana",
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
   "to": "vibhishana",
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
   "to": "kubera",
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
   "from": "ravana",
   "type": "sibling_of",
   "to": "kumbhakarna",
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
   "from": "ravana",
   "type": "sibling_of",
   "to": "vibhishana",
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
   "from": "ravana",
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
   "from": "kumbhakarna",
   "type": "sibling_of",
   "to": "vibhishana",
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
   "from": "ravana",
   "type": "sibling_of",
   "to": "kubera",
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
   "from": "ravana",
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
   "from": "ravana",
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
   "from": "ravana",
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
   "from": "kubera",
   "type": "rules",
   "to": "lanka",
   "source": "valmiki",
   "location": "Uttara",
   "confidence": "high",
   "note": "Ruled before Ravana seized it",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 273 (pdf p.1895)"
    }
   ]
  },
  {
   "from": "vibhishana",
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
   "from": "vibhishana",
   "type": "ally_of",
   "to": "rama",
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
   "to": "ravana",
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
   "from": "ravana",
   "type": "enemy_of",
   "to": "rama",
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
   "from": "rama",
   "type": "killed",
   "to": "ravana",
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
   "from": "rama",
   "type": "killed",
   "to": "kumbhakarna",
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
   "note": "In the Mahabharata version Lakshmana kills him instead"
  },
  {
   "from": "lakshmana",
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
   "from": "rama",
   "type": "killed",
   "to": "tataka",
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
   "from": "rama",
   "type": "killed",
   "to": "marica",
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
   "from": "tataka",
   "type": "parent_of",
   "to": "marica",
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
   "from": "lakshmana",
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
   "from": "marica",
   "type": "serves",
   "to": "ravana",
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
   "from": "ravana",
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
   "from": "vishvamitra",
   "type": "helped",
   "to": "rama",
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
   "from": "parashurama",
   "type": "enemy_of",
   "to": "rama",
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
   "from": "gautama",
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
   "to": "ravana",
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
   "to": "kumbhakarna",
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
   "to": "vibhishana",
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
   "to": "khara",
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
   "to": "khara",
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
   "from": "khara",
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
   "from": "rama",
   "type": "killed",
   "to": "khara",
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
   "from": "lakshmana",
   "type": "killed",
   "to": "kumbhakarna",
   "source": "mahabharata-menon",
   "location": "Ramopakhyana Parva, Canto 285 (pdf p.1935)",
   "confidence": "high",
   "variant": true,
   "note": "With a Brahmastra. The Valmiki tradition has Rama kill him (not checked here)",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Ramopakhyana Parva, Canto 285 (pdf p.1935)"
    }
   ]
  },
  {
   "from": "kubera",
   "type": "cursed",
   "to": "ravana",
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
   "from": "kubera",
   "type": "parent_of",
   "to": "nalakubara",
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
   "from": "nalakubara",
   "type": "cursed",
   "to": "ravana",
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
   "to": "ravana",
   "source": "mahabharata-menon",
   "location": "Ramopakhyana Parva, Canto 287 (pdf p.1939)",
   "confidence": "high",
   "note": "Minister, but wishes Rama well",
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
  }
 ],
 "stories": [
  {
   "id": "bhishma-vow",
   "title": "Shantanu, Ganga and Bhishma's vow",
   "kanda": "Sambhava Parva",
   "summary": "Shantanu marries Ganga, who bears Devavrata and then leaves him. Devavrata, later called Bhishma for his solemn vow, helps his father marry Satyavati.",
   "characters": [
    "shantanu",
    "ganga",
    "bhishma",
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
   "id": "vyasa-widows",
   "title": "Vyasa fathers the heirs",
   "kanda": "Sambhava Parva",
   "summary": "After Vichitravirya's death Satyavati asks Vyasa to father heirs on his widows. Ambika bears the blind Dhritarashtra, and Ambalika, who turns pale at the sight of Vyasa, bears Pandu.",
   "characters": [
    "satyavati",
    "vyasa",
    "vichitravirya",
    "ambika",
    "ambalika",
    "dhritarashtra",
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
   "summary": "Under a curse, Pandu asks Kunti to bear sons by gods. She bears Yudhishthira by Dharma, Bhim by Vayu and Arjun by Indra, and Madri bears the twins by the Ashwins. Pandu dies when he embraces Madri, and Madri burns herself on his pyre.",
   "characters": [
    "pandu",
    "kunti",
    "madri",
    "dharma",
    "vayu",
    "indra",
    "ashwins",
    "yudhishthira",
    "bhim",
    "arjun",
    "nakula",
    "sahadeva"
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
   "id": "karna-secret",
   "title": "Karna's secret birth",
   "kanda": "Sambhava Parva and Stri Parva",
   "summary": "Kunti, still a maiden, bears Karna to the sun-god Surya, born with natural armour and earrings. Raised as a charioteer's son, he stands with Duryodhana. Only after the war does Kunti reveal that he was her son.",
   "characters": [
    "kunti",
    "surya",
    "karna",
    "duryodhana",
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
   "summary": "Draupadi and her brother Dhrishtadyumna come from Drupada's sacrificial fire. Drupada is horrified to learn she will marry five husbands, and Vyasa tells him the story of the five Indras to explain it.",
   "characters": [
    "drupada",
    "draupadi",
    "dhrishtadyumna",
    "vyasa",
    "yudhishthira",
    "bhim",
    "arjun",
    "nakula",
    "sahadeva"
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
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "jayadratha-abduction",
   "title": "Jayadratha abducts Draupadi",
   "kanda": "Vana Parva",
   "summary": "Jayadratha, king of Sindhu, abducts Draupadi from the Pandavas' hermitage. The Pandavas defeat him and rescue her, and he goes home shamed with his head shaved. Yudhishthira asks the sage Markandeya whether anyone has suffered as he has, and Markandeya answers with the story of Rama.",
   "characters": [
    "jayadratha",
    "draupadi",
    "yudhishthira",
    "bhim",
    "arjun",
    "rama",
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
   "id": "bhishma-falls",
   "title": "The fall of Bhishma",
   "kanda": "Bhishma Parva",
   "summary": "Bhishma tells the Pandavas how he can be killed. Arjun places Shikhandin before him and pierces him with a storm of arrows, and Bhishma rests upon a bed made of arrows. From it he later teaches Yudhishthira the dharma of kings.",
   "characters": [
    "bhishma",
    "arjun",
    "shikhandin",
    "yudhishthira",
    "krishna"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.33)"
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
   "summary": "The Pandava forces press on the chakravyuha made by Drona. Abhimanyu breaks in alone, is surrounded by the Kaurava maharathas and killed. Arjun then vows to kill Jayadratha, and does.",
   "characters": [
    "abhimanyu",
    "drona",
    "arjun",
    "jayadratha",
    "subhadra"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.34)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Abhimanyu-Vadha Parva, Canto 32 (pdf p.3385)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "karna-falls",
   "title": "Karna, Ghatotkacha and Arjun",
   "kanda": "Drona and Karna Parvas",
   "summary": "Krishna's cunning makes Karna use Indra's Sakti on the rakshasa Ghatotkacha, though it could have killed Arjun. Karna later has Bhim at his mercy and lets him go. At last Arjun kills Karna in single combat.",
   "characters": [
    "karna",
    "ghatotkacha",
    "bhim",
    "arjun",
    "krishna"
   ],
   "source": "mahabharata-menon",
   "checked_in": [
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.34)"
    },
    {
     "source": "mahabharata-menon",
     "location": "Introduction, Sanjaya's lament (pdf p.35)"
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
   "summary": "With the Kaurava army destroyed, Duryodhana hides in a lake. The Pandavas taunt him out, and in a mace duel Bhim breaks his thighs while Balarama looks on.",
   "characters": [
    "duryodhana",
    "bhim",
    "yudhishthira",
    "balarama",
    "krishna",
    "sahadeva",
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
     "location": "Introduction, Sanjaya's lament (pdf p.35)"
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "night-massacre",
   "title": "The night massacre",
   "kanda": "Sauptika Parva",
   "summary": "Ashwatthama, with Kripa and Kritavarma, enters the Pandava camp at night and kills Dhrishtadyumna, the Panchalas and Draupadi's sons while they sleep. The five Pandavas and Satyaki survive because Krishna told them to sleep elsewhere. Vyasa and Krishna curse Ashwatthama.",
   "characters": [
    "ashwatthama",
    "kripa",
    "dhrishtadyumna",
    "draupadi",
    "krishna",
    "vyasa",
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
   "id": "putrakameshti",
   "title": "The sacrifice for sons",
   "kanda": "Bala",
   "summary": "Childless Dasharatha holds a great sacrifice with Rishyasringa and Vasishtha officiating. The gods ask Vishnu to be born as his sons, and his three queens bear Rama, Bharata, Lakshmana and Shatrughna.",
   "characters": [
    "dasharatha",
    "rishyasringa",
    "kausalya",
    "kaikeyi",
    "sumitra",
    "rama",
    "bharata",
    "lakshmana",
    "shatrughna"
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
   "id": "tataka-vadha",
   "title": "Rama kills Tataka",
   "kanda": "Bala",
   "summary": "Vishvamitra takes Rama and Lakshmana to guard his sacrifice and asks Rama to kill the Yakshini Taraka. He then gives Rama divine weapons and the mantras to withdraw them.",
   "characters": [
    "vishvamitra",
    "rama",
    "lakshmana",
    "tataka",
    "marica"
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
   "summary": "On the way to Mithila, Rama arrives at the abandoned hermitage of Gautama. Ahalya, cursed after Indra's trick, is freed by his presence.",
   "characters": [
    "rama",
    "lakshmana",
    "vishvamitra",
    "ahalya",
    "gautama",
    "indra"
   ],
   "source": "valmiki",
   "variants": [
    {
     "source": "valmiki",
     "note": "Ahalya is restored by Rama's arrival and hospitality"
    },
    {
     "source": "ramcharitmanas",
     "note": "Ahalya is turned to stone and is freed by the touch of Rama's foot dust"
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
   "summary": "Janaka offers Sita, whom he found while ploughing, to whoever can pass the test of the great bow of the god of gods. Rama breaks it, and he and his brothers marry Sita, Urmila and Janaka's niece. Parashurama then challenges Rama, is overcome, and withdraws to Mount Mahendra.",
   "characters": [
    "janaka",
    "sita",
    "rama",
    "lakshmana",
    "bharata",
    "shatrughna",
    "urmila",
    "vishvamitra",
    "parashurama"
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
   "title": "Kaikeyi's two boons and Rama's exile",
   "kanda": "Ayodhya",
   "summary": "Manthara turns Kaikeyi against Rama's coronation. She holds Dasharatha to an old promise and demands Rama's fourteen-year exile and Bharata's throne. Rama, Sita and Lakshmana leave for the forest, and Dasharatha dies after Rama leaves.",
   "characters": [
    "manthara",
    "kaikeyi",
    "dasharatha",
    "rama",
    "sita",
    "lakshmana",
    "bharata"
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
   "id": "bharata-sandals",
   "title": "Bharata and the sandals",
   "kanda": "Ayodhya",
   "summary": "Bharata condemns his mother's plan, follows Rama to Chitrakuta with Shatrughna, the queens and Vasishtha, and, when Rama will not return, rules from Nandigrama with Rama's sandals before him.",
   "characters": [
    "bharata",
    "rama",
    "kaikeyi",
    "vashishtha"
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
   "summary": "After Shurpanakha's humiliation, Ravana has his friend Marica take the shape of a golden deer to lure Rama away from Sita. Marica's mimicked cry makes Sita send Lakshmana after him, and Ravana carries her off. Jatayu is cut down trying to stop him.",
   "characters": [
    "shurpanakha",
    "ravana",
    "marica",
    "rama",
    "lakshmana",
    "sita",
    "jatayu"
   ],
   "source": "valmiki",
   "variants": [
    {
     "source": "valmiki",
     "note": "Sita sends Lakshmana after hearing a cry she takes to be Rama's; there is no drawn line of protection"
    },
    {
     "source": "draft-seed",
     "note": "Later regional and popular retellings add the Lakshmana rekha, a protective line Sita crosses. Which specific texts first add it is still to be verified."
    },
    {
     "source": "mahabharata-menon",
     "note": "Sita angrily sends Lakshmana after the mimicked cry. No protective line is drawn here either."
    },
    {
     "source": "valmiki-dutt",
     "note": "A text search of the Dutt translation of the Aranya Kanda finds no protective line drawn by Lakshmana."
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
   "title": "Rama and Sugriva",
   "kanda": "Kishkindha",
   "summary": "Rama and Sugriva pledge friendship. Rama kills Vali during his duel with Sugriva, Sugriva becomes king and takes Tara, and he sends search parties for Sita.",
   "characters": [
    "rama",
    "sugriva",
    "vali",
    "tara",
    "angada",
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
    "angada",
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
   "summary": "Hanuman crosses the sea, finds Sita in Ravana's ashoka grove, takes her jewel as proof, and sets fire to Lanka before returning.",
   "characters": [
    "hanuman",
    "sita",
    "ravana",
    "rama"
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
     "note": "In Valmiki, Rama has given Hanuman his ring to show Sita (Bala III, summary of the epic)."
    }
   ],
   "status": "reviewed"
  },
  {
   "id": "vibhishana-defects",
   "title": "Vibhishana joins Rama",
   "kanda": "Yuddha",
   "summary": "Vibhishana comes to Rama before the crossing. Sugriva fears a spy, but Rama accepts him and installs him as sovereign of the rakshasas.",
   "characters": [
    "vibhishana",
    "ravana",
    "rama"
   ],
   "source": "valmiki",
   "variants": [
    {
     "source": "valmiki-dutt",
     "note": "In Valmiki he first urges Ravana to give Sita back (Yuddha XV) and then comes to Rama (Yuddha XVII)."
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
   "summary": "Rama fasts on the shore. The Ocean appears and tells him that Nala, son of the gods' architect, can build a bridge that the water will bear. The vanaras build it, and the army crosses into Lanka.",
   "characters": [
    "rama",
    "nala",
    "sugriva",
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
   "summary": "Rama's army fights Ravana's. Lakshmana kills Kumbhakarna and Indrajit, and Rama kills Ravana with the Brahmastra from Indra's chariot, driven by Matali. Rama gives Lanka to Vibhishana.",
   "characters": [
    "rama",
    "lakshmana",
    "ravana",
    "kumbhakarna",
    "indrajit",
    "hanuman",
    "vibhishana",
    "sugriva",
    "angada"
   ],
   "source": "valmiki",
   "variants": [
    {
     "source": "valmiki-dutt",
     "note": "In Valmiki Rama kills Kumbhakarna (Yuddha LXVIII), Hanuman fetches the healing herbs (Yuddha LXXIV), and Agastya teaches Rama the Aditya Hridayam (Yuddha CVI)."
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
   "summary": "After the war Rama harshly refuses to take Sita back, doubting her. Sita swears to her purity, and the gods Vayu, Agni, Varuna and Brahma, and Dasharatha, vouch for her. Rama accepts her.",
   "characters": [
    "sita",
    "rama",
    "lakshmana"
   ],
   "source": "mahabharata-menon",
   "variants": [
    {
     "source": "valmiki",
     "note": "Sita herself enters the flames, and the gods protest to Rama (Yuddha CXVIII-CXIX)"
    },
    {
     "source": "adhyatma",
     "note": "The real Sita had been hidden in fire and a Maya-Sita was abducted instead; the trial restores her (not checked here)"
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
   "id": "lava-kusha",
   "title": "Sita in Valmiki's hermitage",
   "kanda": "Uttara",
   "summary": "Banished while pregnant, Sita lives at Valmiki's hermitage, where Lava and Kusha are born and educated. She later returns into the earth.",
   "characters": [
    "sita",
    "valmiki",
    "lava",
    "kusha",
    "rama"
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
   "summary": "In the Mahabharata, Bhim meets an old monkey blocking his path who turns out to be his elder half-brother Hanuman. Hanuman tells him of his birth to Vayu and of Rama's story.",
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
  }
 ]
};
