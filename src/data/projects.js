/* ==========================================================================
   Project data — everything in the Projects section comes from this file.

   HOW TO EDIT
   - `category` is the small label on the card (e.g. Mobile, Web, Backend); `icon` picks the badge icon.
   - Entries start with `verified: false`, which shows a small "working summary"
     note. Review the text against the real project, then set `verified: true`.
   - screenshots: add real images to public/assets/projects/<id>/ and list them, e.g.
       { src: 'assets/projects/digi-sanchika/home.png', alt: 'Home screen', caption: 'Home' }
   - links: set `url` to a real address; entries with an empty url show as "not available yet".
   ========================================================================== */

export const PROJECTS = [
  {
    id: 'digi-sanchika',
    name: 'Digi Sanchika',
    tagline: 'Document Management System',
    category: 'Mobile',   // label shown on the project card
    icon: 'file',     // icon on the card banner
    verified: false,
    overview: [
      'Digi Sanchika is a Document Management System: an application for keeping digital documents organised and easy to find, built as a Flutter app that talks to a backend over REST APIs.',
      'The goal of this kind of system is to replace scattered files with one structured place where documents can be stored, browsed and retrieved.'
    ],
    role: [
      'Flutter Developer: building the app screens and widgets in Flutter and Dart.',
      'Managing application state with Provider and ChangeNotifier.',
      'Integrating the app with backend REST APIs and handling their responses.',
      'Testing endpoints with Postman and tracking changes with Git.'
    ],
    tech: [
      { name: 'Flutter', use: 'Cross-platform user interface' },
      { name: 'Dart', use: 'Application language' },
      { name: 'Provider', use: 'Dependency injection and state wiring' },
      { name: 'ChangeNotifier', use: 'Observable state classes' },
      { name: 'REST APIs', use: 'Communication with the backend' },
      { name: 'Postman', use: 'API testing and debugging' },
      { name: 'Git', use: 'Version control' }
    ],
    implementation: [
      { title: 'Feature-based structure', text: 'Screens, widgets, models and services are grouped so each part of the app stays easy to find.' },
      { title: 'Models', text: 'Dart classes mirror the JSON returned by the API and handle parsing.' },
      { title: 'Service layer', text: 'One place wraps the HTTP calls, so screens never talk to the network directly.' },
      { title: 'Providers', text: 'ChangeNotifier classes hold state (loading, data, errors) and expose actions to the UI.' },
      { title: 'Reactive UI', text: 'Widgets listen to providers and rebuild only when the state they use changes.' }
    ],
    internals: [
      { title: 'User action', text: 'The user taps or searches in a screen.' },
      { title: 'Provider call', text: 'The widget calls a method on its provider.' },
      { title: 'Request', text: 'The provider sets loading and asks the service to call the API.' },
      { title: 'Response', text: 'JSON comes back and is parsed into Dart models.' },
      { title: 'Notify', text: 'notifyListeners() tells the UI that state changed.' },
      { title: 'Rebuild', text: 'Listening widgets rebuild with the new data.' }
    ],
    architecture: [
      { layer: 'Presentation', detail: 'Flutter screens and reusable widgets.' },
      { layer: 'State management', detail: 'Provider with ChangeNotifier classes.' },
      { layer: 'Data layer', detail: 'Services and models that call and parse the API.' },
      { layer: 'Backend', detail: 'REST API serving the application data.' }
    ],
    features: [
      'Organised browsing of documents.',
      'Search to locate documents quickly.',
      'Clear loading, empty and error states.',
      'Responsive Flutter interface.'
    ],
    challenges: [
      { challenge: 'Keeping state consistent across several screens.', learning: 'Centralising state in providers gave screens one source of truth instead of duplicated variables.' },
      { challenge: 'Handling slow or failing network calls.', learning: 'Modelling loading, success and error as explicit states made the UI predictable.' },
      { challenge: 'Keeping the app and API in agreement.', learning: 'Testing endpoints in Postman first made it easier to match models to real responses.' }
    ],
    carousel3d: true,   // show the screenshots as the 3D carousel on the project card
    screenshots: [
      { src: 'assets/projects/digi-sanchika/sign-in.jpg', alt: 'Digi Sanchika sign-in screen with email and password fields', caption: 'Sign in' },
      { src: 'assets/projects/digi-sanchika/home.jpg', alt: 'Digi Sanchika home screen with quick actions, recent documents and activity', caption: 'Home' },
      { src: 'assets/projects/digi-sanchika/my-files.jpg', alt: 'Digi Sanchika My Files screen with active folders and working drafts', caption: 'My Files' },
      { src: 'assets/projects/digi-sanchika/shared.jpg', alt: 'Digi Sanchika Shared screen with an empty received workspace', caption: 'Shared' },
      { src: 'assets/projects/digi-sanchika/favourites.jpg', alt: 'Digi Sanchika Favourites screen listing folders and documents', caption: 'Favourites' },
      { src: 'assets/projects/digi-sanchika/profile.jpg', alt: 'Digi Sanchika profile screen with pending requests, library and account security', caption: 'Profile' }
    ],
    links: [
      { label: 'Source code', url: 'https://github.com/bhuvanvarshit/digisanchika_mobile_app' }
      // Add { label: 'Live demo', url: '...' } here once you have the deployed address.
    ]
  },

  {
    id: 'device-monitoring',
    name: 'Device Monitoring System',
    tagline: 'Keep an eye on connected devices',
    category: 'Mobile',   // label shown on the project card
    icon: 'activity',     // icon on the card banner
    verified: false,
    overview: [
      'The Device Monitoring System is an application for viewing the state of devices in one place, so that a device that needs attention can be noticed quickly.',
      'It follows the same Flutter client and REST API approach as my other projects, with an emphasis on showing fresh data clearly.'
    ],
    role: [
      'Flutter Developer: designing and building the monitoring screens.',
      'Fetching device data from REST APIs and keeping it fresh in the UI.',
      'Structuring state with Provider and ChangeNotifier.',
      'Verifying API behaviour with Postman and using Git for version control.'
    ],
    tech: [
      { name: 'Flutter', use: 'Cross-platform user interface' },
      { name: 'Dart', use: 'Application language' },
      { name: 'Provider', use: 'State wiring' },
      { name: 'ChangeNotifier', use: 'Observable state classes' },
      { name: 'REST APIs', use: 'Fetching device data' },
      { name: 'Postman', use: 'API testing' },
      { name: 'Git', use: 'Version control' }
    ],
    implementation: [
      { title: 'Device models', text: 'Dart models describe a device and its status as returned by the API.' },
      { title: 'API service', text: 'A service class requests device data and returns parsed models.' },
      { title: 'Monitoring provider', text: 'A ChangeNotifier holds the current list, the loading flag and any error.' },
      { title: 'Status UI', text: 'Widgets present each device and make its status easy to scan.' },
      { title: 'Refreshing', text: 'Data can be reloaded so the screen reflects the latest state.' }
    ],
    internals: [
      { title: 'Open screen', text: 'The monitoring screen asks its provider to load devices.' },
      { title: 'Fetch', text: 'The provider calls the API service.' },
      { title: 'Parse', text: 'The response is converted into device models.' },
      { title: 'Store', text: 'The provider saves the list and calls notifyListeners().' },
      { title: 'Render', text: 'The device list rebuilds with current statuses.' }
    ],
    architecture: [
      { layer: 'Presentation', detail: 'Device list and detail screens in Flutter.' },
      { layer: 'State management', detail: 'Provider with a monitoring ChangeNotifier.' },
      { layer: 'Data layer', detail: 'API service and device models.' },
      { layer: 'Backend', detail: 'REST API that supplies device data.' }
    ],
    features: [
      'Overview of devices and their current status.',
      'Detail view for an individual device.',
      'Data refresh from the backend.',
      'Clear loading and error feedback.'
    ],
    challenges: [
      { challenge: 'Showing changing data without confusing the user.', learning: 'Separating loading, loaded and error states kept the screen stable while data updated.' },
      { challenge: 'Avoiding unnecessary rebuilds.', learning: 'Listening only to the state a widget needs keeps the UI responsive.' }
    ],
    carousel3d: true,   // show the screenshots as the 3D carousel on the project card
    screenshots: [
      { src: 'assets/projects/device-monitoring/sign-in.jpg', alt: 'Device Monitor sign-in screen with email and password fields', caption: 'Sign in' },
      { src: 'assets/projects/device-monitoring/overview.jpg', alt: 'Overview dashboard with registered, online and offline device totals and network health', caption: 'Overview' },
      { src: 'assets/projects/device-monitoring/activity-status.jpg', alt: 'Overview charts showing hourly device activity and the device status distribution', caption: 'Activity & status' },
      { src: 'assets/projects/device-monitoring/network-devices.jpg', alt: 'Network connectivity summary and the list of recently active devices', caption: 'Network & devices' },
      { src: 'assets/projects/device-monitoring/recent-alerts.jpg', alt: 'Recent alerts listing devices going offline and coming back online', caption: 'Recent alerts' },
      { src: 'assets/projects/device-monitoring/all-devices.jpg', alt: 'All Devices screen with search, filters and CPU, RAM, disk and battery for each device', caption: 'All devices' },
      { src: 'assets/projects/device-monitoring/users-summary.jpg', alt: 'Users and Devices summary cards for registered users and devices in use', caption: 'Users & devices' },
      { src: 'assets/projects/device-monitoring/users.jpg', alt: 'Registered users list with role and login status', caption: 'Registered users' },
      { src: 'assets/projects/device-monitoring/alerts.jpg', alt: 'Alerts and notifications screen with severity and status filters', caption: 'Alerts' },
      { src: 'assets/projects/device-monitoring/reports.jpg', alt: 'Reports and analytics screen with report types and a period selector', caption: 'Reports' }
    ],
    links: [
      { label: 'Source code', url: 'https://github.com/bhuvanvarshit/device_montioring_system' }
    ]   // not deployed, so there is no live demo link
  },

  {
    id: 'task-driver',
    name: 'Task Driver',
    tagline: 'Task management application',
    category: 'Mobile',   // label shown on the project card
    icon: 'check-square',     // icon on the card banner
    verified: false,
    overview: [
      'Task Driver is a task management application for keeping track of work that needs to be done and moving it toward completion.',
      'It is built with Flutter and shows how I structure everyday app features: forms, lists, state changes and API calls.'
    ],
    role: [
      'Flutter Developer: building the task screens, forms and lists.',
      'Managing task state with Provider and ChangeNotifier.',
      'Connecting the app to backend REST APIs.',
      'Using Postman for testing and Git for version control.'
    ],
    tech: [
      { name: 'Flutter', use: 'Cross-platform user interface' },
      { name: 'Dart', use: 'Application language' },
      { name: 'Provider', use: 'State wiring' },
      { name: 'ChangeNotifier', use: 'Observable state classes' },
      { name: 'REST APIs', use: 'Task data exchange' },
      { name: 'Postman', use: 'API testing' },
      { name: 'Git', use: 'Version control' }
    ],
    implementation: [
      { title: 'Task model', text: 'A Dart class represents a task and converts to and from JSON.' },
      { title: 'Task service', text: 'API calls for reading and changing tasks live in one service.' },
      { title: 'Task provider', text: 'A ChangeNotifier keeps the list of tasks and exposes actions for the UI.' },
      { title: 'Forms and lists', text: 'Flutter widgets collect input and display tasks.' },
      { title: 'Feedback', text: 'Loading, empty and error messages keep the user informed.' }
    ],
    internals: [
      { title: 'User input', text: 'The user adds or updates a task.' },
      { title: 'Provider action', text: 'The screen calls a method on the task provider.' },
      { title: 'API request', text: 'The service sends the change to the backend.' },
      { title: 'State update', text: 'The provider updates its list and notifies listeners.' },
      { title: 'UI refresh', text: 'The task list rebuilds to show the result.' }
    ],
    architecture: [
      { layer: 'Presentation', detail: 'Flutter task list and task form screens.' },
      { layer: 'State management', detail: 'Provider with a task ChangeNotifier.' },
      { layer: 'Data layer', detail: 'Task service and model.' },
      { layer: 'Backend', detail: 'REST API for task data.' }
    ],
    features: [
      'Create and view tasks.',
      'Update a task as work progresses.',
      'Simple, focused interface.',
      'Loading, empty and error states.'
    ],
    challenges: [
      { challenge: 'Keeping the list in sync after changes.', learning: 'Updating state in one provider and notifying listeners keeps every screen consistent.' },
      { challenge: 'Validating user input cleanly.', learning: 'Keeping validation close to the form while keeping business logic in the provider.' }
    ],
    carousel3d: true,   // show the screenshots as the 3D carousel on the project card
    screenshots: [
      { src: 'assets/projects/task-driver/overview.jpg', alt: 'Task Driver overview screen with task totals, overall progress and today\'s tasks', caption: 'Overview' },
      { src: 'assets/projects/task-driver/projects.jpg', alt: 'Task Driver projects screen with project statistics and project cards', caption: 'Projects' },
      { src: 'assets/projects/task-driver/team.jpg', alt: 'Task Driver team overview screen listing organisation members', caption: 'Team' },
      { src: 'assets/projects/task-driver/schedule.jpg', alt: 'Task Driver schedule screen with a weekly calendar and upcoming events', caption: 'Schedule' },
      { src: 'assets/projects/task-driver/profile.jpg', alt: 'Task Driver profile screen with account details and settings', caption: 'Profile' },
      { src: 'assets/projects/task-driver/meeting-details.jpg', alt: 'Task Driver meeting details screen with participants and voice recording controls', caption: 'Meeting details' }
    ],
    links: [
      { label: 'Source code', url: 'https://github.com/bhuvanvarshit/Task_Driver_Application' }
    ]   // not deployed, so there is no live demo link
  }
];

export const TABS = [
  { key: 'overview', label: 'Overview' },
  { key: 'role', label: 'My role' },
  { key: 'tech', label: 'Technologies' },
  { key: 'implementation', label: 'Implementation' },
  { key: 'internals', label: 'Internal working' },
  { key: 'architecture', label: 'Architecture' },
  { key: 'features', label: 'Main features' },
  { key: 'challenges', label: 'Challenges & learning' },
  { key: 'media', label: 'Screenshots & links' }
];
