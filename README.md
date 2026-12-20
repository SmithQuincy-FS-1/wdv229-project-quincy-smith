# 💻 Project & Portfolio II

# Project Name: Flavor Finder (WDP2 Portfolio Project)

### Quincy Smith

🆔 &nbsp; 000#######
    #0005457768

📪 &nbsp; email@student.fullsail.edu
  QOSmith@student.fullsail.edu


![Degree Program](https://img.shields.io/badge/Degree-Web%20Development-orange?logo=gnometerminal)
<br>
![Class Name](https://img.shields.io/badge/Class-Project%20and%20Portfolio%20II-orange?logo=react)



<br>

## 📢 &nbsp; Milestone Check-Ins

Each week I will summarize my milestone activity and progress by writing a stand-up. A stand-up is meant to be a succinct update on how things are going.  
Use the prompts below as a guide on what to write about.    
For each Milestone #2-4, you should use all 4 icons.   

⚙️ Overview - What I worked on this past week
<br>
🌵 Challenges - What problems did I have & how I'm addressing them
<br>
🏆 Accomplishments - What is something I "leveled up" on this week
<br>
🔮 Next Steps - What I plan to prioritize and do next

<br>

### Milestone 1

For this milestone you will have created a wireframe prototype in Figma.   
Post your link here, so you have easy access to it.
- Figma Link: https://www.figma.com/design/UviBnKT9wO0v7sVeddG47X/01_Prototyping?node-id=0-1&t=D3uLxJgW3t5WwGOa-1


<br>

### Milestone 2
⚙️ Overview - Initialized the `wdv229-project-quincy-smith` repository, set up the React + Vite frontend (`client`) and Express starter (`server`), and built the initial multi-page routing structure.
<br>
🌵 Challenges - Aligning the initial React Router views and Express starter layout with the Figma prototype while keeping the codebase minimal and easy to maintain.
<br>
🏆 Accomplishments - Got a compiling React app running with navigation wired across all four planned pages and established the GitHub Kanban board and issues workflow.
<br>
🔮 Next Steps - Integrate TheMealDB API, add Axios and Lucide icons, and implement persistent client-side state.

<br>

Please discuss the following:  
#### Page #1   
- Name: Dashboard / Main Page (`DashboardPage.jsx`)
- Purpose: Displays the featured recipe content and popular meal category cards as the landing experience.

#### Page #2   
- Name: Search Page (`SearchPage.jsx`)
- Purpose: Lets users search recipes by keyword/query and filter results in a structured grid.

#### Page #3   
- Name: Recipe Detail Page (`RecipeDetailPage.jsx`)
- Purpose: Shows full meal details, ingredient checklists, and cooking instructions for a selected recipe.

#### Page #4   
- Name: User / Settings Page (`UserSettingsPage.jsx`)
- Purpose: Allows users to manage dietary/app preferences (including theme state) and saved favorites.

#### Remember that creating a project board, issues, and milestones is 50% of your grade!     
If you are having trouble, contact your instructor ASAP, you might need to be part of the ePortoflio group to have better access.




<br>

### Milestone 3
⚙️ Overview - Connected the React application to TheMealDB API using Axios, added Lucide React icons, configured React Router across all four pages, and set up `localStorage` persistence alongside an Express server starter.
<br>
🌵 Challenges - Handling API response states cleanly and keeping branch/file commits organized across `dev`, milestone branches, and `main`.
<br>
🏆 Accomplishments - Completed the functional prototype with live recipe data, route transitions, and persistent settings/favorites.
<br>
🔮 Next Steps - Polish the visual hierarchy, apply Material Design 3 styling across all views, and finalize documentation and GitHub issues for Milestone 4.

<br>

Please discuss the following:
#### API    
- Link to the API that is used in your code: [TheMealDB API](https://www.themealdb.com/api.php)
- Reason you chose the API: Free JSON meal API with category, search, and lookup endpoints that fit recipe discovery without requiring paid keys.
- Where in your code did you use it?: Integrated in the `client` React views and Axios data-fetching flow for Dashboard categories, Search queries, and Recipe Detail lookups.

#### 1st Library
- Link to the library: [Axios](https://axios-http.com/)
- Link to library tutorial that you made already: Add your `Smith_Quincy_AxiosTutorial` repository/demo link here.
- Reason you chose this library: Provides clean promise-based HTTP requests, predictable error handling, and JSON parsing for API calls.
- Where in your code is it used?: Used in `client/src` data requests to fetch meal categories, search results, and recipe details from TheMealDB.

#### 2nd Library    
- Link to the library: [Lucide React](https://lucide.dev/)
- Reason you chose this library: Lightweight, consistent SVG icons that integrate cleanly with React components and Material Design 3 controls.
- Where in your code is it used?: Used across navigation, cards, and interactive controls in `client/src/pages`.

#### Persistent Data    
- Discuss if you have used MongoDB or Local Storage: Local Storage (`localStorage`).
- How was it used in your code?: Persists user settings (such as `flavorFinderSettings` / theme state) and saved preferences across reloads.
- Where in your code is it used?: Applied immediately on load in `client/src/main.jsx` and managed in `client/src/pages/UserSettingsPage.jsx`.




<br>

### Milestone 4
⚙️ Overview - Completed the styling pass for Flavor Finder, refined the four React views, cleaned up `.gitignore` and branch pushes (`dev`, `Smith_Quincy_Milestone4`, and `main`), and prepared the Milestone 4 submission package.
<br>
🌵 Challenges - Working around stray `node_modules` / `Desktop` index entries during Git pushes and ensuring `npm run dev` is run from `client/` rather than the repo root.
<br>
🏆 Accomplishments - Delivered a cohesive, responsive Material Design 3 dark/light UI with working navigation, live API data, and clean pushes to `Smith_Quincy_Milestone4` and `main`.
<br>
🔮 Next Steps - Record and submit the 3–10 minute overview video for [4.3 Showcase Presentation Video](https://online.fullsail.edu/class_sections/244948/modules/1050770/activities/5989882), and consider backend persistence or user accounts in a future iteration.

<br>

Please discuss the following:  
#### Changes
- Refined `App.jsx`, `index.css`, `main.jsx`, and the four page components (`DashboardPage.jsx`, `SearchPage.jsx`, `RecipeDetailPage.jsx`, `UserSettingsPage.jsx`) for consistent layout, card spacing, and immediate theme hydration.

#### Styling
- Styled with **Material Design 3** tokens and component patterns (pill navigation, elevated category cards, dark/light theme support). Chosen because its cards, chips, and typography scale well for recipe browsing while staying accessible and easy to navigate.

#### Link To Overview Video
- Add your 3–10 minute showcase video link here once recorded (for `4.3 Showcase Presentation Video`).

<br>
<br>
<hr/>

# Project Overview

### Your project will use the MERN Tech Stack and must include the following:

-   A Git Repo, with a master, dev, and milestone branches
-   Readme File that explains your project and tracks your milestones
-   A React Front End
-   React Routing with  _at least_  4 different views/pages
    -   Dashboard/Main
    -   User/Settings
    -   Search
    -   Detail Page
-   Node/Express Backend
-   A Mongo DB Element OR Local Storage for persistent data
-   Connect to at least 1 free API
-   The project must use at least 2 different libraries, not including React itself
    -   One of these libraries you will create a tutorial for in Exercise 01
-   It should look visually appealing and must be easy for the end-user to use and understand. You may use Tailwind or any other front-end library/framework.

**Milestone #1 (Due: Monday of Week 2)**
-   Decide on your topic and theme for your project.
-   Functional Spec that explains the scope of the work and the deadlines that must be met.
-   Create a Wireframe Prototype in Figma that will help non-tech people understand your idea.

**Milestone #2 (Due: Monday of Week 3)**
-   Create your Git Repo using the provided link, which will clone over a blank repo.
-   Start to code your project.
-   By Milestone #2, I am going to be checking that you have a React app that can compile without error and that you have your navigation up and running.

**Milestone #3 (Due: Monday of Week 4)**
-   By this point, you should have a functional prototype of your project. It might not look pretty yet, but that is what the final week is for.
-   Your Git Repo should have a number of significant commits pushed to it.

**Milestone #4 (Due: Sunday of Week 4)**
-   Your completed project will be due.
-   You must create a (3 to 10) minute long video that goes through your project, what you did this month, and the technologies that you used to get it working.
