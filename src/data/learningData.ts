import {
  ConversationTopic,
  GrammarTopic,
  SpeakingChallenge,
  VocabularyWord,
} from "../types";

export const VOCABULARY_WORDS: VocabularyWord[] = [
  // Beginner
  {
    id: "beg-1",
    word: "Confident",
    partOfSpeech: "adjective",
    pronunciation: "/ˈkɒn.fɪ.dənt/",
    meaning: "Feeling sure about your own abilities and ideas.",
    example: "She felt confident before her English presentation.",
    synonyms: ["sure", "self-assured", "positive"],
    level: "Beginner",
  },
  {
    id: "beg-2",
    word: "Polite",
    partOfSpeech: "adjective",
    pronunciation: "/pəˈlaɪt/",
    meaning: "Showing good manners and respect toward other people.",
    example: "Using 'please' and 'thank you' is a polite habit.",
    synonyms: ["courteous", "respectful", "kind"],
    level: "Beginner",
  },
  {
    id: "beg-3",
    word: "Improve",
    partOfSpeech: "verb",
    pronunciation: "/ɪmˈpruːv/",
    meaning: "To make something better or become better at a skill.",
    example: "Reading for ten minutes a day helps improve your vocabulary.",
    synonyms: ["enhance", "progress", "grow"],
    level: "Beginner",
  },
  {
    id: "beg-4",
    word: "Schedule",
    partOfSpeech: "noun",
    pronunciation: "/ˈʃed.juːl/",
    meaning: "A plan that lists times when activities or tasks happen.",
    example: "My morning study schedule starts at eight o'clock.",
    synonyms: ["timetable", "plan", "calendar"],
    level: "Beginner",
  },
  {
    id: "beg-5",
    word: "Recommend",
    partOfSpeech: "verb",
    pronunciation: "/ˌrek.əˈmend/",
    meaning: "To tell someone that something is good and worth trying.",
    example: "Could you recommend a good dish from the menu?",
    synonyms: ["suggest", "advise", "propose"],
    level: "Beginner",
  },
  {
    id: "beg-6",
    word: "Friendly",
    partOfSpeech: "adjective",
    pronunciation: "/ˈfrend.li/",
    meaning: "Kind, pleasant, and easy to talk to.",
    example: "Our new neighbor gave us a friendly smile.",
    synonyms: ["warm", "welcoming", "kind"],
    level: "Beginner",
  },
  {
    id: "beg-7",
    word: "Prepare",
    partOfSpeech: "verb",
    pronunciation: "/prɪˈpeər/",
    meaning: "To get ready for an event, task, or meeting.",
    example: "I always prepare three questions before a job interview.",
    synonyms: ["get ready", "plan", "arrange"],
    level: "Beginner",
  },
  {
    id: "beg-8",
    word: "Convenient",
    partOfSpeech: "adjective",
    pronunciation: "/kənˈviː.ni.ənt/",
    meaning: "Easy to use, reach, or do without trouble.",
    example: "The train station is very convenient for my commute.",
    synonyms: ["handy", "practical", "easy"],
    level: "Beginner",
  },

  // Intermediate
  {
    id: "int-1",
    word: "Articulate",
    partOfSpeech: "adjective / verb",
    pronunciation: "/ɑːˈtɪk.jə.lət/",
    meaning: "Able to express thoughts and ideas clearly and effectively.",
    example: "He gave an articulate explanation of the project timeline.",
    synonyms: ["eloquent", "clear", "expressive"],
    level: "Intermediate",
  },
  {
    id: "int-2",
    word: "Collaborate",
    partOfSpeech: "verb",
    pronunciation: "/kəˈlæb.ə.reɪt/",
    meaning: "To work together with other people to achieve a shared goal.",
    example: "Our design and engineering teams collaborate every week.",
    synonyms: ["cooperate", "partner", "team up"],
    level: "Intermediate",
  },
  {
    id: "int-3",
    word: "Clarify",
    partOfSpeech: "verb",
    pronunciation: "/ˈklær.ɪ.faɪ/",
    meaning: "To make a statement or situation easier to understand.",
    example: "Could you clarify what you meant by the Friday deadline?",
    synonyms: ["explain", "simplify", "clear up"],
    level: "Intermediate",
  },
  {
    id: "int-4",
    word: "Adaptable",
    partOfSpeech: "adjective",
    pronunciation: "/əˈdæp.tə.bəl/",
    meaning: "Able to adjust easily to new conditions or changes.",
    example: "Employers value adaptable team members during fast growth.",
    synonyms: ["flexible", "versatile", "resilient"],
    level: "Intermediate",
  },
  {
    id: "int-5",
    word: "Initiative",
    partOfSpeech: "noun",
    pronunciation: "/ɪˈnɪʃ.ə.tɪv/",
    meaning: "The ability to take action and make decisions without waiting to be told.",
    example: "She showed great initiative by organizing the study group.",
    synonyms: ["drive", "enterprise", "leadership"],
    level: "Intermediate",
  },
  {
    id: "int-6",
    word: "Relevant",
    partOfSpeech: "adjective",
    pronunciation: "/ˈrel.ə.vənt/",
    meaning: "Closely connected to the topic or situation being discussed.",
    example: "Keep your interview answers relevant to the role.",
    synonyms: ["pertinent", "applicable", "related"],
    level: "Intermediate",
  },
  {
    id: "int-7",
    word: "Concise",
    partOfSpeech: "adjective",
    pronunciation: "/kənˈsaɪs/",
    meaning: "Giving a lot of clear information in just a few words.",
    example: "A concise email saves everyone time at the office.",
    synonyms: ["brief", "succinct", "to the point"],
    level: "Intermediate",
  },
  {
    id: "int-8",
    word: "Perspective",
    partOfSpeech: "noun",
    pronunciation: "/pəˈspek.tɪv/",
    meaning: "A particular attitude toward or way of looking at something.",
    example: "Talking with international classmates gave me a fresh perspective.",
    synonyms: ["viewpoint", "outlook", "angle"],
    level: "Intermediate",
  },

  // Advanced
  {
    id: "adv-1",
    word: "Nuance",
    partOfSpeech: "noun",
    pronunciation: "/ˈnjuː.ɑːns/",
    meaning: "A subtle difference in meaning, expression, tone, or feeling.",
    example: "Understanding cultural nuance makes business communication smoother.",
    synonyms: ["subtlety", "shade", "distinction"],
    level: "Advanced",
  },
  {
    id: "adv-2",
    word: "Synthesize",
    partOfSpeech: "verb",
    pronunciation: "/ˈsɪn.θə.saɪz/",
    meaning: "To combine different ideas or information into one clear whole.",
    example: "In her summary, she was able to synthesize three complex reports.",
    synonyms: ["integrate", "combine", "unify"],
    level: "Advanced",
  },
  {
    id: "adv-3",
    word: "Pragmatic",
    partOfSpeech: "adjective",
    pronunciation: "/præɡˈmæt.ɪk/",
    meaning: "Dealing with problems in a sensible, practical way based on reality.",
    example: "We took a pragmatic approach to launch within our budget.",
    synonyms: ["practical", "realistic", "sensible"],
    level: "Advanced",
  },
  {
    id: "adv-4",
    word: "Diplomatic",
    partOfSpeech: "adjective",
    pronunciation: "/ˌdɪp.ləˈmæt.ɪk/",
    meaning: "Skilled at handling sensitive conversations without offending others.",
    example: "She offered diplomatic feedback during the client review.",
    synonyms: ["tactful", "considerate", "gracious"],
    level: "Advanced",
  },
  {
    id: "adv-5",
    word: "Unambiguous",
    partOfSpeech: "adjective",
    pronunciation: "/ˌʌn.æmˈbɪɡ.ju.əs/",
    meaning: "Leaving no doubt; completely clear and having only one meaning.",
    example: "Written agreements should use unambiguous language.",
    synonyms: ["explicit", "crystal clear", "definite"],
    level: "Advanced",
  },
  {
    id: "adv-6",
    word: "Resilience",
    partOfSpeech: "noun",
    pronunciation: "/rɪˈzɪl.i.əns/",
    meaning: "The capacity to recover quickly from difficulties or setbacks.",
    example: "Learning a language builds both confidence and resilience.",
    synonyms: ["perseverance", "tenacity", "adaptability"],
    level: "Advanced",
  },
  {
    id: "adv-7",
    word: "Substantiate",
    partOfSpeech: "verb",
    pronunciation: "/səbˈstæn.ʃi.eɪt/",
    meaning: "To provide evidence or real examples to prove a claim is true.",
    example: "Use real metrics to substantiate your achievements in an interview.",
    synonyms: ["verify", "support", "prove"],
    level: "Advanced",
  },
  {
    id: "adv-8",
    word: "Cohesive",
    partOfSpeech: "adjective",
    pronunciation: "/kəʊˈhiː.sɪv/",
    meaning: "Forming a united, well-connected, and logical whole.",
    example: "Transition words help turn separate points into a cohesive speech.",
    synonyms: ["unified", "structured", "connected"],
    level: "Advanced",
  },
];

export const CONVERSATION_TOPICS: ConversationTopic[] = [
  {
    id: "introduce-yourself",
    title: "Introduce Yourself",
    description: "Share your name, background, studies or work, and hobbies politely.",
    aiOpening: {
      Beginner: "Hello! Nice to meet you. My name is Maya. What is your name, and where are you from?",
      Intermediate: "Hi there! I'm Maya, and I'm glad to chat with you today. Could you tell me a bit about yourself and what you do?",
      Advanced: "Welcome! It's great to connect. Walk me through your background and what motivates your current goals.",
    },
    starterPrompts: {
      Beginner: [
        "Hi Maya, my name is Alex and I am from India.",
        "I am a college student studying computer science.",
        "In my free time, I like reading and listening to music.",
      ],
      Intermediate: [
        "Nice to meet you! I'm currently preparing for job interviews in marketing.",
        "I recently graduated and I'm working on speaking English more fluently.",
        "Outside of work, I enjoy cooking new recipes and jogging.",
      ],
      Advanced: [
        "Great to meet you. I've spent the last two years building digital products and leading student initiatives.",
        "I'm focusing on refining my executive communication before upcoming interviews.",
      ],
    },
  },
  {
    id: "daily-life",
    title: "Daily Life",
    description: "Talk about morning routines, meals, study habits, and weekend plans.",
    aiOpening: {
      Beginner: "Good morning! What time do you usually wake up, and what do you do first?",
      Intermediate: "Hey! How does a typical weekday look for you from morning to evening?",
      Advanced: "Let's talk about productivity and balance—how do you structure your daily routine?",
    },
    starterPrompts: {
      Beginner: [
        "I usually wake up at 7 AM and drink a cup of tea.",
        "I go to class in the morning and study in the afternoon.",
        "On weekends, I spend time with my family.",
      ],
      Intermediate: [
        "I start my day with a quick workout before checking my emails.",
        "After dinner, I usually spend twenty minutes practicing English.",
      ],
      Advanced: [
        "I block off my mornings for deep focus work and leave collaborative tasks for the afternoon.",
        "Maintaining a consistent evening wind-down routine has improved my focus significantly.",
      ],
    },
  },
  {
    id: "shopping",
    title: "Shopping",
    description: "Ask for sizes, check prices, compare items, and speak with store staff.",
    aiOpening: {
      Beginner: "Welcome to our store! Are you looking for anything special today?",
      Intermediate: "Hi, welcome in! Let me know if you need help finding a size, color, or style.",
      Advanced: "Good afternoon! Are you browsing for something specific, or would you like recommendations from our new collection?",
    },
    starterPrompts: {
      Beginner: [
        "Yes, I am looking for a blue jacket.",
        "How much does this shirt cost?",
        "Do you have this in a medium size?",
      ],
      Intermediate: [
        "Excuse me, could I try this pair of shoes in size 9?",
        "Is there a discount if I buy two items, and what is your return policy?",
      ],
      Advanced: [
        "I'm comparing fabric durability between these two coats—could you tell me about the care instructions?",
        "If this doesn't fit as expected, am I able to exchange it at another branch?",
      ],
    },
  },
  {
    id: "restaurant",
    title: "Restaurant Conversations",
    description: "Book a table, ask about menu options, order food, and ask for the bill.",
    aiOpening: {
      Beginner: "Hello and welcome to Green Leaf Cafe! Would you like a table for one or two?",
      Intermediate: "Good evening! Welcome to Green Leaf Bistro. Can I get you started with a drink while you look over the menu?",
      Advanced: "Good evening! Thank you for dining with us tonight. Do you have any dietary preferences before I share our chef's specials?",
    },
    starterPrompts: {
      Beginner: [
        "A table for two, please.",
        "I would like chicken soup and a glass of water.",
        "Could we have the bill, please?",
      ],
      Intermediate: [
        "Could you recommend a vegetarian dish that isn't too spicy?",
        "I'm allergic to peanuts—does this salad contain any nuts?",
      ],
      Advanced: [
        "Could we substitute the side salad for roasted vegetables, and could you separate the checks at the end?",
        "What pairs well with the grilled salmon from your seasonal menu?",
      ],
    },
  },
  {
    id: "job-interviews",
    title: "Job Interviews",
    description: "Practice answering common interview questions with clarity and confidence.",
    aiOpening: {
      Beginner: "Thank you for coming today! Let's start with an easy question: why do you want this job?",
      Intermediate: "Thanks for joining us today. Could you tell me about a strength you have and give one example?",
      Advanced: "Thank you for making time today. Tell me about a challenging project where you had to solve an unexpected problem.",
    },
    starterPrompts: {
      Beginner: [
        "I want this job because I like working with people and learning new skills.",
        "My biggest strength is that I am punctual and hardworking.",
      ],
      Intermediate: [
        "One of my key strengths is teamwork. During college, I coordinated a group project that finished ahead of schedule.",
        "I'm excited about this role because your company focuses on clear communication and growth.",
      ],
      Advanced: [
        "When a key client changed requirements mid-sprint, I organized a prioritization meeting and delivered the core features on time.",
        "My background combines analytical problem-solving with cross-functional communication.",
      ],
    },
  },
  {
    id: "office-communication",
    title: "Office Communication",
    description: "Give project updates, ask coworkers for help, and speak politely in meetings.",
    aiOpening: {
      Beginner: "Hi! Do you have a minute to talk about the weekly report?",
      Intermediate: "Hey! How is the client presentation coming along? Do you need support with anything before tomorrow?",
      Advanced: "Good morning—before our stakeholder sync, let's align on any blockers or timeline adjustments.",
    },
    starterPrompts: {
      Beginner: [
        "Yes, I finished the first part of the report today.",
        "Could you please help me check these numbers?",
      ],
      Intermediate: [
        "The slides are mostly ready, though I'm waiting on the updated sales chart from design.",
        "Could we schedule a quick 15-minute call this afternoon to review the draft?",
      ],
      Advanced: [
        "We're on track for Friday's milestone, provided we finalize the copy approval by tomorrow afternoon.",
        "Let's flag the dependency early so the leadership team has realistic expectations.",
      ],
    },
  },
  {
    id: "travel",
    title: "Travel Conversations",
    description: "Ask for directions, check into hotels, and navigate airports smoothly.",
    aiOpening: {
      Beginner: "Hello! Welcome to the City Hotel. Do you have a reservation?",
      Intermediate: "Welcome to City Hotel! How was your flight, and may I check your booking details?",
      Advanced: "Good afternoon and welcome! How was your journey, and is there anything we can arrange to make your stay smoother?",
    },
    starterPrompts: {
      Beginner: [
        "Yes, I have a reservation under the name Sam.",
        "Where is the nearest bus stop, please?",
      ],
      Intermediate: [
        "The flight was smooth, thank you. Could I request a quiet room away from the elevator?",
        "Could you show me on the map how to get to the central museum?",
      ],
      Advanced: [
        "I have an early morning conference tomorrow—could you arrange a taxi for 6:30 AM and confirm late checkout availability?",
        "What's the most reliable transit option to reach the financial district during rush hour?",
      ],
    },
  },
];

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: "tenses",
    title: "Tenses",
    shortDesc: "Express past, present, and future actions clearly.",
    levels: {
      Beginner: {
        summary: "Verb tenses tell us when an action happens: in the present (now or every day), past (already finished), or future (later).",
        rules: [
          {
            title: "Simple Present (Habits & Facts)",
            detail: "Use the base verb for I/you/we/they, and add -s/-es for he/she/it.",
            example: "I study English every evening. / She studies every morning.",
          },
          {
            title: "Simple Past (Finished Actions)",
            detail: "Add -ed for regular verbs, or use the past form for irregular verbs like go -> went.",
            example: "Yesterday, we practiced five new words.",
          },
          {
            title: "Simple Future (Plans)",
            detail: "Use 'will' + base verb for decisions or promises about the future.",
            example: "I will call you tomorrow morning.",
          },
        ],
        commonMistake: {
          wrong: "Yesterday I go to the market.",
          right: "Yesterday I went to the market.",
          note: "Use the past tense ('went') when talking about a finished time like 'yesterday'.",
        },
        quiz: [
          {
            id: "t-b-1",
            question: "She ___ to college by bus every morning.",
            options: ["go", "goes", "going", "went"],
            correctIndex: 1,
            explanation: "With 'she' in the simple present for a daily habit, we add -es: 'goes'.",
          },
          {
            id: "t-b-2",
            question: "Last night, we ___ a great movie together.",
            options: ["watch", "watches", "watched", "will watch"],
            correctIndex: 2,
            explanation: "'Last night' refers to the past, so we use the past tense 'watched'.",
          },
          {
            id: "t-b-3",
            question: "Don't worry, I ___ help you prepare for the interview tomorrow.",
            options: ["will", "did", "was", "am"],
            correctIndex: 0,
            explanation: "Use 'will' + base verb ('help') for a promise or future action.",
          },
        ],
      },
      Intermediate: {
        summary: "Intermediate tenses show duration and connection between time periods, such as Present Continuous, Present Perfect, and Past Continuous.",
        rules: [
          {
            title: "Present Perfect (have/has + past participle)",
            detail: "Connects a past experience or action to the present moment.",
            example: "I have lived in this city for three years.",
          },
          {
            title: "Past Continuous (was/were + -ing)",
            detail: "Describes an ongoing action in the past that was interrupted or happening at a specific time.",
            example: "I was reading my notes when the phone rang.",
          },
        ],
        commonMistake: {
          wrong: "I am working here since 2023.",
          right: "I have been working here since 2023.",
          note: "Use Present Perfect (or Present Perfect Continuous) with 'since' and 'for' when an action started in the past and continues now.",
        },
        quiz: [
          {
            id: "t-i-1",
            question: "They ___ in the same company since 2022.",
            options: ["work", "are working", "have worked", "worked"],
            correctIndex: 2,
            explanation: "Use Present Perfect ('have worked') with 'since' for actions continuing up to now.",
          },
          {
            id: "t-i-2",
            question: "While I ___ dinner, my friend knocked on the door.",
            options: ["cooked", "was cooking", "am cooking", "have cooked"],
            correctIndex: 1,
            explanation: "'Was cooking' shows an ongoing background action interrupted by 'knocked'.",
          },
          {
            id: "t-i-3",
            question: "Have you ever ___ a presentation in English?",
            options: ["give", "gave", "given", "giving"],
            correctIndex: 2,
            explanation: "Present Perfect questions use 'have + past participle', so 'given' is correct.",
          },
        ],
      },
      Advanced: {
        summary: "Advanced tenses express subtle sequence and hypothetical situations using Past Perfect, Future Perfect, and Conditional forms.",
        rules: [
          {
            title: "Past Perfect (had + past participle)",
            detail: "Shows which of two past events happened earlier.",
            example: "By the time the meeting began, she had already reviewed the brief.",
          },
          {
            title: "Future Perfect (will have + past participle)",
            detail: "Describes an action that will be completed before a future deadline.",
            example: "By next Friday, we will have completed all five modules.",
          },
        ],
        commonMistake: {
          wrong: "If I would have known earlier, I would have joined.",
          right: "If I had known earlier, I would have joined.",
          note: "In third conditional 'if' clauses, use 'had + past participle', not 'would have'.",
        },
        quiz: [
          {
            id: "t-a-1",
            question: "By the end of this quarter, the team ___ the new system.",
            options: ["will launch", "will have launched", "launched", "has launched"],
            correctIndex: 1,
            explanation: "'By the end of...' points to completion before a future time, requiring Future Perfect ('will have launched').",
          },
          {
            id: "t-a-2",
            question: "When I arrived at the station, the train ___ already ___.",
            options: ["has / left", "had / left", "was / leaving", "did / leave"],
            correctIndex: 1,
            explanation: "The train leaving happened before arriving at the station, so Past Perfect ('had left') is required.",
          },
          {
            id: "t-a-3",
            question: "If she ___ prepared more examples, the pitch would have been stronger.",
            options: ["would have", "has", "had", "were"],
            correctIndex: 2,
            explanation: "Third conditional uses 'If + subject + had + past participle'.",
          },
        ],
      },
    },
  },
  {
    id: "articles",
    title: "Articles",
    shortDesc: "Master 'a', 'an', 'the', and when to leave nouns without an article.",
    levels: {
      Beginner: {
        summary: "Articles ('a', 'an', 'the') go before nouns to show whether we mean any general item or one specific item.",
        rules: [
          {
            title: "'A' vs. 'An' (General Singular Nouns)",
            detail: "Use 'a' before consonant sounds and 'an' before vowel sounds (a, e, i, o, u).",
            example: "a book, a university ('yoo' sound) / an apple, an hour (silent 'h')",
          },
          {
            title: "'The' (Specific Nouns)",
            detail: "Use 'the' when both speaker and listener know which specific thing is meant.",
            example: "Please close the door behind you.",
          },
        ],
        commonMistake: {
          wrong: "He is an honest boy, and she is a engineer.",
          right: "He is an honest boy, and she is an engineer.",
          note: "'Engineer' begins with a vowel sound, so use 'an'. 'Honest' starts with a silent 'h', so 'an honest' is right!",
        },
        quiz: [
          {
            id: "a-b-1",
            question: "I waited for ___ hour before the interview started.",
            options: ["a", "an", "the", "no article"],
            correctIndex: 1,
            explanation: "'Hour' starts with a vowel sound because the 'h' is silent, so we use 'an'.",
          },
          {
            id: "a-b-2",
            question: "Could you pass me ___ blue pen on your desk?",
            options: ["a", "an", "the", "no article"],
            correctIndex: 2,
            explanation: "It is a specific pen on the listener's desk, so we use 'the'.",
          },
          {
            id: "a-b-3",
            question: "She wants to buy ___ new laptop for her classes.",
            options: ["a", "an", "the", "no article"],
            correctIndex: 0,
            explanation: "'New' begins with a consonant sound and refers to any laptop, so use 'a'.",
          },
        ],
      },
      Intermediate: {
        summary: "Knowing when NOT to use an article (zero article) is just as important as using 'a', 'an', and 'the' accurately.",
        rules: [
          {
            title: "Zero Article for General Plurals & Uncountable Nouns",
            detail: "Do not use 'the' when speaking about plural or uncountable nouns in general.",
            example: "Communication skills take practice. (Not 'The communication skills')",
          },
          {
            title: "First Mention vs. Second Mention",
            detail: "Use 'a/an' the first time you mention something, and 'the' afterward.",
            example: "I read an article today. The article gave great interview tips.",
          },
        ],
        commonMistake: {
          wrong: "The confidence is important for public speaking.",
          right: "Confidence is important for public speaking.",
          note: "Abstract concepts in general ('confidence', 'honesty', 'music') do not take 'the'.",
        },
        quiz: [
          {
            id: "a-i-1",
            question: "___ patience is essential when learning a new language.",
            options: ["A", "An", "The", "No article"],
            correctIndex: 3,
            explanation: "General abstract uncountable nouns like 'patience' take no article.",
          },
          {
            id: "a-i-2",
            question: "I bought a notebook and a pen. ___ notebook has lined pages.",
            options: ["A", "An", "The", "No article"],
            correctIndex: 2,
            explanation: "On the second mention, the notebook is specific, so use 'The'.",
          },
          {
            id: "a-i-3",
            question: "She graduated from ___ university in Toronto.",
            options: ["a", "an", "the", "no article"],
            correctIndex: 0,
            explanation: "'University' starts with a 'yoo' consonant sound, so use 'a'.",
          },
        ],
      },
      Advanced: {
        summary: "Advanced article usage covers institutional nouns, geographical conventions, and formal abstract specifications.",
        rules: [
          {
            title: "Institutions: Purpose vs. Building",
            detail: "Omit 'the' when referring to an institution's primary purpose ('go to college', 'in hospital'); use 'the' for the physical building.",
            example: "My sister is at university, and I visited the university library.",
          },
          {
            title: "Modified Abstract Nouns",
            detail: "Use 'the' when an abstract noun is narrowed down by a 'that' or 'of' phrase.",
            example: "The clarity of her presentation impressed the panel.",
          },
        ],
        commonMistake: {
          wrong: "Clarity of her argument made a difference.",
          right: "The clarity of her argument made a difference.",
          note: "Because 'clarity' is specified by 'of her argument', it needs 'the'.",
        },
        quiz: [
          {
            id: "a-a-1",
            question: "___ feedback we received from the client was remarkably constructive.",
            options: ["A", "An", "The", "No article"],
            correctIndex: 2,
            explanation: "Specific feedback defined by 'we received from the client' requires 'The'.",
          },
          {
            id: "a-a-2",
            question: "After high school, he plans to study economics at ___ college.",
            options: ["a", "an", "the", "no article"],
            correctIndex: 3,
            explanation: "Referring to attending college for its educational purpose uses no article.",
          },
          {
            id: "a-a-3",
            question: "She offered ___ honest assessment of the quarterly results.",
            options: ["a", "an", "the", "no article"],
            correctIndex: 1,
            explanation: "'Honest' begins with a vowel sound, so 'an' is required before the singular countable noun.",
          },
        ],
      },
    },
  },
  {
    id: "prepositions",
    title: "Prepositions",
    shortDesc: "Use 'in', 'on', 'at', 'for', and 'by' accurately for time, place, and phrases.",
    levels: {
      Beginner: {
        summary: "Prepositions connect nouns to time, place, or direction. 'In', 'on', and 'at' are the three most useful prepositions to master first.",
        rules: [
          {
            title: "Time: AT (exact time), ON (days/dates), IN (months/years/parts of day)",
            detail: "Remember the triangle from smallest to largest: at 9 AM -> on Monday -> in July.",
            example: "Our class starts at 9:00 AM on Monday in September.",
          },
          {
            title: "Place: AT (point), ON (surface), IN (enclosed space)",
            detail: "Use 'at' for an address or spot, 'on' for a table/wall, and 'in' for a room/city.",
            example: "The notebook is on the desk in the study room.",
          },
        ],
        commonMistake: {
          wrong: "My interview is in Monday at the morning.",
          right: "My interview is on Monday in the morning.",
          note: "Days always take 'on' (on Monday), and parts of the day take 'in' (in the morning).",
        },
        quiz: [
          {
            id: "p-b-1",
            question: "The meeting begins ___ 10:30 AM.",
            options: ["in", "on", "at", "by"],
            correctIndex: 2,
            explanation: "Exact clock times always use 'at'.",
          },
          {
            id: "p-b-2",
            question: "My birthday is ___ April 14th.",
            options: ["in", "on", "at", "to"],
            correctIndex: 1,
            explanation: "Specific dates and days use 'on'.",
          },
          {
            id: "p-b-3",
            question: "She lives ___ London with her family.",
            options: ["at", "on", "in", "by"],
            correctIndex: 2,
            explanation: "Cities and countries use 'in'.",
          },
        ],
      },
      Intermediate: {
        summary: "Intermediate prepositions appear in common verb and adjective combinations like 'interested in', 'responsible for', and 'depend on'.",
        rules: [
          {
            title: "Adjective + Preposition Pairs",
            detail: "Certain adjectives naturally pair with specific prepositions.",
            example: "interested in, good at, proud of, responsible for.",
          },
          {
            title: "For vs. Since vs. During",
            detail: "Use 'for' with a duration (for two hours), 'since' with a start point (since 2021), and 'during' with a noun event (during the meeting).",
            example: "I practiced for thirty minutes during my lunch break.",
          },
        ],
        commonMistake: {
          wrong: "She is very good in English grammar.",
          right: "She is very good at English grammar.",
          note: "Use 'good at' for skills and subjects.",
        },
        quiz: [
          {
            id: "p-i-1",
            question: "I am very interested ___ improving my business communication.",
            options: ["on", "at", "in", "for"],
            correctIndex: 2,
            explanation: "The correct combination is 'interested in'.",
          },
          {
            id: "p-i-2",
            question: "Please turn off notifications ___ the interview.",
            options: ["while", "during", "for", "since"],
            correctIndex: 1,
            explanation: "'During' is followed by a noun phrase ('the interview'), whereas 'while' takes a clause.",
          },
          {
            id: "p-i-3",
            question: "Success often depends ___ consistent daily practice.",
            options: ["of", "in", "on", "with"],
            correctIndex: 2,
            explanation: "The verb 'depend' pairs with 'on' (or 'upon').",
          },
        ],
      },
      Advanced: {
        summary: "Advanced prepositional accuracy eliminates subtle errors with verbs like 'discuss', 'emphasize', and formal phrases.",
        rules: [
          {
            title: "Verbs Without Prepositions",
            detail: "Verbs like 'discuss', 'emphasize', 'enter', and 'approach' take a direct object without 'about' or 'into'.",
            example: "Let's discuss the proposal. (Not 'discuss about the proposal')",
          },
          {
            title: "Formal Prepositional Phrases",
            detail: "Use 'in accordance with', 'with regard to', and 'despite' (never 'despite of') cleanly.",
            example: "Despite the tight deadline, the report was thorough.",
          },
        ],
        commonMistake: {
          wrong: "Despite of the heavy rain, everyone attended on time.",
          right: "Despite the heavy rain, everyone attended on time.",
          note: "Use 'despite' without 'of', or use 'in spite of'.",
        },
        quiz: [
          {
            id: "p-a-1",
            question: "During the workshop, we will ___ the new communication strategy.",
            options: ["discuss about", "discuss", "discuss on", "discuss over"],
            correctIndex: 1,
            explanation: "'Discuss' is a transitive verb and directly precedes its object without 'about'.",
          },
          {
            id: "p-a-2",
            question: "___ the initial nervousness, she delivered an engaging speech.",
            options: ["Despite of", "Although", "Despite", "In spite"],
            correctIndex: 2,
            explanation: "'Despite' works directly before a noun phrase without 'of'.",
          },
          {
            id: "p-a-3",
            question: "The team agreed to comply ___ the updated accessibility standards.",
            options: ["to", "with", "for", "on"],
            correctIndex: 1,
            explanation: "The standard formal collocation is 'comply with'.",
          },
        ],
      },
    },
  },
  {
    id: "pronouns",
    title: "Pronouns",
    shortDesc: "Avoid repetition with subject, object, possessive, and relative pronouns.",
    levels: {
      Beginner: {
        summary: "Pronouns replace nouns so we don't repeat the same name over and over.",
        rules: [
          {
            title: "Subject vs. Object Pronouns",
            detail: "Subject pronouns (I, he, she, we, they) do the action. Object pronouns (me, him, her, us, them) receive the action.",
            example: "She called me after class.",
          },
          {
            title: "Possessive Pronouns & Adjectives",
            detail: "'My/your/his/her/their' come before a noun; 'mine/yours/hers/theirs' stand alone.",
            example: "This is my notebook. That one is yours.",
          },
        ],
        commonMistake: {
          wrong: "Me and Sarah are studying together.",
          right: "Sarah and I are studying together.",
          note: "Put the other person first and use the subject pronoun 'I' when it's the subject of the sentence.",
        },
        quiz: [
          {
            id: "pr-b-1",
            question: "The teacher gave ___ extra time to finish the speaking task.",
            options: ["we", "us", "our", "ours"],
            correctIndex: 1,
            explanation: "After the verb 'gave', we need the object pronoun 'us'.",
          },
          {
            id: "pr-b-2",
            question: "Is this umbrella yours or ___?",
            options: ["my", "me", "mine", "I"],
            correctIndex: 2,
            explanation: "Standing alone without a noun after it, we use the possessive pronoun 'mine'.",
          },
          {
            id: "pr-b-3",
            question: "___ and David work in the same office.",
            options: ["Me", "I", "My", "Mine"],
            correctIndex: 1,
            explanation: "As the subject performing the action 'work', use 'I' (or 'David and I').",
          },
        ],
      },
      Intermediate: {
        summary: "Intermediate learners use reflexive pronouns ('myself', 'yourself') and relative pronouns ('who', 'which', 'that') to connect ideas.",
        rules: [
          {
            title: "Relative Pronouns (who, which, that, whose)",
            detail: "Use 'who' for people, 'which/that' for things, and 'whose' for possession.",
            example: "The mentor who coached me gave practical feedback.",
          },
          {
            title: "Reflexive Pronouns",
            detail: "Use '-self/-selves' when the subject and object are the same person.",
            example: "I introduced myself at the start of the meeting.",
          },
        ],
        commonMistake: {
          wrong: "The candidate which applied yesterday is very qualified.",
          right: "The candidate who applied yesterday is very qualified.",
          note: "Use 'who' (or 'that') for people, never 'which'.",
        },
        quiz: [
          {
            id: "pr-i-1",
            question: "She is the manager ___ helped me prepare for the presentation.",
            options: ["which", "who", "whom", "what"],
            correctIndex: 1,
            explanation: "Use 'who' as the subject pronoun referring to a person.",
          },
          {
            id: "pr-i-2",
            question: "We should always challenge ___ to learn a few new words weekly.",
            options: ["us", "ourself", "ourselves", "we"],
            correctIndex: 2,
            explanation: "Because 'we' and the object are the same group, use the plural reflexive 'ourselves'.",
          },
          {
            id: "pr-i-3",
            question: "That is the colleague ___ laptop was upgraded last week.",
            options: ["who", "whose", "which", "who's"],
            correctIndex: 1,
            explanation: "'Whose' shows possession (the colleague's laptop); 'who's' means 'who is'.",
          },
        ],
      },
      Advanced: {
        summary: "Advanced pronoun precision distinguishes 'who' vs. 'whom', indefinite pronoun agreement, and clear antecedents.",
        rules: [
          {
            title: "Indefinite Pronouns (everyone, each, neither)",
            detail: "Words like 'everyone', 'each', and 'neither' take singular verbs.",
            example: "Each of the applicants has submitted a portfolio.",
          },
          {
            title: "Who vs. Whom",
            detail: "Use 'who' when it acts as a subject (he/she) and 'whom' after a preposition or as an object (him/her).",
            example: "To whom should I address the cover letter?",
          },
        ],
        commonMistake: {
          wrong: "Everyone in the seminar were taking detailed notes.",
          right: "Everyone in the seminar was taking detailed notes.",
          note: "'Everyone' is grammatically singular and takes a singular verb ('was').",
        },
        quiz: [
          {
            id: "pr-a-1",
            question: "Each of the participants ___ given a certificate after the course.",
            options: ["were", "was", "are", "have been"],
            correctIndex: 1,
            explanation: "'Each' is singular, so it requires the singular verb 'was'.",
          },
          {
            id: "pr-a-2",
            question: "The consultant ___ we hired last month reorganized our workflow.",
            options: ["whom", "whose", "which", "what"],
            correctIndex: 0,
            explanation: "'Whom' functions as the object of 'we hired' (we hired him/her).",
          },
          {
            id: "pr-a-3",
            question: "Between you and ___, this proposal needs clearer metrics.",
            options: ["I", "me", "myself", "mine"],
            correctIndex: 1,
            explanation: "After the preposition 'between', always use the object pronoun 'me'.",
          },
        ],
      },
    },
  },
  {
    id: "sentence-formation",
    title: "Sentence Formation",
    shortDesc: "Build clear statements, questions, and connected sentences in natural word order.",
    levels: {
      Beginner: {
        summary: "Most English statements follow a clear pattern: Subject + Verb + Object (SVO).",
        rules: [
          {
            title: "Subject + Verb + Object",
            detail: "Keep the person/thing doing the action first, followed by the action, then the receiver.",
            example: "Students (S) practice (V) English (O) every day.",
          },
          {
            title: "Time & Place at the End",
            detail: "Place comes before time at the end of a simple sentence.",
            example: "We met at the library (place) at 4 PM (time).",
          },
        ],
        commonMistake: {
          wrong: "Every day I practice at home English.",
          right: "I practice English at home every day.",
          note: "Keep the verb ('practice') and its object ('English') together before place and time.",
        },
        quiz: [
          {
            id: "sf-b-1",
            question: "Which sentence has the most natural word order?",
            options: [
              "She speaks fluently English.",
              "She speaks English fluently.",
              "Fluently she English speaks.",
              "English she speaks fluently.",
            ],
            correctIndex: 1,
            explanation: "Keep 'speaks English' together, with the adverb 'fluently' after the object.",
          },
          {
            id: "sf-b-2",
            question: "Choose the correct question order:",
            options: [
              "Where you are going?",
              "Where are you going?",
              "You are going where?",
              "Going where are you?",
            ],
            correctIndex: 1,
            explanation: "In questions, the helping verb ('are') comes before the subject ('you').",
          },
          {
            id: "sf-b-3",
            question: "Pick the correctly ordered sentence:",
            options: [
              "I went yesterday to the library.",
              "I went to the library yesterday.",
              "To the library yesterday I went.",
              "Yesterday to the library went I.",
            ],
            correctIndex: 1,
            explanation: "Place ('to the library') comes before time ('yesterday').",
          },
        ],
      },
      Intermediate: {
        summary: "Combine simple ideas smoothly using conjunctions ('although', 'because', 'while') and indirect questions.",
        rules: [
          {
            title: "Polite Indirect Questions",
            detail: "After 'Could you tell me...' or 'Do you know...', use normal statement word order (subject before verb).",
            example: "Could you tell me where the station is? (Not 'where is the station')",
          },
          {
            title: "Linking Ideas with Contrast",
            detail: "Use 'although' or 'even though' + subject + verb, never paired with 'but' in the same sentence.",
            example: "Although it was raining, we walked to the café.",
          },
        ],
        commonMistake: {
          wrong: "Although I was nervous, but I spoke clearly.",
          right: "Although I was nervous, I spoke clearly.",
          note: "Do not use both 'although' and 'but' in the same sentence—choose one.",
        },
        quiz: [
          {
            id: "sf-i-1",
            question: "Could you tell me what time ___?",
            options: [
              "does the train leave",
              "the train leaves",
              "leaves the train",
              "is leaving the train",
            ],
            correctIndex: 1,
            explanation: "Indirect questions keep statement order: subject ('the train') + verb ('leaves').",
          },
          {
            id: "sf-i-2",
            question: "___ the project was challenging, our team met the deadline.",
            options: ["Although", "Despite", "Because of", "However"],
            correctIndex: 0,
            explanation: "'Although' introduces a full subject + verb clause showing contrast.",
          },
          {
            id: "sf-i-3",
            question: "Do you know why ___ today?",
            options: ["is the office closed", "the office is closed", "closed is the office", "the office closed is"],
            correctIndex: 1,
            explanation: "After 'Do you know', use statement word order: 'the office is closed'.",
          },
        ],
      },
      Advanced: {
        summary: "Refine professional writing and speech with parallel structure, participle clauses, and natural emphasis.",
        rules: [
          {
            title: "Parallel Structure",
            detail: "Items in a list or comparison should share the same grammatical form.",
            example: "She excels at writing reports, leading meetings, and mentoring interns.",
          },
          {
            title: "Inversion for Emphasis",
            detail: "After negative adverbs at the start of a sentence ('Never', 'Rarely', 'Not only'), invert the auxiliary verb and subject.",
            example: "Not only did he finish early, but he also documented every step.",
          },
        ],
        commonMistake: {
          wrong: "My goals are improving fluency, to expand vocabulary, and speaking clearly.",
          right: "My goals are improving fluency, expanding vocabulary, and speaking clearly.",
          note: "Keep all items in the same -ing gerund form for clean parallel rhythm.",
        },
        quiz: [
          {
            id: "sf-a-1",
            question: "Choose the sentence with proper parallel structure:",
            options: [
              "The role requires attention to detail, strong writing, and to collaborate.",
              "The role requires attention to detail, strong writing, and collaboration.",
              "The role requires paying attention, strong writing, and to collaborate.",
              "The role requires detail attention, write strongly, and collaborating.",
            ],
            correctIndex: 1,
            explanation: "All three items are clean noun phrases ('attention to detail', 'strong writing', 'collaboration').",
          },
          {
            id: "sf-a-2",
            question: "Rarely ___ such a well-structured presentation from a first-year student.",
            options: ["I have seen", "have I seen", "I saw", "did I saw"],
            correctIndex: 1,
            explanation: "Starting with 'Rarely' triggers inversion: auxiliary ('have') before subject ('I').",
          },
          {
            id: "sf-a-3",
            question: "___ the financial report, she immediately emailed the summary to the team.",
            options: ["Having reviewed", "Reviewed", "To review", "Review"],
            correctIndex: 0,
            explanation: "'Having reviewed' is a participle clause showing an action completed right before the main action.",
          },
        ],
      },
    },
  },
  {
    id: "helping-verbs",
    title: "Helping Verbs",
    shortDesc: "Use 'do/does', 'is/am/are', 'have/has', and modals like 'can/should/would'.",
    levels: {
      Beginner: {
        summary: "Helping verbs (auxiliaries) work with main verbs to make questions, negatives, and polite requests.",
        rules: [
          {
            title: "Do / Does / Did for Questions & Negatives",
            detail: "After do/does/did, always return the main verb to its base form.",
            example: "Does she speak Spanish? / He did not go to work.",
          },
          {
            title: "Can / Could / Should",
            detail: "Modal helping verbs never add -s, and the next verb stays in its base form.",
            example: "You should practice for fifteen minutes today.",
          },
        ],
        commonMistake: {
          wrong: "Does he speaks English well?",
          right: "Does he speak English well?",
          note: "Because 'Does' already carries the -s, use the base verb 'speak' without -s.",
        },
        quiz: [
          {
            id: "hv-b-1",
            question: "___ your brother live near the university?",
            options: ["Do", "Does", "Is", "Has"],
            correctIndex: 1,
            explanation: "With singular third-person subject 'your brother' and base verb 'live', use 'Does'.",
          },
          {
            id: "hv-b-2",
            question: "She did not ___ the email yesterday.",
            options: ["sent", "sends", "send", "sending"],
            correctIndex: 2,
            explanation: "After 'did not', always use the base verb ('send').",
          },
          {
            id: "hv-b-3",
            question: "You ___ drink more water when you study for long hours.",
            options: ["should", "should to", "shoulds", "are should"],
            correctIndex: 0,
            explanation: "Modal 'should' is followed directly by the base verb without 'to'.",
          },
        ],
      },
      Intermediate: {
        summary: "Modal helping verbs express politeness, possibility, and obligation ('would', 'might', 'must', 'have to').",
        rules: [
          {
            title: "Polite Requests with 'Would' & 'Could'",
            detail: "'Would you mind + -ing' and 'Could you possibly...' sound warm and polite at work or in public.",
            example: "Would you mind repeating that question?",
          },
          {
            title: "Must vs. Have to",
            detail: "'Don't have to' means something is optional; 'must not' means something is prohibited.",
            example: "You don't have to memorize every word, just the main idea.",
          },
        ],
        commonMistake: {
          wrong: "Would you mind to open the window?",
          right: "Would you mind opening the window?",
          note: "'Would you mind' is always followed by an -ing verb, not 'to + verb'.",
        },
        quiz: [
          {
            id: "hv-i-1",
            question: "Would you mind ___ your screen so we can review the slides?",
            options: ["share", "to share", "sharing", "shared"],
            correctIndex: 2,
            explanation: "'Would you mind' is followed by a gerund (-ing form): 'sharing'.",
          },
          {
            id: "hv-i-2",
            question: "Attendance at the optional Q&A is flexible—you ___ stay if you have another class.",
            options: ["must not", "don't have to", "can't", "shouldn't to"],
            correctIndex: 1,
            explanation: "'Don't have to' means it is not necessary (optional).",
          },
          {
            id: "hv-i-3",
            question: "He ___ be at the library right now, because his car is parked outside.",
            options: ["must", "can to", "would", "need"],
            correctIndex: 0,
            explanation: "'Must' expresses a strong logical deduction based on evidence.",
          },
        ],
      },
      Advanced: {
        summary: "Use past modals ('should have', 'could have', 'might have') to express reflection, deduction, and tactful feedback.",
        rules: [
          {
            title: "Past Modals (Modal + have + past participle)",
            detail: "Use 'should have' for missed advice/regret, and 'might have' for past possibility.",
            example: "We should have tested the microphone earlier.",
          },
          {
            title: "Used to vs. Be used to",
            detail: "'Used to + base verb' means a past habit; 'be used to + -ing/noun' means something feels familiar now.",
            example: "I am used to speaking in front of small teams now.",
          },
        ],
        commonMistake: {
          wrong: "I am used to wake up early for interviews.",
          right: "I am used to waking up early for interviews.",
          note: "When 'be used to' means accustomed to, 'to' is a preposition and takes '-ing'.",
        },
        quiz: [
          {
            id: "hv-a-1",
            question: "She isn't answering her phone; she ___ already boarded the flight.",
            options: ["must", "must have", "should", "would"],
            correctIndex: 1,
            explanation: "A logical guess about a past event uses 'must have + past participle'.",
          },
          {
            id: "hv-a-2",
            question: "Now that I practice daily, I am used to ___ English at work.",
            options: ["speak", "spoke", "speaking", "spoken"],
            correctIndex: 2,
            explanation: "'Be used to' (accustomed to) takes an -ing verb ('speaking').",
          },
          {
            id: "hv-a-3",
            question: "We ___ confirmed the meeting room yesterday, as it is fully booked today.",
            options: ["should have", "should", "must", "can have"],
            correctIndex: 0,
            explanation: "'Should have + past participle' expresses something advisable that didn't happen in the past.",
          },
        ],
      },
    },
  },
];

export const SPEAKING_CHALLENGES: SpeakingChallenge[] = [
  {
    id: "speak-1",
    title: "Tell me about yourself.",
    prompt: "Introduce yourself in 3 to 5 clear sentences: share your name, what you study or do, and one hobby you enjoy.",
    category: "Introduction",
    tips: {
      Beginner: [
        "Start with a warm greeting: 'Hello, my name is...'",
        "Use simple present tense for facts about your life.",
        "Speak slowly and pause briefly between sentences.",
      ],
      Intermediate: [
        "Connect your background with your current goals.",
        "Include one interesting detail about what you enjoy learning.",
      ],
      Advanced: [
        "Structure your response using Present -> Past -> Future.",
        "Focus on natural transitions rather than rushing.",
      ],
    },
    usefulPhrases: {
      Beginner: ["My name is...", "I live in...", "In my free time, I enjoy..."],
      Intermediate: ["Currently, I'm focusing on...", "What I enjoy most about...", "My goal this year is to..."],
      Advanced: ["Over the past few years, I've focused on...", "What motivates me is...", "Looking ahead, I aim to..."],
    },
  },
  {
    id: "speak-2",
    title: "Describe your daily routine.",
    prompt: "Describe what you usually do from the time you wake up until you go to sleep.",
    category: "Daily Life",
    tips: {
      Beginner: [
        "Use time markers like 'First', 'Then', 'After lunch', and 'At night'.",
        "Keep verbs in the simple present tense.",
      ],
      Intermediate: [
        "Mention how you balance study, work, and relaxation.",
        "Use frequency adverbs like 'usually', 'rarely', or 'occasionally'.",
      ],
      Advanced: [
        "Reflect on why certain habits help you stay productive or balanced.",
        "Vary your sentence openings so every line doesn't start with 'I'.",
      ],
    },
    usefulPhrases: {
      Beginner: ["I wake up at...", "After breakfast, I...", "Before going to bed, I..."],
      Intermediate: ["My mornings usually begin with...", "Once I finish...", "To unwind in the evening, I..."],
      Advanced: ["To maintain momentum, I...", "I prioritize deep focus before...", "By the end of the day..."],
    },
  },
  {
    id: "speak-3",
    title: "Talk about your favourite food.",
    prompt: "Describe a meal or dish you love, what it tastes like, and why it is special to you.",
    category: "Everyday Topics",
    tips: {
      Beginner: [
        "Name the dish clearly and mention 2 or 3 ingredients.",
        "Use simple taste words: sweet, spicy, savory, warm, fresh.",
      ],
      Intermediate: [
        "Describe a memory or occasion connected to that food.",
        "Explain how it is prepared or served.",
      ],
      Advanced: [
        "Use vivid sensory vocabulary (aroma, texture, balanced flavors).",
        "Contrast it with other foods you enjoy.",
      ],
    },
    usefulPhrases: {
      Beginner: ["My favourite food is...", "It is made with...", "I like it because..."],
      Intermediate: ["Nothing beats a warm plate of...", "It reminds me of...", "The best part is the combination of..."],
      Advanced: ["What makes this dish unforgettable is...", "The interplay of textures...", "Whenever we gather..."],
    },
  },
  {
    id: "speak-4",
    title: "Explain your future goals.",
    prompt: "Share one personal or career goal for the next two years and the steps you are taking to reach it.",
    category: "Career & Growth",
    tips: {
      Beginner: [
        "Use 'I want to...' or 'I plan to...' to share your goal.",
        "Give one simple reason why this goal matters to you.",
      ],
      Intermediate: [
        "Explain both the goal and two concrete steps you are taking right now.",
        "Use 'In order to...' or 'So that...' to connect actions with outcomes.",
      ],
      Advanced: [
        "Articulate measurable milestones and potential challenges you're preparing for.",
        "Keep your tone optimistic, structured, and grounded.",
      ],
    },
    usefulPhrases: {
      Beginner: ["In the future, I want to...", "To reach this goal, I...", "I am excited because..."],
      Intermediate: ["Within the next two years, I hope to...", "I'm building my skills by...", "This matters to me because..."],
      Advanced: ["My primary objective is to...", "To bridge that gap, I've been...", "Long term, this positions me to..."],
    },
  },
  {
    id: "speak-5",
    title: "Introduce yourself in a job interview.",
    prompt: "Answer the classic interview opener: 'Tell me about yourself and why you're interested in this role.'",
    category: "Job Interviews",
    tips: {
      Beginner: [
        "Mention your education or experience in one clear sentence.",
        "Share two strengths (for example: organized, fast learner).",
      ],
      Intermediate: [
        "Connect one real achievement or project to what the team needs.",
        "Keep your tone polite, enthusiastic, and concise (under 60 seconds).",
      ],
      Advanced: [
        "Frame a concise narrative: core expertise, measurable impact, and alignment with the company's mission.",
        "Avoid reciting your entire resume word-for-word.",
      ],
    },
    usefulPhrases: {
      Beginner: ["Thank you for having me...", "I recently studied...", "I am a dedicated worker who..."],
      Intermediate: ["I have experience in...", "A project I'm proud of is...", "I'm excited about this role because..."],
      Advanced: ["Throughout my experience in...", "That taught me how to...", "What draws me to your team is..."],
    },
  },
];
