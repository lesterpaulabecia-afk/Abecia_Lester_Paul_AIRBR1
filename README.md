# JSON-Driven Personal Portfolio Website

**Author:** Lester Paul U. Abecia  
**Section:** AIRBR1  
**Course:** IT 110

## Description

A responsive student portfolio website built with HTML5, CSS3, vanilla JavaScript, and a static JSON file. The portfolio content is loaded from `data/portfolio.json` using `fetch()` and rendered into the page with DOM manipulation. The layout includes Home, About Me, Skills, Projects, Education, Contact, and Footer sections.

## Portfolio owner details

- **Name:** Lester Paul U. Abecia
- **Email:** [lesterpaulabecia@gmail.com](mailto:lesterpaulabecia@gmail.com)
- **Degree program:** BSIT
- **GitHub:** https://github.com/lesterpaulabecia-afk
- **LinkedIn:** https://www.linkedin.com/in/lester-paul-abecia-170640454

## Technologies

- HTML5 semantic elements
- CSS3, Flexbox, Grid, and media queries
- Vanilla JavaScript and DOM manipulation
- JSON data
- Git and GitHub Pages

## Features

1. Loads portfolio content dynamically from `data/portfolio.json`.
2. Displays a loading state and a visible error message if JSON loading fails.
3. Generates skills, projects, education entries, social links, and project filters from JSON arrays.
4. Mobile navigation menu.
5. Dark/light theme toggle with saved preference when browser storage is available.
6. Project category filters and project search.
7. Active navigation indicator while scrolling.
8. Back-to-top control.
9. Responsive layout for desktop, tablet, and mobile screens.
10. Keyboard focus indicators and reduced-motion support.

## Folder structure

```text
Abecia_Lester_Paul_AIRBR1/
├── index.html
├── README.md
├── data/
│   └── portfolio.json
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── profile.svg
│   ├── project-equipment.svg
│   ├── project-biofoam.svg
│   ├── project-recreation.svg
│   └── project-generic.svg
└── screenshots/
    └── README.md
```

## Before submission: personalize your data

Open `data/portfolio.json` and replace every example or personal placeholder with your own accurate details:

- Your assigned section is recorded as **AIRBR1** in this README, portfolio data, and folder name.
- Replace `images/profile.svg` with your own profile image (or update `personalInfo.profileImage` and `personalInfo.profileImageAlt`).
- Verify every skill and project description. Keep project status accurate and link to real repositories or documents when available.
- Add your public repository URL and live GitHub Pages URL after deployment.

The included project examples are based on academic work discussed during planning. Edit or remove any item that does not accurately represent your own work. Project cards currently link to the Contact section until you add real project URLs.

## Run locally

Do not open `index.html` directly using a `file://` address. The browser needs an HTTP server for `fetch()` to load the JSON file.

Using Python:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

Run the command from inside the project folder.

## Add a new project (JSON modification test)

1. Open `data/portfolio.json`.
2. Find the `projects` array.
3. Add another object with `title`, `category`, `status`, `description`, `image`, `imageAlt`, `technologies` (an array), `link`, and `linkLabel`.
4. Save the JSON file and refresh the website.

The new project card and its category filter should appear automatically. You do not need to edit `index.html` or `js/script.js`.

Example object (replace the sample values):

```json
{
  "title": "New Project Title",
  "category": "Web Development",
  "status": "Class project",
  "description": "A short and accurate description of the project.",
  "image": "./images/project-generic.svg",
  "imageAlt": "Illustration representing the project",
  "technologies": ["HTML5", "CSS3", "JavaScript"],
  "link": "https://github.com/your-username/your-project",
  "linkLabel": "View project"
}
```

## GitHub Pages deployment

1. Rename the project folder using the required format: `Lastname_Firstname_Section`.
2. Create a **public** GitHub repository. A suggested repository name is `lastname-firstname-portfolio`.
3. Upload the contents of this folder to the repository root. Make sure `index.html` is at the root, not inside another nested folder.
4. Commit your work with meaningful messages (for example, `Add portfolio JSON data` or `Improve responsive project cards`).
5. Open **Settings → Pages** in the repository.
6. Under **Build and deployment**, select **Deploy from a branch**.
7. Choose branch `main` and folder `/(root)`, then save.
8. After GitHub Pages publishes the site, open the generated URL and test the JSON, images, links, and responsive layout.
9. Add your repository URL and live site URL to this README.

## Repository and live site

- **GitHub repository:** https://github.com/lesterpaulabecia-afk/Abecia_Lester_Paul_AIRBR1
- **Live website:** https://lesterpaulabecia-afk.github.io/Abecia_Lester_Paul_AIRBR1/#contact

## Screenshots

Capture at least two screenshots **from the deployed GitHub Pages website**: one desktop view and one mobile view. Save them in the `screenshots/` folder and use clear filenames such as `desktop-view.png` and `mobile-view.png`.

## Final testing checklist

- [ ] Personal details, email, education program, and social URLs are accurate.
- [ ] JSON is valid and all project entries include the required properties.
- [ ] At least 3 skill categories have at least 3 items each.
- [ ] Skills, projects, education, and social links render from JSON arrays.
- [ ] Adding a new project to JSON works without changing HTML or rendering code.
- [ ] Loading and error states work.
- [ ] Mobile menu, theme toggle, project filters/search, active navigation, and back-to-top work.
- [ ] Desktop, tablet, and mobile layouts have no horizontal overflow.
- [ ] No broken image or external links and no browser console errors.
- [ ] Repository is public and GitHub Pages is live.
- [ ] Desktop and mobile screenshots are captured from the deployed site.

---

**Note:** Your name, email, BSIT program, GitHub URL, and LinkedIn URL have been added. Your class section **AIRBR1** has been added. You still need to replace the illustrated profile placeholder with your own photo, publish the repository and GitHub Pages site, and capture the deployed desktop and mobile screenshots before final submission.
