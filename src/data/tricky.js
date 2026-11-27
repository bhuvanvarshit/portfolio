/* What Tricky says. Edit freely. */
export const SCRIPT = {
  home: { text: "Hi! I'm Tricky, Bhuvan's portfolio guide. Bhuvan is a Flutter Developer from Hyderabad. Scroll down, or take the tour and I'll show you around!", mood: 'wave' },
  about: { text: "This is Bhuvan's story in short: a Flutter Developer who studied engineering at Avanthi Institute of Engineering and Technology and loves building apps." },
  skills: { text: "Here's the toolbox: Flutter and Dart for apps, Provider and ChangeNotifier for state, plus REST APIs, Firebase, FastAPI, Python, PostgreSQL, React, JavaScript, Git and Postman.", mood: 'think' },
  projects: { text: 'Three projects: Digi Sanchika, the Device Monitoring System and Task Driver. Press View Details on a card to see how each one works inside.' },
  experience: { text: 'Bhuvan joined ACS Technologies Limited on 18 March 2025 as a Software Engineer and Flutter Developer. These are the areas he works in.' },
  beyond: { text: "Life isn't only code! Bhuvan enjoys videos, photography, music, movies, and fashion inspired by actors." },
  contact: { text: 'Want to work together or just say hi? Reach out here. Thanks for visiting, and see you again!', mood: 'wave' }
};

export const TOUR = ['home', 'about', 'skills', 'projects', 'experience', 'beyond', 'contact'];

/* Tricky's silly moves with his magic stick. `dur` is how long the move lasts (ms),
   `chirp` is the beep sound, and `lines` are the funny things he says when you poke him. */
export const ACTS = {
  walk: {
    dur: 5200, chirp: 'hello',
    lines: [
      "Beep boop! Taking my magic stick for a walk. Tap tap tap!",
      "Left foot, right foot, hot reload! I'm walking my stick, not my dog.",
      "Just a little stroll. Don't worry, I won't leave your screen!"
    ]
  },
  swing: {
    dur: 1900, chirp: 'boop',
    lines: [
      "Whoosh! Careful, my stick has zero latency.",
      "Hi-yah! I'm swinging my stick at all the bugs!",
      "Swish swish! That's how I fix a merge conflict."
    ]
  },
  spin: {
    dur: 2000, chirp: 'whee',
    lines: [
      "Wheeee! I'm spinning like a loading spinner!",
      "Round and round! Still faster than my first build!",
      "Look, no dizziness! Robots don't get dizzy. Probably."
    ]
  },
  jump: {
    dur: 2500, chirp: 'whee',
    lines: [
      "Boing boing boing! Higher than my stack overflow!",
      "Hop hop hooray! I jump when the tests pass!",
      "Boing! That's my favourite widget animation."
    ]
  },
  flip: {
    dur: 1700, chirp: 'tada',
    lines: [
      "Ta-da! A perfect backflip, with zero null errors!",
      "Flip! I practised that one on a hot restart.",
      "Wheee, flip! Please clap. Beep boop."
    ]
  },
  dance: {
    dur: 4400, chirp: 'tada',
    lines: [
      "Time for my debug dance! Left, right, hot reload!",
      "Do the Flutter shuffle! Wiggle wiggle widget!",
      "Boogie time! My stick has rhythm, you know."
    ]
  },
  magic: {
    dur: 2800, chirp: 'tada',
    lines: [
      "Abracadabra! I turn coffee into code!",
      "Sparkle sparkle! My magic stick says: ship it!",
      "Zap! Poof! Now your app has fewer bugs. Maybe."
    ]
  }
};

/** What Tricky says the very first time you poke him. */
export const POKE_FIRST = "Hi there! I'm Tricky, and this is my magic stick. Poke me again for a funny move, or press Take the tour!";

/** Other fixed lines Tricky says (kept here so they can be recorded as audio too). */
export const LINES = {
  tourOver: 'Tour over! Explore wherever you like, and tap me any time you want a hint.',
  tourDone: 'That is the whole tour. Thanks for hanging out with me!',
  unmute: 'Hello again! I will keep guiding you as you scroll.',
  voiceOn: 'Voice is on! Can you hear me? Beep boop!'
};
