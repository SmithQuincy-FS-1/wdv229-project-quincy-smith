# 💻 Project & Portfolio II

# Project Name: WDP2 Portfolio Project

### Student First & Last Name
  Quincy Smith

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
- Figma Link
- https://www.figma.com/design/UviBnKT9wO0v7sVeddG47X/01_Prototyping?node-id=0-1&t=VU6lXH0efjgD3tx4-1


<br>

### Milestone 2
⚙️ Overview - Write overview here.
  Set up the project foundation and UI structure for the recipe app (client/ and server/).
<br>
🌵 Challenges - Write challenges here.
  Dealt with a home-folder Git repo mixing unrelated files into the project and keeping node_modules out of commits.
<br>
🏆 Accomplishments - Write Accomplishments here.
  Built out the initial multi-view layout and aligned folder organization for local development.
<br>
🔮 Next Steps - Write your next steps here.
  Connect live API requests, client routing, and clean .gitignore rules.

<br>

Please discuss the following:  
#### Page #1   
- Name  Dashboard
- Purpose   Display featured recipes, quick shortcuts, and an overview of your recipe discovery workspace.

#### Page #2   
- Name  Search
- Purpose   Let users search and filter recipes from TheMealDB using Axios requests.

#### Page #3   
- Name  Recipe Detail
- Purpose   Show full ingredients, measurements, and preparation instructions for a selected meal.

#### Page #4   
- Name  User / Settings
- Purpose  Manage user preferences, saved/bookmarked items, and app settings.  

#### Remember that creating a project board, issues, and milestones is 50% of your grade!     
If you are having trouble, contact your instructor ASAP, you might need to be part of the ePortoflio group to have better access.




<br>

### Milestone 3
⚙️ Overview - Write overview here.
  Integrated TheMealDB API with Axios, React Router views, Lucide icons, an Express starter, and project tracking.
<br>
🌵 Challenges - Write challenges here.
   Recovered from branch/history cleanup issues and stray node_modules folders after pushing to GitHub.
<br>
🏆 Accomplishments - Write Accomplishments here.
   Completed the core recipe discovery flow, Axios tutorial/demo work, and Kanban/overview deliverables.
<br>
🔮 Next Steps - Write your next steps here.
   Finish UI polish, error/loading states, and verify client/ runs cleanly from a fresh clone.

<br>

Please discuss the following:
#### API    
- Link to the API that is used in your code
-   https://www.themealdb.com/api.php
- Reason you chose the API
- Free, structured meal and recipe endpoints with images, ingredients, and instructions for a recipe discovery app.
- Where in your code did you use it?
-   Recipe search, featured/dashboard meals, and recipe detail views in client/.

#### 1st Library
- Link to the library
-  https://axios-http.com/
- Link to library tutorial that you made already.
-  https://github.com/SmithQuincy-FS-1/Smith_Quincy_AxiosTutorial 
- Reason you chose this library.
- Cleaner HTTP requests, response handling, and error management than raw fetch.   
- Where in your code is it used?
- Data-fetching hooks/services calling TheMealDB in client/.   

#### 2nd Library    
- Link to the library
-   https://lucide.dev/
- Reason you chose this library.
- Lightweight, consistent icons that match the UI components without heavy asset bundles.   
- Where in your code is it used?
- Navigation, search/action controls, and cards across client/.   

#### Persistent Data    
- Discuss if you have used MongoDB or Local Storage.
- local storage    
- How was it used in your code?
- Stores saved recipes, UI settings, or user state across reloads.   
- Where in your code is it used?
- Your storage helper/hook in client/ and any persistence routes in server/.    




<br>

### Milestone 4
⚙️ Overview - Write overview here.
Completed final QA, README check-ins, and end-to-end verification across client/ and server/.
<br>
🌵 Challenges - Write challenges here.
  Kept build artifacts, dependencies, and OS/dotfile clutter out of dev and main.
<br>
🏆 Accomplishments - Write Accomplishments here.
  Delivered a clean, reproducible full-stack submission ready for grading and portfolio review.
<br>
🔮 Next Steps - Write your next steps here.
Address instructor feedback and add any post-course enhancements.

<br>

Please discuss the following:  
#### Changes
- Discuss any changes or updates that you have made to your site since Milestone #3.

#### Styling
- Discuss the process you used to style your page.

#### Link To Overview Video
- Once it is created, put the link to your overview video of your site here.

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
    -   Check out the Free API sites for some ideas of an API that you can utilize
        -   [Apipheny](https://apipheny.io/free-api/)  
            
        -   [Mixed Analytics](https://mixedanalytics.com/blog/list-actually-free-open-no-auth-needed-apis/)  
            
        -   [I Am Sajan](https://iamsajan.com/free-api-without-an-api-key/)  
            
-   Functional Spec that explains the scope of the work and the deadlines that must be met.  
    
-   Create a Wireframe Prototype in Figma that will help non-tech people understand your idea.
    -   Keep in mind that a lot of your bosses will need only high-level concepts and will not be concerned with the actual code. The code is your job.

**Milestone #2 **(Due: Monday of Week 3)****

-   Create your Git Repo using the provided link, which will clone over a blank repo.
-   Start to code your project.
    -   I will not give you a step-by-step guide for this.
    -   At this point, you must use your skills and build it out yourself.
-   Along the way, if you get stuck, you may reach out to the lab assistants, but remember this is YOUR portfolio project, and troubleshooting your own code is a part of this process.
-   By Milestone #2, I am going to be checking that you have a React app that can compile without error and that you have your navigation up and running.

**Milestone #3 **(Due: Monday of Week 4)****

-   By this point, you should have a functional prototype of your project. It might not look pretty yet, but that is what the final week is for.
-   Your Git Repo should have a number of significant commits pushed to it.

**Milestone #4 **(Due: Sunday of Week 4)****

-   Your completed project will be due.
-   You must create a (3 to 10) minute long video that goes through your project, what you did this month, and the technologies that you used to get it working.
    -   Remember it is your job to sell your work and really show it off.

