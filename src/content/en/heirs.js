const kin = (s) => (s.who === 'elio' ? 'Alma' : 'Elio')
export const heirs = {
  tape: [
    'Inheritance',
    'The other side',
    (s) =>
      (s.who === 'elio'
        ? 'I’ve spent my life listening for the first beat.'
        : 'I make a living deciding what to leave out.') +
      ' In Mamma’s things I find a cassette marked “Stock, three hours”. The first side is a boiling pot. On the other I hear ' +
      kin(s) +
      ' crying.',
    [
      'Listen to the end alone',
      'A child asks, “Will you love us the same if we leave?” I had to wind it back to hear the answer.',
    ],
    [
      'Wait until we can listen together',
      'We shared a pair of headphones like teenagers on a train. We both remembered being the one who asked.',
    ],
  ],
  rights: [
    'Work & family',
    'Small print',
    (s) =>
      'A producer at Radio Filo wants a series about the sounds of our kitchen. ' +
      kin(s) +
      ' has yet to agree. The producer has left one signature line blank.',
    ['Sign for both of us', 'I’ve known how to copy that signature since the first bad report card.'],
    [
      'Pay for a proper agreement',
      'We took turns crossing out the words “in perpetuity”. The lawyer ordered another coffee.',
    ],
  ],
  room: [
    'Memory',
    'Room tone',
    (s) =>
      (s.history[0].choices.keys === 0
        ? 'The old staff remember me.'
        : 'Nobody at the old trattoria knows who I am.') +
      ' We need a minute of kitchen silence to stitch the recordings together. The manager quotes a day’s rent.',
    [
      'Hire the room before dawn',
      'The fridge still rattles in B flat. Even before the milk delivery, this place has a pulse.',
    ],
    [
      'Record in my own kitchen',
      'Somebody upstairs was practising scales. We decided to leave them in.',
    ],
  ],
  premiere: [
    'Family & music',
    'Dead air',
    (s) =>
      'We play the pilot to a full house at the Blue Finch. The tape is about to reach Mamma’s reply. “I loved the kitchen best,” she says on it. ' +
      kin(s) +
      ' reaches for my wrist.',
    [
      'Let the tape run',
      'In the dark somebody laughed. Then a woman in the front row started to cry and the room went very still.',
    ],
    [
      'Cut to the sound of washing up',
      'We listened to twelve seconds of spoons against china. I knew the exact shape of the hands doing the washing.',
    ],
  ],
  copies: [
    'Work',
    'Return addresses',
    (s) =>
      (s.choices.premiere === 0
        ? 'For years, people have been sending me confessions.'
        : 'For years, listeners have asked what came next.') +
      ' I have two sacks of mail. A publisher wants to buy them unopened.',
    [
      'Write back to every listener',
      'By the last envelope I could judge the weight of a stamp with my eyes shut.',
    ],
    ['Sell the collection', 'The courier asked if there was anything fragile inside. I said yes.'],
  ],
  garden: [
    'Health',
    'An allotment in Isolotto',
    'My neighbour is giving up her plot. She offers me a bucket, a trowel and the key. I’d have to drop my Friday shift to get there before the gates close.',
    [
      'Keep Fridays for the garden',
      'I slept through the night for the first time in months. My fingernails took longer to recover.',
    ],
    [
      'Keep the shift and sell her tools for her',
      'She gave me a share of the sale and three tomatoes. I ate one over the sink.',
    ],
  ],
  name: [
    'Family',
    'A borrowed surname',
    (s) =>
      kin(s) +
      ' wants the Costa name taken off the new edition. “I’d like to spend one year being introduced without somebody mentioning the soup.” The advance depends on that name.',
    [
      'Hold them to our original agreement',
      'The book sold out on the first day. At the signing there was a second chair that nobody moved.',
    ],
    [
      'Give up the advance and change the title',
      'We called it Room Tone. Our first review was from a man who thought it was about wallpaper.',
    ],
  ],
  missing: [
    'Memory',
    'Six minutes missing',
    (s) =>
      'The original tape has a splice. ' +
      (s.history[0].choices.credit === 0
        ? 'Behind it I hear the names Mamma left off the book.'
        : 'Behind it I hear all six women from Mamma’s book.') +
      ' The sound is faint enough to mistake for rain.',
    [
      'Stay up and recover the voices',
      'They were arguing over who got to take the bones home for the dog. I heard my grandmother lose the argument.',
    ],
    [
      'Let those minutes belong to them',
      'I went to bed. In my dream I was very small and somebody was carrying me through a storm.',
    ],
  ],
  hearing: [
    'Health',
    'The upper register',
    'The kettle boils dry. I’m sitting three feet away. At rehearsal I watch the flute player’s fingers and wait for a sound that never comes.',
    [
      'Get tested and fitted for hearing aids',
      'I walked home through a city full of keys turning in locks.',
    ],
    [
      'Ask the family to listen with me',
      'We invented a sign for a boiling kettle. Both hands above the head, fingers dancing.',
    ],
  ],
  station: [
    'Family',
    'Platform nine',
    (s) =>
      kin(s) +
      ' has bought two tickets to Bologna. A cousin there claims to own an earlier tape. I’m comfortable on this bench. The train leaves in a minute.',
    [
      'Get on the train',
      'Our cousin had recorded a football match over it. We ate very well and came home in the dark.',
    ],
    [
      'Stay and interview the station barista',
      'He could name every regular by the sound of a spoon stirring. I paid for a second coffee.',
    ],
  ],
  contract: [
    'Work & memory',
    'The last licence',
    (s) =>
      (s.choices.rights === 0
        ? 'Radio Filo’s new lawyer remembers my signature.'
        : 'Radio Filo still has our original contract.') +
      ' They want the masters outright. The public library will keep them for free, with a seat for anyone who comes to listen.',
    ['Sell the masters', 'They arrived with a padded case that cost more than my first recorder.'],
    [
      'Give them to the library',
      'The librarian put a little wooden stool by the headphones so children could reach.',
    ],
  ],
  supper: [
    'Family',
    'The chipped petal',
    (s) =>
      (s.history[0].choices.bowl === 0
        ? 'The little girl who picked tomatoes with Mamma is grown.'
        : 'I found the flowered bowl by Mamma’s bed when she died.') +
      ' Tonight there are twelve of us and eleven chairs.',
    [
      'Stand at the stove all evening',
      'I ate from the pan with a wooden spoon. Every few minutes somebody wandered in to tell me what I’d missed.',
    ],
    [
      'Sit down and let someone else cook',
      'The sauce was too sweet. I kept that to myself and asked for more.',
    ],
  ],
  archive: [
    'Legacy',
    'An index of small sounds',
    'My doctors talk in seasons now. There’s time to label one last box. Inside are a hundred sounds too short to put on the radio.',
    [
      'Send each sound back to its owner',
      'The postman came back to tell me he recognised his father’s bicycle bell.',
    ],
    ['Keep the little sounds together', 'I filed the box under Home. For once I didn’t put the year.'],
  ],
  stranger: [
    'Florence',
    'The regular',
    'A stranger at the door knows exactly where our sugar tin used to be. He says my mother fed him for a year when he had nothing.',
    [
      'Ask him in for coffee',
      'He showed me how she counted the coins back into his hand so nobody would know.',
    ],
    [
      'Thank him and go back to bed',
      'Through the slats I watched him touch the doorframe on the way out.',
    ],
  ],
  air: [
    'Music',
    'An open channel',
    'They give me a minute on the air for my birthday. The red lamp comes on. All I can hear is my own breathing.',
    [
      'Say the names of the cooks',
      'I got through all six and had time for the man who brought the ice.',
    ],
    ['Play the sound of the kitchen', 'A pot boiled in a thousand homes at once.'],
  ],
  river: [
    'Florence',
    'Where the water turns',
    'From my chair by the river I can see a ribbon of water going upstream, right alongside the wall.',
    [
      'Stay until the streetlights come on',
      'For a moment the whole city was upside down in the water.',
    ],
    ['Call home and describe it', 'I held out the phone so the river could speak for itself.'],
  ],
}
