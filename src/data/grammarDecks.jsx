import React from 'react';

export const grammarDecks = [
  {
    id: "grammar-unit1",
    title: "Unit 1 Grammar Bank",
    description: "Grammar rules from Unit 1.",
    cards: [
      {
        id: "gram-1a",
        front: "1A - verb be (singular): I and you",
        back: (
          <div style={{textAlign: "left", fontSize: "1.1rem"}}>
            <p><strong>[+]</strong> I am Helen. / I'm Helen.</p>
            <p><strong>[-]</strong> I am not Helen. / I'm not Helen.</p>
            <br />
            <p><strong>[?]</strong> Am I in class 2? - Yes, you are. / No, you aren't.</p>
            <p><strong>Word order:</strong> Am I in class 2? Are you Tom?</p>
          </div>
        )
      },
      {
        id: "gram-1b",
        front: "1B - verb be (singular): he, she, it",
        back: (
          <div style={{textAlign: "left", fontSize: "1.1rem"}}>
            <p><strong>[+]</strong> He is from Italy. / He's from Italy.</p>
            <p><strong>[-]</strong> She is not from Spain. / She isn't from Spain.</p>
            <br />
            <p><strong>[?]</strong> Is he from France? - Yes, he is. / No, he isn't.</p>
            <p><strong>Word order:</strong> Is she from Russia? Where is he from?</p>
          </div>
        )
      }
    ]
  },
  {
    id: "grammar-unit2",
    title: "Unit 2 Grammar Bank",
    description: "Grammar rules from Unit 2.",
    cards: [
      {
        id: "gram-2a",
        front: "2A - verb be (plural): we, you, they",
        back: (
          <div style={{textAlign: "left", fontSize: "1.1rem"}}>
            <p><strong>[+]</strong> We are American. / We're American.</p>
            <p><strong>[-]</strong> They are not German. / They aren't German.</p>
            <br />
            <p><strong>[?]</strong> Are we late? - Yes, you are. / No, you aren't.</p>
            <p><strong>Word order:</strong> Are they from Russia?</p>
          </div>
        )
      },
      {
        id: "gram-2b",
        front: "2B - Wh- and How questions with be",
        back: (
          <div style={{textAlign: "left", fontSize: "1.1rem"}}>
            <p><strong>Word order:</strong> Question word + be + subject</p>
            <p>Where are they from?</p>
            <p>How old is she?</p>
            <br />
            <p><strong>Contractions:</strong> We can contract 'is' after question words.</p>
            <p>What is her name? = What's her name?</p>
            <p><strong>Note:</strong> Don't contract 'is' in a question when the last word is a pronoun.</p>
            <p>How old is she? (NOT How old's she?)</p>
          </div>
        )
      }
    ]
  },
  {
    id: "grammar-unit3",
    title: "Unit 3 Grammar Bank",
    description: "Grammar rules from Unit 3.",
    cards: [
      {
        id: "gram-3a",
        front: "3A - Singular and plural nouns; a / an",
        back: (
          <div style={{textAlign: "left", fontSize: "1.1rem"}}>
            <p><strong>Singular:</strong> a bag (consonant), an umbrella (vowel).</p>
            <p><strong>Plural:</strong></p>
            <ul>
              <li>a bag → bags (+ s)</li>
              <li>a class → classes (+ es after ch, sh, s, ss, x)</li>
              <li>a country → countries (+ ies after consonant + y)</li>
            </ul>
            <br />
            <p><strong>Note:</strong> We use 'the' + singular/plural nouns (e.g., the door, the windows).</p>
          </div>
        )
      },
      {
        id: "gram-3b",
        front: "3B - this / that / these / those",
        back: (
          <div style={{textAlign: "left", fontSize: "1.1rem"}}>
            <p><strong>Near you:</strong> this (singular), these (plural)</p>
            <p><strong>Not near you:</strong> that (singular), those (plural)</p>
            <br />
            <p>What's <strong>this</strong>? It's a key. What are <strong>these</strong>? They're keys.</p>
            <p>What's <strong>that</strong>? It's a cat. What are <strong>those</strong>? They're cats.</p>
          </div>
        )
      }
    ]
  },
  {
    id: "grammar-unit4",
    title: "Unit 4 Grammar Bank",
    description: "Grammar rules from Unit 4.",
    cards: [
      {
        id: "gram-4a-1",
        front: "4A - Possessive adjectives",
        back: (
          <div style={{textAlign: "left", fontSize: "1.1rem"}}>
            <p>I → my</p>
            <p>you → your</p>
            <p>he → his</p>
            <p>she → her</p>
            <p>it → its</p>
            <p>we → our</p>
            <p>they → their</p>
            <br />
            <p><strong>Note:</strong> It's = it is. Its = possessive.</p>
          </div>
        )
      },
      {
        id: "gram-4a-2",
        front: "4A - possessive 's",
        back: (
          <div style={{textAlign: "left", fontSize: "1.1rem"}}>
            <p>We use <strong>'s</strong> after a person to talk about family and things.</p>
            <p>This is Jack's car.</p>
            <p>Ella is Ben's wife.</p>
            <br />
            <p>We use <strong>'</strong> after plural people.</p>
            <p>This is my parents' house.</p>
          </div>
        )
      },
      {
        id: "gram-4b",
        front: "4B - Adjectives",
        back: (
          <div style={{textAlign: "left", fontSize: "1.1rem"}}>
            <ol>
              <li>After the verb 'be': An Audi is expensive.</li>
              <li>Before a noun: It's a fast car.</li>
              <li>Same for singular and plural: They're old houses.</li>
              <li>Same for masculine and feminine.</li>
            </ol>
          </div>
        )
      }
    ]
  },
  {
    id: "grammar-unit5",
    title: "Unit 5 Grammar Bank",
    description: "Grammar rules from Unit 5.",
    cards: [
      {
        id: "gram-5a",
        front: "5A - Present simple [+] and [-]: I, you, we, they",
        back: (
          <div style={{textAlign: "left", fontSize: "1.1rem"}}>
            <p><strong>[+]</strong> I have cereal for breakfast.</p>
            <p><strong>[-]</strong> I don't have eggs for breakfast. (don't = do not)</p>
            <br />
            <p>Used for present habits and things that are always true.</p>
            <p>Same form for I, you, we, and they.</p>
          </div>
        )
      },
      {
        id: "gram-5b",
        front: "5B - Present simple [?]: I, you, we, they",
        back: (
          <div style={{textAlign: "left", fontSize: "1.1rem"}}>
            <p><strong>[?]</strong> Do you live near here? - Yes, I do. / No, I don't.</p>
            <br />
            <p>Use <strong>do</strong> to make questions.</p>
            <p>Word order (ASI): <strong>A</strong>uxiliary (Do) + <strong>S</strong>ubject (you) + <strong>I</strong>nfinitive (live).</p>
          </div>
        )
      }
    ]
  },
  {
    id: "grammar-unit6",
    title: "Unit 6 Grammar Bank",
    description: "Grammar rules from Unit 6.",
    cards: [
      {
        id: "gram-6a-1",
        front: "6A - Present simple: he, she, it",
        back: (
          <div style={{textAlign: "left", fontSize: "1.1rem"}}>
            <p><strong>[+]</strong> He works. (verb + s)</p>
            <p><strong>[-]</strong> He doesn't work. (doesn't = does not)</p>
            <p><strong>[?]</strong> Does he work? - Yes, he does. / No, he doesn't.</p>
            <br />
            <p><strong>Irregular:</strong> have → has, do → does, go → goes.</p>
          </div>
        )
      },
      {
        id: "gram-6a-2",
        front: "6A - Spelling rules for 3rd person 's'",
        back: (
          <div style={{textAlign: "left", fontSize: "1.1rem"}}>
            <ul>
              <li>work → works (+ s)</li>
              <li>watch → watches (+ es after ch, sh, s, ss, x)</li>
              <li>study → studies (+ ies after consonant + y)</li>
            </ul>
          </div>
        )
      },
      {
        id: "gram-6b",
        front: "6B - Adverbs of frequency",
        back: (
          <div style={{textAlign: "left", fontSize: "1.1rem"}}>
            <p>always (100%), usually, sometimes, never (0%)</p>
            <br />
            <p><strong>Position:</strong> Before the main verb.</p>
            <p>I always have breakfast.</p>
            <p>Does she usually go shopping?</p>
            <br />
            <p><strong>Note:</strong> With 'never', use a [+] verb. (He never eats meat).</p>
          </div>
        )
      }
    ]
  },
  {
    id: "grammar-unit7",
    title: "Unit 7 Grammar Bank",
    description: "Grammar rules from Unit 7.",
    cards: [
      {
        id: "gram-7a",
        front: "7A - Word order in questions",
        back: (
          <div style={{textAlign: "left", fontSize: "1.1rem"}}>
            <p><strong>With 'be':</strong></p>
            <p>Are they American? / Where are they from?</p>
            <br />
            <p><strong>With other verbs (ASI / QuASI):</strong></p>
            <p><strong>A</strong>uxiliary + <strong>S</strong>ubject + <strong>I</strong>nfinitive</p>
            <p>Do you go out?</p>
            <p>Where do you go?</p>
          </div>
        )
      },
      {
        id: "gram-7b-1",
        front: "7B - Imperatives",
        back: (
          <div style={{textAlign: "left", fontSize: "1.1rem"}}>
            <p>Used to give orders or instructions.</p>
            <p><strong>[+]</strong> Come here! Sit down.</p>
            <p><strong>[-]</strong> Don't talk. Don't worry.</p>
          </div>
        )
      },
      {
        id: "gram-7b-2",
        front: "7B - Object pronouns",
        back: (
          <div style={{textAlign: "left", fontSize: "1.1rem"}}>
            <p>I → me</p>
            <p>you → you</p>
            <p>he → him</p>
            <p>she → her</p>
            <p>it → it</p>
            <p>we → us</p>
            <p>they → them</p>
            <br />
            <p>Used as the object of a verb or after prepositions.</p>
            <p>Listen to <strong>me</strong>!</p>
          </div>
        )
      }
    ]
  },
  {
    id: "grammar-unit8",
    title: "Unit 8 Grammar Bank",
    description: "Grammar rules from Unit 8.",
    cards: [
      {
        id: "gram-8a",
        front: "8A - can / can't (permission and possibility)",
        back: (
          <div style={{textAlign: "left", fontSize: "1.1rem"}}>
            <p><strong>[+]</strong> I can park here.</p>
            <p><strong>[-]</strong> You can't sit there.</p>
            <p><strong>[?]</strong> Can I park here? - Yes, you can. / No, you can't.</p>
            <br />
            <p>Same form for all persons. Also used for ability (I can play the guitar).</p>
          </div>
        )
      },
      {
        id: "gram-8b",
        front: "8B - like / love / hate + verb + -ing",
        back: (
          <div style={{textAlign: "left", fontSize: "1.1rem"}}>
            <p>We use verb + <strong>-ing</strong> after like, love, hate.</p>
            <p>I love cooking. / I hate getting up early.</p>
            <br />
            <p><strong>Spelling rules for -ing:</strong></p>
            <ul>
              <li>read → reading</li>
              <li>drive → driving (-e + ing)</li>
              <li>swim → swimming (double consonant)</li>
            </ul>
          </div>
        )
      }
    ]
  },
  {
    id: "grammar-unit9",
    title: "Unit 9 Grammar Bank",
    description: "Grammar rules from Unit 9.",
    cards: [
      {
        id: "gram-9a",
        front: "9A - Present Continuous",
        back: (
          <div style={{textAlign: "left", fontSize: "1.1rem"}}>
            <p>Used for things happening <strong>now / at the moment</strong>.</p>
            <p>Form: <strong>be + verb + -ing</strong></p>
            <br />
            <p><strong>[+]</strong> I'm working.</p>
            <p><strong>[-]</strong> She isn't having a shower.</p>
            <p><strong>[?]</strong> Are you working now? - Yes, I am. / No, I'm not.</p>
          </div>
        )
      },
      {
        id: "gram-9b",
        front: "9B - Present Continuous or Present Simple?",
        back: (
          <div style={{textAlign: "left", fontSize: "1.1rem"}}>
            <p><strong>Present simple:</strong> things we usually do.</p>
            <p>I work in an office. I usually wear a suit.</p>
            <br />
            <p><strong>Present continuous:</strong> things happening now / today.</p>
            <p>Today I'm working at home. I'm wearing jeans.</p>
          </div>
        )
      }
    ]
  },
  {
    id: "grammar-unit10",
    title: "Unit 10 Grammar Bank",
    description: "Grammar rules from Unit 10.",
    cards: [
      {
        id: "gram-10a",
        front: "10A - there's a... / there are some...",
        back: (
          <div style={{textAlign: "left", fontSize: "1.1rem"}}>
            <p><strong>Singular:</strong> There's a TV.</p>
            <p><strong>Plural:</strong> There are some pictures.</p>
            <br />
            <p><strong>some / any:</strong></p>
            <ul>
              <li><strong>[+]</strong> There are <strong>some</strong> towels.</li>
              <li><strong>[-]</strong> There aren't <strong>any</strong> towels.</li>
              <li><strong>[?]</strong> Are there <strong>any</strong> towels?</li>
            </ul>
          </div>
        )
      },
      {
        id: "gram-10b",
        front: "10B - Past Simple: be",
        back: (
          <div style={{textAlign: "left", fontSize: "1.1rem"}}>
            <p>am / is → <strong>was</strong></p>
            <p>are → <strong>were</strong></p>
            <br />
            <p><strong>[+]</strong> I was at home.</p>
            <p><strong>[-]</strong> You weren't in class. (were not)</p>
            <p><strong>[?]</strong> Was she a singer? - Yes, she was.</p>
            <br />
            <p><strong>Past expressions:</strong> yesterday, last night, last week.</p>
          </div>
        )
      }
    ]
  },
  {
    id: "grammar-unit11",
    title: "Unit 11 Grammar Bank",
    description: "Grammar rules from Unit 11.",
    cards: [
      {
        id: "gram-11a",
        front: "11A - Past Simple: Regular Verbs",
        back: (
          <div style={{textAlign: "left", fontSize: "1.1rem"}}>
            <p><strong>[+]</strong> I arrived at the airport.</p>
            <p><strong>[-]</strong> I didn't arrive... (NOT didn't arrived)</p>
            <p><strong>[?]</strong> Did you watch TV? (NOT Did you watched)</p>
            <br />
            <p><strong>Spelling:</strong></p>
            <ul>
              <li>work → worked</li>
              <li>live → lived (+ d)</li>
              <li>cry → cried (y → ied)</li>
              <li>stop → stopped (double consonant)</li>
            </ul>
          </div>
        )
      },
      {
        id: "gram-11b",
        front: "11B - Past Simple Irregular Verbs: get, go, have, do",
        back: (
          <div style={{textAlign: "left", fontSize: "1.1rem"}}>
            <p><strong>Irregular past forms:</strong></p>
            <p>get → got</p>
            <p>go → went</p>
            <p>have → had</p>
            <p>do → did</p>
            <br />
            <p><strong>[-]</strong> I didn't get up early.</p>
            <p><strong>[?]</strong> Did he go to work?</p>
          </div>
        )
      }
    ]
  },
  {
    id: "grammar-unit12",
    title: "Unit 12 Grammar Bank",
    description: "Grammar rules from Unit 12.",
    cards: [
      {
        id: "gram-12a",
        front: "12A - Past Simple: Regular and Irregular Verbs",
        back: (
          <div style={{textAlign: "left", fontSize: "1.1rem"}}>
            <p><strong>Regular verbs:</strong> add -ed or -d (e.g., played, liked).</p>
            <p><strong>Irregular verbs:</strong> change form (e.g., go → went).</p>
            <br />
            <p>To make negatives, use <strong>didn't + infinitive</strong>.</p>
            <p>I didn't like the film. They didn't go to class.</p>
            <br />
            <p>To make questions, use <strong>Did + subject + infinitive</strong>.</p>
            <p>Did you like the film?</p>
          </div>
        )
      }
    ]
  }
];
