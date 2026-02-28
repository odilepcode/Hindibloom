import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Starter content pack for HindiBloom
// 10 lessons covering basic travel + life phrases

const contentData = [
  // Lesson 1: Hello & Goodbye
  {
    lesson: {
      title: "Hello & Goodbye",
      description: "Basic greetings and farewells",
      level: "beginner",
      order: 1,
    },
    items: [
      {
        devanagari: "नमस्ते",
        transliteration: "namaste",
        meaning: "Hello / Goodbye (respectful)",
        tags: ["greetings"],
      },
      {
        devanagari: "धन्यवाद",
        transliteration: "dhanyavaad",
        meaning: "Thank you",
        tags: ["greetings", "politeness"],
      },
      {
        devanagari: "अलविदा",
        transliteration: "alavida",
        meaning: "Goodbye",
        tags: ["greetings"],
      },
      {
        devanagari: "सुप्रभात",
        transliteration: "suprabhat",
        meaning: "Good morning",
        tags: ["greetings"],
      },
      {
        devanagari: "शुभ रात्रि",
        transliteration: "shubh ratri",
        meaning: "Good night",
        tags: ["greetings"],
      },
    ],
  },
  // Lesson 2: Yes, No, Please, Sorry
  {
    lesson: {
      title: "Yes, No, Please, Sorry",
      description: "Essential response words",
      level: "beginner",
      order: 2,
    },
    items: [
      {
        devanagari: "हाँ",
        transliteration: "haan",
        meaning: "Yes",
        tags: ["responses"],
      },
      {
        devanagari: "नहीं",
        transliteration: "nahin",
        meaning: "No",
        tags: ["responses"],
      },
      {
        devanagari: "कृपया",
        transliteration: "kripaya",
        meaning: "Please",
        tags: ["politeness"],
      },
      {
        devanagari: "माफ़ कीजिए",
        transliteration: "maaf kijiye",
        meaning: "I'm sorry / Excuse me",
        tags: ["politeness"],
      },
      {
        devanagari: "ठीक है",
        transliteration: "theek hai",
        meaning: "OK / Alright",
        tags: ["responses"],
      },
    ],
  },
  // Lesson 3: Introductions
  {
    lesson: {
      title: "Introductions",
      description: "Introduce yourself and ask names",
      level: "beginner",
      order: 3,
    },
    items: [
      {
        devanagari: "मेरा नाम ___ है",
        transliteration: "mera nam ___ hai",
        meaning: "My name is ___",
        tags: ["introductions"],
      },
      {
        devanagari: "आप का नाम क्या है?",
        transliteration: "aap ka nam kya hai",
        meaning: "What is your name?",
        tags: ["introductions", "questions"],
      },
      {
        devanagari: "मुझे ___ कहते हैं",
        transliteration: "mujhe ___ kehte hain",
        meaning: "I am called ___",
        tags: ["introductions"],
      },
      {
        devanagari: "आप कैसे हैं?",
        transliteration: "aap kaise hain",
        meaning: "How are you? (formal)",
        tags: ["introductions", "questions"],
      },
      {
        devanagari: "मैं ठीक हूँ",
        transliteration: "main theek hun",
        meaning: "I am fine",
        tags: ["introductions", "responses"],
      },
    ],
  },
  // Lesson 4: Basic Questions
  {
    lesson: {
      title: "Basic Questions",
      description: "Essential question words",
      level: "beginner",
      order: 4,
    },
    items: [
      {
        devanagari: "क्या?",
        transliteration: "kya",
        meaning: "What?",
        tags: ["questions"],
      },
      {
        devanagari: "कहाँ?",
        transliteration: "kahan",
        meaning: "Where?",
        tags: ["questions"],
      },
      {
        devanagari: "कब?",
        transliteration: "kab",
        meaning: "When?",
        tags: ["questions"],
      },
      {
        devanagari: "कौन?",
        transliteration: "kaun",
        meaning: "Who?",
        tags: ["questions"],
      },
      {
        devanagari: "क्यों?",
        transliteration: "kyun",
        meaning: "Why?",
        tags: ["questions"],
      },
      {
        devanagari: "कैसे?",
        transliteration: "kaise",
        meaning: "How?",
        tags: ["questions"],
      },
    ],
  },
  // Lesson 5: Numbers 1-10
  {
    lesson: {
      title: "Numbers 1–10",
      description: "Count to ten in Hindi",
      level: "beginner",
      order: 5,
    },
    items: [
      {
        devanagari: "एक",
        transliteration: "ek",
        meaning: "One",
        tags: ["numbers"],
      },
      {
        devanagari: "दो",
        transliteration: "do",
        meaning: "Two",
        tags: ["numbers"],
      },
      {
        devanagari: "तीन",
        transliteration: "teen",
        meaning: "Three",
        tags: ["numbers"],
      },
      {
        devanagari: "चार",
        transliteration: "char",
        meaning: "Four",
        tags: ["numbers"],
      },
      {
        devanagari: "पाँच",
        transliteration: "panch",
        meaning: "Five",
        tags: ["numbers"],
      },
      {
        devanagari: "छः",
        transliteration: "chhah",
        meaning: "Six",
        tags: ["numbers"],
      },
      {
        devanagari: "सात",
        transliteration: "saat",
        meaning: "Seven",
        tags: ["numbers"],
      },
      {
        devanagari: "आठ",
        transliteration: "aath",
        meaning: "Eight",
        tags: ["numbers"],
      },
      {
        devanagari: "नौ",
        transliteration: "nau",
        meaning: "Nine",
        tags: ["numbers"],
      },
      {
        devanagari: "दस",
        transliteration: "das",
        meaning: "Ten",
        tags: ["numbers"],
      },
    ],
  },
  // Lesson 6: I Want / I Need
  {
    lesson: {
      title: "I Want / I Need",
      description: "Express wants and needs",
      level: "beginner",
      order: 6,
    },
    items: [
      {
        devanagari: "मुझे ___ चाहिए",
        transliteration: "mujhe ___ chahiye",
        meaning: "I want / need ___",
        tags: ["wants", "needs"],
      },
      {
        devanagari: "क्या आप मुझे ___ दे सकते हैं?",
        transliteration: "kya aap mujhe ___ de sakte hain",
        meaning: "Can you give me ___?",
        tags: ["wants", "requests"],
      },
      {
        devanagari: "मैं ___ चाहता हूँ",
        transliteration: "main ___ chata hun",
        meaning: "I would like ___ (masculine)",
        tags: ["wants"],
      },
      {
        devanagari: "मेरे पास ___ नहीं है",
        transliteration: "mere paas ___ nahin hai",
        meaning: "I don't have ___",
        tags: ["needs"],
      },
      {
        devanagari: "क्या मेरे पास ___ हो सकता है?",
        transliteration: "kya mere paas ___ ho sakta hai",
        meaning: "Can I have ___?",
        tags: ["wants", "requests"],
      },
    ],
  },
  // Lesson 7: Ordering Food
  {
    lesson: {
      title: "Ordering Food",
      description: "Food and dining essentials",
      level: "beginner",
      order: 7,
    },
    items: [
      {
        devanagari: "पानी",
        transliteration: "pani",
        meaning: "Water",
        tags: ["food", "drinks"],
      },
      {
        devanagari: "चाय",
        transliteration: "chai",
        meaning: "Tea",
        tags: ["food", "drinks"],
      },
      {
        devanagari: "कॉफ़ी",
        transliteration: "coffee",
        meaning: "Coffee",
        tags: ["food", "drinks"],
      },
      {
        devanagari: "यह",
        transliteration: "yah",
        meaning: "This",
        tags: ["food", "demonstratives"],
      },
      {
        devanagari: "वह",
        transliteration: "vah",
        meaning: "That",
        tags: ["food", "demonstratives"],
      },
      {
        devanagari: "यह क्या है?",
        transliteration: "yah kya hai",
        meaning: "What is this?",
        tags: ["food", "questions"],
      },
      {
        devanagari: "खाना",
        transliteration: "khana",
        meaning: "Food / Meal",
        tags: ["food"],
      },
      {
        devanagari: "मेनू दिखाइए",
        transliteration: "menu dikhaye",
        meaning: "Show me the menu",
        tags: ["food", "requests"],
      },
    ],
  },
  // Lesson 8: Directions
  {
    lesson: {
      title: "Directions",
      description: "Navigation and location words",
      level: "beginner",
      order: 8,
    },
    items: [
      {
        devanagari: "यहाँ",
        transliteration: "yahan",
        meaning: "Here",
        tags: ["directions"],
      },
      {
        devanagari: "वहाँ",
        transliteration: "wahan",
        meaning: "There",
        tags: ["directions"],
      },
      {
        devanagari: "बाएँ",
        transliteration: "bayen",
        meaning: "Left",
        tags: ["directions"],
      },
      {
        devanagari: "दाएँ",
        transliteration: "dayen",
        meaning: "Right",
        tags: ["directions"],
      },
      {
        devanagari: "सीधा",
        transliteration: "seedha",
        meaning: "Straight",
        tags: ["directions"],
      },
      {
        devanagari: "रास्ता",
        transliteration: "raasta",
        meaning: "Road / Way",
        tags: ["directions"],
      },
      {
        devanagari: "होटल कहाँ है?",
        transliteration: "hotel kahan hai",
        meaning: "Where is the hotel?",
        tags: ["directions", "places"],
      },
      {
        devanagari: "पास",
        transliteration: "pas",
        meaning: "Near",
        tags: ["directions"],
      },
    ],
  },
  // Lesson 9: Time Basics
  {
    lesson: {
      title: "Time Basics",
      description: "Time and temporal expressions",
      level: "beginner",
      order: 9,
    },
    items: [
      {
        devanagari: "आज",
        transliteration: "aaj",
        meaning: "Today",
        tags: ["time"],
      },
      {
        devanagari: "कल",
        transliteration: "kal",
        meaning: "Tomorrow / Yesterday",
        tags: ["time"],
      },
      {
        devanagari: "अभी",
        transliteration: "abhi",
        meaning: "Now / Right now",
        tags: ["time"],
      },
      {
        devanagari: "बाद में",
        transliteration: "bad mein",
        meaning: "Later",
        tags: ["time"],
      },
      {
        devanagari: "समय",
        transliteration: "samay",
        meaning: "Time",
        tags: ["time"],
      },
      {
        devanagari: "घंटा",
        transliteration: "ghanta",
        meaning: "Hour",
        tags: ["time"],
      },
      {
        devanagari: "मिनट",
        transliteration: "minat",
        meaning: "Minute",
        tags: ["time"],
      },
      {
        devanagari: "क्या समय हुआ?",
        transliteration: "kya samay hua",
        meaning: "What time is it?",
        tags: ["time", "questions"],
      },
    ],
  },
  // Lesson 10: Mini Dialogue
  {
    lesson: {
      title: "Mini Dialogues",
      description: "Simple conversations",
      level: "beginner",
      order: 10,
    },
    items: [
      {
        devanagari: "नमस्ते! आप कैसे हैं?",
        transliteration: "namaste! aap kaise hain?",
        meaning: "Hello! How are you?",
        tags: ["dialogue", "greetings"],
      },
      {
        devanagari: "मैं ठीक हूँ, धन्यवाद।",
        transliteration: "main theek hun, dhanyavaad.",
        meaning: "I'm fine, thank you.",
        tags: ["dialogue", "responses"],
      },
      {
        devanagari: "मेरा नाम राज है।",
        transliteration: "mera nam raj hai.",
        meaning: "My name is Raj.",
        tags: ["dialogue", "introductions"],
      },
      {
        devanagari: "आप का नाम क्या है?",
        transliteration: "aap ka nam kya hai?",
        meaning: "What is your name?",
        tags: ["dialogue", "introductions", "questions"],
      },
      {
        devanagari: "मुझे पानी चाहिए।",
        transliteration: "mujhe pani chahiye.",
        meaning: "I need water.",
        tags: ["dialogue", "requests"],
      },
      {
        devanagari: "कृपया बाएँ जाइए।",
        transliteration: "kripaya bayen jaiye.",
        meaning: "Please go left.",
        tags: ["dialogue", "directions"],
      },
    ],
  },
];

async function seed() {
  console.log("🌱 Starting seed...");

  try {
    // Clear existing data
    await prisma.attemptLog.deleteMany({});
    await prisma.reviewState.deleteMany({});
    await prisma.userLessonProgress.deleteMany({});
    await prisma.lessonCard.deleteMany({});
    await prisma.lesson.deleteMany({});
    await prisma.item.deleteMany({});
    console.log("✓ Cleared existing data");

    // Create lessons and items
    for (const lessonData of contentData) {
      const lesson = await prisma.lesson.create({
        data: {
          title: lessonData.lesson.title,
          description: lessonData.lesson.description,
          level: lessonData.lesson.level,
          order: lessonData.lesson.order,
        },
      });

      console.log(`✓ Created lesson: "${lesson.title}"`);

      // Create items for this lesson
      for (let i = 0; i < lessonData.items.length; i++) {
        const itemData = lessonData.items[i];
        const item = await prisma.item.create({
          data: {
            devanagari: itemData.devanagari,
            transliteration: itemData.transliteration,
            meaning: itemData.meaning,
            tags: itemData.tags,
            difficulty: Math.min(Math.ceil((i + 1) / 2), 5),
          },
        });

        // Create a teach_vocab card for each item
        await prisma.lessonCard.create({
          data: {
            lessonId: lesson.id,
            itemId: item.id,
            cardType: "teach_vocab",
            order: i,
            promptEn: `Learn: ${item.meaning}`,
            promptDev: `सीखें: ${item.devanagari}`,
          },
        });

        // Create an mc_listen card
        await prisma.lessonCard.create({
          data: {
            lessonId: lesson.id,
            itemId: item.id,
            cardType: "mc_listen",
            order: i + 100, // After teach cards
            promptEn: `Listen and choose: "${item.meaning}"`,
            options: [
              item.devanagari,
              // Add distractor options (simplified for MVP)
              lessonData.items[(i + 1) % lessonData.items.length].devanagari,
              lessonData.items[(i + 2) % lessonData.items.length].devanagari,
            ],
          },
        });
      }
    }

    console.log(`\n✓ Seed completed successfully!`);
    console.log(
      `  - ${contentData.length} lessons created`
    );

    // Summary stats
    const totalItems = await prisma.item.count();
    const totalCards = await prisma.lessonCard.count();
    console.log(`  - ${totalItems} vocabulary items created`);
    console.log(`  - ${totalCards} lesson cards created`);
  } catch (error) {
    console.error("❌ Seed failed:", error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

seed();
