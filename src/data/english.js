import { Q, T, PR, P } from './helpers.js';

// English Composition paper for 1st and 2nd Year.
// Standard topics are filled in so Aman can study.

export const english = [
  {
    id: 'english',
    name: 'English Composition',
    short: 'English',
    papers: ['y1-sub', 'y2-sub'],
    note: 'Added as the English Composition paper for 1st Year and 2nd Year. Standard topics are filled in.',
    desc: 'Grammar, vocabulary, comprehension, precis, letter writing, essay writing and translation. Full marks 100.',
    topics: [
      T('Grammar', ['Parts of speech', 'Tenses and their uses', 'Articles and prepositions', 'Subject-verb agreement', 'Active and passive voice', 'Direct and indirect speech']),
      T('Vocabulary', ['Synonyms and antonyms', 'One-word substitution', 'Idioms and phrases', 'Common spelling rules']),
      T('Comprehension and Precis', ['Reading comprehension passages', 'Precis writing and its rules', 'Paraphrasing and summary']),
      T('Letter and Essay Writing', ['Formal letters: application and complaint', 'Informal letters', 'Paragraph and essay writing', 'Notice, report and story writing']),
      T('Translation and Technical Writing', ['Translation from English to Hindi and back', 'Proofreading and punctuation', 'Technical terms used in computers']),
    ],
    quiz: [
      Q('Choose the correct sentence:', ['He go to college daily.', 'He goes to college every day.', 'He going to college every day.', 'He gone to college every day.'], 1, 'The subject "He" is third person singular, so the verb takes -s: goes.'),
      Q('Which part of speech describes a verb, an adjective or another adverb?', ['Noun', 'Pronoun', 'Adverb', 'Preposition'], 2, 'An adverb modifies a verb, an adjective or another adverb, for example "She runs quickly".'),
      Q('Choose the correct article: "He is ___ honest man."', ['a', 'an', 'the', 'no article'], 1, 'The word "honest" begins with a vowel sound (the h is silent), so we use "an".'),
      Q('Change into passive voice: "She writes a letter."', ['A letter is written by her.', 'A letter was written by her.', 'A letter is being written by her.', 'A letter writes her.'], 0, 'Simple present passive is formed with is/are + past participle: is written by her.'),
      Q('The opposite of "ancient" is:', ['old', 'modern', 'antique', 'elder'], 1, 'Ancient means very old, so its antonym is modern.'),
      Q('Choose the synonym of "abundant":', ['scarce', 'plentiful', 'little', 'short'], 1, 'Abundant means present in large quantity, so plentiful is the closest synonym.'),
      Q('Change into indirect speech: He said, "I am tired."', ['He said that he is tired.', 'He said that he was tired.', 'He says he was tired.', 'He said that I am tired.'], 1, 'In indirect speech the present tense changes to the past tense, so "am" becomes "was".'),
      Q('What is a precis?', ['A short and clear summary of a passage', 'A long essay on a topic', 'A type of poem', 'A formal letter'], 0, 'A precis gives the main ideas of a passage in about one-third of its words, without comments.'),
      Q('One who loves and collects books is called a:', ['bibliophile', 'philanthropist', 'speaker', 'auditor'], 0, 'Biblio means book and phile means lover, so a book lover is a bibliophile.'),
      Q('Choose the correctly spelled word:', ['successful', 'succesful', 'sucessful', 'successfull'], 0, 'Successful has two c letters and two s letters in the middle: suc-cess-ful.'),
      Q('Fill in the blank: She ___ her homework when the phone rang.', ['did', 'was doing', 'does', 'has done'], 1, 'The past continuous (was doing) shows an action going on when another action happened.'),
      Q('Fill in the blank: Neither of the boys ___ present in the class.', ['were', 'was', 'are', 'have'], 1, '"Neither of" takes a singular verb, so "was" is correct.'),
      Q('The idiom "to let the cat out of the bag" means:', ['To buy a pet', 'To reveal a secret', 'To run away', 'To start a fight'], 1, 'To let the cat out of the bag means to tell a secret by mistake.'),
      Q('The plural of "phenomenon" is:', ['phenomenons', 'phenomena', 'phenomenae', 'phenomenon'], 1, 'Phenomenon is a Greek word. Its plural is phenomena.'),
      Q('Fill in the blank with the correct preposition: He is good ___ mathematics.', ['in', 'at', 'on', 'for'], 1, 'We say "good at" a subject or skill, for example good at mathematics.'),
      Q('Which sentence is in the simple past tense?', ['She reads a book.', 'She read a book yesterday.', 'She is reading a book.', 'She will read a book.'], 1, '"Read" with "yesterday" shows an action that finished in the past.'),
      Q('Choose the correct indirect speech: She said, "I will help you."', ['She said that she will help me.', 'She said that she would help me.', 'She says that she would help me.', 'She said that I would help her.'], 1, 'In indirect speech "will" changes to "would" and the pronoun changes to match the speaker.'),
      Q('The synonym of "diligent" is:', ['lazy', 'hard-working', 'careless', 'slow'], 1, 'A diligent person works hard and with care.'),
      Q('Choose the correct spelling:', ['accomodation', 'accommodation', 'acommodation', 'accommodattion'], 1, 'Accommodation has double c and double m.'),
    ],
    predicted: [
      PR('Grammar', 'Short', 'Fill in the blanks with the correct form of the verb: (a) She ___ (go) to school every day. (b) They ___ (play) cricket when it started to rain.', 'High', 'Tense and subject-verb agreement questions come in every English paper.'),
      PR('Letter and Essay Writing', 'Long', 'Write an application to the Principal for leave of absence or for a new computer lab in the college.', 'High', 'Application writing is the most common written question.'),
      PR('Comprehension and Precis', 'Short', 'Make a precis of the given passage and give a suitable title.', 'High', 'Precis writing carries fixed marks and repeats often.'),
      PR('Vocabulary', 'Short', 'Write synonyms and antonyms of: (a) abundant (b) ancient (c) honest (d) victory.', 'High', 'A simple scoring question from the vocabulary unit.'),
      PR('Grammar', 'Short', 'Change the voice: (a) The boy broke the window. (b) She writes a letter.', 'Medium', 'Voice change is a regular grammar exercise.'),
      PR('Translation and Technical Writing', 'Short', 'Translate the given sentences into English and write the full forms of five computer abbreviations.', 'Medium', 'Translation and technical terms are asked as short questions.'),
    ],
    past: [
      P(2024, 'Short', 'Fill in the blanks with the correct form of the verb: (a) He ___ (go) to Delhi yesterday. (b) Water ___ (boil) at 100°C.'),
      P(2023, 'Long', 'Write an application to the Principal for a college leaving certificate.'),
      P(2022, 'Short', 'Make a precis of the given passage and give a suitable title.'),
      P(2021, 'Short', 'Write synonyms of: (a) brave (b) quick (c) happy (d) calm.'),
      P(2019, 'Short', 'Change the voice: (a) They built a new bridge. (b) The teacher teaches English.'),
      P(2016, 'Short', 'Write the indirect speech of: He said, "I am reading a book."'),
      P(2012, 'Long', 'Write a short essay on "The Importance of Computers in Education".'),
    ],
  },
];
