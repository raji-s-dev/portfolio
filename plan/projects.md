Yes. The **Projects** section will have one main page and separate pages for each featured project.

The main `/projects` page should work like a collection of your work: every project gets a title, a short description and a strong screenshot or visual. Visitors can quickly understand what you built and open the project that interests them.

Each featured project will then have its own detailed case-study page. I'll keep the same 14-section structure across all seven projects, so the portfolio feels consistent. Where I don't have enough information, I'll use clear placeholders rather than inventing features, technical decisions, results or your individual contributions.

The content below is a first draft based on what I currently know. Once you share the GitHub READMEs, we can replace the placeholders and make the technical details much more accurate.

# Projects — Portfolio Content Draft

## 1. `/projects` — All Projects

### Page introduction

# Things I've built.

I like learning by building. Some of these projects started as small ideas, some came from real problems, and a few pushed me into areas I hadn't worked with before.

I've worked on full-stack applications, institutional software, AI-based tools and a few experiments along the way. Here's a look at the things I've built and the problems I've tried to solve.

### Project categories

- **Full-Stack Development** — Applications with frontend, backend and database components.
- **AI & Machine Learning** — Projects involving OCR, text classification and AI-powered features.
- **Systems & Applications** — Larger applications involving multiple users, modules and workflows.
- **Experiments & Labs** — Smaller projects, prototypes and things I've built while exploring an idea.

### Featured project cards

#### 01. KCG Grievance Redressal System

**Category:** Institutional Software · Full-Stack Development

A digital grievance management platform built for KCG College of Technology. It provides a structured way for students to submit grievances and for the institution to manage them through different administrative levels.

**Technologies:** React, Node.js, Express, PostgreSQL, [confirm complete stack]

**Image:** [Add main dashboard or application screenshot]

**Link:** `/projects/kcg-grs`

#### 02. BusBro

**Category:** Full-Stack Development · Real-Time Applications

A campus bus management system designed to connect students, drivers and administrators. The project brings bus-related information and management features together in one platform.

**Technologies:** Flutter, React, Node.js, PostgreSQL, WebSockets

**Image:** [Add student app, driver app or admin dashboard screenshot]

**Link:** `/projects/busbro`

#### 03. GPAmate

**Category:** AI · OCR · Full-Stack Development

An academic GPA and CGPA calculator that uses OCR to extract grades from student documents and makes the calculation process easier.

**Technologies:** React, TypeScript, FastAPI, PaddleOCR

**Image:** [Add upload screen and extracted results screenshot]

**Link:** `/projects/gpamate`

#### 04. Tymer

**Category:** Full-Stack Development · Productivity

A task management application inspired by calendar-based productivity tools. It brings tasks, scheduling and Google authentication together in one place.

**Technologies:** React, Node.js, Express, PostgreSQL, Google OAuth

**Image:** [Add main task or calendar interface screenshot]

**Link:** `/projects/tymer`

#### 05. PolicyBot

**Category:** AI · Conversational Applications

An AI-powered chatbot designed to help users understand policies and get explanations through a conversational interface. I worked on this during my internship at Buddi AI.

**Technologies:** [Confirm frontend, backend and AI technologies]

**Image:** [Add chatbot interface screenshot]

**Link:** `/projects/policybot`

#### 06. ICD-10 Classification

**Category:** Machine Learning · Text Classification

A machine learning project focused on classifying medical text into ICD-10 categories. The project explored a deep residual MLP model with an asymmetric loss approach.

**Technologies:** Python, Deep Learning, [confirm framework and complete stack]

**Image:** [Add model workflow, results or project visual]

**Link:** `/projects/icd10-classification`

#### 07. BLIND

**Category:** AI · Computer Vision · Mobile Application

A real-time content detection and blurring application built to identify explicit visual content. The project combines a Flutter application with a FastAPI backend and NudeNet.

**Technologies:** Flutter, FastAPI, Python, NudeNet

**Image:** [Add application screenshot or detection demonstration]

**Link:** `/projects/blind`

### Closing section

These are some of the projects I've spent time building. There are also smaller experiments, prototypes and ideas that don't fit into a full case study.

**Want to see more?** Take a look at the smaller projects and experiments in my lab.

**Button:** Explore Other Projects → `/projects/labs`

---

# Shared structure for every featured project page

Every featured project page follows these 14 sections:

1. Project Overview
2. Gallery / Screenshots
3. Problem Statement
4. Goals & Objectives
5. My Role & Contributions
6. Features
7. System Architecture
8. Tech Stack
9. Technical Implementation
10. Engineering Challenges
11. Results & Achievements
12. GitHub Repositories
13. Live Demo & Documentation
14. Related Projects

The content below is written for each project using this structure. Replace every `[placeholder]` after checking the README, codebase or project documentation.

---

# 2. `/projects/kcg-grs` — KCG Grievance Redressal System

## 01. Project Overview

### A better way to manage student grievances.

The KCG Grievance Redressal System is a digital platform developed for KCG College of Technology to make the grievance management process more organised and accessible.

The platform provides students with a way to raise grievances and follow their progress. It also gives the relevant committees and college administrators dedicated portals to review, manage and respond to those grievances.

Rather than treating grievance management as a collection of disconnected activities, the goal was to bring the process into one structured system.

This is one of the most significant projects I've worked on, both technically and in terms of responsibility. I have been involved in the product planning, development and coordination of the project.

**Project details**

- **Type:** Institutional Web Application
- **Client / Institution:** KCG College of Technology
- **My role:** Team Lead & Product Manager
- **Status:** [Current project status]
- **Development period:** [Add dates]
- **Users:** Students, committee members and administrators
- **Repository:** Private / Not publicly available

## 02. Gallery / Screenshots

### A look inside the platform

The system is made up of different interfaces for different users. Each interface is designed around the tasks and responsibilities of that user.

**Suggested gallery items:**

1. Student application — [Add screenshot and caption]
2. Student grievance tracking — [Add screenshot and caption]
3. Committee portal — [Add screenshot and caption]
4. Executive dashboard — [Add screenshot and caption]
5. Admin panel — [Add screenshot and caption]

*Screenshots should use approved sample data. Do not display private student information or institutional records.*

## 03. Problem Statement

### Bringing a scattered process into one place.

A grievance management process involves more than just submitting a complaint. Students need a way to raise concerns, committees need to review and handle them, and administrators need visibility into how the process is progressing.

When these activities are handled without a central digital system, keeping track of submissions, responsibilities and updates can become difficult.

The project aims to provide a common platform where each person can access the information and actions relevant to their role.

**Specific problems addressed:**

- [Describe the existing grievance submission process.]
- [Describe difficulties in tracking grievance status.]
- [Describe communication or coordination gaps.]
- [Describe administrative reporting or visibility challenges.]

## 04. Goals & Objectives

The main goal was to build a platform that supports the grievance process from submission to resolution.

The objectives included:

- Give students a digital way to submit and track grievances.
- Provide committee members with tools to review and manage assigned grievances.
- Give executives an overview of grievance activity.
- Provide administrators with controls to manage the platform.
- Keep access restricted according to user roles and responsibilities.
- Make the different parts of the system work together as one application.

## 05. My Role & Contributions

### More than just building a module.

I have worked on this project as the Team Lead and Product Manager. My involvement includes both understanding how the platform should work and contributing to its technical development.

I have been involved in planning the product, understanding requirements, coordinating development and working on the technical parts needed to bring the system together.

**My areas of involvement:**

- **Product planning:** Understanding requirements and breaking them into modules and workflows.
- **Technical development:** [Add the exact frontend and backend modules personally implemented.]
- **System integration:** [Describe the integrations you personally handled.]
- **Team coordination:** Coordinating tasks, progress and development across the project.
- **Infrastructure:** [Confirm your personal responsibilities for deployment, server setup and maintenance.]

*Important: Separate your own implementation from work completed by other team members before publishing this section.*

## 06. Features

### Different interfaces for different responsibilities.

**Student App**

Students can use the application to [confirm exact submission, tracking, notification and profile features].

**Committee Portals**

Committee members can access the grievances and workflows relevant to their responsibilities. [Add exact review, assignment, response and status-management features.]

**Executive Dashboard**

An overview interface intended to help college executives monitor grievance activity. [Add the actual reports, statistics and controls available.]

**Admin Panel**

The administrative interface for managing [confirm users, roles, committees, configurations and other supported functions].

**Role-Based Access Control**

The system uses role-based access so users can access the functions and information permitted for their role.

## 07. System Architecture

### One platform, multiple connected interfaces.

The system is organised into multiple application interfaces connected to a shared backend and database.

At a high level:

- User-facing applications provide the interfaces for students and institutional users.
- The backend handles application logic, authentication, permissions and data operations.
- PostgreSQL stores application data.
- Supporting services handle [confirm file storage, notifications and other integrations].

**Architecture diagram:** [Add an approved architecture diagram.]

**Confirm before publishing:** frontend applications, backend services, database structure, authentication flow, file storage, notification flow and deployment environment.

## 08. Tech Stack

| Area                      | Technologies                                               |
| ------------------------- | ---------------------------------------------------------- |
| Frontend                  | [Confirm frameworks and libraries]                         |
| Backend                   | Node.js, Express                                           |
| Database                  | PostgreSQL                                                 |
| Authentication & Access   | Role-Based Access Control, [confirm authentication method] |
| File Storage              | [Confirm storage service]                                  |
| Real-Time / Notifications | [Confirm implementation]                                   |
| Deployment                | Linux, Docker, Nginx, [confirm hosting environment]        |
| Tools                     | Git, GitHub, [add other tools]                             |

## 09. Technical Implementation

This project involves multiple application modules, shared backend functionality and a common data layer.

The technical implementation includes:

- Building and connecting the different user interfaces.
- Developing backend APIs for application workflows.
- Managing user roles and permissions.
- Designing and working with PostgreSQL data.
- Connecting supporting services such as [confirm storage and notification services].
- Preparing the application for deployment and operation.

**Detailed implementation topics:**

- Authentication flow: [Add details.]
- Permission handling: [Add details.]
- Grievance lifecycle: [Add details.]
- Database design: [Add details.]
- Notification handling: [Add details.]
- Deployment process: [Add details.]

## 10. Engineering Challenges

### Making different parts work together.

A project with multiple user roles and interfaces brings its own set of challenges. The different parts need to follow the same business rules, work with consistent data and provide the right access to each user.

Some of the engineering challenges I've worked on include:

- Keeping permissions consistent across different interfaces.
- Connecting multiple frontend modules to shared backend functionality.
- Handling application data and workflows across different roles.
- [Add a specific technical problem you solved.]
- [Add a specific deployment or infrastructure challenge.]

For each challenge, include the actual problem, the approach you took and what changed as a result.

## 11. Results & Achievements

The project has developed into a multi-module institutional grievance management platform.

**Current project outcomes:**

- [Add number of modules completed.]
- [Add current deployment or rollout status.]
- [Add confirmed number of users or departments, if approved.]
- [Add feedback or institutional acceptance, if available.]
- [Add measurable improvements, only if verified.]

This project has also given me practical experience in working on a larger application, coordinating development and thinking beyond individual features.

## 12. GitHub Repositories

### The project behind the platform

The source code is maintained in private / institutional repositories and is not publicly available.

**Repository access:** Not publicly available due to project confidentiality.

[If approved, add a public overview repository or documentation link.]

## 13. Live Demo & Documentation

- **Live application:** [Add approved public demo, if available.]
- **Documentation:** [Add approved documentation link.]
- **Demo access:** [Add details or state that access is restricted.]

The project is built for institutional use. Any public demonstration should use approved sample data.

## 14. Related Projects

- **BusBro** — Another multi-user application involving separate interfaces and workflows.
- **Tymer** — A full-stack application involving authentication, APIs and database operations.
- **PolicyBot** — An AI-powered application developed during my internship.

---

# 3. `/projects/busbro` — BusBro

## 01. Project Overview

### Bringing campus bus management into one platform.

BusBro is a campus bus management project designed to connect students, drivers and administrators through a common platform.

The idea is to make bus-related information and management easier to access. Instead of having separate processes for students, drivers and administrators, BusBro brings the main workflows together through dedicated interfaces.

The project includes mobile and web application components, backend services and real-time communication.

**Project details**

- **Type:** Campus Bus Management System
- **My role:** [Add your exact role]
- **Status:** [Add current status]
- **Development period:** [Add dates]
- **Platforms:** Mobile application and web dashboard
- **Repository:** [Add repository link]

## 02. Gallery / Screenshots

### The application in action

Suggested screenshots:

1. Student application home screen — [Add image]
2. Bus tracking interface — [Add image]
3. Driver application — [Add image]
4. Admin dashboard — [Add image]
5. Bus or driver management screen — [Add image]
6. Emergency alert interface — [Add image]

## 03. Problem Statement

### Making campus transportation easier to manage.

Campus transportation involves several people and responsibilities. Students need access to bus information, drivers need a way to interact with the system, and administrators need to manage buses, drivers and operations.

Managing these activities across disconnected channels can make information harder to access and coordination more difficult.

BusBro explores how a connected application can bring these activities into one place.

**Specific problems addressed:**

- [Describe the original student transportation problem.]
- [Describe the driver-side problem.]
- [Describe the administrative management problem.]
- [Describe the need for real-time information.]

## 04. Goals & Objectives

The project aims to:

- Provide students with easy access to bus-related information.
- Give drivers a dedicated application interface.
- Allow administrators to manage buses and drivers.
- Support real-time tracking or updates. [Confirm exact behaviour.]
- Provide a central place for transportation management.
- Support emergency alerts. [Confirm exact implementation.]

## 05. My Role & Contributions

I worked on BusBro as part of my project development experience.

My involvement included [describe your actual responsibilities].

**My contributions:**

- Frontend development: [Add exact screens or modules.]
- Backend development: [Add exact APIs or services.]
- Database work: [Add schema or data modelling details.]
- Real-time functionality: [Add your implementation details.]
- Mobile application: [Add your exact Flutter contribution.]
- Integration: [Describe how the application components connect.]

## 06. Features

**Student Application**

A student-facing interface for accessing bus-related information. [Confirm features such as route details, live location, alerts or schedules.]

**Driver Application**

A dedicated interface for drivers to [confirm actual driver workflows].

**Admin Dashboard**

A web-based interface for managing transportation operations. [Confirm bus, driver, route and user management features.]

**Real-Time Tracking**

The project uses WebSockets for real-time communication. [Explain exactly what information is sent and updated.]

**Driver Management**

[Describe the actual driver management workflow.]

**Emergency Alerts**

[Describe who can trigger an alert, who receives it and what happens next.]

## 07. System Architecture

### Mobile apps, web dashboard and a shared backend.

BusBro includes mobile and web interfaces connected to backend services.

The known technology structure includes:

- Flutter for mobile application development.
- React for the web interface.
- Node.js for backend services.
- PostgreSQL for data storage.
- WebSockets for real-time communication.

**Architecture diagram:** [Add architecture diagram.]

[Add details about authentication, API communication, real-time event flow, database and deployment.]

## 08. Tech Stack

| Area                    | Technologies              |
| ----------------------- | ------------------------- |
| Mobile                  | Flutter                   |
| Frontend                | React                     |
| Backend                 | Node.js                   |
| Database                | PostgreSQL                |
| Real-Time Communication | WebSockets                |
| Deployment              | [Add details]             |
| Tools                   | Git, GitHub, [add others] |

## 09. Technical Implementation

The implementation connects different user interfaces to shared backend functionality.

Areas to document:

- API development and integration.
- Database structure for buses, drivers, users and routes.
- Real-time communication using WebSockets.
- Mobile application integration.
- Admin dashboard functionality.
- Authentication and access permissions.
- [Add any location or map service used.]

**Implementation details:** [Add specific technical decisions and examples from the README.]

## 10. Engineering Challenges

Building a system for multiple user types means that each interface needs to receive the right information and support the right actions.

Potential areas to document:

- Keeping mobile and web application data consistent.
- Handling real-time updates.
- Managing driver and bus information.
- Connecting the different application components.
- [Add a real bug, performance issue or technical challenge you solved.]

## 11. Results & Achievements

BusBro brings student, driver and administrative workflows into one proposed / developed platform.

- **Application modules:** [Add confirmed number.]
- **Supported workflows:** [Add details.]
- **Real-time functionality:** [Add confirmed implementation status.]
- **Project outcome:** [Add demo, deployment or evaluation details.]

## 12. GitHub Repositories

- **Main repository:** [Add link.]
- **Frontend:** [Add link.]
- **Backend:** [Add link.]
- **Mobile application:** [Add link.]
- **Documentation:** [Add link.]

## 13. Live Demo & Documentation

- **Live demo:** [Add link.]
- **Demo video:** [Add link.]
- **Documentation:** [Add link.]

If the project is not publicly deployed, use a short demonstration video or screenshots instead.

## 14. Related Projects

- **KCG Grievance Redressal System** — A larger multi-module institutional platform.
- **Tymer** — A full-stack application with a separate frontend and backend.
- **GPAmate** — A web application with a dedicated backend service.

---

# 4. `/projects/gpamate` — GPAmate

## 01. Project Overview

### Making GPA calculation a little easier.

GPAmate is an academic GPA and CGPA calculator designed to reduce the effort involved in calculating academic results manually.

One of its key features is document-based grade extraction. Instead of entering every grade manually, users can upload academic documents and use OCR to extract the relevant information.

The application combines a React and TypeScript frontend with a FastAPI backend and PaddleOCR for text extraction.

**Project details**

- **Type:** Academic Utility · OCR Application
- **My role:** [Add exact role]
- **Status:** [Add current status]
- **Frontend:** React, TypeScript
- **Backend:** FastAPI
- **OCR:** PaddleOCR
- **Repository:** [Add link]

## 02. Gallery / Screenshots

### From document upload to calculated results

Suggested screenshots:

1. GPAmate home screen — [Add image]
2. Document upload interface — [Add image]
3. OCR extraction result — [Add image]
4. Subject and grade details — [Add image]
5. GPA / CGPA calculation result — [Add image]

## 03. Problem Statement

### Reducing repetitive academic calculations.

Calculating GPA and CGPA can involve manually checking subject details, credits and grades from academic documents.

When students have multiple documents or semesters to work with, entering and organising this information can become repetitive.

GPAmate aims to simplify this process by combining document extraction with GPA and CGPA calculation.

**Specific problems addressed:**

- Manual entry of academic information.
- Repetitive GPA and CGPA calculations.
- Extracting subject and grade information from documents.
- [Add any additional problem identified during development.]

## 04. Goals & Objectives

- Make GPA and CGPA calculation easier.
- Allow users to upload academic documents.
- Extract relevant information using OCR.
- Reduce repetitive manual data entry.
- Provide a clear interface for reviewing extracted information.
- [Add confirmed calculation and validation objectives.]

## 05. My Role & Contributions

I developed GPAmate as a project combining frontend development, backend development and OCR integration.

**My contributions:**

- Building the frontend using React and TypeScript.
- Developing backend functionality using FastAPI.
- Integrating PaddleOCR for document text extraction.
- Connecting the frontend with the backend.
- [Add details about the GPA calculation logic you implemented.]
- [Add details about document validation and error handling.]

## 06. Features

**Document Upload**

Users can upload up to eight files for processing. [Confirm supported file formats and file-size limits.]

**OCR-Based Extraction**

The application uses PaddleOCR to extract text from uploaded academic documents.

**Extracted Information Review**

[Describe whether users can review, correct or edit extracted subject and grade details.]

**GPA Calculation**

[Describe the supported GPA calculation method and grading rules.]

**CGPA Calculation**

[Describe how multiple semesters or academic records are handled.]

**No Document Storage**

The current project design does not store uploaded documents. Confirm the exact handling and deletion behaviour before making a privacy claim on the public page.

## 07. System Architecture

### A frontend connected to an OCR-powered backend.

The application follows a frontend-backend structure:

1. The user uploads academic documents through the React interface.
2. The frontend sends the files to the FastAPI backend.
3. The backend processes the documents using PaddleOCR.
4. Extracted information is returned to the frontend.
5. The application uses the extracted information for [confirm calculation workflow].

**Architecture diagram:** [Add diagram.]

[Add actual processing flow, supported formats, validation and error handling.]

## 08. Tech Stack

| Area          | Technologies                                          |
| ------------- | ----------------------------------------------------- |
| Frontend      | React, TypeScript                                     |
| Backend       | Python, FastAPI                                       |
| OCR           | PaddleOCR                                             |
| OCR Execution | GPU-enabled processing [confirm supported deployment] |
| Styling       | [Add actual UI library or CSS approach]               |
| Deployment    | [Add details]                                         |
| Tools         | Git, GitHub, [add others]                             |

## 09. Technical Implementation

The main technical focus of GPAmate is connecting document processing with a usable academic calculation workflow.

Areas to explain:

- File upload handling in the frontend.
- Backend file processing using FastAPI.
- OCR extraction using PaddleOCR.
- GPU-based OCR execution, where supported.
- Parsing extracted text into structured academic information.
- GPA and CGPA calculation logic.
- Returning processing results to the frontend.

**Detailed implementation:** [Add model configuration, extraction pipeline, parsing logic and calculation formulas.]

## 10. Engineering Challenges

### Turning extracted text into useful information.

OCR does not automatically understand the meaning of a document. Extracted text needs to be processed and interpreted before it can be used for calculations.

Areas to document:

- Handling different document layouts.
- Extracting subject names, credits and grades.
- Managing OCR errors or incomplete text.
- Handling multiple uploaded documents.
- Connecting OCR output to calculation logic.
- [Add a specific issue you faced and how you solved it.]

## 11. Results & Achievements

GPAmate brings document upload, OCR extraction and academic calculation into one application.

- Supports up to eight uploaded files. [Confirm this is the current limit.]
- Uses PaddleOCR for document text extraction.
- Provides a frontend and backend application.
- [Add confirmed GPA/CGPA calculation coverage.]
- [Add testing, user feedback or deployment results.]

## 12. GitHub Repositories

- **Main repository:** [Add link.]
- **Frontend:** [Add link.]
- **Backend:** [Add link.]
- **OCR implementation:** [Add link.]
- **Documentation:** [Add link.]

## 13. Live Demo & Documentation

- **Live application:** [Add link.]
- **Demo video:** [Add link.]
- **Documentation:** [Add link.]

## 14. Related Projects

- **PolicyBot** — An AI-powered application.
- **ICD-10 Classification** — A machine learning project involving text classification.
- **Tymer** — A full-stack web application.

---

# 5. `/projects/tymer` — Tymer

## 01. Project Overview

### A simple place to organise tasks and time.

Tymer is a full-stack task management application inspired by calendar-based productivity tools.

The project focuses on bringing task management and scheduling into one interface. It uses a React frontend, a Node.js and Express backend, PostgreSQL for data storage and Google OAuth for authentication.

I built this project to work with the different parts of a full-stack application and understand how they connect.

**Project details**

- **Type:** Productivity · Full-Stack Web Application
- **My role:** [Add exact role]
- **Status:** [Add current status]
- **Frontend:** React
- **Backend:** Node.js, Express
- **Database:** PostgreSQL
- **Authentication:** Google OAuth
- **Repository:** [Add link]

## 02. Gallery / Screenshots

Suggested screenshots:

1. Main dashboard — [Add image]
2. Task creation interface — [Add image]
3. Calendar or scheduling interface — [Add image]
4. Task details — [Add image]
5. Login / authentication screen — [Add image]

## 03. Problem Statement

### Keeping tasks organised in one place.

When tasks and schedules are managed across different places, it can become harder to keep track of what needs to be done.

Tymer explores a simple way to bring tasks and time management together through a single application.

**Specific problems addressed:**

- [Add the exact user problem you wanted to solve.]
- Keeping track of tasks.
- Organising tasks around time or dates.
- Managing user-specific task information.

## 04. Goals & Objectives

- Build a usable task management interface.
- Support task creation and management.
- Connect tasks with dates or schedules. [Confirm.]
- Implement user authentication through Google OAuth.
- Store application data in PostgreSQL.
- Build a complete frontend and backend workflow.

## 05. My Role & Contributions

I worked on Tymer as a full-stack development project.

**My contributions:**

- Developing the React frontend.
- Building backend APIs with Node.js and Express.
- Working with PostgreSQL for data storage.
- Integrating Google OAuth.
- Connecting frontend workflows with backend APIs.
- [Add exact features and modules personally implemented.]

## 06. Features

**User Authentication**

Google OAuth integration for user sign-in. [Confirm account creation and session handling.]

**Task Management**

Users can [confirm create, view, edit, delete and organise tasks].

**Calendar / Scheduling**

[Describe the actual calendar and date-based functionality.]

**User-Specific Data**

[Explain how tasks are associated with individual accounts.]

**Dashboard**

[Describe what users can see when they open the application.]

## 07. System Architecture

### A React frontend with a dedicated backend.

Tymer uses a typical full-stack architecture:

- React provides the user interface.
- Node.js and Express handle backend APIs.
- PostgreSQL stores application data.
- Google OAuth supports authentication.

**Architecture diagram:** [Add diagram.]

[Add details about authentication, API flow, database schema and deployment.]

## 08. Tech Stack

| Area           | Technologies              |
| -------------- | ------------------------- |
| Frontend       | React                     |
| Backend        | Node.js, Express          |
| Database       | PostgreSQL                |
| Authentication | Google OAuth              |
| Styling        | [Add actual technology]   |
| Deployment     | [Add details]             |
| Tools          | Git, GitHub, [add others] |

## 09. Technical Implementation

The application connects user-facing task workflows with backend services and persistent storage.

Areas to document:

- React component structure.
- REST API design.
- Task CRUD operations.
- PostgreSQL schema and relationships.
- Google OAuth flow.
- Authentication and authorisation.
- [Add date/time handling and scheduling implementation, if applicable.]

## 10. Engineering Challenges

Building a full-stack application means keeping the frontend, backend and database in sync.

Areas to document:

- Implementing Google OAuth.
- Managing user-specific records.
- Handling task creation and updates.
- Designing the database structure.
- Managing API errors and validation.
- [Add a real challenge and how you solved it.]

## 11. Results & Achievements

Tymer is a full-stack productivity application built with a separate frontend, backend and database.

- Google OAuth integration: [Confirm current working status.]
- Task management workflows: [Add completed functionality.]
- Database-backed application data.
- [Add deployment, usage or testing details.]

## 12. GitHub Repositories

- **Main repository:** [Add link.]
- **Frontend:** [Add link.]
- **Backend:** [Add link.]
- **Documentation:** [Add link.]

## 13. Live Demo & Documentation

- **Live demo:** [Add link.]
- **Documentation:** [Add link.]
- **Demo video:** [Add link.]

## 14. Related Projects

- **GPAmate** — A full-stack application with an OCR-based backend.
- **BusBro** — A multi-interface application with real-time functionality.
- **KCG GRS** — A larger institutional application.

---

# 6. `/projects/policybot` — PolicyBot

## 01. Project Overview

### Making policies easier to understand.

PolicyBot is an AI-powered chatbot designed to help users understand policies through a conversational interface.

Instead of making users go through lengthy policy documents on their own, the idea is to let them ask questions and receive explanations in a more accessible way.

I worked on PolicyBot during my software development internship at Buddi AI. The project also gave me an opportunity to work on an AI-based application and present it at the All India AI Summit 2026.

**Project details**

- **Type:** AI Application · Conversational Chatbot
- **My role:** Software Development Intern / [Add exact project role]
- **Organisation:** Buddi AI
- **Development period:** [Confirm dates]
- **Status:** [Add current status]
- **Technologies:** [Confirm complete stack]
- **Repository:** [Add public repository links, if available]

## 02. Gallery / Screenshots

Suggested screenshots:

1. PolicyBot landing page — [Add image]
2. Chat interface — [Add image]
3. Example user question and response — [Add image]
4. Policy explanation interface — [Add image]
5. [Add any document or knowledge-source interface.]

Use example policy content that is approved for public demonstration.

## 03. Problem Statement

### Policy information is not always easy to navigate.

Policies can contain lengthy explanations, formal language and details that are difficult to locate quickly.

Users may know what they want to understand but not know which section of a document contains the answer.

PolicyBot explores a conversational approach to make policy information easier to access and understand.

**Specific problems addressed:**

- Finding relevant information in policy content.
- Understanding formal policy language.
- Asking questions in natural language.
- [Add the actual use case and target users.]

## 04. Goals & Objectives

- Build a conversational interface for policy-related questions.
- Make policy information easier to access.
- Provide clear explanations in response to user questions.
- [Add the actual AI response or retrieval objective.]
- [Add any accuracy, source citation or reliability objectives, if implemented.]

## 05. My Role & Contributions

I worked on PolicyBot during my internship at Buddi AI.

**My contributions:**

- [Describe the frontend work you personally completed.]
- [Describe your backend contribution.]
- [Describe your involvement in the chatbot or AI workflow.]
- [Describe your role in integrating the interface with the AI service.]
- [Add any testing, design or deployment work.]

I also had the opportunity to present the project at the All India AI Summit 2026.

## 06. Features

**Conversational Interface**

A chat-based interface where users can ask policy-related questions.

**Policy Explanations**

The application is designed to provide explanations of policy information. [Add the exact response behaviour.]

**[Policy Document Handling]**

[Explain how policy documents or knowledge sources are added and processed, if applicable.]

**[Contextual Follow-Up Questions]**

[Confirm whether the chatbot remembers conversation context or supports follow-up questions.]

**[Source References]**

[Confirm whether answers include references to original policy documents.]

## 07. System Architecture

### A conversational interface connected to an AI workflow.

The application brings together a user-facing chat interface and an AI-powered response workflow.

**Known high-level components:**

- Frontend chat interface.
- Backend / AI integration: [Confirm implementation.]
- Language model or AI service: [Add exact model or provider.]
- Policy knowledge source: [Add how documents or information are stored and retrieved.]

**Architecture diagram:** [Add approved diagram.]

## 08. Tech Stack

| Area                  | Technologies                                    |
| --------------------- | ----------------------------------------------- |
| Frontend              | [Confirm framework]                             |
| Backend               | [Confirm framework]                             |
| AI / LLM              | [Add model and provider]                        |
| Retrieval / Knowledge | [Confirm whether RAG or another method is used] |
| Database / Storage    | [Add details]                                   |
| Deployment            | [Add details]                                   |
| Tools                 | [Add details]                                   |

## 09. Technical Implementation

The technical implementation should explain how a question moves through the application and becomes a response.

Suggested topics:

- Chat interface implementation.
- User question handling.
- Backend request flow.
- Policy information retrieval or processing.
- AI model integration.
- Response formatting.
- Error handling and response validation.

**Implementation details:** [Add exact architecture, model, prompt design, retrieval method and API flow.]

## 10. Engineering Challenges

Building a chatbot involves more than displaying a response. The application needs to interpret questions and provide useful answers based on the information available to it.

Areas to document:

- Connecting the chat interface to the AI workflow.
- Handling different user questions.
- Making responses clear and relevant.
- [Add how the application handles unsupported questions.]
- [Add a specific technical problem and how you addressed it.]

## 11. Results & Achievements

PolicyBot was developed during my internship at Buddi AI and presented at the All India AI Summit 2026.

- **Internship:** Buddi AI, December 2025 – January 2026.
- **Presentation:** All India AI Summit 2026.
- **Project outcome:** [Add demo, deployment or evaluation details.]
- **User feedback:** [Add only if available.]

## 12. GitHub Repositories

- **Main project:** [Add link.]
- **Frontend / UI:** [Add link.]
- **Backend / Chatbot:** [Add link.]
- **Documentation:** [Add link.]

## 13. Live Demo & Documentation

- **Live demo:** [Add link.]
- **Demo video:** [Add link.]
- **Project documentation:** [Add link.]
- **Presentation:** [Add approved event or presentation link.]

## 14. Related Projects

- **GPAmate** — An application using OCR to process academic documents.
- **ICD-10 Classification** — A machine learning text classification project.
- **BLIND** — An AI-based visual content detection application.

---

# 7. `/projects/icd10-classification` — ICD-10 Classification

## 01. Project Overview

### Exploring machine learning for medical text classification.

This project focuses on classifying medical text into ICD-10 categories using machine learning.

The work explored a deep residual MLP architecture with an asymmetric loss function. It was developed as part of the PALS TurboTech Build Hackathon 2025, where our team achieved Rank 1 with a Micro-F2 score of 0.533.

The project gave me an opportunity to work with machine learning beyond application development and explore how model architecture and evaluation affect a classification task.

**Project details**

- **Type:** Machine Learning · Medical Text Classification
- **Event:** PALS TurboTech Build Hackathon 2025
- **Team:** Team AURA
- **Achievement:** Rank 1
- **Micro-F2:** 0.533
- **Model:** Deep Residual MLP with Asymmetric Loss
- **My role:** [Add your exact contribution]
- **Repository:** [Add link]

## 02. Gallery / Screenshots

Suggested visuals:

1. Model workflow — [Add diagram]
2. Data preparation pipeline — [Add diagram]
3. Model architecture — [Add diagram]
4. Training or evaluation results — [Add screenshot]
5. Hackathon result or recognition — [Add approved image]

## 03. Problem Statement

### Connecting medical text with standardised diagnosis codes.

Medical text classification involves mapping information from medical descriptions or records to standardised categories.

ICD-10 provides a structured classification system, but mapping text to the correct categories is a machine learning challenge.

This project explored a model-based approach to the classification task.

**Add details from the original problem statement:**

- [Exact input data and text format.]
- [Exact prediction target.]
- [Number and type of ICD-10 categories.]
- [Dataset source and permitted usage.]
- [Whether the task was single-label or multi-label.]

## 04. Goals & Objectives

- Explore machine learning for medical text classification.
- Build and evaluate a suitable model architecture.
- Experiment with a deep residual MLP.
- Explore asymmetric loss for the classification task.
- Evaluate model performance using the required metric.
- Improve the model based on experimental results.

## 05. My Role & Contributions

I worked on this project as part of Team AURA during the PALS TurboTech Build Hackathon 2025.

**My individual contributions:** [Add your exact work.]

Possible areas to document, only where accurate:

- Data preprocessing.
- Feature engineering or text representation.
- Model architecture.
- Loss function implementation.
- Training and evaluation.
- Experiment tracking.
- Result analysis.

Clearly distinguish individual contributions from the work completed by the rest of the team.

## 06. Features / Model Components

**Text Preprocessing**

[Explain how raw medical text was cleaned and prepared.]

**Text Representation**

[Explain tokenisation, embeddings or other representation used.]

**Deep Residual MLP**

The project explored a deep residual MLP architecture. [Add the actual layer structure and why residual connections were used.]

**Asymmetric Loss**

The model used an asymmetric loss approach. [Explain the exact implementation and motivation.]

**Evaluation**

The model was evaluated using Micro-F2. [Add the complete evaluation setup.]

## 07. System Architecture

### From medical text to classification output.

**High-level workflow:**

1. Input medical text.
2. Preprocess and prepare the text.
3. Convert text into the model's input representation.
4. Pass the representation through the model.
5. Generate classification predictions.
6. Evaluate the predictions using the selected metrics.

**Architecture diagram:** [Add model pipeline.]

[Add exact model input shape, output structure and preprocessing details.]

## 08. Tech Stack

| Area            | Technologies                         |
| --------------- | ------------------------------------ |
| Programming     | Python                               |
| Model           | Deep Residual MLP                    |
| Loss            | Asymmetric Loss                      |
| ML Framework    | [Confirm framework]                  |
| Data Processing | [Add libraries]                      |
| Evaluation      | Micro-F2                             |
| Environment     | [Add environment and hardware]       |
| Tools           | [Add libraries and experiment tools] |

## 09. Technical Implementation

The main technical work involved preparing medical text for classification and experimenting with the model architecture.

Topics to document:

- Dataset preparation and preprocessing.
- Text vectorisation or embedding approach.
- Residual MLP structure.
- Asymmetric loss implementation.
- Training configuration.
- Validation and evaluation.
- Model selection and experimentation.

**Implementation details:** [Add hyperparameters, layer sizes, activation functions, loss equation and training details from the README.]

## 10. Engineering Challenges

### Getting the model to perform well on the task.

Areas to document:

- Handling the characteristics of the dataset.
- Preparing text for model input.
- Choosing a suitable architecture.
- Handling class imbalance, if applicable.
- Experimenting with loss functions.
- Evaluating the model using Micro-F2.
- [Add the most difficult issue you encountered.]

## 11. Results & Achievements

\<PRIVATE_PERSON> **Rank 1 — PALS TurboTech Build Hackathon 2025**

Our team, Team AURA, achieved Rank 1 with a Micro-F2 score of **0.533**.

**Additional results:**

- Validation score: [Add.]
- Test score: [Add.]
- Dataset size: [Add.]
- Number of labels: [Add.]
- Baseline comparison: [Add, if available.]

The result was a good learning experience in applying machine learning to a specialised classification problem.

## 12. GitHub Repositories

- **Project repository:** [Add link.]
- **Training code:** [Add link.]
- **Model implementation:** [Add link.]
- **Documentation:** [Add link.]

## 13. Live Demo & Documentation

- **Project report:** [Add link.]
- **Presentation:** [Add link.]
- **Demo:** [Add link, if available.]
- **Hackathon details:** [Add link.]

## 14. Related Projects

- **PolicyBot** — An AI-powered conversational application.
- **GPAmate** — An OCR-based academic application.
- **BLIND** — A computer vision application.

---

# 8. `/projects/blind` — BLIND

## 01. Project Overview

### Detecting explicit visual content in real time.

BLIND is an AI-based application designed to detect explicit visual content and blur it.

The project combines a Flutter application with a FastAPI backend and NudeNet for content detection.

It was developed as part of Nexathon 2024, where the project received Second Prize.

**Project details**

- **Type:** AI · Computer Vision · Mobile Application
- **Event:** Nexathon 2024
- **Achievement:** Second Prize
- **My role:** [Add exact role]
- **Frontend / Mobile:** Flutter
- **Backend:** FastAPI
- **Detection:** NudeNet
- **Repository:** [Add link]

## 02. Gallery / Screenshots

Suggested visuals:

1. Application home screen — [Add image]
2. Content detection demonstration — [Add approved image]
3. Blurring result — [Add image]
4. Application workflow — [Add diagram]
5. Nexathon recognition — [Add approved image]

Use safe demonstration images. Avoid displaying explicit content in the public portfolio.

## 03. Problem Statement

### Making visual content safer to view.

Online content can sometimes include explicit visual material that users do not want to see.

The project explores an automated way to identify such content and blur it, rather than requiring users to manually handle every instance.

The goal was to combine content detection with a mobile-friendly application experience.

**Add details:**

- [Describe the exact target use case.]
- [Explain whether the input is an image, video, live camera feed or screen content.]
- [Describe the intended users.]
- [Add any limitations identified during development.]

## 04. Goals & Objectives

- Explore automated explicit-content detection.
- Integrate a pre-trained detection model.
- Build a mobile application interface.
- Connect the mobile application to a backend service.
- Display or blur detected content. [Confirm exact implementation.]
- Demonstrate the application as part of Nexathon 2024.

## 05. My Role & Contributions

I worked on BLIND as a project developed for Nexathon 2024.

**My contributions:** [Add your exact individual responsibilities.]

Possible areas to document:

- Flutter application development.
- FastAPI backend development.
- NudeNet integration.
- Image or video processing.
- Detection and blurring workflow.
- Testing and demonstration.

Only include the work you personally handled.

## 06. Features

**Content Detection**

The application uses NudeNet to identify explicit visual content.

**Blurring**

[Explain exactly how detected regions or content are blurred.]

**Mobile Interface**

A Flutter-based interface for interacting with the application.

**Backend Processing**

A FastAPI backend connects the application with the detection workflow.

**[Live / Real-Time Processing]**

[Confirm whether the application processes a live camera feed, video stream or uploaded media. Do not describe it as real-time unless the implementation supports that.]

## 07. System Architecture

### A mobile interface connected to a content detection service.

The known high-level structure includes:

- Flutter mobile application.
- FastAPI backend.
- NudeNet detection model.
- [Add image or video processing components.]
- [Add how the processed result is returned to the application.]

**Architecture diagram:** [Add diagram.]

## 08. Tech Stack

| Area       | Technologies                  |
| ---------- | ----------------------------- |
| Mobile     | Flutter                       |
| Backend    | Python, FastAPI               |
| Detection  | NudeNet                       |
| Processing | [Add image / video libraries] |
| Deployment | [Add details]                 |
| Tools      | Git, GitHub, [add others]     |

## 09. Technical Implementation

The implementation connects a mobile application with an AI-based detection workflow.

Topics to document:

- Media input handling.
- Sending media to the backend.
- NudeNet model integration.
- Detection output processing.
- Identifying the regions to blur.
- Returning the processed output.
- Handling processing errors.

**Implementation details:** [Add model configuration, detection thresholds, media processing approach and blurring method.]

## 10. Engineering Challenges

Areas to document:

- Integrating the pre-trained detection model.
- Connecting Flutter with the FastAPI backend.
- Processing media efficiently.
- Handling detection results.
- Applying blur to the correct regions.
- [Add any performance or accuracy issues you faced.]

## 11. Results & Achievements

\<PRIVATE_PERSON> **Second Prize — Nexathon 2024**

BLIND received Second Prize at Nexathon 2024.

**Additional results:**

- Detection performance: [Add evaluation, if available.]
- Supported media types: [Add.]
- Processing performance: [Add.]
- Demo or deployment status: [Add.]

## 12. GitHub Repositories

- **Main repository:** [Add link.]
- **Flutter application:** [Add link.]
- **Backend:** [Add link.]
- **Documentation:** [Add link.]

## 13. Live Demo & Documentation

- **Demo video:** [Add link.]
- **Project documentation:** [Add link.]
- **Presentation:** [Add link.]
- **Live demo:** [Add link, if available.]

## 14. Related Projects

- **ICD-10 Classification** — A machine learning project.
- **GPAmate** — An OCR-based application.
- **PolicyBot** — An AI-powered chatbot.

---

# 9. `/projects/labs` — Other Projects & Experiments

## Page introduction

# Not everything starts as a big project.

Some of the things I build are smaller experiments. I use them to try an idea, understand a technology or solve a problem that interests me.

They may not all have a full case study, but each one gives me a chance to learn something and build something useful.

### Project cards

Use a smaller card layout for these projects. Each card should contain a title, one or two lines about what it does, a relevant image or preview, the technology tags and a GitHub link.

#### Nutri

**Category:** [Add category]

[Add a short description of what Nutri does, who it is for and the problem it addresses.]

**Technologies:** [Add confirmed stack]

**Repository:** [Add link]

#### YouTube Shorts Analytics

**Category:** Data / Analytics

[Add a short description of the analytics problem, the data collected and the insights or reports produced.]

**Technologies:** [Add confirmed stack]

**Repository:** [Add link]

#### Noise Conflict Estimator

**Category:** [Add category]

[Add a short description of the problem it solves, the input it accepts and the result it produces.]

**Technologies:** [Add confirmed stack]

**Repository:** [Add link]

#### BusRouteBuilder

**Category:** Mapping / Utility

[Add a short description of how users create or manage bus routes and what the tool is designed to do.]

**Technologies:** [Add confirmed stack]

**Repository:** [Add link]

#### SA Building Solutions

**Category:** Website Development

A website project for SA Building Solutions, focused on presenting the company's services and online presence.

**Technologies:** [Confirm frontend and deployment stack]

**Website:** [https://www.sabuildingsolutions.in/](https://www.sabuildingsolutions.in/)

**Repository:** [Add link, if public]

#### Other Experiments

[Add any smaller projects, prototypes, coding experiments or open-source contributions that you want to showcase.]

### Closing section

I don't think every project needs to become a full product to be worth building. Sometimes a small experiment is enough to learn something new.

You can find more of my work on GitHub.

**Button:** Visit my GitHub → [https://github.com/raji-s-dev](https://github.com/raji-s-dev)

---

# Content and publishing notes

## Consistency across all project pages

Keep these elements consistent:

- Same 14 section headings and order.
- Same project header layout.
- Same technology-stack presentation.
- Same gallery style.
- Same architecture-diagram placement.
- Same GitHub and demo link area.
- Same related-project section.

The content inside each section should still feel specific to that project. Don't repeat the same generic paragraph across all seven pages.

## Details to verify before publishing

1. Exact project dates and current status.
2. Your individual contribution versus team contribution.
3. Exact technologies and libraries used.
4. Actual features implemented versus planned features.
5. Architecture and data flow.
6. Engineering challenges you personally solved.
7. Verified results, metrics and achievements.
8. Public GitHub links and demo availability.
9. Screenshots that are safe and approved to publish.
10. Any NDA or institutional restrictions.

**One important rule:** A feature that was planned but never implemented should be labelled as planned or left out. A technology that was explored but not used in the final application should not appear in the final tech stack.

A couple of important content decisions:

- **KCG GRS:** Present it as your major institutional project and leadership experience, but don't publish private repository details or confidential screenshots.
- **ICD-10:** The achievement belongs to Team AURA — Rank 1 at PALS TurboTech 2025, Micro-F2 0.533.
- **BLIND:** Second Prize at Nexathon 2024.
- **PolicyBot:** Keep your internship contribution separate from the work of the wider Buddi AI team.
- **All other projects:** Your individual role, exact features and implementation details still need verification.

One thing I'd like to avoid is making every project page sound like the same AI-generated case study with different project names. The structure stays consistent, but the actual storytelling should be different: KCG GRS should tell the story of ownership and building a real institutional system; GPAmate should explain the OCR problem; Tymer should focus on full-stack development; and the AI projects should explain the experiments and technical decisions.

**Next step:** Share the README for KCG GRS first. We can use it to replace the placeholders and finalise that page before moving to the next project.&#x20;