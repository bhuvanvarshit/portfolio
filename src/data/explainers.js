/*
  What Tricky says inside the project pop-up.
  These are written explanations (no external AI): general facts about each technology or
  layer, plus the project's own text. Edit freely.
*/

export const TECH_EXPLAINERS = {
  Flutter: "Flutter is Google's UI toolkit. One Dart codebase builds the app's screens for Android and iOS, which makes it great for cross-platform apps.",
  Dart: 'Dart is the programming language Flutter apps are written in. It is fast, strongly typed and designed for building user interfaces.',
  Provider: "Provider is a Flutter package for sharing state. Widgets listen to a provider and rebuild only when the data they use changes.",
  ChangeNotifier: 'ChangeNotifier is a small Flutter class that holds state. When the data changes it calls notifyListeners(), and every widget listening rebuilds.',
  'REST APIs': 'A REST API lets the app talk to the backend over HTTP: the app sends a request and the server answers with data, usually JSON.',
  Postman: 'Postman is a tool for trying API endpoints by hand, so requests and responses can be checked before they are wired into the app.',
  Git: 'Git records every change to the code, so work can be reviewed, shared and rolled back safely.',
  FastAPI: 'FastAPI is a Python framework for building fast, typed web APIs.',
  PostgreSQL: 'PostgreSQL is a reliable relational database for storing structured data.',
  Firebase: "Firebase offers ready-made backend services for apps, such as authentication and cloud data.",
  Python: 'Python is a readable general-purpose language, popular for scripting and backend work.'
};

export const LAYER_EXPLAINERS = {
  Presentation: 'This is what the user sees: screens and widgets. It only shows the current state and passes taps and typing down to the layer below.',
  'State management': 'This layer holds the data the screens need, such as loading, results and errors. Widgets listen to it, so the screen updates by itself when the state changes.',
  'Data layer': 'This layer talks to the outside world. Services send the requests, and models turn the raw response into clean Dart objects.',
  Backend: 'This is the server side. It receives the requests, applies the rules and sends data back.'
};

export const LAYER_ICONS = { Presentation: 'phone', 'State management': 'branch', 'Data layer': 'code', Backend: 'server' };

/** Tricky's lead-in when a tab opens. */
export function tabIntro(project, tab) {
  const n = (list) => list.length;
  switch (tab) {
    case 'overview':
      return `${project.name}: ${project.tagline}. Tap a card and I'll go through it with you.`;
    case 'role':
      return "These are the things Bhuvan worked on in this project. Tap any card and I'll explain it.";
    case 'tech':
      return `${n(project.tech)} technologies are used here. Tap a card and I'll tell you what it is and why it matters.`;
    case 'implementation':
      return `Here is how it was built, in ${n(project.implementation)} steps. Tap a step and I'll explain how it fits.`;
    case 'internals':
      return `Let's follow one action through the app in ${n(project.internals)} steps. Tap a step, or press Play walkthrough and I'll narrate the whole thing.`;
    case 'architecture':
      return `The app is split into ${n(project.architecture)} layers. Tap a layer, or press Trace a request to watch data travel through them.`;
    case 'features':
      return "These are the main things the app lets people do. Tap one and I'll explain it.";
    case 'challenges':
      return 'Every project has hurdles. Tap a card to reveal what was tricky and what Bhuvan learned.';
    case 'media':
      return project.screenshots.length
        ? `${n(project.screenshots)} screenshots from the app. Use the arrows to browse, and tap one to hear about that screen.`
        : 'Screenshots and links will appear here. Anything not published yet is marked as such, so nothing is made up.';
    default:
      return '';
  }
}

export const explainTech = (item) => {
  const general = TECH_EXPLAINERS[item.name];
  return general ? `${general} In this project it handles: ${item.use.toLowerCase()}.` : `${item.name}: ${item.use}.`;
};

export const explainStep = (list, i, noun = 'Step') => {
  const s = list[i];
  const next = list[i + 1];
  return `${noun} ${i + 1} of ${list.length}, ${s.title}: ${s.text}${next ? ` Next comes “${next.title}”.` : ' That completes the picture.'}`;
};

const layerName = (name) => (/layer$/i.test(name) ? name : `${name} layer`);   // avoids "Data layer layer"

export const explainLayer = (list, i) => {
  const l = list[i];
  const next = list[i + 1];
  const general = LAYER_EXPLAINERS[l.layer] || '';
  const direction = next ? ` Requests travel down to the ${layerName(next.layer).toLowerCase()}, and results come back up.` : ' This is the end of the line, where the answer starts its trip back up.';
  return `${layerName(l.layer)}. ${general} In this project: ${l.detail}${direction}`;
};
