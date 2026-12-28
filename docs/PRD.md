PRODUCT REQUIREMENTS DOCUMENT
My Portfolio
Version 0.0.1  |  Owner: Abu Fazal
1.0 Document Information
•  |  Project name: [My Portfolio]
•  |  Document: Product Requirements Document (PRD)
•  |  Version: [0.0.1]
•  |  Owner: [Abu Fazal]
1.1 Project Overview
Abu Fazal Portfolio ek personal portfolio website hai jo meri professional identity, technical skills, selected projects aur learning/work journey ko showcase karegi. Iska main purpose recruiters aur potential clients ko meri capabilities aur work samajhne mein help karna hai. Website ke through job/internship opportunities aur freelance project enquiries generate karna primary objective hai.
1.2 Problem / Need
•  |  Recruiters ko meri skills, projects aur technical capabilities ki information ek jagah nahi mil pati.
•  |  Recruiters ko meri current career direction aur job/internship readiness samajhne mein difficulty ho sakti hai.
•  |  Potential clients ko meri services, previous work aur development capabilities dekhne ke liye ek clear platform chahiye.
•  |  Visitors ko mujhse contact karne aur project enquiry bhejne ka simple way chahiye.
•  |  Aur log mere kaam dekh sake mai kya karta hu meri personal information aur mera work aur meri identities personal aur professional information aur meri personal blog aur life bhi log dekh sake mai kya hu aur kya karta hu
1.3 Goals & Non-Goals
Goals:
•  |  Meri professional identity, skills, experience aur Tech Educator background showcase karna.
•  |  Recruiters ko projects aur technical capabilities samajhne mein help karna.
•  |  Potential clients ko meri services aur completed projects ki information dena.
•  |  Contact aur project enquiry bhejne ka simple process provide karna.
•  |  Journal ke through technical knowledge, learning aur personal experiences publish karna.
•  |  Mai blog ke sath sath apni personal book aur notes web development ke Hinglish mai upload karunga apne portfolio mai aur meri personal opening blog aur ye sab post kara karung journal ka kaam hoga notes book aur articular publish karna mera point of view aur meri research aur analysis ye sab post karunga mai journal mai
Non-Goals:
•  |  Portfolio ko social networking platform banana.
•  |  Portfolio ke andar full project-management ya SaaS application banana.
•  |  Fake testimonials, unverified achievements ya statistics show karna.
•  |  Unnecessary social features jaise direct messaging aur user-to-user networking banana.
•  |  Abhi ke scope mein unnecessary features add karna jo portfolio ke primary purpose se related nahi hain.
1.4 Target Audience
•  |  Recruiters / Hiring Teams: Meri technical skills, professional background, projects aur job/internship suitability evaluate karna chahte hain.
•  |  Potential Freelance Clients: Meri development services, completed projects, technical capabilities aur project enquiry ka process dekhna chahte hain.
•  |  Developers Technical articles, coding knowledge, learning notes aur development experiences explore karna chahte hain wo bhi simple word aur Hinglish mai aur simple language mai.
•  |  General Visitors: Mere baare mein, meri professional journey, Tech Educator role aur contact information jaana chahte hain.
•  |  - Students / College Students / Tech Learners: Aise students jo technology aur computer-related subjects seekhna chahte hain aur free mein simple Hinglish language mein books, study materials aur notes padhna aur access karna chahte hain.
1.5 Sitemap & Scope
Purpose: Website ke public pages, authentication pages aur admin area ka route structure aur first-release boundary define karna.
Public Pages
Page | Route | Purpose
Home | / | Professional introduction, skills, featured projects and primary navigation.
Work / Projects | /work | Completed projects and development work.
Project Details | /work/:slug | Individual project information, process, screenshots and links.
About | /about | Personal and professional background, skills and Tech Educator role.
Journal | /journal | Articles, personal posts, Books and Notes categories.
Journal Article / Resource Details | /journal/:slug | Selected article, free resource or paid resource details.
Contact | /contact | Contact information and enquiry submission; no direct purchase or checkout.
Privacy Policy | /privacy-policy | Explains collected data, purpose, storage, security, analytics, user rights and contact for privacy requests.
404 Not Found | * | Dedicated not-found page for invalid or unknown routes.
Authentication & Admin Pages
Login | /login | Regular users sign in only through Google. Admins use a separate Admin ID/Username and Password form.
Admin Dashboard | /admin | Private administrative dashboard.
Admin Projects | /admin/projects | Create, update and manage projects.
Admin Journal | /admin/journal | Manage posts, categories, Books and Notes.
Admin Comments | /admin/comments | Review and moderate comments.
Admin Enquiries | /admin/enquiry | Review contact and project enquiries with source page/project attribution.
Other Admin Sections | Admin routes | Analytics, Issue Reports, Media Library, Users, History and Account, as defined in Admin Panel Requirements.
In Scope — First Release
• All approved public pages, Privacy Policy and dedicated 404 page.
• Separate Google-only user login and Admin ID/Username + Password login.
• Projects, Journal posts, categories, Books and Notes management.
• Free Books/Notes: public reading and free download.
• Paid Books/Notes: public details and Table of Contents only; reading and downloading disabled.
• Contact and project enquiry forms; no cart, checkout, payment or direct service enquiry.
• Admin Dashboard, Analytics, Issue Reports, Media Library, Users, History and Account features defined in this PRD.
• Website activity analytics with privacy safeguards and a published Privacy Policy.
• Responsive layouts, light/dark theme and approved interactions.
Out of Scope
• Full e-commerce, cart, checkout, payment gateway and online book-selling.
• Reading or downloading paid Books/Notes.
• Full e-learning/LMS, online courses or student management system.
• Social networking, direct messaging and user-to-user networking.
• Newsletter and scheduled publishing unless separately approved.
1.6 Success Criteria
1. Functionality
•  |  Sabhi navigation links correct pages ya sections par redirect karein.
•  |  Page refresh karne par current page aur URL properly work karein.
•  |  Project detail pages correct project data ke saath load hon.
•  |  Journal search, category filters aur pagination/load more properly work karein.
•  |  Journal likes aur comments expected behaviour ke according work karein.
•  |  Login aur logout functionality properly work kare.
•  |  Admin panel sirf authorized admin ke liye accessible ho.
•  |  Contact details ke links correct Gmail, WhatsApp aur social profiles open karein.
2. Responsive Design & Usability
•  |  Website 320px mobile width se lekar 4K desktop screens tak properly display ho.
•  |  Mobile, tablet aur desktop par content readable aur navigation usable ho.
•  |  Kisi bhi screen size par unwanted horizontal scrolling na ho.
•  |  Forms mobile aur desktop dono par easily fill kiye ja sakein.
•  |  Buttons, links aur interactive elements clearly identifiable aur usable hon.
•  |  Light/Dark theme toggle sabhi approved pages par consistently work kare.
3. Performance
•  |  Pages unnecessary loading delays ke bina display hon.
•  |  Images optimized hon aur appropriate image sizes load hon.
•  |  Unnecessary JavaScript aur CSS loading minimize ho.
•  |  Main content aur important interactions smoothly load hon.
•  |  Core Web Vitals ke approved performance targets meet hon.
4. Security & Data Protection
•  |  Admin routes aur protected APIs unauthorized users ke liye inaccessible hon.
•  |  Login credentials aur sensitive information securely handle ho.
•  |  Forms server-side validation aur input sanitization perform karein.
•  |  User-generated journal comments ke liye appropriate validation aur moderation ho.
•  |  API errors aur unauthorized access par proper error responses milen.
5. SEO & Discoverability
•  |  Har public page ka unique title aur meta description ho.
•  |  Project aur Journal detail pages ke URLs meaningful aur shareable hon.
•  |  Search engines ke liye sitemap aur robots.txt properly configured hon.
•  |  Social sharing ke liye Open Graph metadata properly display ho.
•  |  Important pages search engine indexing ke liye accessible hon.
6. Accessibility
•  |  Images mein meaningful alt text available ho.
•  |  Keyboard se navigation aur important interactions possible hon.
•  |  Text aur background ke beech sufficient color contrast ho.
•  |  Forms mein proper labels aur validation messages hon.
•  |  Headings aur page structure logically organized hon.
7. Content & Reliability
•  |  Professional profile, skills aur project information accurate aur updated ho.
•  |  GitHub, Live Website aur social links valid hon.
•  |  Broken images, missing content aur dead links na hon.
•  |  Footer sabhi approved pages par consistent ho.
•  |  Error ya empty state mein user ko clear feedback mile.
•  |  Website unavailable hone ya server error aane par appropriate error page display ho.
8. Browser Compatibility
•  |  Website Chrome, Edge, Firefox aur Safari ke supported versions par properly work kare.
•  |  Different browsers mein layout aur important interactions consistent hon.
Public Pages
Page  |  Route  |  Purpose
Home  |  /  |  Professional introduction, skills, featured projects aur main information showcase karna.
Work / Projects  |  /work  |  Completed projects aur development work display karna.
Project Details  |  /work/:slug  |  Individual project ki details, features, technologies aur links explain karna.
About  |  /about  |  Professional background, journey, skills aur Tech Educator role introduce karna.
Journal  |  /journal  |  Technical articles, personal experiences, books aur educational content publish karna.
Journal Article  |  /journal/:slug  |  Individual article, notes ya educational content read karna.
Contact  |  /contact  |  Visitors ko email, WhatsApp aur other contact options provide karna.
404 Not Found  |  *  |  Unknown ya invalid URL par dedicated 404 page display hoga. User ko Home aur relevant navigation links milenge; kisi unrelated page par automatic redirect nahi hoga.
Authentication & Admin Pages
Page  |  Route  |  Purpose
Login  |  /login  |  Regular users ke liye Google-only login aur administrators ke liye separate Admin ID/Username + Password login provide karna.
Admin Dashboard  |  /admin  |  Portfolio content aur administrative activities manage karna.
Admin Projects  |  /admin/projects  |  Projects add, edit aur delete karna.
Admin Journal  |  /admin/journal  |  Journal posts, categories, Books aur Notes manage karna. Books aur Notes isi Journal content system ka part honge; e-commerce checkout/selling scope mein nahi hai.
Admin Comments  |  /admin/comments  |  Journal comments review aur moderate karna.
Admin enquries  |  /admin/enquiry  |  Jo bhi contact form fill kare aur contact kare wo sari detail yaha aa jaye admin dashboard ke andar aur usko check kar sake
In Scope:
•  |  Home, About, Work, Project Details, Journal aur Contact pages.
•  |  Google user login aur secure admin authentication.
•  |  Project aur Journal content management.
•  |  Journal articles, books aur educational notes display karna.
•  |  Responsive design aur Light/Dark theme.
Out of Scope:
•  |  Now page.
•  |  Unnecessary social networking features.
•  |  Full e-learning platform, online courses ya student management system.
•  |  Full e-commerce checkout, cart, payment gateway aur online book-selling functionality.
1.7 Page-wise Requirements
1. Home Page — /
Purpose: Visitors ko meri professional identity, skills, work aur career direction se introduce karna aur wo kis type ka user hai usko uss section par redirect karvana jaise agar wo book download karne aya hai to wo book section pe chala jaye naviagate kar ke aur agar wo notes ya mere bare mai jaane aya hai to waha chala jaye har jaghe button hoga home page par entire page ka button hoga jo home page par scroll karte karte about contact aur journal aur har section mai ja sakta hai wo sirf button par navigate kar ke.
Sections:
•  |  Hero / Introduction
•  |  Professional Identity
•  |  Featured Projects
•  |  Services
•  |  Tech Stack
•  |  Current Work / Journey
•  |  CTA
•  |  Enquiry Form
•  |  Footer
Key Behaviour:
•  |  Navbar links correct pages par navigate karein.
•  |  Featured project cards correct project details open karein.
•  |  CTA buttons relevant pages ya contact section par le jayein.
•  |  Enquiry form valid submission accept kare.
•  |  Mobile navbar hamburger menu ke through work kare.
Acceptance Criteria:
•  |  Home page ke sabhi sections properly display hon.
•  |  Featured project links aur CTA buttons functional hon.
•  |  Enquiry form validation aur submission feedback provides kare.
2. Work / Projects — /work
Purpose: Mere completed projects aur development work ko visitors ke saamne showcase karna.
Sections:
•  |  Work Introduction
•  |  Project Categories / Filters
•  |  Project Cards
•  |  Footer
Key Behaviour:
•  |  Project Category Filter aur Project Name Search separate controls honge. Category Filter selected category ke projects show karega; Name Search typed project name/title ke matching results show karega. Dono independently aur together work karenge.
•  |  Har card par GitHub, Live Website aur Project Details actions hon.
•  |  Empty results ke liye clear message show ho.
•  |  Project cards correct slug page open karein.
Acceptance Criteria:
•  |  Available projects correctly display hon.
•  |  Filters expected results show karein.
•  |  GitHub, Live aur Details links correct destinations par open hon.
•  |  Project Name Search project ke title/name se matching results find karega. Project Category Filter predefined categories ke basis par projects filter karega. Dono alag controls aur alag behaviours honge.
3. Project Details — /work/:slug
Purpose: Individual project ki complete information, development process aur final outcome explain karna.
Sections:
•  |  Project Overview
•  |  Problem / Objective
•  |  My Role
•  |  Development Process
•  |  Solution
•  |  Technologies Used
•  |  Screenshots / Gallery
•  |  Outcome / Learnings
•  |  Related Projects
Key Behaviour:
•  |  Har project ka unique slug ho.
•  |  Correct project data load ho.
•  |  GitHub aur Live Website links available hon, agar provided hon.
•  |  Related projects open kiye ja sakein.
•  |  Invalid slug par proper not-found page display ho.
Acceptance Criteria:
•  |  Correct slug par correct project details display hon.
•  |  Missing ya invalid project ke liye proper error state ho.
•  |  External project links functional hon.
•  |  Table of content ho aur ek box ho ek iss project ke related koi bhi client aur recruiter ya koi bhi user aa kar ke iss form ke jariye mujhe iss project ke related mujhe message kar sakta ho admin panel mai show hoga aur usmai project name aur detail ayegi aur enquirey mai mention hoga saf saf ki iss section aur iss routes se enquiry ayi hai
4. About — /about
Purpose: Meri personal aur professional journey, technical background aur Tech Educator experience introduce karna ma ikon ho kya karta hu sab mere bare mai information ho complete .
Sections:
•  |  Introduction
•  |  Professional Journey
•  |  Skills & Expertise
•  |  Tech Educator
•  |  Learning & Growth
•  |  Career Direction
•  |  Contact CTA
Key Behaviour:
•  |  Relevant sections easily accessible hon.
•  |  Contact CTA Contact page par navigate kare.
•  |  Resume link available ho, agar approved ho.
•  |  Mobile layout mein content properly readable ho.
Acceptance Criteria:
•  |  Professional background aur teaching role accurately display hon.
•  |  Contact aur resume links functional hon.
5. Journal — /journal
Purpose: Technical knowledge, educational resources, personal experiences, books aur notes publish karna meri life ke bare mai personal aur professional life ke bare mai ho aur mai apne thought aur anlysis ho aur book notes articular hoi ss section mai.
Sections:
•  |  Journal Introduction
•  |  Featured Article
•  |  Categories
•  |  Search
•  |  Article Listing
•  |  Books & Notes
•  |  Book aur notes download and read button
•  |  Subscription, agar confirm ho
•  |  Footer
Key Behaviour:
•  |  Visitors articles aur educational content browse kar sakein.
•  |  Category filters aur search content ke according work karein.
•  |  Load More ya pagination additional content display kare.
•  |  Article cards correct detail page open karein.
•  |  Empty search results par clear message show ho.
Acceptance Criteria:
•  |  Published content correctly display ho.
•  |  Search aur category filters expected results dein.
•  |  Article links correct detail pages open karein.
•  |  Book aur articular aur sab pdf docs aur txt apne according chose kar ke download kar sakta ho user aur read kar sake
6. Journal Detail — /journal/:slug
Purpose: Individual technical article, educational notes ya reading material ko readable format mein present karna.
Sections:
•  |  Article Title
•  |  Featured Image
•  |  Author & Publishing Date
•  |  Article Content
•  |  Table of Contents
•  |  Code Examples
•  |  Related Articles
•  |  Comments
Key Behaviour:
•  |  Unique slug se correct article load ho.
•  |  Code snippets copy kiye ja sakein.
•  |  Article share functionality work kare.
•  |  Reading progress display ho, agar approved ho.
•  |  Comments aur likes expected behaviour ke according work karein.
•  |  Mobile par Table of Contents easily accessible ho.
Acceptance Criteria:
•  |  Correct article content aur metadata display hon.
•  |  Code copy aur share functionality work kare.
•  |  Comments aur likes approved rules ke according work karein.
7. Contact — /contact
Purpose: Recruiters, clients aur visitors ko contact karne aur project/service enquiry submit karne ka simple way provide karna. Contact page par direct service enquiry, checkout ya payment nahi hoga.
Sections:
•  |  Contact Introduction
•  |  Email
•  |  WhatsApp
•  |  Social / Freelance Links
•  |  Enquiry Form
•  |  Location / Map, agar required ho
•  |  Footer
Key Behaviour:
•  |  Enquiry form required fields validate kare.
•  |  Valid submission par success feedback show ho.
•  |  Failed submission par error feedback show ho.
•  |  Spam protection implement ho.
•  |  Contact links correct platforms open karein.
Acceptance Criteria:
•  |  Valid enquiry successfully submit ho.
•  |  Invalid form submit na ho.
•  |  User ko submission ka clear feedback mile.
8. Login — /login
Purpose: Users aur admin ke liye secure authentication provide karna.
Sections:
•  |  Login Introduction
•  |  Google Login
•  |  Admin Email & Password Login
Key Behaviour:
•  |  Regular users sirf 'Continue with Google' button se login kar sakein; email/password user login option nahi hoga.
•  |  Admin credentials se authorized login kar sake.
•  |  Invalid credentials par error message show ho.
•  |  Successful login ke baad appropriate destination open ho.
Acceptance Criteria:
•  |  Google authentication properly work kare.
•  |  Admin authentication secure ho.
•  |  Unauthorized users admin panel access na kar sakein.
•  |  First time user login kare to success aur congratulations message show ho
•  |  Jab bhi user ya admin login kare to welcome message show ho aur logout karne par bhi exist logout message show ho
9. Admin Panel — /admin
Purpose: Portfolio ke projects, journal content aur comments ko manage karne ke liye private dashboard provide karna.
Sections:
•  |  Dashboard
•  |  Projects Management
•  |  Journal Management
•  |  Books / Notes Management
•  |  Comments Management
•  |  Account / Logout
•  |  User login check kitne user hai kitne login hai ye sab bhi mention ho
Key Behaviour:
•  |  Admin content create, edit, publish aur delete kar sake.
•  |  Draft aur published content manage ho.
•  |  Comments moderate kiye ja sakein.
•  |  Protected routes sirf authorized admin access kar sake.
•  |  Delete action se pehle confirmation mile.
Acceptance Criteria:
•  |  Unauthorized access blocked ho.
•  |  Admin changes correctly save aur update hon aur data base mai store ho ui mai immediately show ho.
•  |  Published content public pages par correctly display ho.
1.8 Functional Requirements
Additional Functional Requirements
FR-CONTENT-01: Central Content Source
The website's initial content must be mapped from the owner-provided content.md file. Missing information may use clearly labelled temporary placeholders, following the content approval rules.
FR-AUTH-01: Authenticated Journal Interactions
Guests can read published journal articles. Users must authenticate through Google login before liking or commenting.
FR-RESOURCE-01: Free and Paid Books/Notes Access
Free Books/Notes can be read online and downloaded free without login. Paid Books/Notes display only resource details and Table of Contents; paid content cannot be read or downloaded. No checkout/payment flow is included in this release.
FR-ANALYTICS-01: Website Analytics
The website must collect approved analytics events, including page visits and relevant user interactions, subject to privacy and consent requirements.
FR-ANALYTICS-02: Page and Section Engagement
The analytics solution should support page-level and section-level engagement measurements, including relevant interaction and time-based measurements where technically supported.
FR-ANALYTICS-03: Analytics Reports
Authorized administrators must be able to access available analytics reports and review relevant website engagement information.
FR-REPORT-01: Issue Submission
Visitors/users must have access to an appropriate Report a Problem feature, subject to the final access rules.
FR-REPORT-02: Issue Validation and Storage
Issue submissions must be validated by the backend and stored securely. Invalid submissions must not be accepted.
FR-REPORT-03: Admin Issue Management
Authorized administrators must be able to view submitted issue reports and manage them according to the approved workflow.
FR-REPORT-04: Issue Report Status
Issue reports should support an approved status workflow. Proposed statuses are New, In Progress, Resolved and Rejected; final statuses require owner confirmation.
FR-CONFIG-01: Environment Configuration
Database connections, service credentials and environment-specific settings must use secure environment variables and centralized configuration wherever applicable.
FR-DEPLOY-01: Monorepo Deployment
Frontend, backend and admin panel code must be maintained in one monorepo and deployed through the approved Vercel-compatible production architecture.
FR-PRIVACY-01: Privacy Policy Page
A public Privacy Policy page must be available at /privacy-policy and linked from the website footer and other relevant locations. It must explain what data is collected, why it is collected, how it is stored/used, analytics activity, retention/deletion approach, security measures and how users can raise privacy requests. Do not claim that data is 'completely secure' or risk-free; describe the actual safeguards accurately.
FR-PRIVACY-02: Private User Data Storage
Required user account and activity data may be stored in the database only for defined website purposes. Private data must never be displayed publicly or exposed to other users. Only authorized admin views may display the minimum information needed for administration. Sensitive values must be protected using appropriate encryption in transit and at rest where supported, secure access controls, least-privilege permissions and secret management. Passwords must never be stored in plaintext; regular users authenticate through Google.
FR-PRIVACY-03: Website Activity Tracking
Website activity analytics may cover page views, navigation, section engagement, scroll depth, time on page and relevant interactions across the website. Tracking must follow the Privacy Policy and applicable consent requirements. Do not collect passwords, authentication tokens, private form contents or unnecessary sensitive personal data. Analytics provider and final event catalogue remain pending selection/approval.
FR-USER-01: Active Users Definition
'Registered Users' means distinct user accounts created through Google authentication. 'Active Users' means distinct registered accounts that performed at least one qualifying authenticated activity during a selected reporting period. The admin dashboard must show the selected period (for example, today/7 days/30 days) and the metric definition. A user being logged in or having an unexpired session does not automatically mean they are currently online. Real-time online presence is not implied unless separately implemented and approved.
FR-FILTER-01: Separate Filter Definitions
Project Category Filter: filters the project list by the selected project category.
Project Name Search: searches project titles/names using the entered text.
Journal Category Filter: shows journal content belonging to the selected Journal category.
Journal Search: searches relevant published Journal titles and content according to the supported search fields.
Admin status/date/category filters are separate controls and must be labelled according to the data they filter. One filter must not be treated as a substitute for another.
FR-404-01: Dedicated Not Found Page
Unknown routes and invalid slugs must return/display a dedicated 404 Not Found page with a clear message and navigation to Home or relevant sections. The website must not silently redirect an invalid URL to an unrelated page. The response should use the correct not-found status where supported by the deployment/router architecture.
FR-DEPLOY-02: Vercel Monorepo Deployment
Frontend, backend and admin panel will be maintained in one GitHub monorepo and deployed through one coordinated Vercel project/deployment configuration. Frontend and backend must be deployed together as one application release, using Vercel-supported routing/functions for backend requests. Do not assume a permanently running backend server or fixed production port.
Purpose: Website ke har page, section, feature, button aur user interaction ka expected behaviour define karna. Isse development aur testing ke time clear rahega ki har feature kaise work karega aur successful kab maana jayega.
Requirement Rules
•  |  Har requirement ki unique ID hogi: FR-001, FR-002...
•  |  Har feature ka purpose aur expected behaviour clearly defined hoga.
•  |  Har important feature ke acceptance criteria honge.
•  |  Public visitor aur login  aur Admin ke permissions alag define honge.
•  |  Unconfirmed features ko Proposed / Pending Approval mark kiya jayega.
A. Global Website Requirements
A1. Website Navigation
FR-001: Main Navbar
Purpose: Visitors ko website ke important pages tak easily navigate karne dena.
Expected Behaviour:
•  |  Desktop navbar mein Home, About, Work, Contact aur Journal navigation links hon.
•  |  Website branding/name "abu fazal" ke roop mein display ho.
•  |  Login ka text navbar mein visible na ho; user icon ke through login page access ho.
•  |  Current active page ka indication ho.
•  |  Navbar ke links correct routes par navigate karein.
Acceptance Criteria:
•  |  Har navigation link correct page open kare.
•  |  Active page ka state correct ho.
•  |  Logo/name par click karne se Home page open ho.
•  |  Kisi bhi public page se main navigation accessible ho.
A2. Mobile Navigation
FR-002: Mobile Hamburger Menu
Expected Behaviour:
•  |  Mobile screen par desktop navigation links hamburger menu mein convert hon.
•  |  Hamburger icon navbar ke right/last position par ho.
•  |  Menu open hone par available navigation links display hon.
•  |  Link select karne ke baad correct page open ho.
•  |  Navigation ke baad menu close ho.
•  |  Menu open/close state visually clear ho.
Acceptance Criteria:
•  |  Menu open aur close properly work kare.
•  |  All public navigation links accessible hon.
•  |  320px screen width par navbar overflow na kare.
A3. Footer
FR-003: Global Footer
Expected Behaviour:
•  |  Footer sabhi approved public pages par consistent ho.
•  |  Footer mein approved social/contact links display hon.
•  |  Footer copyright text exactly: "abu fazal all rights reserved".
•  |  Footer links correct external ya internal destinations open karein.
Acceptance Criteria:
•  |  Footer sabhi public pages par display ho.
•  |  Copyright text exact ho.
•  |  Footer ke sabhi active links functional hon.
•  |  Mobile aur desktop par footer properly display ho.
A4. Theme Management
FR-004: Light / Dark Theme
Expected Behaviour:
•  |  Visitor navbar se Light aur Dark theme switch kar sake.
•  |  Theme change poori website par apply ho.
•  |  Theme change ke baad text, background, cards, borders aur interactive elements readable rahen.
•  |  Visitor ki selected theme page navigation ke baad maintain rahe.
Acceptance Criteria:
•  |  Theme toggle correctly work kare.
•  |  All approved public pages par theme consistently apply ho.
•  |  Dono themes mein text aur controls readable hon.
A5. Global Responsive Behaviour
FR-005: Responsive Layout
Expected Behaviour:
•  |  Website 320px mobile se lekar 4K desktop tak adapt ho.
•  |  Desktop, tablet aur mobile layouts mein content hierarchy maintain rahe.
•  |  Images, cards, navigation, forms aur typography screen ke according adjust hon.
Acceptance Criteria:
•  |  320px width par horizontal overflow na ho.
•  |  Tablet aur desktop layouts usable hon.
•  |  Important content kisi screen size par hide ya cut na ho.
A6. Global Loading, Error and Empty States
FR-006: Loading States
Expected Behaviour:
•  |  Data load hone ke time appropriate loading indication display ho.
•  |  Repeated clicks se duplicate submissions ya unwanted actions trigger na hon.
Acceptance Criteria:
•  |  Loading ke time user ko clear feedback mile.
•  |  Loading complete hone par correct content display ho.
FR-007: Error States
Expected Behaviour:
•  |  Page, form ya data load fail hone par understandable error message display ho.
•  |  User ko retry ya alternative action provide ho, jahan applicable ho.
Acceptance Criteria:
•  |  Errors blank screen ke roop mein display na hon.
•  |  Error message user ko problem samajhne mein help kare.
FR-008: Empty States
Expected Behaviour:
•  |  Search ya filter mein result na milne par empty state display ho.
•  |  Empty content aur unavailable data ke liye clear message ho.
Acceptance Criteria:
•  |  Empty results par blank content area na rahe.
•  |  User ko search reset ya relevant page par return karne ka option mile, jahan applicable ho.
B. Home Page Requirements
Route: /
B1. Hero Section
FR-009: Hero Introduction
Purpose: Visitor ko first screen par meri identity, role aur professional direction samjhana.
Expected Behaviour:
•  |  Name aur professional introduction display ho.
•  |  Approved professional titles display hon.
•  |  Short introduction meri actual capabilities aur work direction explain kare.
•  |  Primary CTA visitor ko relevant page ya section par le jaye.
•  |  Secondary CTA, agar design mein approved ho, additional information ya contact access de.
Button Behaviour:
•  |  Work CTA → /work
•  |  Contact CTA → /contact
•  |  About CTA, agar present ho → /about
Acceptance Criteria:
•  |  Hero content immediately visible ho.
•  |  CTA correct destination open kare.
•  |  Mobile par text aur buttons readable hon.
B2. Professional Identity
FR-010: Role and Identity Information
Expected Behaviour:
•  |  Full Stack Developer, MERN Stack, SaaS aur AI-powered development se related approved identity information display ho.
•  |  Tech Educator role bhi accurately represent ho.
•  |  Unverified experience ya achievement claims display na hon.
Acceptance Criteria:
•  |  Identity information accurate aur approved ho.
•  |  Text desktop aur mobile par properly readable ho.
B3. Featured Projects
FR-011: Featured Project Display
Expected Behaviour:
•  |  Selected projects cards ya approved layout mein display hon.
•  |  Project name, short description aur available preview image show ho.
•  |  Featured projects mein approved portfolio projects include hon.
•  |  Project cards Work page ya relevant project detail page tak access dein.
Button Behaviour:
•  |  GitHub → Correct repository.
•  |  Live Website → Correct deployed website.
•  |  Project Details → /work/
Acceptance Criteria:
•  |  Project information correct ho.
•  |  Broken project links na hon.
•  |  Unavailable links ko hide ya disabled rakha jaye.
B4. Services Section
FR-012: Services Presentation
Expected Behaviour:
•  |  Approved development services display hon.
•  |  Har service ka short explanation visitor ko service ka purpose samjhaye.
•  |  Service-related CTA visitor ko Contact page ya enquiry section par le jaye.
Acceptance Criteria:
•  |  Sirf actually offered services display hon.
•  |  Service CTA correct contact destination open kare.
B5. Tech Stack
FR-013: Technology Showcase
Expected Behaviour:
•  |  Approved technologies aur tools display hon.
•  |  Technologies ko meaningful groups mein organize kiya ja sake.
•  |  Sirf wahi skills show hon jo actual knowledge ya work se supported hon.
Acceptance Criteria:
•  |  Technology names aur icons correct hon.
•  |  Unverified skills display na hon.
B6. Journey / Current Work
FR-014: Work and Learning Journey
Expected Behaviour:
•  |  Current activities, completed work aur future direction ko clearly present kiya jaye.
•  |  Current, completed aur planned activities ke beech clear distinction ho.
•  |  Future plans ko completed achievements ki tarah present na kiya jaye.
Acceptance Criteria:
•  |  Status information accurate ho.
•  |  Visitor easily samajh sake ki kya complete hai aur kya ongoing hai.
B7. Home CTA
FR-015: Main Call to Action
Expected Behaviour:
•  |  Visitor ko contact, project enquiry ya work exploration ke liye encourage kiya jaye.
•  |  CTA ka destination clearly defined ho.
Acceptance Criteria:
•  |  CTA correct page/section open kare.
•  |  CTA mobile aur desktop dono par usable ho.
B8. Home Enquiry Form
FR-016: Home Enquiry Form
Expected Behaviour:
•  |  Home page par CTA section ke neeche aur footer ke upar enquiry form display ho.
•  |  Visitor apni enquiry submit kar sake.
•  |  Form fields final design ke according define hon.
•  |  Required fields ki validation ho.
•  |  Submission ke time loading state display ho.
•  |  Successful submission par confirmation message display ho.
•  |  Failed submission par error feedback mile.
Acceptance Criteria:
•  |  Invalid data submit na ho.
•  |  Valid enquiry successfully process ho.
•  |  Duplicate submission prevent ho.
•  |  User ko success ya failure ka clear feedback mile.
C. About Page Requirements
Route: /about
C1. About Introduction
FR-017: Personal Introduction
Expected Behaviour:
•  |  Name, professional identity aur short introduction display ho.
•  |  Visitor ko meri professional direction samajh aaye.
Acceptance Criteria:
•  |  Information accurate ho.
•  |  Introduction readable aur properly structured ho.
C2. Professional Journey
FR-018: Journey Presentation
Expected Behaviour:
•  |  Learning, development work aur professional journey display ho.
•  |  Completed aur ongoing activities clearly differentiated hon.
Acceptance Criteria:
•  |  Journey information correct order mein display ho.
•  |  Incorrect dates ya unverified achievements na hon.
C3. Skills and Expertise
FR-019: Skills Presentation
Expected Behaviour:
•  |  Technical skills relevant categories mein display hon.
•  |  Skills ka organization visitor ko meri capabilities understand karne mein help kare.
Acceptance Criteria:
•  |  Skills accurate hon.
•  |  Duplicate ya irrelevant entries na hon.
C4. Tech Educator Section
FR-020: Teaching Experience
Expected Behaviour:
•  |  Tech Educator role aur Jamia Academy teaching background present ho.
•  |  Computer basics, advanced computer concepts aur web development teaching ko explain kiya jaye.
•  |  Teaching-related information professional background ke saath properly connected ho.
Acceptance Criteria:
•  |  Teaching information accurately display ho.
•  |  Visitor ko teaching role aur technical role ke beech difference samajh aaye.
C5. Career Direction
FR-021: Career Direction
Expected Behaviour:
•  |  Job/internship opportunities aur freelance work ke professional goals communicate hon.
•  |  Contact CTA available ho.
Acceptance Criteria:
•  |  Career direction clearly understandable ho.
•  |  Contact CTA correct route open kare.
C6. About Page Buttons
FR-022: About Navigation Actions
Expected Behaviour:
•  |  Contact CTA → /contact
•  |  Work CTA → /work
•  |  Resume button, agar approved ho, correct resume file open ya download kare.
Acceptance Criteria:
•  |  All available buttons correct destination par kaam karein.
•  |  Missing resume file ke case mein broken link display na ho.
D. Work / Projects Page Requirements
Route: /work
D1. Project Listing
FR-023: Project Cards
Expected Behaviour:
•  |  All published/approved projects listing mein display hon.
•  |  Card mein project title, short description aur preview image display ho.
•  |  Skills section project card par display na ho.
•  |  Har card par approved actions available hon.
Acceptance Criteria:
•  |  Project information correct ho.
•  |  Cards consistent layout mein display hon.
•  |  Missing images ke liye fallback available ho.
D2. Project Actions
FR-024: GitHub Button
Expected Behaviour:
•  |  GitHub button correct repository open kare.
•  |  External link intended behaviour ke according open ho.
Acceptance Criteria:
•  |  Repository URL valid ho.
•  |  Missing repository URL par button display na ho.
FR-025: Live Website Button
Expected Behaviour:
•  |  Live button project ki deployed website open kare.
Acceptance Criteria:
•  |  Correct deployment URL open ho.
•  |  Live URL unavailable hone par button hide ya disabled ho.
FR-026: Project Details Button
Expected Behaviour:
•  |  Details button individual project ke slug route par navigate kare.
Acceptance Criteria:
•  |  Correct slug open ho.
•  |  Invalid slug proper not-found state display kare.
D3. Project Categories
FR-027: Category Filtering
Expected Behaviour:
•  |  Visitor available project categories select kar sake.
•  |  Selected category ke according project cards update hon.
•  |  All option se complete listing restore ho.
Acceptance Criteria:
•  |  Filter correct projects show kare.
•  |  Empty category result par empty state display ho.
•  |  All select karne par complete listing return ho.
E. Project Details Requirements
Route: /work/
E1. Project Information
FR-028: Project Overview
Expected Behaviour:
•  |  Project title, introduction, description aur available preview image display ho.
•  |  Project ka purpose explain ho.
E2. Project Case Study
FR-029: Project Details Content
Expected Behaviour:
•  |  Available project information ke according problem, objective, role, process, solution aur outcome display hon.
•  |  Technologies aur screenshots relevant project ke according show hon.
•  |  Missing optional sections blank na dikhein.
E3. Project Navigation
FR-030: Project Links and Related Work
Expected Behaviour:
•  |  GitHub aur Live Website links available hon.
•  |  Related project links correct project details open karein.
•  |  Back to Work action /work par navigate kare.
Acceptance Criteria:
•  |  Slug correct project load kare.
•  |  External links correct destinations open karein.
•  |  Invalid slug par meaningful not-found state display ho.
F. Contact Page Requirements
Route: /contact
F1. Contact Information
FR-031: Contact Options
Expected Behaviour:
•  |  Approved email, WhatsApp, Instagram, Fiverr aur other professional contact links display hon.
•  |  Har contact option correct platform ya destination open kare.
Acceptance Criteria:
•  |  All contact links verified hon.
•  |  Incorrect ya unavailable links display na hon.
F2. Contact Form Fields
FR-032: Enquiry Form Fields
Expected Behaviour:
•  |  Final approved form fields ke according visitor information collect kare.
•  |  Required fields clearly identify hon.
•  |  Input fields appropriate data accept karein.
Proposed fields:
•  |  Name
•  |  Email
•  |  Subject / Project Type
•  |  Message
Acceptance Criteria:
•  |  Required fields empty hone par validation ho.
•  |  Invalid email reject ho.
•  |  Message field empty ya invalid hone par submission prevent ho.
F3. Form Submission
FR-033: Enquiry Submission
Expected Behaviour:
•  |  Submit action par form validation run ho.
•  |  Valid data backend ko submit ho.
•  |  Submission process ke time button loading state mein ho.
•  |  Successful submission par confirmation display ho.
•  |  Failed submission par retry-friendly error message show ho.
Acceptance Criteria:
•  |  Valid submission successfully process ho.
•  |  Duplicate submissions prevent hon.
•  |  Error par user ka entered data unnecessarily clear na ho.
•  |  Success message sirf confirmed successful submission ke baad show ho.
F4. Spam Protection
FR-034: Spam Prevention
Expected Behaviour:
•  |  Form automated spam aur repeated unwanted submissions se protected ho.
•  |  Invalid ya suspicious submissions reject ya appropriately handle hon.
Acceptance Criteria:
•  |  Basic server-side validation available ho.
•  |  Spam prevention user ke normal form submission ko unnecessarily block na kare.
F5. Contact Map
FR-035: Location Display
Expected Behaviour:
•  |  Map tabhi display ho jab location information approved aur publicly share karne ke liye intended ho.
Acceptance Criteria:
•  |  Map correct approved location show kare.
•  |  Private address expose na ho.
G. Login and Authentication Requirements
Route: /login
G1. User Login
FR-036: Google Login
Expected Behaviour:
•  |  Normal user Google account se login kar sake.
•  |  Login result ke according authenticated state handle ho.
•  |  Authentication fail hone par error feedback display ho.
Acceptance Criteria:
•  |  Valid Google authentication successful ho.
•  |  Failed authentication par user ko error mile.
•  |  User login state correctly maintain ho.
G2. Admin Login
FR-037: Admin Email and Password
Expected Behaviour:
•  |  Admin separate Admin ID/Username aur Password se login karega; regular user login option se alag admin authentication form hoga.
•  |  Invalid credentials reject hon.
•  |  Successful login ke baad admin dashboard open ho.
Acceptance Criteria:
•  |  Only authorized admin login kar sake.
•  |  Invalid credentials par access deny ho.
•  |  Admin session properly maintain ho.
G3. Logout
FR-038: Logout
Expected Behaviour:
•  |  User/admin logout action select kar sake.
•  |  Logout ke baad authenticated session terminate ho.
•  |  Protected pages logout ke baad accessible na hon.
Acceptance Criteria:
•  |  Logout successful ho.
•  |  Protected page direct URL se access na ho.
•  |  User ko appropriate public page par redirect kiya jaye.
H. Journal Listing Requirements
Route: /journal
H1. Journal Content Listing
FR-039: Published Content Display
Expected Behaviour:
•  |  Published articles, tutorials, personal posts, books aur educational notes display hon.
•  |  Content cards mein available title, description, category, date aur image display ho.
•  |  Unpublished content public listing mein display na ho.
Acceptance Criteria:
•  |  Published content correctly display ho.
•  |  Draft aur archived content public visitors ko visible na ho.
H2. Featured Article
FR-040: Featured Content
Expected Behaviour:
•  |  Selected featured article ya resource prominent position par display ho.
•  |  Featured item select karne par correct detail page open ho.
Acceptance Criteria:
•  |  Correct featured content load ho.
•  |  Missing featured content par layout break na ho.
H3. Categories
FR-041: Journal Categories
Expected Behaviour:
•  |  Content categories ke according organize ho.
•  |  Visitor selected category browse kar sake.
•  |  All category option complete listing show kare.
Proposed categories:
•  |  Technology
•  |  Web Development
•  |  Frontend
•  |  Backend
•  |  Database
•  |  AI
•  |  Learning & Teaching
•  |  Personal
•  |  Books & Notes
Acceptance Criteria:
•  |  Category selection correct content show kare.
•  |  Empty category par empty state display ho.
H4. Search
FR-042: Journal Search
Expected Behaviour:
•  |  Visitor article title aur approved searchable content ke basis par search kar sake.
•  |  Search results relevant content show karein.
•  |  No result par clear empty state display ho.
Acceptance Criteria:
•  |  Search expected matching content return kare.
•  |  Search clear karne par complete listing restore ho.
H5. Load More / Pagination
FR-043: Content Loading
Expected Behaviour:
•  |  Visitor additional articles Load More ya pagination ke through access kar sake.
•  |  Existing results duplicate na hon.
•  |  Last available content par further loading option hide ho.
Acceptance Criteria:
•  |  Additional content correctly load ho.
•  |  Duplicate cards display na hon.
•  |  Loading aur error states available hon.
H6. Subscription
FR-044: Newsletter Subscription — Optional / Pending Approval
Expected Behaviour:
•  |  Visitor subscription form ke through updates receive karne ke liye register kar sake.
•  |  Valid email accept ho.
•  |  Duplicate email aur invalid email appropriately handle hon.
Acceptance Criteria:
•  |  Valid subscription process ho.
•  |  Invalid email reject ho.
•  |  Subscription confirmation display ho.
I. Journal Detail Requirements
Route: /journal/
I1. Article Content
FR-045: Article Detail
Expected Behaviour:
•  |  Correct slug ke according article load ho.
•  |  Title, author, date, category aur content display ho.
•  |  Content readable typography aur structured headings mein present ho.
•  |  Draft/archived content public visitor access na kar sake.
Acceptance Criteria:
•  |  Correct article load ho.
•  |  Invalid slug par not-found state display ho.
•  |  Unpublished content public access se protected ho.
I2. Table of Contents
FR-046: Article Navigation
Expected Behaviour:
•  |  Long article ke headings se Table of Contents generate ya maintain ho.
•  |  TOC item select karne par corresponding section par navigation ho.
•  |  Mobile layout mein TOC accessible ho.
Acceptance Criteria:
•  |  TOC links correct headings par navigate karein.
•  |  Missing headings ke case mein TOC layout break na ho.
I3. Code Blocks
FR-047: Code Display and Copy
Expected Behaviour:
•  |  Code examples readable formatting mein display hon.
•  |  Copy button code ko clipboard mein copy kare.
•  |  Copy action ke baad confirmation feedback mile.
Acceptance Criteria:
•  |  Copied code original content ke equal ho.
•  |  Copy action fail hone par appropriate feedback mile.
I4. Article Sharing
FR-048: Share Article
Expected Behaviour:
•  |  Visitor article URL share kar sake.
•  |  Share action available platform ya native share capability use kare.
•  |  Fallback mein article URL copy karne ka option ho.
Acceptance Criteria:
•  |  Shared URL correct article open kare.
•  |  Copy action success feedback de.
I5. Reading Progress
FR-049: Reading Progress — Proposed
Expected Behaviour:
•  |  Article scroll position ke according reading progress display ho.
•  |  Progress article content ke end par complete ho.
Acceptance Criteria:
•  |  Progress scroll ke saath update ho.
•  |  Mobile aur desktop par properly display ho.
I6. Likes
FR-050: Article Like
Expected Behaviour:
•  |  Approved interaction rules ke according visitor article like kar sake.
•  |  Like count update ho.
•  |  Repeat click ka behaviour clearly defined ho.
Acceptance Criteria:
•  |  Like count correct update ho.
•  |  Duplicate likes prevent hon, agar one-like-per-user/session rule approved ho.
I7. Comments
FR-051: Article Comments
Expected Behaviour:
•  |  Visitor approved comment form ke through comment submit kar sake.
•  |  Comment validation ho.
•  |  Comments moderation rules ke according public display hon.
•  |  Limited comments ke baad Load More option available ho.
Acceptance Criteria:
•  |  Invalid comment submit na ho.
•  |  Unapproved comments public display na hon, agar moderation enabled ho.
•  |  Load More additional comments correctly display kare.
I8. Related Articles
FR-052: Related Content
Expected Behaviour:
•  |  Related articles relevant category ya approved relationship ke according display hon.
•  |  Related card select karne par correct article open ho.
Acceptance Criteria:
•  |  Related links correct articles open karein.
•  |  Related content unavailable ho toh section hide ho.
J. Admin Panel Requirements
Admin routes: Final route structure design ke baad confirm hoga.
Purpose: Authorized admin ko portfolio projects, Journal content, books/notes aur comments manage karne ki facility dena.
J1. Admin Authentication
FR-053: Protected Admin Access
Expected Behaviour:
•  |  Admin login ke bina protected dashboard access na ho.
•  |  Direct URL access par authentication check ho.
•  |  Unauthorized user ko login page ya access-denied response mile.
•  |  Admin logout ke baad protected access terminate ho.
Acceptance Criteria:
•  |  Unauthorized access blocked ho.
•  |  Valid admin dashboard access kar sake.
•  |  Logout ke baad protected routes inaccessible hon.
J2. Admin Dashboard
FR-054: Dashboard Overview
Expected Behaviour:
•  |  Dashboard mein important content-management overview display ho.
•  |  Projects, Journal articles aur comments ki relevant information show ho.
•  |  Dashboard se management sections accessible hon.
Proposed dashboard information:
•  |  Total Projects
•  |  Published Journal Posts
•  |  Draft Posts
•  |  Pending Comments
•  |  Recent Content Activity
Acceptance Criteria:
•  |  Displayed counts actual stored data se match karein.
•  |  Management links correct sections open karein.
•  |  Empty data ke liye meaningful state display ho.
J3. Projects Management
FR-055: Project Listing
Expected Behaviour:
•  |  Admin existing projects ki listing dekh sake.
•  |  Project title aur relevant status identify kar sake.
•  |  Admin project create, edit aur delete actions access kar sake.
Acceptance Criteria:
•  |  Correct projects display hon.
•  |  Listing latest saved data reflect kare.
•  |  Missing project par appropriate message show ho.
FR-056: Create Project
Expected Behaviour:
•  |  Admin new project create kar sake.
•  |  Required project information enter kar sake.
•  |  Project slug unique ho.
•  |  Optional images aur project links add kiye ja sakein.
Proposed project fields:
•  |  Project Name
•  |  Slug
•  |  Short Description
•  |  Detailed Description
•  |  Category
•  |  Technologies
•  |  GitHub URL
•  |  Live Website URL
•  |  Thumbnail Image
•  |  Project Detail Images
•  |  Featured Status
•  |  Publication Status
Acceptance Criteria:
•  |  Required fields validate hon.
•  |  Duplicate slug reject ho.
•  |  Successfully saved project listing mein display ho.
FR-057: Edit Project
Expected Behaviour:
•  |  Admin existing project information update kar sake.
•  |  Saved changes public project pages par reflect hon.
Acceptance Criteria:
•  |  Correct project update ho.
•  |  Unmodified data unnecessarily overwrite na ho.
•  |  Changes successfully save hon.
FR-058: Delete Project
Expected Behaviour:
•  |  Admin project delete action perform kar sake.
•  |  Delete se pehle confirmation mile.
•  |  Delete ke baad project public listing aur detail page se remove ho.
Acceptance Criteria:
•  |  Confirmation ke bina destructive action execute na ho.
•  |  Deleted project public access se remove ho.
•  |  Related links appropriate not-found state handle karein.
J4. Journal Management
FR-059: Journal Listing in Admin
Expected Behaviour:
•  |  Admin all Journal content manage kar sake.
•  |  Draft, Published aur Archived status identify kar sake.
•  |  Content title aur relevant category display ho.
Acceptance Criteria:
•  |  All saved Journal records display hon.
•  |  Status correct reflect ho.
•  |  Edit action correct content open kare.
FR-060: Rich Text Editor
Expected Behaviour:
•  |  Admin rich editor ke through structured content create aur edit kar sake.
•  |  Headings, paragraphs, lists, links, images aur code blocks support hon, as approved.
•  |  Content preview kar sake.
Acceptance Criteria:
•  |  Saved formatting public article par preserve rahe.
•  |  Invalid content save na ho.
•  |  Preview aur published content consistent hon.
FR-061: Create Journal Content
Expected Behaviour:
•  |  Admin new article, tutorial, personal post, notes ya book-related content create kar sake.
•  |  Required title, slug, category aur content fields validate hon.
•  |  Featured image optional ya content-type ke according required ho.
Acceptance Criteria:
•  |  Required fields validate hon.
•  |  Slug unique ho.
•  |  Successfully saved content Draft status mein available ho, jab tak publish action select na ho.
FR-062: Edit Journal Content
Expected Behaviour:
•  |  Admin existing Journal content edit kar sake.
•  |  Changes save kar sake.
•  |  Existing content ka status maintain rahe, jab tak admin status change na kare.
Acceptance Criteria:
•  |  Correct content update ho.
•  |  Saved content reload karne par changes preserve hon.
FR-063: Draft / Publish / Unpublish
Expected Behaviour:
•  |  Admin content Draft, Published aur Archived status mein manage kar sake.
•  |  Draft content public visitors ko visible na ho.
•  |  Published content public Journal par visible ho.
•  |  Unpublish karne par content public access se remove ho.
Acceptance Criteria:
•  |  Status transitions correct work karein.
•  |  Public listing status ke according update ho.
•  |  Draft aur archived content unauthorized public access se protected ho.
FR-064: Delete Journal Content
Expected Behaviour:
•  |  Admin selected content delete kar sake.
•  |  Confirmation ke baad delete action execute ho.
•  |  Deleted content public listing aur detail page par accessible na rahe.
Acceptance Criteria:
•  |  Correct content delete ho.
•  |  Delete ke baad listing update ho.
•  |  Related public URL appropriate not-found response de.
J5. Books and Notes Management
FR-065: Educational Resources
Expected Behaviour:
•  |  Admin educational notes, books aur learning resources manage kar sake.
•  |  Content ko appropriate categories aur types assign kar sake.
•  |  Visitors published resources read kar sakein.
Acceptance Criteria:
•  |  Resource type aur category correctly display hon.
•  |  Draft resources public access se protected hon.
•  |  Published resources correct detail page par open hon.
FR-066: Book Chapters and Downloads — Optional
Expected Behaviour:
•  |  Relevant books ke chapters ya downloadable resources attach kiye ja sakein, agar feature approve ho.
•  |  Visitor approved files access kar sake.
Acceptance Criteria:
•  |  Correct file/resource open ho.
•  |  Missing file par broken download link display na ho.
•  |  File access aur allowed formats validate hon.
J6. Comments Management
FR-067: Comment Moderation
Expected Behaviour:
•  |  Admin submitted comments review kar sake.
•  |  Approved, rejected ya deleted actions available hon.
•  |  Pending comments clearly identify hon.
Acceptance Criteria:
•  |  Approved comments approved rules ke according public display hon.
•  |  Rejected comments public display na hon.
•  |  Delete action confirmation ke saath work kare.
J7. Admin Account and Session
FR-068: Admin Account Controls
Expected Behaviour:
•  |  Admin logout kar sake.
•  |  Session expire hone par re-authentication required ho.
•  |  Unauthorized session reuse prevent ho.
Acceptance Criteria:
•  |  Logout ke baad protected access blocked ho.
•  |  Expired session par login required ho.
K. Security and Data Handling Requirements
K1. Input Validation
FR-069: Form and Content Validation
Expected Behaviour:
•  |  Contact, login, comment aur admin content forms validate hon.
•  |  Required fields aur allowed input formats enforce hon.
•  |  Unsafe input appropriately handle ho.
Acceptance Criteria:
•  |  Invalid inputs reject hon.
•  |  User ko clear validation message mile.
K2. Authorization
FR-070: Role-based Access
Expected Behaviour:
•  |  Public visitor sirf public content access kare.
•  |  Admin-only operations authorized admin ke liye available hon.
•  |  Admin APIs aur protected routes par permission verify ho.
Acceptance Criteria:
•  |  Unauthorized operations reject hon.
•  |  Public visitor admin content-management actions execute na kar sake.
K3. Data Persistence
FR-071: Saved Data Persistence
Expected Behaviour:
•  |  Successfully saved projects, Journal content aur approved comments reload ke baad available rahen.
•  |  Failed save par success message display na ho.
Acceptance Criteria:
•  |  Saved data refresh ke baad preserve rahe.
•  |  Failed operation par accurate error feedback mile.
L. SEO, Accessibility and Browser Requirements
L1. SEO
FR-072: Public Page Metadata
Expected Behaviour:
•  |  Public pages ke unique titles aur descriptions hon.
•  |  Project aur Journal pages ke shareable URLs hon.
•  |  Sitemap aur robots configuration available ho, as approved.
Acceptance Criteria:
•  |  Important public pages ka metadata correct ho.
•  |  Broken canonical ya internal URLs na hon.
L2. Accessibility
FR-073: Accessible Interaction
Expected Behaviour:
•  |  Keyboard navigation supported ho.
•  |  Images ke meaningful alt text hon.
•  |  Forms ke labels aur error messages clear hon.
•  |  Color contrast readable ho.
Acceptance Criteria:
•  |  Important controls keyboard se usable hon.
•  |  Form fields identifiable hon.
•  |  Text readable contrast maintain kare.
L3. Browser Compatibility
FR-074: Cross-browser Behaviour
Expected Behaviour:
•  |  Approved supported browsers par layout aur major functionality work kare.
Acceptance Criteria:
•  |  Navigation, forms, theme aur project/journal pages supported browsers mein test hon.
•  |  Critical layout breakage na ho.
1.9 Journal Requirements
Purpose
Journal ko technical learning, personal experiences, books, notes aur educational resources ke liye ek organized reading and publishing platform ke roop mein define karna.
1.9.1 Journal Content Types
JR-001: Technical Articles and Tutorials
•  |  HTML, CSS, JavaScript, Frontend, Backend aur Database topics.
•  |  Concepts ko simple Hinglish language mein explain karna.
•  |  Examples aur code snippets include karna, jahan relevant ho.
JR-002: Personal Posts
•  |  Personal experiences.
•  |  Development journey.
•  |  Learning experiences.
•  |  Professional growth aur reflections.
JR-003: Study Notes and Resources
•  |  Technology aur computer-related notes.
•  |  Students ke liye simple Hinglish explanations.
•  |  Topic-wise organized educational content.
JR-004: Books and Guides
•  |  Technology aur computer-related books.
•  |  Free educational reading material.
•  |  Book content aur chapters, agar approved content model support kare.
JR-005: Learning and Teaching
•  |  Computer basics.
•  |  Advanced computer concepts.
•  |  Web development learning.
•  |  Teaching experiences aur educational explanations.
JR-006: AI and Experiments
•  |  AI tools aur AI-powered development.
•  |  Prompt engineering.
•  |  Coding experiments aur learning outcomes.
1.9.2 Public Journal Experience
JR-007: Free Public Reading
•  |  Public visitors bina login ke published content read kar sakein.
•  |  Students aur learners ke liye approved educational content free access mein available ho.
JR-008: Content Discovery
•  |  Visitors categories aur search ke through relevant content find kar sakein.
•  |  Search results relevant title/content ke according display hon.
JR-009: Reading Experience
•  |  Articles readable layout mein display hon.
•  |  Headings, paragraphs, lists aur code examples properly format hon.
•  |  Long articles ke liye TOC available ho, if approved.
JR-010: Likes and Comments
•  |  Visitor approved rules ke according article like aur comment kar sake.
•  |  Admin comments moderate kar sake.
•  |  Limited comments ke baad Load More available ho.
JR-011: Related Content
•  |  Relevant articles aur resources suggest kiye ja sakein.
•  |  Related content links correct detail pages open karein.
1.9.3 Admin Journal Experience
JR-012: Rich Content Editor
•  |  Admin structured rich content create aur edit kar sake.
•  |  Text formatting, headings, links, images aur code blocks support hon.
JR-013: Content Status
•  |  Draft, Published aur Archived status available hon.
•  |  Only published content public visitors ko visible ho.
JR-014: Content Categories
•  |  Admin content ko approved categories assign kar sake.
•  |  Category assignment public filtering mein correctly reflect ho.
JR-015: Book and Notes Management
•  |  Admin books, notes aur educational resources add/edit/publish kar sake.
•  |  Content type ke according reading experience display ho.
1.9.4 Optional / Later Journal Features
•  |  JR-016: Newsletter subscription.
•  |  JR-017: Scheduled publishing.
•  |  JR-018: Downloadable books and resources.
•  |  JR-019: Advanced reading progress.
•  |  JR-020: Advanced content recommendations.
In features ko first release mein tabhi include karna jab priority aur scope approve ho.
1.10 Overall Functional Acceptance Criteria
Website ko functional level par successful tab maana jayega jab:
1.All approved public routes correct content ke saath accessible hon.
2.Desktop aur mobile navigation properly work kare.
3.Home, About, Work, Project Details, Journal aur Contact ke approved features functional hon.
4.All important buttons correct actions perform karein.
5.Forms validation, successful submission aur error feedback provide karein.
6.Google user login aur secure admin login expected behaviour ke according work karein.
7.Unauthorized visitors protected admin features access na kar sakein.
8.Admin projects aur Journal content create, edit, publish, unpublish aur delete kar sake.
9.Published Journal content public visitors ko accessible ho aur Draft/Archived content protected rahe.
10.Journal search, categories, likes aur comments approved rules ke according work karein.
11.Website 320px se 4K tak usable aur responsive ho.
12.Critical security, accessibility, browser compatibility aur performance checks pass hon.
13.Broken links, missing content aur critical UI errors na hon.
14.Saved data refresh aur subsequent visits ke baad correctly persist kare.
Additional Admin Panel Requirements
Analytics Management
1.Admin can access an Analytics section from the admin panel.
2.The analytics dashboard displays available website performance and visitor engagement reports.
3.Admin can review page-level analytics and available section-level engagement measurements.
4.  |  Reports may include page views, navigation, scroll depth, time on page and approved interaction events, depending on the selected analytics solution.
5.Admin can apply available date filters and view report summaries.
6.Analytics data must not expose passwords, authentication tokens or private user form contents.
7.Analytics access must be restricted to authorized administrators.
Issue Reports Management
1.Admin can access an Issue Reports section.
2.Admin can view submitted issue reports and their available details.
3.Each report should display its submission date, affected page, description and available attachment.
4.Admin can filter reports by status and date if supported by the approved design.
5.Admin can update report statuses using the approved workflow.
6.Proposed statuses: New, In Progress, Resolved and Rejected.
7.Admin may add internal notes if this feature is approved.
8.Admin actions must be restricted to authorized administrators.
9.Report data must be stored and retained according to the approved privacy and retention policy.
10.Admin must receive clear success or error feedback when managing reports.
Content Management
1.Admin can manage approved website content through the admin panel.
2.Admin can manage projects, journal posts, categories, books, notes and media.
3.Temporary placeholder content must be identifiable and replaceable.
4.Only approved final content should be published as genuine personal or professional information.
1.11 Admin Panel Requirements
•  |  Admin-only login (Email + Password).
•  |  Dashboard summary: sirf useful content aur activity information.
•  |  Projects create, edit aur delete/manage karna.
•  |  Journal create, edit, preview, publish aur unpublish karna.
•  |  Journal comments view, approve, hide ya delete karna.
•  |  Enquiries view aur manage karna (agar scope mein confirmed ho).
•  |  Delete jaise important actions se pehle confirmation.
•  |  Unauthorized users admin pages aur features access na kar sakein.
•  |  Admin logout functionality.
•  |  Admin profile aur account details view/update karna.
•  |  Admin dashboard se recent activities dekhna.
•  |  Projects ko featured/unfeatured mark karna.
•  |  Projects ki visibility control karna (show/hide).
•  |  Journal posts ko draft, published aur archived status mein manage karna.
•  |  Journal posts ke categories manage karna.
•  |  Journal posts ke liye SEO title, description aur URL slug manage karna.
•  |  Project aur Journal images upload/change/remove karna.
•  |  Contact enquiries ka status manage karna (New, Read, Replied).
•  |  Website ke important content ko update karna, agar CMS scope mein ho.
•  |  Admin actions ka basic activity log maintain karna.
•  |  Form submissions aur content updates ke baad success/error messages show karna.
•  |  Admin session expire hone par secure logout karna.
•  |  Admin ke liye password change/reset functionality (agar required ho).
•  |  Admin panel mobile aur desktop dono par usable hona.
•  |  Complete CMS system in admin panel
1.12 User Flows
Purpose: Website par aane wale har type ke user ko uske goal ke according correct page, section aur action tak pahunchana. Har navigation link, button aur interaction ka destination define karna.
Kitna likhna hai: 5 role-based user flows, common navigation, page-wise button destinations aur acceptance criteria.
1.12.1 Common Navigation (All Users)
Header / Navbar:
•  |  abu fazal Logo: Click → Home /.
•  |  Home: Click → /.
•  |  About: Click → /about.
•  |  Work: Click → /work.
•  |  Contact: Click → /contact.
•  |  Journal: Click → /journal.
•  |  Theme Toggle: Click → Current page par Light/Dark theme change.
•  |  User Icon: Click → Login /login.
•  |  Mobile Hamburger: Click → Navigation menu open/close. Menu link select karne par respective page open hoga aur menu close hoga.
Footer Navigation:
•  |  Home → /
•  |  About → /about
•  |  Work → /work
•  |  Journal → /journal
•  |  Contact → /contact
•  |  Gmail → Configured email destination.
•  |  WhatsApp → WhatsApp chat.
•  |  Instagram → Instagram profile.
•  |  Fiverr → Fiverr profile.
•  |  GitHub → GitHub profile.
•  |  LinkedIn → LinkedIn profile, if included in Figma.
•  |  Copyright text: abu fazal all rights reserved — non-clickable.
Common Rules:
•  |  Internal links correct website routes par navigate karenge.
•  |  External links respective platforms par open honge.
•  |  Logo hamesha Home page par le jayega.
•  |  Theme toggle route change nahi karega.
•  |  Active navbar item current page indicate karega.
•  |  Desktop par navbar links visible honge; mobile par hamburger menu use hoga.
•  |  Footer sabhi public pages par consistent rahega.
•  |  Browser Back/Forward navigation work karegi.
1.12.2 Student Flow
Main Goal: Free books, notes, educational content aur technical learning material access karna.
1.Student website open karega → Home /.
2.Home par introduction, Tech Educator background aur learning-related content dekhega.
3.Navbar se Journal click karega → /journal.
4.Books, Notes, Education ya technical category select karega.
5.Search ya category filter se required content find karega.
6.Article, Book ya Notes card click karega → Selected content ki detail/resource screen.
7.Article open hone par → /journal/:slug.
8.Content read karega aur available resources access karega.
9.Like ya Comment option use karega, if available.
10.Load More se additional comments/content dekhega.
11.Related Article select karega → Selected article detail page.
Student Button Behaviour:
•  |  Journal → /journal.
•  |  Category → Selected category ka content.
•  |  Search → Matching content.
•  |  Article Card → /journal/:slug.
•  |  Book Card → Selected book/resource destination.
•  |  Notes Card → Selected notes/resource destination.
•  |  Like → Like action.
•  |  Comment → Comment interaction.
•  |  Load More → Additional content/comments.
•  |  Related Article → Selected article detail page.
Public learning content access karne ke liye login compulsory nahi hoga, jab tak kisi specific feature ke liye required na ho.
1.12.3 Normal User / Visitor Flow
Main Goal: Abu Fazal ki profile, skills, background, projects aur contact information explore karna.
1.Visitor website open karega → Home /.
2.Home par professional introduction aur featured content dekhega.
3.About click karega → /about.
4.Background, skills, experience aur Tech Educator profile dekhega.
5.Work click karega → /work.
6.Sabr Studio, Jamia Academy aur Unite for Nation jaise projects explore karega.
7.Project Details click karega → /work/:slug.
8.GitHub click karega → Respective repository.
9.Live Website click karega → Respective live project.
10.Journal click karega → /journal.
11.Articles aur learning content explore karega.
12.Contact click karega → /contact.
13.Gmail, WhatsApp, Instagram ya Fiverr ke through contact karega.
Visitor Button Behaviour:
•  |  About → /about.
•  |  Work → /work.
•  |  Project Details → /work/:slug.
•  |  GitHub → Project repository.
•  |  Live Website → Project live URL.
•  |  Journal → /journal.
•  |  Contact → /contact.
•  |  Social Links → Respective external profiles.
•  |  Logo → /.
Public pages browse karne ke liye login required nahi hoga.
1.12.4 Recruiter Flow
Main Goal: Professional profile, technical skills, experience aur projects evaluate karke job/internship opportunity ke liye contact karna.
1.Recruiter website open karega → Home /.
2.  |  Hero section mein Full Stack Developer, MERN Stack, SaaS Builder aur AI-powered development introduction dekhega.
3.About click karega → /about.
4.Professional background, skills aur Tech Educator experience dekhega.
5.Work click karega → /work.
6.Available projects aur completed work explore karega.
7.Project Details click karega → /work/:slug.
8.GitHub click karega → Project repository.
9.Live Website click karega → Working project.
10.Journal click karega → /journal.
11.Technical articles aur learning journey explore karega.
12.Contact click karega → /contact.
13.Gmail ya available contact method ke through hiring/internship discussion karega.
Recruiter Button Behaviour:
•  |  About → /about.
•  |  Work → /work.
•  |  Project Details → /work/:slug.
•  |  GitHub → Respective repository.
•  |  Live Website → Respective deployed website.
•  |  Journal → /journal.
•  |  Contact → /contact.
•  |  Gmail → Configured email destination.
•  |  LinkedIn → LinkedIn profile, if included.
Project cards par GitHub, Live Website aur Project Details ke actions separate hone chahiye.
1.12.5 Freelance Client Flow
Main Goal: Services aur previous projects evaluate karke project enquiry submit karna.
1.Client website open karega → Home /.
2.Hero section aur available services dekhega.
3.About click karega → /about.
4.Skills, background aur working experience samjhega.
5.Work click karega → /work.
6.Previous projects explore karega.
7.Project Details click karega → /work/:slug.
8.GitHub aur Live Website ke through project evaluate karega.
9.Contact click karega → /contact.
10.Enquiry form mein required details aur project requirements enter karega.
11.Submit click karega → Form validation aur submission process hoga.
12.Successful submission par confirmation message show hoga.
13.Alternative contact ke liye Gmail, WhatsApp ya Fiverr select karega.
Enquiry Form Behaviour:
•  |  Name: Client ka naam.
•  |  Email: Contact email.
•  |  Project / Message: Project requirement.
•  |  Validation: Required aur invalid fields par error.
•  |  Submit: Valid enquiry submit karega.
•  |  Success: Confirmation message show hoga.
•  |  Error: Submission fail hone par error aur retry option show hoga.
Home page par enquiry form CTA 9 ke neeche aur Footer ke upar rahega. Contact page par bhi enquiry form available hoga.
1.12.6 Admin Flow
Main Goal: Website content, projects, journal, audience aur administrative activities manage karna.
1.User Icon click karega → /login.
2.Admin separate Admin ID/Username aur Password enter karega.
3.Admin Login submit karega.
4.Credentials verify honge.
5.Successful login par Admin Dashboard /admin open hoga.
6.Dashboard par useful summary aur activity information dekhega.
7.Required management section select karega.
8.Content create, edit, preview, publish, update ya delete/archive karega.
9.Changes verify karega.
10.Logout karega → Admin session end hoga.
Admin Panel Section Navigation:
Section  |  Action / Destination
Dashboard  |  Dashboard summary
Journal  |  Journal management
Posts  |  Existing posts list
Create Post  |  New post editor
Edit Post  |  Selected post editor
Preview  |  Content preview
Publish / Update  |  Content publish/update
Likes  |  Available likes information
Comments  |  Comment management
Comment Moderation  |  Comments approve/remove/manage
Categories  |  Category management
Books  |  Book content management
Notes  |  Notes content management
History  |  Activity/history records
Media Library  |  Uploaded media management
Users  |  User list and details
Active Users  |  Active/logged-in users information, if designed
Account  |  Admin account/settings
Admin Journal / Post Flow:
1.Dashboard → Journal.
2.Posts list open karega.
3.Create Post ya existing post select karega.
4.Editor mein content create/edit karega.
5.Category aur available media select karega.
6.Preview click karega.
7.Content verify karega.
8.Publish/Update click karega.
9.Updated status verify karega.
Admin Comments Flow:
1.Journal → Comments.
2.Comments list dekhega.
3.Comment select karega.
4.Related post aur comment details dekhega.
5.Available moderation action select karega.
6.Updated status verify karega.
Admin Categories Flow:
1.Journal → Categories.
2.Existing categories dekhega.
3.Create/Edit/Delete/Archive action use karega, if available.
4.Updated category list verify karega.
Admin Books & Notes Flow:
1.Content Management → Books/Notes.
2.Existing content list dekhega.
3.New content create ya existing content edit karega.
4.Available media/resource attach karega.
5.Preview karega.
6.Publish/Update karega.
7.Public page par content verify karega.
Admin Media Library Flow:
1.Media Library open karega.
2.Uploaded assets dekhega.
3.Required asset select/upload karega.
4.Preview ya available management action use karega.
5.Selected media ko relevant content mein use karega.
Admin Users Flow:
1.Audience/Users open karega.
2.User list dekhega.
3.Selected user ki details open karega.
4.Active Users information available hone par check karega.
5.Available management actions use karega.
Admin Account Flow:
1.Account section open karega.
2.Account information/settings dekhega.
3.Available changes update karega.
4.Save karega.
5.Logout karega.
Admin Security Rules:
•  |  Admin-only login.
•  |  Normal users ko Admin Dashboard access nahi hona chahiye.
•  |  Unauthorized users admin pages aur APIs access nahi kar sakenge.
•  |  Logout ke baad protected pages accessible nahi hone chahiye.
•  |  Destructive actions se pehle confirmation required hogi.
•  |  Successful aur failed actions ke liye clear status messages honge.
1.12.7 Page-wise Navigation & Button Destinations
Page  |  Button / Element  |  Destination / Result
Home  |  Logo  |  /
Home  |  About CTA  |  /about
Home  |  Work CTA  |  /work
Home  |  Journal CTA  |  /journal
Home  |  Contact CTA  |  /contact
Home  |  Enquiry Submit  |  Validation → Submission → Confirmation
About  |  Work CTA  |  /work
About  |  Contact CTA  |  /contact
Work  |  Project Details  |  /work/:slug
Work  |  GitHub  |  Project repository
Work  |  Live Website  |  Project live URL
Project Details  |  Back to Work  |  /work
Project Details  |  GitHub  |  Project repository
Project Details  |  Live Website  |  Project live URL
Project Details  |  Contact CTA  |  /contact
Journal  |  Category  |  Selected category filter
Journal  |  Search  |  Matching content
Journal  |  Article Card  |  /journal/:slug
Journal  |  Book Card  |  Selected book/resource
Journal  |  Notes Card  |  Selected notes/resource
Journal Article Details  |  Back to Journal  |  /journal
Journal Article Details  |  Like  |  Like action
Journal Article Details  |  Comment  |  Comment interaction
Journal Article Details  |  Load More  |  Additional comments
Journal Article Details  |  Related Article  |  Selected article detail
Contact  |  Submit  |  Validate and submit enquiry
Contact  |  Gmail  |  Email destination
Contact  |  WhatsApp  |  WhatsApp chat
Contact  |  Instagram  |  Instagram profile
Contact  |  Fiverr  |  Fiverr profile
Login  |  Google Login  |  Google authentication
Login  |  Admin Email/Password  |  Admin authentication
Login  |  Successful Admin Login  |  /admin
Login  |  Back to Home  |  /
Admin  |  Dashboard  |  /admin
Admin  |  Journal  |  Journal management
Admin  |  Comments  |  Comment management
Admin  |  Categories  |  Category management
Admin  |  Media Library  |  Media management
Admin  |  Users  |  User management
Admin  |  Account  |  Account settings
Admin  |  Logout  |  End admin session
Note: Exact CTA labels, button placement aur page-specific controls approved Figma screens ke according honge. Project Details aur Journal Article Details ke routes respective slug ke through open honge.
1.12.8 Responsive Navigation Rules
•  |  Desktop par full navbar visible rahega.
•  |  Mobile par hamburger menu navigation provide karega.
•  |  Mobile hamburger rightmost position par rahega.
•  |  Menu link select karne ke baad menu close hoga.
•  |  Theme toggle desktop/mobile par same behaviour follow karega.
•  |  Footer desktop aur mobile dono par consistent content show karega.
•  |  Tablet layout responsive implementation se handle hoga.
•  |  Website 320px se 4K screens tak responsive honi chahiye.
•  |  Public pages aur Admin Panel approved theme behaviour follow karenge.
1.12.9 Content Source and Placeholder Flow
1.  |  Project owner prepares and provides the content.md file containing available website information, page content, links, images and project details.
2.Development team reviews the file and maps its content to the relevant website pages and sections.
3.  |  If any content is missing, temporary placeholder content may be created for the first draft without separate approval.
4.  |  All placeholders must be clearly marked and must not contain fictional personal achievements, qualifications, testimonials or other claims presented as real.
5.Owner reviews the first draft and provides final content or replacement assets.
6.The approved content replaces temporary placeholders before production release.
1.12.10 Guest Reading and Authenticated Interaction Flow
1.Visitor opens the website without logging in.
2.Visitor can browse public portfolio pages, projects and published journal articles.
3.Visitor opens a journal article and reads its complete published content.
4.If the visitor selects Like or Comment, the website asks the visitor to log in.
5.Visitor completes Google authentication.
6.After successful authentication, the visitor returns to the relevant article.
7.The authenticated user can like the article and submit a comment.
8.The system validates and stores the interaction.
9.The updated interaction is displayed according to the approved moderation and visibility rules.
1.12.11 Books and Notes Access Flow
1.Visitor opens the Books or Notes section.
2.Visitor browses available resources without logging in.
3.Visitor opens a resource and views its permitted online preview.
4.Visitor selects Download.
5. Free Books/Notes ko bina login read aur download kiya ja sakta hai. Paid Books/Notes mein sirf details aur Table of Contents visible hoga; read/download option nahi hoga.
6.Free resources directly download honge; paid resources ke liye download disabled rahega.
7.Visitor free resource download kar sakta hai. Paid resource download nahi kar sakta.
8.  |  If authentication or authorization fails, the download is not provided and an appropriate message is displayed.
1.12.12 Website Analytics and Issue Reporting Flow
Analytics Flow
1.Visitor opens the website.
2.  |  The analytics system records only the approved events and measurements, subject to the applicable privacy and consent rules.
3.  |  Relevant measurements may include page views, section engagement, scroll depth, navigation and approved interaction events.
4.Analytics data is processed by the selected analytics solution.
5.Authorized administrators open the analytics reporting area.
6.Administrators review available reports, date ranges and page-level engagement information.
7.  |  Sensitive information such as passwords, authentication tokens and private form contents must not be captured in analytics.
Issue Reporting Flow
1.Visitor or authenticated user notices a website problem.
2.User opens the Report a Problem option.
3.User enters the available report details, such as issue title, description and affected page.
4.User may attach a screenshot if attachments are enabled and meet the upload rules.
5.User submits the report.
6.The backend validates the submission and stores it securely.
7.The website displays a submission acknowledgement.
8.Authorized admin opens the Issue Reports section in the admin panel.
9.Admin reviews the submitted report and updates its status.
10.Admin may add internal notes and take the appropriate action if those capabilities are approved.
11.The report remains available according to the approved retention policy.
7.  |  Proposed Issue Report Statuses: New, In Progress, Resolved and Rejected. Final status names, notifications, user updates and admin workflow require owner confirmation.
1.12.13 User Flow Acceptance Criteria
•  |  Student Journal se books, notes aur articles access kar sake.
•  |  Normal visitor sabhi public pages browse kar sake.
•  |  Recruiter About, Work, Projects, GitHub, Live Website aur Contact access kar sake.
•  |  Client project enquiry submit kar sake aur confirmation receive kare.
•  |  Admin secure login ke baad Dashboard access kar sake.
•  |  Admin designed sections ke through content manage kar sake.
•  |  Navbar aur Footer ke sabhi links correct destinations open karein.
•  |  Logo Home page par le jaye.
•  |  Theme Toggle current route par hi theme change kare.
•  |  Mobile hamburger navigation correctly work kare.
•  |  Project GitHub, Live Website aur Details buttons separate destinations open karein.
•  |  Journal search aur category filters correctly work karein.
•  |  Like, Comment aur Load More expected behaviour follow karein.
•  |  Contact form validation aur submission correctly work kare.
•  |  Google User Login aur Admin Email/Password Login separate work karein.
•  |  Unauthorized users Admin Panel access na kar sakein.
•  |  Browser Back/Forward navigation correctly work kare.
•  |  Koi button dead, broken ya incorrect destination par na jaye.
1.13 Content Requirements
Abu Fazal — Portfolio Content Fact Sheet
1. Personal Identity
Display Name: abu fazal
Full Name: Abu Fazal
Professional Headline: Full Stack Developer | Freelance Builder | Tech Educator
Location: Delhi, India
Portfolio: https://abufazal.com/
GitHub: https://github.com/Abu-Fazal
LinkedIn: https://www.linkedin.com/in/abu-fazal-1950703a6/
Instagram: @fazal_shaikh.9
Fiverr: https://www.fiverr.com/abufazal_460
WhatsApp: Public WhatsApp contact link is listed on GitHub profile.
Email: abufazal460@gmail.com
2. Professional Bio
Short Bio:
I'm Abu Fazal, a Full Stack Developer, Freelance Builder, and Tech Educator. I build web applications, work on freelance projects, and explore AI-assisted development to turn ideas into practical digital experiences. I also teach computer fundamentals and web development offline.
Professional Introduction:
I focus on full-stack web development, MERN Stack applications, responsive frontend experiences, backend APIs, database integration, and AI-assisted development. Alongside development, I teach web development and computer concepts at Jamia Academy.
Professional Identity:
•  |  Full Stack Developer
•  |  MERN Stack Developer
•  |  Freelance Web Developer / Builder
•  |  Tech Educator
•  |  SaaS Builder
•  |  AI-Assisted Developer
•  |  Vibe Coding Practitioner
Note: These are profile descriptions and self-described professional roles, not independently verified employment titles.
3. Skills & Technologies
Core Web Technologies:
•  |  HTML
•  |  CSS
•  |  JavaScript
Frontend:
•  |  React
•  |  Responsive UI Development
•  |  Tailwind CSS
•  |  Framer Motion
Backend:
•  |  Node.js
•  |  Express.js
•  |  REST APIs
Database:
•  |  MongoDB
•  |  Mongoose
Development Tools:
•  |  Git
•  |  GitHub
•  |  VS Code
•  |  Postman
•  |  Figma
Deployment Platforms:
•  |  Vercel
•  |  Netlify
•  |  Hostinger
AI-Assisted Development:
•  |  Prompt Engineering
•  |  AI-Assisted Coding
•  |  Vibe Coding
•  |  AI Tools for Development
Learning Focus Mentioned in Profile:
•  |  Data Structures & Algorithms (DSA)
•  |  System Design
•  |  Full-Stack Development
•  |  Prompt Engineering & AI Tools
•  |  Communication & Teaching Skills
Note: Skill proficiency levels and production experience for each technology need project-level verification before publishing.
4. Teaching & Education
Role: Tech Educator / Web Development Instructor
Institute: Jamia Academy
Teaching Areas:
•  |  Basic Computer Concepts
•  |  Advanced Computer Concepts
•  |  Web Development
•  |  HTML
•  |  CSS
•  |  JavaScript
•  |  Practical Website Development
Teaching Description:
I teach computer fundamentals and web development, helping learners understand programming concepts and build practical web projects.
To Confirm:
•  |  Official designation
•  |  Teaching start date
•  |  Exact subjects and course list
•  |  Student count
•  |  Certificates or teaching achievements
5. Projects
Project 1 — Sabr Studio
Project Name: Sabr Studio
Live Website: https://sabrstudio.in/
GitHub: https://github.com/Abu-Fazal/Sabr-Studio
Project Type: Freelance Project
Category: Interior Design / Architecture / Retail Platform
Description:
Sabr Studio is an interior design and architecture platform featuring project showcases, retail products, service information, customer enquiries, and shopping-related functionality.
Features described in project README:
•  |  Project showcase
•  |  Project detail pages
•  |  Retail products and categories
•  |  Product detail pages
•  |  Shopping cart and checkout
•  |  Customer accounts
•  |  Admin dashboard
•  |  Enquiry management
•  |  Media management
•  |  Responsive interface
Technologies listed in project README:
•  |  React
•  |  Vite
•  |  Tailwind CSS
•  |  Node.js
•  |  Express.js
•  |  MongoDB
•  |  Mongoose
•  |  Framer Motion
•  |  Cloudinary
•  |  Razorpay
Note: Confirm the current production stack and remove outdated features before publishing.
Project 2 — Jamia Academy
Project Name: Jamia Academy
Live Website: https://jamiaacademy.in/
GitHub: https://github.com/Abu-Fazal/Jamia-Academy
Project Type: Freelance Project
Category: Educational Website
Description:
Jamia Academy is a website project for a computer and skills training institute. It presents institute information, courses, learning facilities, and contact details.
Features described in project README:
•  |  Homepage
•  |  About page
•  |  Course catalogue
•  |  Course details
•  |  WhatsApp enquiry
•  |  Gallery
•  |  Contact page
•  |  Responsive interface
•  |  SEO foundations
Technologies listed in project README:
•  |  React
•  |  Vite
•  |  React Router
•  |  Tailwind CSS
•  |  Framer Motion / Motion
•  |  GSAP
•  |  Git
•  |  Vercel
Note: Confirm the current live features and actual technology versions.
Project 3 — Unite for Nation
Project Name: Unite for Nation
Category: Human Rights / Organization Website
Description available in LinkedIn project listing:
A web presence for a human rights organization, including informational pages, a fieldwork gallery, contact options, and donation functionality.
Live Website: https://unitefornation.com/
GitHub Repository: https://github.com/Abu-Fazal/Unite-for-Nation
Technology Stack: react, vite, framer motion, lenis, javascript
My Role and Contributions: author
6. About & Development Journey
Journey Information Available:
•  |  Development journey began with HTML and CSS.
•  |  Gradually developed an interest in frontend and full-stack development.
•  |  Interested in understanding how applications, APIs, databases, and data flows work.
•  |  Uses AI-assisted development as part of the development workflow.
•  |  Focuses on planning, UI/UX, implementation, testing, and deployment.
Working Philosophy:
Understand deeply. Plan thoughtfully. Build intentionally. Test carefully. Deploy responsibly.
7. Services
Services described in your public Portfolio README:
•  |  Full Stack Web Development
•  |  MERN Stack Development
•  |  Frontend Development
•  |  Responsive Website Development
•  |  Backend API Development
•  |  Database Integration
•  |  UI Implementation
•  |  AI-Assisted Development
•  |  Technical Instruction
To Confirm: Which services you currently offer to paying clients and which you want to display publicly.
8. Journal Content
Journal topics supported by your previously shared portfolio requirements:
•  |  Personal development journey
•  |  Web development learning
•  |  HTML, CSS, and JavaScript
•  |  Frontend development
•  |  Backend development
•  |  Database concepts
•  |  MERN Stack
•  |  AI-assisted development
•  |  Prompt Engineering
•  |  Teaching experiences
•  |  Books and learning resources
•  |  Study notes and tutorials
Actual Article Titles: add todo
Book Names and Authors: add todo
Notes and Resource Links: add todo
9. Current Work & Learning
Current Work mentioned in your profile:
•  |  Sabr Studio
•  |  Jamia Academy
•  |  Freelance development
•  |  Offline teaching
Learning Focus:
•  |  DSA
•  |  System Design
•  |  Full-Stack Development
•  |  Prompt Engineering
•  |  AI Tools
•  |  Communication and Teaching Skills
Current Task / Next Milestone: build fazalDataConverter
10. Achievements, Testimonials & Certifications
Verified achievement details: No specific certificate, award, client testimonial, or measurable achievement has been established from the information available here.
Do not publish without proof:
•  |  Number of clients
•  |  Number of students
•  |  Years of experience
•  |  Project success percentages
•  |  Revenue or performance metrics
•  |  Client testimonials
•  |  Certifications and awards
11. Visual & Design Content Requirements
Portfolio Design Direction:
•  |  Black and white monochrome design
•  |  White theme as default
•  |  Light/Dark theme toggle
•  |  Clean whitespace and minimal visual style
•  |  Advanced interactions and animations
•  |  Responsive from 320px to 4K
•  |  Desktop and mobile content consistency
Navigation:
•  |  Home
•  |  About
•  |  Work
•  |  Contact
•  |  Journal
Footer Text:
abu fazal all rights reserved
Project Card Actions:
•  |  GitHub
•  |  Live Website
•  |  Project Details
Journal Content:
•  |  Articles
•  |  Categories
•  |  Books
•  |  Notes
•  |  Likes
•  |  Comments
Admin Panel:
•  |  Dashboard
•  |  Journal Management
•  |  Posts
•  |  Categories
•  |  Books
•  |  Notes
•  |  History
•  |  Media Library
•  |  Users
•  |  Account
Note: These are previously shared design and feature requirements, not a fresh visual audit of every Figma frame.
12. Information Still Required
•  |  Official education details and dates
•  |  Exact professional experience dates
•  |  Official teaching designation and dates
•  |  Verified skill proficiency
•  |  GitHub repository links for each project
•  |  Exact project contribution and role
•  |  Project screenshots and their ownership/permission
•  |  Actual journal article titles
•  |  Book names, authors, and resource links
•  |  Certificates and awards
•  |  Genuine testimonials
•  |  Verified achievements and measurable results
•  |  Current availability and services
Additional Content Requirements
Primary Content Source
•  |  content.md will be the primary source for collecting and organizing website content.
•  |  It should include the owner's biography, skills, experience, services, projects, social links, contact details, journal information and media references.
•  |  Content must be mapped to the relevant website pages and sections.
•  |  Missing content may use clearly labelled temporary placeholders during the first development draft.
Placeholder Rules
•  |  Temporary text, images, icons and sample links are allowed when information is missing.
•  |  Placeholder content must be easy to identify and replace.
•  |  Fictional personal facts, qualifications, achievements, testimonials, client reviews and numerical claims must not be presented as real.
•  |  Temporary links must not be presented as verified working links.
•  |  Final content and assets must be approved by the owner before production release.
Content Verification
•  |  Profile information must be checked against the owner's approved information.
•  |  Project descriptions and links must be checked against actual project sources.
•  |  Social and contact links must be verified before publication.
•  |  Images and other media must have appropriate usage rights.
•  |  Missing or unverified information must be labelled To Confirm rather than treated as a fact.
1.14 Non-Functional Requirements
Must-Have Requirements
•  |  Content Types: Technical articles, tutorials, personal experiences, learning journey, teaching experiences, books, notes, study resources aur AI experiments.
•  |  Public Access: Visitors bina login kiye journal articles, books aur publicly available notes read kar sakein.
•  |  Article Details: Har article mein title, description, category, publish date, author, content aur relevant images display hon.
•  |  Admin Editor: Admin rich text editor se new content create, edit, preview, publish aur unpublish kar sake.
•  |  Content Status: Har post ke liye Draft, Published aur Archived status available ho.
•  |  Categories & Search: Visitors category ke through content filter aur search ke through relevant articles find kar sakein.
•  |  Likes & Comments: Logged-in users articles ko like aur comment kar sakein. Comments par admin moderation available ho.
•  |  Books & Notes Resources: Free resources ka complete reading view aur free download available hoga. Paid resources ke liye sirf book/note details aur Table of Contents show hoga; paid content read/download nahi hoga. Is PRD mein payment/checkout feature included nahi hai.
•  |  Journal Article Details Page: Har article ka dedicated details page ho, jahan complete content aur available interactions display hon.
Later / Optional Requirements
•  |  Newsletter Subscription: Visitors email ke through journal updates subscribe kar sakein.
•  |  Scheduled Publishing: Admin future date aur time ke liye articles schedule kar sake; implementation priority baad mein decide hogi.
•  |  Load More: Comments aur articles ki long lists ko Load More functionality ke through display kiya ja sake.
Content Management Rules:
•  |  Sirf Published content public visitors ko visible ho.
•  |  Draft aur Archived content public journal listing mein display na ho.
•  |  Admin ko content management aur comment moderation ka access ho.
•  |  Unauthorized users admin functionality access na kar sakein.
Acceptance Criteria:
•  |  Visitors bina login journal content read kar sakein.
•  |  Search aur category filtering correctly work kare.
•  |  Admin content create, edit, preview, publish aur archive kar sake.
•  |  Article details page par correct content display ho.
•  |  Likes, comments aur moderation properly work karein.
1.15 Priority & Release Scope
Additional Release Scope Decisions
Must Have — First Release
•  |  Complete monorepo containing frontend, backend and admin panel.
•  |  Vercel deployment with the custom Hostinger-managed domain abufazal.com.
•  |  MongoDB Atlas Free tier as the initial database.
•  |  Centralized environment configuration.
•  |  Google login for regular users.
•  |  Public reading of portfolio and published journal content.
•  |  Login-required journal likes and comments.
•  |  Free Books/Notes: public reading and free download. Paid Books/Notes: details and Table of Contents only; no reading or download access.
•  |  Website analytics and admin-accessible analytics reports.
•  |  Website issue reporting and admin report management.
•  |  Primary content mapping from content.md.
•  |  Clearly identifiable temporary placeholders for missing content.
Future Scope / Pending Approval
•  |  Paid database cluster or other paid service upgrades.
•  |  Newsletter subscription and scheduled journal publishing.
•  |  Advanced analytics capabilities such as session recordings and heatmaps.
•  |  Additional issue-report workflow capabilities not yet approved.
Pending Before Production Release
•  |  Privacy policy and consent requirements.
•  |  User data retention and deletion rules.
•  |  Database backup and recovery policy.
•  |  Final issue-report access rules, statuses and notifications.
•  |  Analytics provider and final tracking scope.
No pending security, privacy or data-handling decision should be silently treated as approved.
Purpose: Portfolio website ke first release mein PRD, TRD aur approved project documents mein defined sabhi features complete, integrated, tested aur properly working hone chahiye.
Priority Method: MoSCoW — Must Have, Should Have, Could Have, Won't Have Now.
1. Must Have — Complete First Release
•  |  PRD, TRD, approved Figma design aur other finalized project documents mein defined sabhi features aur functionalities.
•  |  Home, About, Work, Project Details, Journal, Journal Article Details, Contact, Login aur Admin Panel ke complete pages.
•  |  Sabhi buttons, links, navigation, forms, filters, interactions aur user flows properly functional hone chahiye.
•  |  Complete Journal system: articles, books, notes, categories, search, likes, comments aur admin moderation.
•  |  Complete Admin Panel: Dashboard, content management, media library, users, account aur approved administrative features.
•  |  Secure user authentication aur admin authentication with proper access control.
•  |  Complete responsive design for mobile, tablet, desktop aur 4K screens.
•  |  Light/Dark theme, animations aur interactions approved design ke according properly working hone chahiye.
•  |  Backend APIs, database, frontend aur third-party integrations properly connected aur functional hone chahiye.
•  |  Security, validation, error handling, performance, SEO aur browser compatibility requirements complete honi chahiye.
2. Should Have — Quality & Reliability
•  |  All features ka functional, integration, responsive aur security testing.
•  |  Loading, empty, success, error aur confirmation states.
•  |  Data validation, access control aur proper error handling.
•  |  Deployment, production configuration aur database verification.
•  |  Complete documentation aur project handover.
3. Could Have — Future Improvements
•  |  Approved project scope se bahar ke naye features.
•  |  Additional integrations aur advanced enhancements.
•  |  Future design improvements aur additional functionality.
4. Won't Have Now — Excluded Scope
•  |  Sirf wahi features jo approved PRD, TRD aur project scope mein included nahi hain.
•  |  Koi bhi additional feature bina approval ke develop nahi kiya jayega.
Release Completion Criteria:
•  |  PRD, TRD, Figma design aur finalized documents ki sabhi approved requirements implemented hon.
•  |  Koi incomplete, dummy, placeholder ya non-functional feature release mein nahi hona chahiye.
•  |  Frontend, backend, database aur integrations properly connected hon.
•  |  Har user role ke defined flows successfully work karein.
•  |  All critical bugs resolve hon aur complete testing pass ho.
•  |  Production deployment successfully verified hone ke baad hi first release complete maana jayega.
1.16 Acceptance Criteria — Complete Production Website Testing Checklist
Additional Acceptance Criteria
Content and Placeholders
•  |  Website content is mapped from the owner-provided content.md file.
•  |  Missing content is represented by clearly identifiable temporary placeholders.
•  |  Placeholder content can be replaced without unnecessary changes to unrelated pages.
•  |  No fictional personal facts, achievements or testimonials are presented as genuine.
•  |  Final links, images and contact information are verified before production release.
Authentication and Permissions
•  |  Guests can read public journal articles without login.
•  |  Guests cannot like or comment without authentication.
•  |  Selecting Like or Comment as a guest leads to Google login.
•  |  After successful login, the user can return to the relevant article and perform the permitted action.
•  |  Guests can preview books and notes.
•  |  Free Books/Notes ko guests download kar sakte hain; paid Books/Notes download nahi kar sakte.
•  |  Free resources ko login ke bina download kiya ja sakta hai; paid resources downloadable nahi honge.
•  |  Unauthorized users cannot access admin features.
Analytics
•  |  Approved page views and interaction events are recorded.
•  |  Available page-level and section-level engagement measurements are accessible.
•  |  Authorized administrators can access analytics reports.
•  |  Available date filters and reporting features work correctly.
•  |  Sensitive information is not exposed through analytics.
•  |  Analytics collection follows the published Privacy Policy and applicable consent requirements. Passwords, tokens, private form fields and sensitive personal data must never be captured in analytics.
Issue Reporting
•  |  The approved users can access the Report a Problem feature.
•  |  Valid issue reports are accepted and stored.
•  |  Invalid submissions are rejected with appropriate feedback.
•  |  Successful submission displays an acknowledgement.
•  |  Authorized administrators can view submitted reports.
•  |  Approved report statuses can be updated.
•  |  Unauthorized users cannot access administrative report management.
•  |  Attachments, if enabled, follow the approved upload restrictions.
Deployment and Configuration
•  |  Frontend, backend and admin panel source code exists in the approved monorepo.
•  |  The application deploys successfully through the approved Vercel architecture.
•  |  abufazal.com resolves to the intended production website through the Hostinger DNS configuration.
•  |  HTTPS works correctly.
•  |  MongoDB Atlas Free connection works within the selected tier's limits.
•  |  Environment variables are configured separately for the required environments.
•  |  No private credentials or secrets are exposed in source code or frontend output.
Production Approval
•  |  Privacy and consent requirements are approved.
•  |  Data retention and deletion rules are approved.
•  |  Backup and recovery procedures are approved and tested.
•  |  Final issue-report workflow is approved.
•  |  Final analytics provider and tracking scope are approved.
•  |  Temporary placeholders are replaced or explicitly approved.
•  |  No unresolved critical or high-severity issues remain at release.
1. Global Website & Navigation Testing
•  |  Har page correctly load ho; broken page, blank screen ya 404 error na aaye.
•  |  Navbar ke sabhi links correct destination par navigate karein.
•  |  Footer ke sabhi links aur social/contact links correctly work karein.
•  |  Browser Back, Forward aur Refresh correctly work karein.
•  |  Direct URL open karne par correct page load ho.
•  |  Unknown routes par proper 404 page display ho.
•  |  Internal links, external links aur route parameters correctly work karein.
•  |  Har button ka actual function ho; koi dead/inert button na ho.
•  |  Loading, success, empty aur error states properly display hon.
•  |  Page navigation ke waqt unnecessary flickering, layout shift ya broken content na ho.
2. Home Page Testing
•  |  Hero section, name, bio, headline aur profile information correctly display ho.
•  |  Profile image aur other images correctly load hon.
•  |  All CTA buttons correct sections/pages par navigate karein.
•  |  Featured projects correct data ke saath display hon.
•  |  Currently Doing, Completed aur Future Work sections correct information show karein.
•  |  Services aur skills sections correctly display hon.
•  |  Home enquiry form correctly submit ho.
•  |  Enquiry form invalid, empty aur valid inputs test kare.
•  |  Form submission ke baad success/error feedback display ho.
•  |  Home page ka enquiry form CTA 9 ke neeche aur footer se pehle ho.
3. About Page Testing
•  |  Name, bio, professional role aur introduction accurate hon.
•  |  Skills aur technology information correctly display ho.
•  |  Teaching experience aur Jamia Academy information correct ho.
•  |  Professional journey aur learning focus correctly display ho.
•  |  Services aur other profile links correctly work karein.
•  |  Missing ya unverified information fake content ke roop mein display na ho.
4. Work / Projects Page Testing
•  |  All published projects database se correctly load hon.
•  |  Project title, description, category, image aur technology information correct ho.
•  |  Project filters correct matching projects display karein.
•  |  Empty filter results ke liye proper empty state ho.
•  |  GitHub button correct repository open kare.
•  |  Live Website button correct production URL open kare.
•  |  Project Details button correct project slug par navigate kare.
•  |  Featured aur non-featured projects ka display correct ho.
•  |  Unpublished/deleted projects public listing mein display na hon.
•  |  Pagination ya Load More, if implemented, correctly work kare.
5. Project Details Page Testing
•  |  Correct slug ke according correct project load ho.
•  |  Project title, overview, description aur details correct hon.
•  |  Project images aur detail sections correct order mein display hon.
•  |  Image gallery aur image viewing interactions work karein.
•  |  GitHub aur Live Website links correct hon.
•  |  Invalid slug par proper 404 state ho.
•  |  Missing images aur optional fields se page break na ho.
•  |  Related projects, if designed, correct projects show karein.
6. Journal Listing Page Testing
•  |  Published articles database se correctly load hon.
•  |  Article title, excerpt, category, date aur image correct hon.
•  |  Search exact aur relevant matching content return kare.
•  |  Category filters correct articles display karein.
•  |  Search aur category filters together correctly work karein.
•  |  Empty search results ke liye proper message ho.
•  |  Draft aur Archived posts public listing mein visible na hon.
•  |  Pagination ya Load More correctly work kare.
•  |  Article cards correct article details page open karein.
7. Journal Article Details Testing
•  |  Correct article slug se correct article load ho.
•  |  Title, author, publish date, category aur complete content correct ho.
•  |  Rich text formatting, headings, lists, links aur images correctly display hon.
•  |  Article images responsive aur optimized hon.
•  |  Related articles correct hon, if implemented.
•  |  Invalid, deleted ya unpublished article par proper not-found state ho.
•  |  Refresh aur direct URL access correctly work kare.
•  |  Article metadata aur social sharing information correct ho.
8. Books & Notes Testing
•  |  Books aur notes ka correct content display ho.
•  |  Book title, author, description aur cover image correct hon.
•  |  Chapters aur downloadable resources, where available, correctly open hon.
•  |  Download links valid hon aur unauthorized files expose na karein.
•  |  Missing resources ke liye proper message display ho.
•  |  Admin updates ke baad public content correctly update ho.
9. Likes & Comments Testing
•  |  Like action correctly save aur update ho.
•  |  Repeated clicks se duplicate likes create na hon.
•  |  Like count database aur UI mein consistent ho.
•  |  Comment form empty aur invalid input reject kare.
•  |  Comment length aur allowed content validate ho.
•  |  Spam, malicious scripts aur abusive input handle ho.
•  |  Comment submission ke baad correct feedback display ho.
•  |  Comment moderation ke baad approved/rejected status correctly reflect ho.
•  |  Unauthorized users restricted actions perform na kar sakein.
•  |  Comments pagination/Load More correctly work kare.
10. Contact & Enquiry Testing
•  |  Gmail, WhatsApp, Instagram, LinkedIn, Fiverr aur other contact links real aur verified hon.
•  |  Dummy, placeholder aur invalid contact details publish na hon.
•  |  Name, email, subject aur message fields validate hon.
•  |  Required fields empty hone par submission reject ho.
•  |  Email format proper validation/regex se verify ho.
•  |  Phone number country format ke according validate ho, where collected.
•  |  Message length aur input limits enforce hon.
•  |  XSS, HTML injection aur spam input reject/sanitize ho.
•  |  Valid enquiry backend API ke through database mein save ho.
•  |  Duplicate submissions aur automated spam control hon.
•  |  Successful submission par confirmation display ho.
•  |  Server failure par clear error message ho; false success na show ho.
11. Login & Authentication Testing
•  |  Normal user Google authentication correctly work kare.
•  |  Invalid, expired ya tampered authentication tokens reject hon.
•  |  Admin email-password login correctly work kare.
•  |  Incorrect credentials par safe error message ho.
•  |  Password database mein plaintext format mein store na ho.
•  |  Password hashing aur secure session/cookie configuration ho.
•  |  Logout ke baad protected session invalidate ho.
•  |  Expired session par user ko appropriate login flow mile.
•  |  Login attempts par rate limiting aur brute-force protection ho.
•  |  Admin aur normal user ke permissions separate hon.
•  |  Authentication bypass aur privilege escalation attempts reject hon.
12. Admin Dashboard Testing
•  |  Dashboard summary database ke actual data se match kare.
•  |  Projects, posts, users aur enquiries counts accurate hon.
•  |  Recent activities correct information show karein.
•  |  Dashboard data refresh hone par updated values display hon.
•  |  Empty database par dashboard properly work kare.
•  |  Unauthorized user dashboard access na kar sake.
13. Admin Project Management Testing
•  |  Project Create operation correctly work kare.
•  |  Project Read/List operation correct records show kare.
•  |  Project Update operation database mein changes save kare.
•  |  Project Delete operation confirmation ke baad correctly work kare.
•  |  Featured/Unfeatured status correctly update ho.
•  |  Published/Unpublished visibility correctly work kare.
•  |  Slug generation aur duplicate slug validation ho.
•  |  Project image aur detail blocks correctly save hon.
•  |  Changes public website par correctly reflect hon.
•  |  Database failure par incorrect success message display na ho.
14. Admin Journal & Content Management Testing
•  |  Admin new post create kar sake.
•  |  Rich editor formatting correctly save aur render ho.
•  |  Post title, slug, category aur content validate hon.
•  |  Draft, Published aur Archived statuses correctly work karein.
•  |  Admin existing post edit aur delete kar sake.
•  |  Preview actual published layout ke equivalent ho.
•  |  Publish karne par post public Journal mein appear ho.
•  |  Update karne par latest content correctly display ho.
•  |  Unpublish/archive karne par public visibility remove ho.
•  |  SEO title, meta description aur slug correctly save hon.
•  |  Duplicate slug aur missing required content reject ho.
•  |  Admin changes ke baad stale cache serve na ho.
15. Admin Categories, Books & Notes Testing
•  |  Category Create, Read, Update aur Delete work kare.
•  |  Duplicate category aur invalid data reject ho.
•  |  Existing posts ke saath category relationships correctly update hon.
•  |  Books Create, Read, Update aur Delete work kare.
•  |  Notes Create, Read, Update aur Delete work kare.
•  |  Chapters aur resource links correctly save hon.
•  |  Delete operation ke time dependent content safely handle ho.
•  |  Admin changes public UI par correctly reflect hon.
16. Media Library Testing
•  |  Admin authorized image/file upload kar sake.
•  |  Multer upload handling correctly work kare.
•  |  Cloudinary par files correct folder aur configuration ke saath upload hon.
•  |  File type, MIME type aur actual file content validate hon.
•  |  File size limits enforce hon.
•  |  Malicious files aur unsupported formats reject hon.
•  |  Upload failure par orphaned/incorrect records create na hon.
•  |  Media preview, selection aur deletion correctly work karein.
•  |  Deleted media ke references safely handle hon.
•  |  Cloudinary image transformations aur optimized delivery work karein.
17. Admin Users, Comments, History & Account Testing
•  |  User list actual database records show kare.
•  |  Active user information defined activity/session rules ke according ho.
•  |  User search, filters aur pagination work karein, if implemented.
•  |  Comment approve, reject, delete aur moderation actions work karein.
•  |  History/activity log correct admin actions record kare.
•  |  Account details correctly display aur update hon.
•  |  Sensitive information unauthorized users ko expose na ho.
•  |  Account changes ke liye appropriate validation ho.
18. Real-Time Data & Database Consistency Testing
•  |  New post publish karne par database mein record save ho.
•  |  Successful publish ke baad post admin listing mein immediately appear ho.
•  |  Public Journal UI mein latest published content correctly appear ho.
•  |  Project create/update/delete ke baad correct data reflect ho.
•  |  Likes, comments aur enquiries database mein persist hon.
•  |  Browser refresh ke baad saved data remain kare.
•  |  Frontend, API aur database data consistent rahe.
•  |  Concurrent updates se data overwrite ya corruption na ho.
•  |  Failed transactions aur partial uploads safely handle hon.
•  |  Cache invalidation/revalidation correct work kare.
•  |  Database reconnect aur temporary outage recovery test ho.
19. Frontend Testing
•  |  Components correct data aur props ke saath render hon.
•  |  API loading, success, empty aur error states work karein.
•  |  Forms controlled inputs aur validation correctly work karein.
•  |  No broken images, missing assets ya console errors.
•  |  No hydration mismatch, where SSR is used.
•  |  No unnecessary repeated API requests.
•  |  UI updates ke waqt flickering aur unexpected layout shifts na hon.
•  |  Large lists aur images efficiently render hon.
•  |  Client-side navigation aur refresh correctly work karein.
20. Backend & API Testing
•  |  Every API endpoint correct HTTP method aur response return kare.
•  |  Request body, parameters, headers aur query validation ho.
•  |  Authentication aur role-based authorization enforce ho.
•  |  Invalid requests par appropriate 4xx responses hon.
•  |  Server errors par safe 5xx responses hon.
•  |  API responses mein passwords, tokens ya secrets expose na hon.
•  |  Database errors safely handle hon.
•  |  CORS policy approved origins tak restricted ho.
•  |  API rate limits aur request size limits enforce hon.
•  |  Logging mein sensitive information store na ho.
21. Database Testing
•  |  Database schema/models correct hon.
•  |  Required fields, data types aur validation rules enforce hon.
•  |  Unique fields par duplicate records reject hon.
•  |  Relationships aur references correct hon.
•  |  CRUD operations data correctly persist karein.
•  |  Indexes frequently used queries ko support karein.
•  |  Database permissions least-privilege principle follow karein.
•  |  Backup aur restore process tested ho.
•  |  Connection pooling aur connection limits correctly configured hon.
•  |  Data deletion aur retention rules correctly work karein.
22. Responsive Design Testing
•  |  320px, 360px, 375px, 390px aur 430px mobile widths test hon.
•  |  Tablet portrait aur landscape layouts test hon.
•  |  Desktop widths aur large monitors test hon.
•  |  1920px, 2560px aur 3840px screen widths test hon.
•  |  Horizontal overflow aur unwanted scrollbars na hon.
•  |  Text, images, cards aur navigation properly resize hon.
•  |  Mobile hamburger menu correctly work kare.
•  |  Forms aur buttons touch-friendly hon.
•  |  Admin panel mobile aur desktop dono par usable ho.
•  |  Different browsers aur device orientations test hon.
23. Theme Testing
•  |  White theme default ho.
•  |  Light/Dark toggle correctly work kare.
•  |  Theme change ke baad all components correct colors use karein.
•  |  Theme preference reload ke baad persist ho.
•  |  Theme transition smooth ho.
•  |  Text, icons, forms aur images dono themes mein readable hon.
•  |  Theme change se layout ya animation break na ho.
24. Animation & Interaction Testing
•  |  Har approved animation correct trigger par start ho.
•  |  Animation duration, delay aur easing intended design ke according hon.
•  |  Page transitions smooth hon.
•  |  Scroll-triggered animations correct scroll position par execute hon.
•  |  Hover, focus, click aur active states correctly work karein.
•  |  Mobile par unsupported hover dependency na ho.
•  |  Animation repeated navigation par stuck ya duplicated na ho.
•  |  Animation se content hidden ya inaccessible na ho.
•  |  Low-end devices par animation performance test ho.
•  |  Reduced-motion accessibility preference respect ho.
•  |  Animation ke waqt excessive CPU/GPU usage na ho.
25. SSR, CSR & Rendering Testing
•  |  Required public pages server-side rendered hon, as defined in TRD.
•  |  Server response mein important SEO content available ho.
•  |  Client-side hydration correctly complete ho.
•  |  SSR aur CSR content mismatch na ho.
•  |  Client-side navigation correctly work kare.
•  |  Direct URL requests aur refresh par correct server response mile.
•  |  Dynamic metadata correct page ke according render ho.
•  |  Browser JavaScript failure ke cases appropriately handle hon.
•  |  Private admin/user data public HTML ya cached pages mein expose na ho.
26. Security & Attack Protection Testing
•  |  XSS attack protection test ho.
•  |  NoSQL/SQL injection protection test ho.
•  |  CSRF protection, where applicable, test ho.
•  |  SSRF protection, where server-side URL fetching exists, test ho.
•  |  Brute-force login attempts par rate limiting work kare.
•  |  DDoS mitigation aur traffic abuse protection configured ho.
•  |  API abuse aur automated bot requests controlled hon.
•  |  Authentication bypass attempts reject hon.
•  |  Privilege escalation aur unauthorized admin access reject hon.
•  |  File upload attacks aur malicious file uploads reject hon.
•  |  Path traversal aur unsafe file access prevent ho.
•  |  Session fixation aur stolen/expired session handling test ho.
•  |  Secure cookies, HTTPS aur security headers configured hon.
•  |  Secrets aur API keys frontend/public repository mein expose na hon.
•  |  Dependencies vulnerability scan pass kare.
•  |  Admin aur sensitive actions audit log mein record hon.
27. Rate Limiting & Abuse Prevention Testing
•  |  Login endpoint par per-account aur per-IP rate limits hon.
•  |  Password failure attempts par throttling/temporary blocking ho.
•  |  Contact/enquiry submissions par spam protection ho.
•  |  Comments aur likes endpoints par abuse limits hon.
•  |  File uploads par request frequency limits hon.
•  |  Search aur public APIs par appropriate rate limits hon.
•  |  Admin APIs par strict rate limits hon.
•  |  Rate limit exceed hone par HTTP 429 response mile.
•  |  Rate limit bypass attempts test hon.
•  |  Proxy/CDN ke peeche real client IP handling securely configured ho.
28. Performance & Low-End Device Testing
•  |  Lighthouse Performance score mobile aur desktop par 90+ target kare.
•  |  Largest Contentful Paint (LCP) target 2.5 seconds ya usse kam ho.
•  |  Interaction to Next Paint (INP) target 200ms ya usse kam ho.
•  |  Cumulative Layout Shift (CLS) target 0.1 ya usse kam ho.
•  |  Images optimized aur responsive formats mein deliver hon.
•  |  Lazy loading non-critical images/media ke liye work kare.
•  |  JavaScript bundles aur unused CSS optimized hon.
•  |  CDN static assets ko efficiently deliver kare.
•  |  Caching aur compression correctly configured hon.
•  |  Low-end mobile devices aur slow networks par usability test ho.
•  |  Reload aur repeat navigation mein unnecessary data downloads na hon.
•  |  Excessive animations aur heavy scripts performance degrade na karein.
29. SEO Testing
•  |  All public pages ke unique title aur meta descriptions hon.
•  |  Correct heading hierarchy (H1–H6) ho.
•  |  Canonical URLs correctly configured hon.
•  |  XML sitemap generate aur update ho.
•  |  robots.txt correctly configured ho.
•  |  Important pages crawlable aur indexable hon.
•  |  Draft, private aur admin pages indexing se protected hon.
•  |  Open Graph aur social sharing metadata correct ho.
•  |  Images ke meaningful alt attributes hon.
•  |  Structured data/schema markup valid ho, where applicable.
•  |  Broken links aur redirect chains check hon.
•  |  SSR pages ka rendered HTML search engines ke liye accessible ho.
•  |  Google Search Console mein indexing issues monitor hon.
30. Accessibility Testing
•  |  Keyboard se navigation possible ho.
•  |  Visible focus states hon.
•  |  Images ke meaningful alt text hon.
•  |  Forms ke labels aur error messages accessible hon.
•  |  Text aur background contrast sufficient ho.
•  |  Buttons aur links understandable labels use karein.
•  |  Screen reader ke saath important flows test hon.
•  |  Reduced motion preference support ho.
•  |  Semantic HTML structure correctly use ho.
31. Scalability & Load Testing
•  |  Expected concurrent users ke load par website test ho.
•  |  Traffic spike aur sudden request increase test ho.
•  |  API response time aur error rate monitor ho.
•  |  Database connection limits aur query performance test ho.
•  |  CDN caching high traffic mein correctly work kare.
•  |  Rate limiting aur DDoS protection load ke under test hon.
•  |  Memory leaks aur CPU spikes check hon.
•  |  Stress testing ke baad system recovery verify ho.
•  |  Load ke waqt data corruption ya duplicate submissions na hon.
•  |  Scaling limits aur failure thresholds document hon.
32. Deployment, Monitoring & Recovery Testing
•  |  Production environment variables correctly configured hon.
•  |  HTTPS aur domain configuration valid ho.
•  |  Production database connection verified ho.
•  |  Frontend aur backend production build correctly run karein.
•  |  Deployment ke baad all major routes test hon.
•  |  Server logs aur error monitoring configured ho.
•  |  Database backup aur restore test ho.
•  |  Server restart ke baad application correctly recover ho.
•  |  Failed deployment ke liye rollback process available ho.
•  |  Uptime, API errors aur performance monitoring available ho.
33. Final Release Verification
•  |  All approved PRD, TRD aur Figma requirements tested hon.
•  |  All pages, sections, buttons, links aur animations verified hon.
•  |  All frontend, backend, database aur API flows verified hon.
•  |  All user roles aur admin permissions verified hon.
•  |  All critical and high-severity bugs resolved hon.
•  |  Security and vulnerability testing completed ho.
•  |  Mobile, desktop, low-end device aur 4K testing completed ho.
•  |  Performance targets verified hon.
•  |  SEO and accessibility checks completed hon.
•  |  Backup, recovery, monitoring aur deployment verified hon.
•  |  Final release ke liye test report aur unresolved issues documented hon.
Release Rule: Koi bhi Must-Have feature incomplete, dummy, placeholder ya non-functional state mein production release nahi hoga. Har test ka Pass/Fail result aur evidence maintain kiya jayega.
1.17 Assumptions, Dependencies & Open Questions
1.17.1 Assumptions
A1. Primary Content Source: The project owner will provide a content.md file as the primary content source for the entire website. It will contain available information about the owner, pages, sections, projects, services, skills, experience, social links, contact details, journal content and media references.
A2. Temporary Placeholder Content: If any information, text, image, icon, link or other content is missing from content.md, temporary placeholder content may be created independently for the first development draft without waiting for separate approval. All placeholders must be clearly identifiable and replaceable.
A3. No Invented Personal Facts: Temporary content must never present fictional achievements, qualifications, employment history, testimonials, client reviews, statistics, certifications or personal claims as genuine facts.
A4. Media Replacement: Temporary images and visual assets may be used during initial development. The project owner will provide or approve final media before production release.
A5. Content Ownership: The project owner will provide or approve the content and assets used on the website and ensure that they are permitted for publication.
A6. Public Website Access: Visitors can access public portfolio pages, published projects and published journal articles without login.
A7. User Authentication: Regular users will use Google-only login for likes and comments. Free Books/Notes reading and downloads do not require login. Admin authentication uses a separate Admin ID/Username and Password form.
A8. Journal Permissions: Guests can read published journal articles but must log in before liking or commenting.
A9. Books and Notes Permissions: Guests can preview books and notes. Login is mandatory before downloading protected resources.
A10. Admin Permissions: Only authorized administrators can access administrative features and manage website content.
A11. Monorepo Structure: Frontend, backend and admin panel code will be maintained in a single monorepo.
A12. Deployment Platform: The monorepo will be deployed through Vercel using a production architecture compatible with Vercel's supported deployment model.
A13. Domain Management: The custom domain abufazal.com will be registered and managed through Hostinger and connected to the Vercel deployment through DNS configuration.
A14. Database: MongoDB Atlas Free tier will be used initially, subject to its current storage, operational and service limits. A paid cluster may be considered in the future if project requirements exceed the free tier.
A15. Environment Configuration: Database connections, service credentials, URLs and environment-specific settings will be managed through environment variables and centralized configuration wherever applicable.
A16. Media Storage: Cloudinary will be used for approved image and media storage, subject to the selected plan's limits.
A17. Analytics: Website analytics will measure approved page-level and section-level engagement and visitor interactions. Collection will follow the approved privacy and consent requirements.
A18. Issue Reporting: Visitors/users will have a way to report website problems. Submitted reports will be available to authorized administrators for review and management.
A19. Free-Service Preference: Free plans will be preferred where they meet project requirements. Paid upgrades or services require the project owner's approval.
A20. Responsive Design: Approved public and admin pages will support the agreed 320px–4K responsive range, including mobile, tablet, laptop and desktop screens.
A21. Theme: The website will support light and dark themes, with light mode as the default according to the approved design.
1.17.2 Dependencies
ID  |  Dependency  |  Source / Requirement
D1  |  UI/UX Design  |  Approved Figma designs
D2  |  Primary Content  |  Owner-provided content.md
D3  |  Project Information  |  Verified GitHub repositories, live links, descriptions and screenshots
D4  |  Profile Information  |  Owner-provided biography, skills, experience and services
D5  |  Social and Contact Links  |  Owner-provided verified accounts and contact details
D6  |  Domain  |  abufazal.com, registered/managed through Hostinger
D7  |  DNS Configuration  |  Hostinger DNS records connected to Vercel
D8  |  Deployment Platform  |  Vercel account and project configuration
D9  |  Source Code Repository  |  GitHub repository containing the monorepo
D10  |  Frontend and Backend  |  Approved frontend framework and Node.js/Express backend architecture
D11  |  Database  |  MongoDB Atlas Free cluster
D12  |  Database Credentials  |  MongoDB connection URI and database credentials stored securely as environment variables
D13  |  Authentication  |  Google Cloud Console project and OAuth configuration
D14  |  Media Storage  |  Cloudinary account and required API credentials
D15  |  CDN and SSL  |  Vercel delivery configuration, DNS verification and HTTPS
D16  |  Analytics  |  Selected analytics provider/solution that meets the approved free-service preference
D17  |  Issue Reporting  |  Backend API, database storage and admin report management interface
D18  |  Environment Configuration  |  Development, preview and production environment variables
D19  |  Security Configuration  |  Authentication, authorization, rate limiting, secure headers and approved privacy controls
D20  |  Testing and Deployment Access  |  Authorized access to GitHub, Vercel, MongoDB Atlas, Google Cloud Console and Cloudinary
D21  |  Content Permissions  |  Owner approval for publishing text, images, logos and third-party assets
Deployment and Infrastructure Decisions
•  |  The complete application source code will be maintained in one monorepo.
•  |  The monorepo will contain frontend, backend and admin panel code in organized folders.
•  |  Vercel will be used as the deployment platform.
•  |  abufazal.com will be managed through Hostinger and connected to Vercel using the required DNS records.
•  |  The backend will use the approved Node.js/Express architecture compatible with Vercel deployment.
•  |  The production backend must follow Vercel's supported request/function execution model. A permanently running server on a fixed port must not be assumed.
•  |  Port 3000 may be used for local development if required; it is not a fixed production port requirement.
•  |  MongoDB Atlas Free will be the initial database tier. Its actual storage and operational limits must be respected.
•  |  If the free database tier becomes insufficient, a paid tier may be evaluated and adopted only after owner approval.
•  |  Cloudinary will be used for approved media storage and delivery.
•  |  Secrets and credentials must never be committed to GitHub or exposed in client-side code.
•  |  Environment-specific configuration must be separated for local development, preview and production.
•  |  Changing a centralized configuration value should update all dependent application usage without unnecessary manual changes across multiple files.
1.17.3 Open Questions
The following policies and implementation details require final owner approval. Until then, they must remain pending.
A. Privacy, Data Retention and Backup
ID  |  Open Question  |  Status
O1  |  What personal information will be collected from registered users, visitors and enquiry submissions?  |  Pending owner approval
O2  |  What should the final privacy policy explain about data collection, usage and sharing?  |  Pending owner approval
O3  |  How long should user accounts, comments, enquiries, analytics records and issue reports be retained?  |  Pending owner approval
O4  |  What should happen when a user requests account deletion or personal data removal?  |  Pending owner approval
O5  |  What database backup frequency and retention period should be followed?  |  Pending owner approval
O6  |  Where should backup copies be stored, and who should have access to them?  |  Pending owner approval
O7  |  What should be the database restoration and disaster recovery process?  |  Pending owner approval
O8  |  What analytics consent, cookie notice and privacy controls will be required?  |  Pending owner approval
B. Issue Reporting Workflow
ID  |  Open Question  |  Status
O9  |  Will guests and logged-in users both be allowed to submit website issue reports?  |  Pending confirmation
O10  |  Which fields should the report form contain, such as issue title, description, affected page and optional screenshot?  |  Pending confirmation
O11  |  Which report statuses should administrators use? Suggested statuses: New, In Progress, Resolved and Rejected.  |  Proposed
O12  |  Should users receive an acknowledgement or status update after submitting a report?  |  Pending confirmation
O13  |  Should administrators be able to add internal notes, assign reports and filter them by status or date?  |  Pending confirmation
C. Analytics
ID  |  Open Question  |  Status
O14  |  Which free analytics provider or solution will be selected?  |  Pending provider selection
O15  |  Should analytics include page views, section engagement, scroll depth, time on page, navigation paths and relevant interaction events?  |  Pending final scope
O16  |  Should session recordings or heatmaps be included, provided the selected service supports them and privacy requirements permit them?  |  Pending
O17  |  Which reports, date filters and comparison options should be available in the admin panel?  |  Pending final scope
D. Other Final Decisions
ID  |  Open Question  |  Status
O18  |  What is the final admin password recovery and account recovery process?  |  Pending
O19  |  What should happen when a Google-authenticated user is blocked, deactivated or requests account deletion?  |  Pending
O20  |  What maximum file sizes and file formats will be allowed for uploads and issue report attachments?  |  Pending
O21  |  Should www.abufazal.com redirect to abufazal.com, or should another canonical URL be selected?  |  Owner selected https://abufazal.com as canonical; Vercel 308 www-to-apex redirect configured in vercel.json. DNS/domain attachment must be verified in Vercel and Hostinger.
O22  |  What monitoring, error notifications and incident recovery arrangements are required?  |  Pending
O23  |  Should journal newsletter subscription and scheduled publishing be included in the current release or a future release?  |  Future scope decision
1.17.4 Confirmed Project Decisions
Area  |  Confirmed Decision
Primary Content Source  |  Owner-provided content.md
Missing Content  |  Temporary placeholders may be created without separate first-draft approval
Personal Facts  |  No fictional personal facts or achievements may be presented as real
Domain  |  abufazal.com
Domain Provider  |  Hostinger
Hosting/Deployment  |  Vercel
Code Structure  |  Single monorepo
Applications  |  Frontend, backend and admin panel in the same repository
Backend  |  Node.js/Express architecture compatible with Vercel
Database  |  MongoDB Atlas Free initially
Database Upgrade  |  Paid cluster may be considered later with owner approval
Configuration  |  Environment variables and centralized configuration
User Login  |  Google-only login; users always select Continue with Google
Guest Reading  |  Public portfolio and published journal content
Journal Likes  |  Login required
Journal Comments  |  Login required
Books/Notes Access  |  Free: public reading + free download; Paid: details + Table of Contents only, no reading/download
Books/Notes Download  |  Free resources: download without login; Paid resources: download unavailable
Media Storage  |  Cloudinary
Analytics  |  Website, page and section engagement analytics
Analytics Reports  |  Admin-accessible reporting
Issue Reporting  |  Website issue reporting feature
Paid Services  |  No paid upgrade without owner approval
Responsive Design  |  320px–4K
Themes  |  Light and dark, light as default
1.17.5 Placeholder and Content Approval Rules
1.content.md will be the primary content reference for the entire website.
2.  |  Every available content field should be collected from this file before creating the first development draft.
3.  |  Missing text, images, icons, links and sample content may be temporarily created without waiting for separate approval.
4.  |  All temporary content must be clearly marked as placeholder/sample content and remain easy to replace.
5.  |  Fictional personal achievements, qualifications, employment history, testimonials, client reviews, statistics and other factual claims must never be presented as genuine.
6.  |  Placeholder social links, contact details and project URLs must not be presented as real working links.
7.  |  Final personal information, contact details, project information, images and other media must be reviewed or approved by the owner before production release.
8.  |  Missing privacy, security, retention, backup or user-permission decisions must remain pending until approved.
9.Temporary content must not be mistaken for final approved content during production release.
1.17.6 Review and Change Management
•  |  Confirmed requirements must be followed throughout development unless the owner approves a change.
•  |  Pending decisions must be tracked and updated after owner confirmation.
•  |  Technical limitations must be documented before changing an approved requirement.
•  |  Any change affecting project scope, cost, security, privacy, deployment architecture or user experience must be communicated to the owner.
•  |  The approved PRD, TRD and Figma designs will jointly serve as the reference for implementation, testing and acceptance.
Approved Product Decisions - Consolidated Baseline
Reading Progress
Included in First Release. Progress updates according to article scroll, reaches 100 percent at the article end, and works on desktop and mobile.
Newsletter Subscription
Included in First Release. Double opt-in is mandatory. Subscription activates only after clicking the email verification link. Every newsletter email must include an unsubscribe link. Unverified addresses receive no newsletters. Provider and templates are TBD.
Scheduled Publishing
Included in First Release.
Free and Paid Resources
Guests can read free Books and Notes online. Login is required for downloads. Authenticated users can read and download free resources. Paid resources expose details and table of contents only; reading and downloading are prohibited.
Journal Comments
Users can edit and delete their own comments and replies without a time limit. New comments become publicly visible immediately; there is no approval queue. Deleting a parent comment displays Deleted comment while preserving replies and thread structure.
Admin Moderation
Admin can hide or delete any comment or reply. Hidden content is removed from public view but remains visible to its author with a Hidden by Admin label. Hide actions require a predefined reason. Other requires a mandatory explanation. Hide and restore actions notify the original author by email. Internal Admin notes are never included in emails.
Moderation Reasons
Spam or promotional content; Abusive, hateful or harassing content; Personal information or privacy violation; Misleading or harmful content; Off-topic or irrelevant content; Copyright or intellectual property violation; Other.
Comment Appeals
One appeal per hidden comment or reply. User explanation is mandatory and evidence is optional. Statuses: Submitted, Under Review, Accepted, Rejected and Withdrawn. Withdrawal is allowed before final decision. Accepted restores content; Rejected keeps it hidden. Admin explanation is mandatory. No fixed review deadline and no resubmission after final decision.
Appeal Review
Only the sole Admin reviews appeals. Review context includes original comment/reply, hide reason, Admin explanation, moderation date, original Admin, appeal explanation and optional evidence. Evidence is private and access/downloads are logged. Evidence retention is TBD.
Issue Reports
Guests and authenticated users can submit issue reports. Fields include issue type, title, description, affected URL, optional email and optional screenshot. Authenticated identity is linked. Guest email is optional. Statuses: New, In Progress, Resolved and Rejected. Submission acknowledgement and status-change emails are sent when an email address is available.
Account Deletion
Requires a confirmation screen and explicit final confirmation. Processing starts immediately; there is no 30-day grace period. All sessions and refresh tokens are revoked immediately. Newsletter subscription is cancelled. User likes are deleted and affected like counts recalculated. Comments and replies remain visible with author shown as Deleted User. Moderation history is preserved.
Account Recovery After Deletion
Before permanent deletion completes, Admin may allow recovery only after a user request and identity verification. Recovery window and verification method are TBD. No recovery is possible after permanent deletion.
Contact and Enquiry Retention
Active enquiries remain until resolved. Resolved and older records are deleted or anonymized according to the approved data lifecycle policy. Exact retention durations are TBD.
Single Admin Account
Exactly one runtime Admin account exists. No additional Admin roles or multi-Admin permission grants. Admin uses a separate Admin ID/Username and Password. Project Owner is the decision authority, not a second runtime Admin account.
Analytics
Privacy-first analytics. Non-essential tracking requires consent. Session recordings and heatmaps are excluded from First Release. Track page views, section engagement, project detail/live/GitHub clicks, contact CTA clicks, form submissions, social link clicks, journal article views, newsletter subscriptions and resource download attempts. Withdrawal stops future non-essential tracking.
Analytics Retention
Previously collected analytics data follows the approved retention policy. Provider selection and exact retention durations are TBD.
Moderation History
Admin moderation and action history is retained indefinitely and accessible only to the sole Admin. Other data retention durations remain TBD.
Decision Precedence and Open Items
Approved decisions take precedence over conflicting older statements. Unique original requirements must be preserved. Unknown technical, legal, provider and retention details remain Pending/TBD. Documented requirements do not prove implementation completion.
1.18 Critical Product & Scope Friction Risks & Mitigations
This section documents critical product-level friction risks, user experience bottlenecks, and implementation pitfalls identified during pre-development architectural review, along with approved mitigation strategies.
Feature / Scope Area
Critical Friction Risk
Practical Mitigation Strategy
Vercel Serverless Execution
Vercel executes functions statelessly. Traditional persistent server models cause connection limits and cold-start latency.
Use serverless-http adapter and Mongoose cached connection pooling across invocations.
Dual Authentication Isolation
Google OAuth (visitors) and Admin ID/Password collision risks in token payloads and auth middleware.
Maintain separate role claims (admin vs user), separate cookie/header keys, and discrete route guards.
Comment Threading & Appeals
Deep recursive nested comments and multi-step appeal workflows introduce excessive complexity for MVP.
Limit comments to single-level replies. Simplify appeal workflow to direct admin flag review.
Gated Paid vs Free Resources
Displaying paid resources without an active checkout/payment gateway creates user frustration.
Provide immediate free resource access. Mark paid items with clean Inquire or Coming Soon status.
Double Opt-in Newsletter
Complex token lifecycle and unconfirmed delivery without worker queues risks high drop-off.
Implement lightweight verification token table with Resend API and clear expiry limits.
TipTap Rich Text Sanitization
Admin rich text editor input can introduce XSS injection vulnerabilities.
Enforce strict bidirectional HTML sanitization using DOMPurify on both client and backend.
