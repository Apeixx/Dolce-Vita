// A scene is [category, title, prompt, ...[decision, memory]].
// Functions can recall earlier decisions. The journal stores IDs, never translated prose.
export const lia = {
  keys: [
    'Family & work',
    'One last Sunday',
    'Mamma slides the brass keys across the table. “I’m closing the trattoria in March, Lia. Unless you want it.” Outside, the first market stalls are opening along the Arno.',
    [
      'Take the keys and run the trattoria',
      'I said yes before asking what we owed. Mamma cried into my shoulder, then handed me the plumber’s number.',
    ],
    [
      'Help Mamma sell and take a catering job',
      'We counted the chairs for the buyer. Forty-three. For years we’d been telling the fire inspector forty.',
    ],
    [
      'Ask for one more season to decide',
      'I paid for three more months of gas. She kept the keys. For the first time in my life I saw my mother look tired of waiting for me.',
    ],
  ],
  book: [
    'Family',
    'Half a teaspoon',
    (s) =>
      [
        'On my first morning as owner',
        'While we pack up the kitchen',
        'With two days left on the extension',
      ][s.choices.keys] +
      ', Alma finds a ledger behind the flour. Recipes in six different hands. “Why does the cover just say Costa?” A food magazine wants to buy one today.',
    [
      'Ask Alma to help trace the cooks',
      'We rang four women who worked here in the eighties. Three remembered the fourth inventing the sauce. The fourth said we had the salt wrong.',
    ],
    [
      'Sell the recipe under the family name',
      'The cheque came addressed to the Costa family. Alma slipped it under my door without opening it.',
    ],
  ],
  solo: [
    'Family & music',
    'A seat in the back',
    'Elio has a trial with the house band at the Blue Finch. He needs a trumpet that doesn’t leak. I have a wedding to cook for on the very same night.',
    [
      'Hire a good horn and go hear him',
      'He cracked the first note. I felt it in my own teeth. By the last chorus even the waiters had stopped moving.',
    ],
    [
      'Take the wedding and let him manage',
      'I made a tower of sugared lemons. At midnight my son sent me a picture of an empty stage.',
    ],
    [
      'Lend him my old horn after a night of repairs',
      'We boiled the valves in my smallest saucepan and went to bed at four. At six I got up to make pastry.',
    ],
  ],
  envelope: [
    'Work & trust',
    'Cash in a sugar tin',
    'Teo’s club needs a receipt for a dinner I never cooked. He says the money will keep the band paid through January. There’s an envelope for me too.',
    [
      'Write the receipt and keep the envelope',
      'I wrote “forty covers” in my best hand. Teo kissed both my cheeks. Neither of us mentioned the sugar tin again.',
    ],
    [
      'Send him a real winter menu instead',
      'He folded the menu into a paper boat. In the morning he rang to ask how cheaply I could make soup.',
    ],
  ],
  plates: [
    'Family',
    'A hundred chipped plates',
    (s) =>
      [
        'The trattoria needs a new floor.',
        'The new owners are pulling up the floor.',
        'The lease we finally let go is up again.',
      ][s.choices.keys] +
      ' Alma wants to rescue the old painted plates for a street supper. An antiques dealer has offered cash for the lot.',
    [
      'Buy them back for the neighbourhood',
      'The children set the table all the way down the lane. Alma gave the only unchipped plate to a woman who came alone.',
    ],
    [
      'Take the dealer’s offer',
      'He packed them in individual sleeves. Alma asked if I remembered how loud we used to laugh when one broke.',
    ],
  ],
  credit: [
    'Work & memory',
    'The names in the margins',
    (s) =>
      s.choices.book === 0
        ? 'Alma has finished our book. All six cooks have a page. The publisher wants to put only my face on the jacket and double the advance.'
        : 'Alma has traced every recipe I sold. Now she has the letters to prove it. Our publisher offers me a handsome advance for a memoir that leaves the letters out.',
    [
      'Put my name on the cover alone',
      'My face looked wonderful in the shop window. I crossed the street so I didn’t have to see it twice.',
    ],
    [
      'Insist on all six names',
      'The type was so small that we both put on our glasses. There they were, in the order they’d joined the kitchen.',
    ],
  ],
  duet: [
    'Intimacy',
    'After the encore',
    'The last bus leaves in eight minutes. Teo sits beside me at the piano, close enough to feel the heat of his arm. “I’m tired of being sensible around you,” he says.',
    [
      'Stay until morning',
      'He makes appalling coffee. I drank two cups sitting on his counter in the shirt he wore on stage.',
    ],
    [
      'Tell him what our friendship means to me',
      'He walked me to the bus. We held hands until the driver tapped on the glass.',
    ],
  ],
  bill: [
    'Family & money',
    'The guarantor',
    (s) =>
      s.choices.solo === 1
        ? 'Elio hasn’t asked me for money since the night I chose a wedding over his audition. Now the rent on his rehearsal room is overdue.'
        : 'Elio has kept every ticket stub from his first season. Now the rent on his rehearsal room is overdue and the band can’t cover it.',
    ['Clear the arrears this once', 'He paid me back in free tickets. I took the woman from the bank.'],
    [
      'Offer him my dining room for rehearsals',
      'He said he’d rather quit. On Thursday a bass player appeared on my doorstep with a folding stool.',
    ],
  ],
  test: [
    'Health',
    'Three flights up',
    'I’ve started pretending to admire the landing tiles so I can stop halfway up the stairs. My doctor has offered me a cancellation tomorrow. It’s the day of my last big commission.',
    [
      'Give up the commission and take the appointment',
      'The specialist drew me a heart on the back of a tram ticket. For once I let someone else decide what to make for dinner.',
    ],
    [
      'Finish the job first',
      'All sixty guests stood to applaud. I found a chair in the scullery and sat there until the room held still.',
    ],
  ],
  lesson: [
    'Family',
    'By feel',
    (s) =>
      (s.skill >= 55 ? 'The academy wants my hands on film.' : 'Elio wants to film me making pasta.') +
      ' He points the camera at the dough. I can see my mother’s knuckles where mine used to be.',
    [
      'Show him how to do it with his eyes shut',
      'He tore the first sheet. I tore the next one on purpose. For the first time since he was little, he called me Mamma in front of his friends.',
    ],
    [
      'Give him the ledger and sit in the sun',
      'I could hear him swearing at the measurements. Half a teaspoon is a matter of opinion.',
    ],
  ],
  chairs: [
    'Friendship',
    'Two green chairs',
    (s) =>
      (s.choices.duet === 0
        ? 'Teo still brings me terrible coffee on Sundays.'
        : 'Teo still walks me to the bus on Sundays.') +
      ' The city is taking away our bench by the Arno. He’s found a pair of chairs that fold small enough for the tram.',
    [
      'Order the chairs and plan a weekly outing',
      'We set them up facing the river. Teo turned his chair a little so he could see my face.',
    ],
    [
      'Invite him to my balcony instead',
      'A pigeon took a biscuit straight from his hand. He accused me of training it.',
    ],
  ],
  will: [
    'Family & money',
    'In equal parts',
    (s) =>
      'The solicitor reads my will aloud. Half for each child. I picture ' +
      (s.bonds.alma > s.bonds.elio ? 'Alma' : 'Elio') +
      ' changing my sheets, washing the good glasses by hand, waiting for me to get out of the bath.',
    [
      'Leave the same amount to each',
      'I signed beside the two halves. When I got home I wrote two quite different letters.',
    ],
    [
      'Leave three quarters to the child closest to me',
      'The solicitor asked whether I wanted to set down a reason. I said they would both know.',
    ],
  ],
  bowl: [
    'Family',
    'The blue flowers',
    'My heart is failing. There are more visitors now, all of them bringing food. On Sunday the youngest asks for the bowl with the blue flowers. She wants to know which tomatoes are ripe.',
    [
      'Let her fill it to the brim',
      'She chose the ugly ones, split almost to the seeds. Exactly right. I licked the juice off my wrist.',
    ],
    [
      'Keep the bowl beside my bed',
      'At night I traced the chipped petal with my thumb. I could hear my mother sharpening her knife on the step.',
    ],
  ],
  snow: [
    'Home',
    'A light on the stairs',
    'Someone has put a lamp on every landing so the night nurse can find me. A knock, then another. Half the street is outside with a pot of soup.',
    ['Leave the latch up for everyone', 'We ran out of spoons. Teo drank from a measuring jug.'],
    [
      'Ask for a quiet evening',
      'I watched shadows pass under my door. Someone left a warm loaf on the mat.',
    ],
  ],
  lastSong: [
    'Music',
    'One breath',
    'Elio brings a brass mouthpiece to my bedside. “Just buzz your lips,” he says. He’s brought a recorder too.',
    [
      'Play a note together',
      'The sound was like a bee in a jam jar. Elio played it back until we both begged him to stop.',
    ],
    ['Ask him to play for me', 'He played so softly that the nurse leaned right into the doorway.'],
  ],
  window: [
    'Home',
    'Morning trade',
    'The market is opening below my window. A boy drops a crate of oranges. They scatter all the way to the bridge.',
    ['Watch the city wake', 'Six strangers chased the fruit. One bowed, very gravely, to a dog.'],
    [
      'Dictate a last line for the ledger',
      'I asked Alma to write, “Leave room for one more.” She knew where to put it.',
    ],
  ],
}
