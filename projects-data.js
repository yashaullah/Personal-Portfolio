// EDIT YOUR PROJECTS HERE. "video" is the MP4 file inside assets/videos/. "live" is an optional link to the live website.
const PROJECTS = [
  {
    "id": "merge-sort",
    "title": "Merge Sort Visualizer",
    "tag": "Algorithm Visualizer",
    "video": "assets/videos/merge-sort.mp4",
    "live": "https://yashaullah.github.io/MargeSortAlgorithm/",
    "summary": "An interactive website that shows the Merge Sort algorithm step by step. You can watch an array being split down to single elements, then compared and merged back together in sorted order.",
    "status": "Completed and published on GitHub Pages",
    "tech": [
      "HTML5",
      "CSS3",
      "JavaScript",
      "SVG Graphics"
    ],
    "features": [
      "Visualize your own array (up to 16 numbers) or a random one",
      "Two views: level by level, or recursion order like the code",
      "Colour legend, step controls and a merge workspace",
      "Pseudocode, a simple explanation of how merging works, and time complexity O(n log n)"
    ],
    "challenges": [
      "Turning a recursive algorithm into clear steps that can be played forward and backward",
      "Drawing the split and merge tree neatly for different array sizes",
      "Keeping the animation and the explanation in sync with every step"
    ],
    "learned": [
      "How divide and conquer and Merge Sort really work",
      "Drawing and animating graphics with SVG and JavaScript",
      "Explaining a hard algorithm in a simple visual way"
    ]
  },
  {
    "id": "yumzee",
    "title": "Yumzee Restaurant Website",
    "tag": "Restaurant Website",
    "video": "assets/videos/yumzee.mp4",
    "live": "https://yashaullah.github.io/Yumzee/",
    "summary": "A complete restaurant website with a home page, menu, ordering and checkout, plus an admin panel. Orders and website content are saved to Google Sheets through Google Apps Script.",
    "status": "Completed and published on GitHub Pages",
    "tech": [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Google Apps Script",
      "Google Sheets",
      "Google Drive"
    ],
    "features": [
      "Home, menu, order and checkout pages",
      "Admin login and panel to manage food items, categories, deals, news, team and gallery",
      "Orders and content saved to Google Sheets, images stored in Google Drive",
      "Cart and data saved in the browser for instant feedback"
    ],
    "challenges": [
      "Connecting the website to Google Sheets as a simple back end",
      "Keeping the admin panel and the public pages in sync",
      "Making ordering and checkout easy on both phone and desktop"
    ],
    "learned": [
      "Using Google Sheets and Apps Script as a back end",
      "Building a multi-page website with shared JavaScript modules",
      "Designing an admin panel and a smooth ordering flow"
    ]
  },
  {
    "id": "pothole-detection",
    "title": "Pothole Detection System",
    "tag": "Academic AI Project",
    "video": "assets/videos/pothole-detection.mp4",
    "live": "",
    "summary": "A pothole detection system that finds road damage in uploaded images using a YOLO/CNN model. Results are shown through a simple C# Windows interface, and a Google Street View feature helps check roads.",
    "status": "University project, developed within one month",
    "tech": [
      "YOLO",
      "CNN",
      "C#",
      "WinForms",
      "Google Street View"
    ],
    "features": [
      "Upload a road image and detect potholes",
      "Google Street View feature for checking roads",
      "Simple Windows interface made with C# WinForms"
    ],
    "challenges": [
      "Preparing road images so the model could learn potholes well",
      "Connecting the detection model with the C# interface",
      "Getting clear results on different road and light conditions",
      "Finishing the whole project within a one-month deadline"
    ],
    "learned": [
      "How object detection models like YOLO work",
      "Connecting an AI model to a desktop application",
      "Planning and managing a project against a deadline"
    ]
  }
];
