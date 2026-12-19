1. TRD Overview & Boundaries
1.1 Project Introduction & Technical Purpose
My Portfolio is a personal portfolio website designed to present professional information, skills, experience, projects, journal articles, educational resources like books notes paid and free and contact details through a structured digital platform.
The purpose of this Technical Requirements Document (TRD) is to define how the approved product requirements will be translated into a technical implementation. It describes the proposed system architecture, technology stack, repository structure, database design, API communication, authentication, authorization, frontend implementation, external integrations, security, performance, testing and deployment approach.
The technical implementation will focus on building a responsive, maintainable, secure and performance-oriented website with public-facing pages and a protected Admin Panel for managing portfolio content and related activities.
1.2 TRD Objectives
The main objectives of this document are:
Define the technical architecture and overall system structure of the My Portfolio website.
Document the frontend, backend, database and technology stack requirements.
Define database entities, data relationships, API contracts and communication flows.
Specify authentication, authorization, user roles and Admin Panel access controls.
Establish technical requirements for responsive design, integrations, security, SEO and accessibility.
Define testing, performance validation, deployment and recovery approaches.
Maintain technical consistency and traceability with the approved PRD, Figma designs and Motion Specification.
1.3 Intended Readers
This document is intended for:
Project Owner: To review and approve technical decisions and implementation scope.
Frontend Developer: To understand UI architecture, components, routing and responsive implementation.
Backend Developer: To understand server architecture, APIs, authentication and business logic.
Database Developer: To understand database structure, relationships, validation and data management.
UI/UX Designer: To coordinate technical implementation with approved Figma designs and interface states.
QA / Tester: To understand technical acceptance requirements and testing expectations.
1.4 Technical Scope
The technical scope of this document includes the following areas:
System architecture and application communication flow.
Frontend and backend technology selection and implementation.
Repository organization, reusable components and coding standards.
Database architecture, data models, relationships and validation rules.
API design, endpoint definitions and request-response handling.
Google-based user authentication and separate Admin authentication.
Public website pages, navigation, responsive layouts and interface states.
Admin Panel architecture and content management functionality.
External service integrations, including Google, MongoDB Atlas and Cloudinary.
Application security, privacy and access control.
SEO, accessibility, performance and optimization requirements.
Testing, deployment, monitoring, backup and recovery procedures.
1.5 Out of Scope / Exclusions
The following areas are outside the direct scope of this TRD:
Marketing strategies, promotional campaigns and business growth planning.
Detailed visual design specifications, which are maintained in the approved Figma/UI-UX designs.
Detailed animation sequences, timing and motion specifications, which are maintained in the Motion Specification document.
Rewriting the complete product requirements already documented in the PRD.
Storing actual passwords, API keys, tokens or other confidential credentials in this document.
Implementation of additional features that have not been approved through the project requirements and change management process.
These exclusions do not automatically mean that the related features are excluded from the overall product.
1.6 Relationship with PRD, Figma & Motion Specification
The TRD is developed in coordination with the Product Requirements Document (PRD), approved Figma/UI-UX designs and Motion Specification.
PRD: Defines the product features, functional requirements, user roles and expected system behaviour.
Figma/UI-UX: Defines the visual layouts, page structures, components, responsive screens and interface states.
Motion Specification: Defines animation behaviour, transitions, timing and interaction-related motion details.
TRD: Translates these approved requirements and design references into technical architecture and implementation specifications.
The TRD must remain consistent with the approved PRD and design references. Any conflict or discrepancy must be documented and reviewed before implementation. Technical decisions must not silently change approved product requirements.
1.7 Document Limitations
This TRD is a technical planning document and does not represent a guarantee that every proposed technical component has already been implemented.
Technical details must be verified against the actual GitHub repository before being treated as existing implementation.
Any unverified Figma screens or design states must not be considered approved references.
Performance targets, technology choices and implementation approaches marked as Proposed require review and approval.
Any changes in approved product requirements or technical architecture must be documented through the change management process.
1.8 Assumptions
The approved PRD will remain the primary source for product scope and functional requirements.
The approved Figma/UI-UX designs will serve as the reference for frontend visual implementation.
The website will support responsive layouts across mobile, tablet and desktop screen sizes.
Technical implementation details that are not finalized will remain Proposed or Pending until reviewed and approved.
The existing project technology and repository structure will be verified before finalizing implementation-specific technical specifications.
2. PRD Baseline & Confirmed Decisions
2.1 Approved Product Scope & Features
Purpose: To establish the approved product scope and functional baseline from the Product Requirements Document (PRD). This section translates the approved product requirements into technical reference points for implementation, without changing the original product scope.
The My Portfolio website will serve as a personal and professional portfolio platform. Its primary objectives are to present the owner's professional identity, technical skills, projects, educational resources and work journey, while supporting job/internship opportunities and freelance project enquiries.
The first release will include the following approved feature groups:
Area
Approved Scope
Home
Professional introduction, identity, featured projects, services, technology stack, current work/journey, CTA and enquiry form.
About
Personal introduction, professional journey, skills, Tech Educator background, learning and career direction.
Work / Projects
Published project listings, category filtering, project-name search and separate GitHub, Live Website and Project Details actions.
Project Details
Individual project information, objectives, role, development process, technologies, screenshots, outcomes, related projects and project-specific enquiry functionality.
Journal
Published articles, personal experiences, technical content, categories, search, featured content and additional content loading.
Journal Article Details
Article content, featured image, author information, Table of Contents, code examples, sharing, related content, likes and comments.
Books & Notes
Educational resources within the Journal content system. Free resources support public reading and free downloads. Paid resources show details and Table of Contents only.
Contact
Contact information, approved contact links, enquiry form, spam protection and location/map display.
Authentication
Google-only authentication for regular users and separate administrator authentication.
Admin Panel
Dashboard, project management, Journal management, Books/Notes management, comment moderation, enquiries, analytics, issue reports, media library, users, history and account controls as defined in the PRD.
Website-wide Features
Responsive layouts, Light/Dark theme, loading/error/empty states, SEO, accessibility, security and browser compatibility.
Privacy & Error Pages
Public Privacy Policy and dedicated 404 Not Found page.
First Release Scope
The first release includes all approved public pages, authentication, administrative features, content management, responsive behaviour, theme management, analytics requirements and security requirements defined in the PRD.
The following features are explicitly outside the approved first-release scope:
Full e-commerce functionality, shopping cart, checkout and payment gateway.
Online selling or purchasing of Books/Notes.
Reading or downloading paid Books/Notes.
Full e-learning/LMS platform, online courses or student management system.
Social networking, direct messaging and user-to-user networking.
Newsletter and scheduled publishing unless separately approved.
Scope Rule: Any feature not approved in the PRD must not be introduced into the implementation without documented approval and an appropriate scope update.
2.2 PRD Functional Requirements Traceability
Purpose: To maintain traceability between the original PRD Functional Requirements and their corresponding technical implementation.
The PRD contains 74 numbered Functional Requirements (FR-001 to FR-074) and additional separately identified requirements. All original IDs and requirement meanings must be preserved.
Important: The TRD template mentions 33 requirements, but the actual PRD contains 74 numbered requirements. Therefore, this document uses the actual PRD requirement count instead of limiting traceability to 33.
2.2.1 Numbered Functional Requirements
PRD Requirement IDs
Functional Area
Technical Impact
TRD Reference
FR-001–FR-008
Global navigation, footer, theme, responsive behaviour, loading, error and empty states
Shared frontend components, routing, theme state, responsive styles and reusable UI states.
Sections 10, 11
FR-009–FR-016
Home page, professional identity, featured projects, services, tech stack, journey, CTA and enquiry form
Home page components, content data, navigation and enquiry API integration.
Sections 10, 11, 8
FR-017–FR-022
About page, professional journey, skills, Tech Educator information and navigation actions
About page content structure, reusable components and external/internal navigation.
Sections 10, 11
FR-023–FR-027
Project cards, GitHub, Live Website, Project Details and category filtering
Project data model, project listing API, category filtering and external links.
Sections 7, 8, 10, 11
FR-028–FR-030
Project overview, case-study content, project links and related work
Project detail data structure, slug-based retrieval and related-project queries.
Sections 7, 8, 10
FR-031–FR-035
Contact options, enquiry fields, enquiry submission, spam protection and map
Contact UI, backend validation, enquiry storage, spam prevention and map integration.
Sections 7, 8, 10, 12, 13
FR-036–FR-038
Google login, Admin ID/Username and Password login, logout
Separate authentication flows, session management and authentication APIs.
Sections 8, 9, 10
FR-039–FR-044
Journal listing, featured content, categories, search, pagination/load more and optional subscription
Journal content retrieval, category filtering, search, pagination and optional subscription integration.
Sections 7, 8, 10, 11, 12
FR-045–FR-052
Article details, Table of Contents, code blocks, sharing, proposed reading progress, likes, comments and related articles
Slug-based article retrieval, rich content rendering, code-copy interaction, authenticated interactions and related-content queries.
Sections 7, 8, 9, 10, 11
FR-053–FR-058
Protected Admin access, dashboard and project listing/create/edit/delete
Backend authorization, admin dashboard data, project CRUD APIs and database persistence.
Sections 7, 8, 9, 10
FR-059–FR-064
Admin Journal listing, rich text editor, content creation, editing, draft/publish/unpublish and deletion
Journal content model, editor integration, publishing workflow and content-management APIs.
Sections 7, 8, 10
FR-065–FR-066
Books/Notes management, optional chapters and downloads
Resource data model, access-control rules, file storage and resource delivery.
Sections 7, 8, 9, 10, 12
FR-067
Comment moderation
Admin comment-management interface, moderation APIs and comment status handling.
Sections 7, 8, 9, 10
FR-068
Admin account controls and session management
Admin account management, secure sessions, session expiry and re-authentication.
Sections 8, 9, 13
FR-069–FR-071
Form/content validation, role-based access and saved-data persistence
Server-side validation, authorization middleware and database persistence.
Sections 7, 8, 9, 13
FR-072
Public page SEO metadata
Page-specific metadata, canonical URLs and search-engine indexing configuration.
Sections 11, 14
FR-073
Accessible interactions
Semantic HTML, keyboard navigation, form labels and accessibility validation.
Sections 11, 14
FR-074
Cross-browser behaviour
Browser compatibility testing and responsive UI validation.
Sections 11, 16
Traceability Rule: The above grouping is for readability only. Every original PRD ID from FR-001 through FR-074 remains an individual requirement and must be mapped to its detailed technical implementation and testing evidence.
2.2.2 Additional Functional Requirements
The PRD also defines the following additional requirements separately from the numbered FR-001 to FR-074 series. These must also remain traceable.
Additional PRD ID
Requirement
Technical Impact
TRD Reference
FR-CONTENT-01
Central Content Source
Initial website content must be mapped from the owner-provided content.md file. Missing content must use clearly labelled temporary placeholders.
Sections 7, 10, 11
FR-AUTH-01
Authenticated Journal Interactions
Guests can read published articles. Google authentication is required before liking or commenting.
Sections 8, 9, 10
FR-RESOURCE-01
Free and Paid Books/Notes Access
Free resources support public reading and downloading. Paid resources expose details and Table of Contents only.
Sections 7, 8, 9, 10
FR-ANALYTICS-01
Website Analytics
Approved website analytics events must be collected subject to privacy and consent requirements.
Sections 10, 12, 13, 14
FR-ANALYTICS-02
Page and Section Engagement
Page-level and section-level engagement measurements must be supported where technically possible.
Sections 10, 12, 14
FR-ANALYTICS-03
Analytics Reports
Authorized administrators must be able to access available analytics reports.
Sections 8, 9, 10, 12
FR-REPORT-01
Issue Submission
Visitors/users must have access to an appropriate Report a Problem feature, subject to final access rules.
Sections 8, 10
FR-REPORT-02
Issue Validation and Storage
Issue submissions must be validated by the backend and stored securely.
Sections 7, 8, 13
FR-REPORT-03
Admin Issue Management
Authorized administrators must be able to view and manage submitted issue reports.
Sections 8, 9, 10
FR-REPORT-04
Issue Report Status
Issue reports must support an approved status workflow. Suggested statuses require owner confirmation.
Sections 7, 8, 10
FR-CONFIG-01
Environment Configuration
Database connections, service credentials and environment-specific settings must use secure environment variables and centralized configuration.
Sections 4, 5, 13, 17
FR-DEPLOY-01
Monorepo Deployment
Frontend, backend and admin panel code must be maintained in one monorepo using the approved Vercel-compatible architecture.
Sections 4, 5, 6, 17
FR-PRIVACY-01
Privacy Policy Page
A public Privacy Policy must explain data collection, usage, storage, analytics, retention, security and privacy requests.
Sections 10, 11, 13
FR-PRIVACY-02
Private User Data Storage
Private user data must be protected through appropriate access controls, least-privilege permissions and secure data handling.
Sections 7, 9, 13
FR-PRIVACY-03
Website Activity Tracking
Approved activity tracking must follow privacy and consent requirements. Sensitive information must not be collected for analytics.
Sections 12, 13, 14
FR-USER-01
Active Users Definition
Registered and Active Users must be calculated according to the definitions and selected reporting period in the PRD.
Sections 7, 8, 10
FR-FILTER-01
Separate Filter Definitions
Project category, project name, Journal category, Journal search and Admin filters must remain separate controls with separate behaviour.
Sections 8, 10, 11
FR-404-01
Dedicated Not Found Page
Invalid routes and slugs must display a dedicated 404 page rather than silently redirecting to unrelated pages.
Sections 4, 8, 10, 11
FR-DEPLOY-02
Vercel Monorepo Deployment
Frontend and backend must be deployed together through one coordinated Vercel project/configuration using Vercel-supported routing/functions. A permanently running backend server or fixed production port must not be assumed.
Sections 4, 5, 6, 17
Requirement Preservation: No original functional requirement may be deleted, renamed, merged into another requirement or silently changed during technical implementation. Any change must follow the project's change-management process.
2.3 User Roles & Permissions
Purpose: To define the technical access boundaries between public visitors, authenticated users and administrators.
The PRD defines different access permissions for visitors, regular Google-authenticated users and administrators.
User Role
Authentication
Permitted Access
Restricted Access
Guest / Public Visitor
No login required
Public portfolio pages, published projects, published Journal articles, public free Books/Notes reading and downloads, contact and enquiry forms.
Cannot like or comment on Journal articles without Google authentication. Cannot access protected Admin features.
Registered User
Google-only login
All public visitor features, plus authenticated Journal likes and comments.
Cannot access Admin dashboard, Admin APIs or administrative operations.
Administrator
Separate Admin ID/Username and Password authentication
Admin dashboard, project management, Journal management, Books/Notes management, comment moderation and other approved administrative modules.
Access must be limited to authorized administrative permissions.
Role and Permission Rules
Public portfolio pages and published content must remain accessible without login.
Regular users must authenticate through Google before liking or commenting on Journal articles.
Free Books/Notes must support public reading and free downloads without login, according to the confirmed project decision.
Paid Books/Notes must expose only public details and Table of Contents. Their reading and downloading must remain disabled.
Admin routes and APIs must verify administrator authentication and authorization.
Regular user authentication must not automatically grant administrator permissions.
Private user information must not be exposed publicly or to other users.
Expired or invalid sessions must be rejected, and re-authentication must be required where applicable.
Audience vs Technical Roles: Recruiters, freelance clients, developers, students and general visitors are target audience groups defined in the PRD. They are not separate technical authorization roles unless separately approved.
2.4 Public Pages & Protected Admin Areas
Purpose: To define the approved route structure and distinguish publicly accessible pages from protected administrative areas.
2.4.1 Public Pages
Page
Route
Access
Technical Purpose
Home
/
Public
Professional introduction, featured projects, services, journey and enquiry form.
Work / Projects
/work
Public
Published project listing, search and category filtering.
Project Details
/work/:slug
Public
Individual project information and related project content.
About
/about
Public
Personal and professional background, skills and Tech Educator information.
Journal
/journal
Public
Published articles, categories, search and educational resources.
Journal Article / Resource Details
/journal/:slug
Public
Individual article, book or resource details according to its access rules.
Contact
/contact
Public
Contact options, enquiry submission and approved location/map information.
Privacy Policy
/privacy-policy
Public
Data collection, privacy, analytics, retention and user privacy information.
404 Not Found
*
Public
Dedicated response for unknown routes and invalid URLs.
Login
/login
Public entry point
Separate Google user-login and administrator-login options.
2.4.2 Protected Admin Areas
Admin Area
Route / Route Group
Access
Technical Purpose
Admin Dashboard
/admin
Admin only
Administrative overview and dashboard information.
Projects Management
/admin/projects
Admin only
Create, list, update and delete projects.
Journal Management
/admin/journal
Admin only
Manage Journal posts, categories, Books and Notes.
Comments Management
/admin/comments
Admin only
Review and moderate user comments.
Enquiries Management
/admin/enquiry
Admin only
Review submitted contact and project enquiries with source attribution.
Analytics
Admin routes
Admin only
Review available website analytics reports.
Issue Reports
Admin routes
Admin only
View and manage submitted issue reports.
Media Library
Admin routes
Admin only
Manage approved media assets.
Users
Admin routes
Admin only
Review registered-user information and approved user activity metrics.
History
Admin routes
Admin only
Access the approved administrative history information.
Account
Admin routes
Admin only
Manage administrator account controls and logout.
Routing Note: The PRD identifies the Admin route groups and their purposes but does not provide a separate exact URL for every Admin module. Final sub-route names must follow the approved implementation and route design. The route groups above must not be interpreted as confirmation of unlisted URL paths.
Route Protection Rules
Public pages must not require authentication unless a specific protected interaction is performed.
The /login route must provide separate user and administrator authentication flows.
Admin pages must check the authenticated administrator session.
Admin APIs must independently verify authorization; hiding Admin UI elements is not sufficient security.
Direct access to protected URLs without valid authorization must be rejected.
Invalid public routes and invalid project/article slugs must display the dedicated 404 Not Found page.
Public pages must not expose private user data or administrative information.
2.5 Confirmed Technology & Deployment Constraints
Purpose: To record the technology and infrastructure decisions already confirmed in the PRD. These decisions establish the baseline for the detailed technical architecture and implementation.
2.5.1 Confirmed Technology Baseline
Area
Confirmed Baseline
Status
Backend
Node.js with Express architecture compatible with Vercel deployment.
Confirmed in PRD
Database
MongoDB Atlas Free tier initially.
Confirmed in PRD
Media Storage
Cloudinary for approved media storage and delivery.
Confirmed in PRD
Regular User Login
Google-only authentication; users select Continue with Google.
Confirmed in PRD
Admin Login
Separate Admin ID/Username and Password authentication.
Confirmed in confirmed project decisions; terminology needs consistency review.
Deployment Platform
Vercel.
Confirmed in PRD
Repository Structure
Single GitHub monorepo containing frontend, backend and Admin Panel code.
Confirmed in PRD
Domain
abufazal.com, managed through Hostinger and connected to Vercel using DNS configuration.
Confirmed in PRD
Backend Deployment Model
Vercel-supported routing/functions; no assumption of a permanently running backend server or fixed production port.
Confirmed in PRD
Payments
No payment gateway, cart, checkout or online book-selling functionality in the first release.
Confirmed in PRD
Free Books/Notes
Public reading and free downloading without login.
Confirmed project decision
Paid Books/Notes
Public details and Table of Contents only; reading and downloading disabled.
Confirmed project decision
Journal Likes
Google authentication required.
Confirmed in PRD
Journal Comments
Google authentication required.
Confirmed in PRD
2.5.2 Confirmed Deployment Constraints
Frontend, backend and Admin Panel source code must remain within one GitHub monorepo.
Vercel is the approved deployment platform.
Frontend and backend must be deployed together through one coordinated Vercel project/deployment configuration.
Backend request handling must follow Vercel-supported routing and function execution.
The implementation must not depend on a permanently running backend server or a fixed production port.
MongoDB Atlas Free is the initial database tier, subject to its actual storage and operational limits.
Cloudinary must be used for approved media storage and delivery.
Environment-specific settings, service credentials and database connections must be managed securely.
Secrets and credentials must never be committed to GitHub or exposed in client-side code.
The custom domain abufazal.com will be managed through Hostinger and connected to Vercel using the required DNS configuration.
2.5.3 PRD Consistency Notes
The following points require attention because the PRD contains different statements in different sections:
Area
PRD Statements
TRD Baseline / Required Clarification
Admin Login Terminology
Some sections describe Admin ID/Username + Password, while FR-037 is titled Admin Email and Password.
The confirmed project-decision section specifies Admin ID/Username + Password. The exact identifier and terminology must be confirmed and used consistently in API and UI design.
Free Books/Notes Login
Assumption A9 states login is mandatory before reading/downloading free resources, while the scope and confirmed project decisions specify public reading and free downloads without login.
Use the explicitly confirmed project decision: free resources are public and do not require login. Record A9 as a conflicting assumption requiring correction/owner confirmation.
Newsletter Subscription
Newsletter subscription is optional/pending approval and excluded from the first release unless separately approved.
Do not implement as a confirmed first-release feature without approval.
Reading Progress
Reading progress is marked proposed in the PRD.
Keep it out of confirmed implementation scope until approved.
Issue Report Status
Suggested statuses are Pending, In Review, Resolved and Rejected; final workflow requires owner confirmation.
Treat these statuses as proposed until confirmed.
Analytics Provider
Analytics functionality is required, but the provider and final event catalogue are pending selection/approval.
Provider selection must remain pending.
2.6 Pending Product Decisions Affecting Implementation
Purpose: To identify product decisions that are not yet finalized but may affect architecture, database design, API contracts, security, privacy, integrations or implementation scope.
The following questions are recorded as pending in the PRD and must be resolved before finalizing their dependent technical implementation.
2.6.1 Privacy, Data Retention & Backup
PRD Reference
Pending Decision
Technical Impact
O1
What personal information will be collected from registered users, visitors and enquiry submissions?
Database schema, data minimization and privacy design.
O2
What should the final Privacy Policy explain about data collection, usage and sharing?
Privacy Policy content and consent implementation.
O3
How long should user accounts, comments, enquiries, analytics records and issue reports be retained?
Data retention and deletion policies.
O4
What should happen when a user requests account deletion or personal data removal?
Account deletion and data removal workflow.
O5
What database backup frequency and retention period should be followed?
Backup scheduling and recovery planning.
O6
Where should backup copies be stored, and who should have access to them?
Backup storage and access control.
O7
What database restoration and disaster recovery process should be followed?
Recovery procedures and operational planning.
O8
What analytics consent, cookie notice and privacy controls will be required?
Consent handling and tracking configuration.
2.6.2 Issue Reporting Workflow
PRD Reference
Pending Decision
Technical Impact
O9
Will guests and logged-in users both be allowed to submit issue reports?
Authentication and authorization rules for issue submission.
O10
Which fields should the issue report form contain, such as title, description, affected page and attachments?
Form schema, API validation and database structure.
O11
Which final statuses should administrators use for issue reports?
Issue status model and workflow.
O12
Should users receive an acknowledgement or status update after submitting a report?
Notification and communication integration.
O13
Should administrators be able to add internal notes, assign reports and filter them by status or date?
Admin workflow, data model and dashboard filters.
2.6.3 Analytics
PRD Reference
Pending Decision
Technical Impact
O14
Which free analytics provider or solution will be selected?
Third-party integration and configuration.
O15
Which engagement events should be included, such as page views, section engagement, scroll depth, time on page and navigation paths?
Analytics event catalogue and tracking implementation.
O16
Should session recordings or heatmaps be included, if supported and approved?
Analytics provider capability, privacy and consent requirements.
O17
Which reports, date filters and comparison options should be available in the Admin Panel?
Analytics dashboard and reporting APIs.
2.6.4 Other Pending Decisions
PRD Reference
Pending Decision
Technical Impact
O18
What is the final Admin password recovery and account recovery process?
Admin authentication and account recovery workflow.
O19
What should happen when a Google-authenticated user is blocked, deactivated or requests account deletion?
User account status and authorization logic.
O20
What maximum file sizes and file formats will be allowed for uploads and issue report attachments?
Upload validation, storage limits and media configuration.
O21
Should www.abufazal.com redirect to abufazal.com, or should another canonical URL be selected?
DNS, redirects and SEO configuration.
O22
What monitoring, error notifications and incident recovery arrangements are required?
Monitoring tools, alerting and recovery procedures.
O23
Should newsletter subscription and scheduled publishing be included in the current release or postponed?
Feature scope, scheduling logic and third-party integration.
2.6.5 Technical Decisions Requiring Separate Approval
The PRD confirms the overall technology and infrastructure baseline, but some detailed implementation choices must be finalized in the relevant TRD sections.
Technical Area
Current Status
TRD Reference
Frontend framework and version
Must be verified against the approved implementation/repository.
Section 5
TypeScript or JavaScript
Must be verified or formally selected.
Section 5
Database driver / ODM
Detailed implementation choice to be documented.
Section 5, 7
Frontend and backend folder structure
To be documented from the approved monorepo architecture.
Section 6
API endpoint naming and request/response contracts
To be finalized in API design.
Section 8
Admin session and token/cookie strategy
To be finalized in authentication design.
Section 9
Rich text editor
Required editor behaviour is defined; exact library selection must be documented.
Section 5, 10
Analytics provider
Pending owner selection.
Section 12
File size and allowed formats
Pending owner confirmation.
Section 12, 13
Backup and recovery configuration
Pending owner confirmation.
Section 17
Monitoring and alerting solution
Pending owner confirmation.
Section 15, 17
2.6.6 Decision Management Rules
Confirmed PRD decisions must be treated as the baseline for technical implementation.
Pending decisions must not be presented as finalized requirements.
Proposed technical solutions must be labelled Proposed until approved.
Any conflict between PRD sections must be documented and resolved with the project owner.
Any change affecting scope, security, privacy, architecture, cost or user experience must be recorded through the change-management process.
Once a pending decision is approved, its final decision, approval date and affected TRD sections must be updated.
Technical implementation must preserve the original PRD Functional Requirement IDs for traceability.
Section Completion Rule: This section is considered complete when all original PRD requirements are traceable, approved scope and access boundaries are documented, confirmed technology constraints are recorded, and pending decisions are clearly separated from confirmed decisions.
3. Document Control, Sources & Traceability
3.1 Document Information
Field
Details
Document Name
My Portfolio – Technical Requirements Document (TRD)
Document Owner
Abu Fazal
Version
0.0.1
Created Date
06 November 2026
Last Updated
06 November 2026
Document Status
Draft
Related Document
MyPortfolio_PRD_Audited_Clean.docx
Project
Personal Portfolio Website
3.2 Revision History
This table records changes made to the TRD document.
Version
Change Description
Date
Status
0.0.1
Initial TRD draft created, including document structure and technical planning.
06 November 2026
Draft
0.0.2
To be updated after the first review and required corrections.
Pending
Pending
1.0.0
To be updated after final review and approval.
Pending
Pending
Versioning Rules:
0.0.x – Initial drafting and internal changes.
0.x.0 – Major draft updates and technical review.
1.0.0 – First approved TRD version.
Further versions will be updated whenever approved technical requirements change.
3.3 Reference Documents & Approved Sources
The following sources will be used to prepare, verify and maintain the technical requirements.
Reference ID
Source Document / Resource
Purpose
Source Status
REF-001
MyPortfolio_PRD_Audited_Clean.docx
Approved product scope, functional requirements, user roles, user flows and acceptance criteria.
Primary Reference
REF-002
My Portfolio – Figma Design File
Page layouts, UI components, responsive screens, interactions and visual states.
Design Reference
REF-003
GitHub Repository
Source code, existing implementation, dependencies and repository structure.
To Be Verified
REF-004
Project Technical Decisions
Confirmed technology, hosting, database, authentication and integration decisions recorded in the PRD.
PRD Reference
REF-005
Official Technology Documentation
Technical implementation guidance for selected frameworks, libraries, APIs and services.
Supporting Reference
REF-006
Deployment & Environment Configuration
Hosting, domain, environment variables and deployment configuration.
To Be Verified
Source Priority Rules:
PRD is the primary source for product scope and functional requirements.
Figma is the primary visual reference for screen layouts and UI behaviour.
Actual GitHub code is the source for verifying existing implementation.
Approved technical decisions define the technical implementation constraints.
Official documentation is used for technical guidance and compatibility verification.
If two sources conflict, the discrepancy must be recorded and reviewed instead of silently changing an approved requirement.
3.4 PRD Requirement-to-Module Mapping
This mapping connects PRD Functional Requirements (FRs) to their corresponding technical modules.
PRD Requirement ID
Requirement Area
Related Technical Module
TRD Section
FR-001 – FR-008
Global Layout, Navigation, Theme, Responsive Design and UI States
Layout, Navigation, Theme and UI State Modules
10, 11
FR-009 – FR-016
Home Page and Enquiry Form
Home and Enquiry Modules
10, 11
FR-017 – FR-022
About Page and Professional Information
About Module
10, 11
FR-023 – FR-030
Projects Listing and Project Details
Project Module
10, 11
FR-031 – FR-035
Contact Information, Contact Form and Map
Contact and Enquiry Modules
8, 10, 12
FR-036 – FR-038
User Login, Admin Login and Logout
Authentication and Session Modules
8, 9
FR-039 – FR-044
Journal Listing, Categories, Search and Pagination
Journal Listing Module
10, 11
FR-045 – FR-052
Journal Article, TOC, Code Blocks, Likes and Comments
Journal Article and Interaction Modules
8, 10, 11
FR-053 – FR-058
Admin Access and Project Management
Admin Authentication and Project Management Modules
9, 10
FR-059 – FR-064
Admin Journal and Content Management
Journal Management Module
10
FR-065 – FR-066
Books and Notes
Resource Management Module
10
FR-067 – FR-068
Comment Moderation and Admin Account Controls
Comment Moderation and Admin Account Modules
9, 10
FR-069 – FR-070
Validation and Role-Based Access
Validation, Authorization and Access Control Modules
8, 9, 13
FR-071 – FR-074
Data Persistence, Metadata, Accessibility and Browser Compatibility
Data, SEO, Accessibility and Compatibility Modules
7, 11, 14
3.4.1 Additional Functional Requirement Mapping
Requirement ID
Requirement Area
Related Technical Module
FR-CONTENT-01
Central Content Source
Content Management
FR-AUTH-01
Authentication Before Likes and Comments
Authentication and Authorization
FR-RESOURCE-01
Free and Paid Resource Access
Resource Access Control
FR-ANALYTICS-01 – FR-ANALYTICS-03
Website Analytics and Reports
Analytics and Reporting
FR-REPORT-01 – FR-REPORT-04
Issue Reporting and Management
Issue Reporting
FR-CONFIG-01
Environment Configuration
Configuration Management
FR-DEPLOY-01 – FR-DEPLOY-02
Monorepo and Vercel Deployment
Deployment and Infrastructure
FR-PRIVACY-01 – FR-PRIVACY-03
Privacy and User Data Protection
Privacy and Data Protection
FR-USER-01
Active User Definition
User Management and Analytics
FR-FILTER-01
Separate Filter Definitions
Filtering Module
FR-404-01
Not Found Page
Routing and Error Handling
Note: All original PRD requirement IDs must remain traceable. The mapping above identifies the relevant technical areas; detailed implementation and testing references will be maintained in their respective TRD sections.
3.5 Figma Screen-to-Frontend Mapping
This table connects the approved Figma screens with their planned frontend routes and modules.
Figma Screen / Page
Planned Frontend Route
Frontend Module
Screen Coverage
Home – Desktop
/
Home Page
Desktop
Home – Mobile
/
Home Page
Mobile
About – Desktop
/about
About Page
Desktop
About – Mobile
/about
About Page
Mobile
Work / Projects – Desktop
/work
Projects Listing
Desktop
Work / Projects – Mobile
/work
Projects Listing
Mobile
Project Details
/work/:slug
Project Details
To Be Designed / Added
Journal – Desktop
/journal
Journal Listing
Desktop
Journal – Mobile
/journal
Journal Listing
Mobile
Journal Article Details – Desktop
/journal/:slug
Journal Article
Desktop
Journal Article Details – Mobile
/journal/:slug
Journal Article
Mobile
Contact – Desktop
/contact
Contact Page
Desktop
Contact – Mobile
/contact
Contact Page
Mobile
Login
/login
Authentication Page
Design Status To Be Verified
Admin Panel
/admin
Admin Dashboard and Management
Desktop Design
Admin Panel – Mobile
/admin
Admin Dashboard and Management
Mobile Design To Be Verified
Responsive Implementation Notes:
Desktop and mobile screens will use the same page content and corresponding frontend routes.
Responsive layouts will be implemented for intermediate tablet sizes and other screen widths, even where a separate tablet Figma screen is not available.
The project details page will be mapped when its Figma design is added.
Admin sub-routes will be finalized according to the approved admin navigation and implementation structure.
The Figma file will remain the visual reference; the actual frontend implementation must be verified separately.
3.6 Unresolved Discrepancies & Clarification Records
Any conflict, missing information or unclear requirement must be recorded before final implementation.
Issue ID
Discrepancy / Pending Clarification
Related Source
Required Action
Status
DIS-001
Admin login is described as Admin Email and Password in one FR title, while confirmed project decisions specify Admin ID/Username and Password.
PRD
Confirm the final admin login identifier and align the requirement wording.
Pending
DIS-002
Free Books/Notes access is described as public in confirmed decisions, but one assumption states login is mandatory.
PRD
Confirm the final access rule and correct the conflicting assumption.
Pending
DIS-003
Newsletter subscription is optional and requires release-scope confirmation.
PRD
Confirm whether it is included in the initial release.
Pending
DIS-004
Reading progress functionality is proposed.
PRD
Confirm whether it is required for the initial release.
Pending
DIS-005
Analytics provider and exact tracking events are not finalized.
PRD
Confirm provider, event scope and privacy requirements.
Pending
DIS-006
Issue reporting workflow, statuses and notifications require confirmation.
PRD
Approve the issue reporting workflow and status definitions.
Pending
DIS-007
Project Details Figma screen is planned for a later design update.
Figma
Add and approve the screen before final UI implementation.
Pending
DIS-008
Separate tablet Figma screens are not currently confirmed.
Figma
Follow the approved responsive rules and verify tablet layouts during implementation.
Pending
3.7 Approval & Decision Records
Important technical or product decisions must be recorded with their approval status.
Decision ID
Decision / Change
Decision Owner
Approval Date
Status
DEC-001
Initial PRD scope and requirements will be used as the product baseline.
Project Owner
To be filled
Confirmed in PRD
DEC-002
Vercel will be used for project deployment.
Project Owner
To be filled
Confirmed in PRD
DEC-003
MongoDB Atlas Free will be used initially.
Project Owner
To be filled
Confirmed in PRD
DEC-004
Google-only login will be used for regular users.
Project Owner
To be filled
Confirmed in PRD
DEC-005
Cloudinary will be used for media storage.
Project Owner
To be filled
Confirmed in PRD
DEC-006
Conflicting requirements listed in Section 3.6 require clarification.
Project Owner
Pending
Pending
Approval Rules:
Confirmed decisions must be supported by the approved PRD or an explicit project-owner approval.
Proposed decisions must not be treated as final implementation requirements.
Pending decisions must be resolved before the affected feature is finalized.
Every approved change must be recorded in the revision history.
Any change affecting existing requirements must also update the relevant requirement-to-module mapping.
3.8 Traceability Maintenance Rules
Every PRD Functional Requirement must have a corresponding technical module or a documented reason why it is not applicable.
Every Figma screen must be linked to its planned frontend route and module.
Technical implementation status must be verified against the actual source code.
Missing screens, unclear requirements and conflicting decisions must remain documented until resolved.
When an approved requirement changes, its technical mapping and related TRD sections must also be reviewed.
Revision history and approval records must be updated whenever an approved change is introduced.
End of Section 3
4. System Architecture
4.1 Architecture Overview
The My Portfolio website will use a single GitHub monorepo architecture containing the frontend and backend applications.
The frontend will be developed using React 19 and Vite 8 with JavaScript. React Router DOM 7 will manage application routing, Zustand will handle client-side state management, and Axios with TanStack Query will manage API communication and server-state operations.
The backend will use Node.js 20 and Express 5 to provide RESTful APIs. The backend will follow a feature-based folder structure, including feature-based middleware organization.
MongoDB Atlas Free will be used initially for application data storage, while Cloudinary will handle media storage and delivery. Google Sign-In will be used for regular user authentication, and JWT (JSON Web Token) will be used for application authentication and authorization.
The frontend and backend will be deployed through Vercel. The production backend must follow Vercel's supported request/function execution model.
4.1.1 High-Level System Flow
Browser → React Frontend → Express REST API → MongoDB Atlas
External Services:
Google – Regular user authentication.
Cloudinary – Media storage and delivery.
Vercel – Frontend hosting and backend execution.
4.2 Architecture Style
The application will use a single-monorepo architecture with a feature-based backend organization and a Vercel-compatible deployment model.
Architecture Element
Technology / Approach
Status
Repository Structure
Single GitHub Monorepo
Confirmed
Frontend Framework
React 19
Confirmed
Frontend Build Tool
Vite 8
Confirmed
Programming Language
JavaScript
Confirmed
Frontend Routing
React Router DOM 7
Confirmed
State Management
Zustand
Confirmed
API Client
Axios
Confirmed
Server State Management
TanStack Query
Confirmed
Backend Runtime
Node.js 20
Confirmed
Backend Framework
Express 5
Confirmed
API Architecture
REST API
Confirmed
Backend Organization
Feature-based folder structure
Confirmed
Middleware Organization
Feature-based middleware folder structure
Confirmed
Database
MongoDB Atlas Free initially
Confirmed
Authentication
Google Sign-In + JWT
Confirmed
Media Storage
Cloudinary
Confirmed
API Documentation
Swagger
Confirmed
Deployment Platform
Vercel
Confirmed
4.3 System Component Responsibilities
4.3.1 Frontend Application
Technology: React 19, Vite 8 and JavaScript.
The frontend application will be responsible for:
Rendering public website pages and user interfaces.
Managing navigation through React Router DOM 7.
Displaying Home, About, Work, Project Details, Journal, Journal Article Details and Contact pages.
Providing Login and Admin Panel interfaces.
Managing client-side application state using Zustand.
Managing API requests using Axios.
Managing server-state fetching, caching and synchronization using TanStack Query.
Handling user interactions, forms and client-side validation.
Displaying loading, success, error and empty states.
Providing responsive layouts and Light/Dark theme functionality.
4.3.2 Backend Application
Technology: Node.js 20 and Express 5.
The backend application will be responsible for:
Providing REST API endpoints.
Processing frontend API requests.
Implementing application business logic.
Performing server-side validation.
Managing authentication and authorization operations.
Enforcing role-based access restrictions.
Performing database operations through the approved database integration.
Coordinating communication with Google and Cloudinary.
Managing application data and related operations.
Returning standardized API responses and errors.
Backend Organization:
The backend will follow a feature-based folder structure. Related routes, controllers, services, middleware and other feature-specific files will be organized according to their respective application features.
The exact directory tree will be documented in Section 6 – Repository & Code Organization.
4.3.3 Database
Technology: MongoDB Atlas Free initially.
MongoDB Atlas will store application data, including:
User account and authentication-related records.
Admin-related application records.
Projects and project details.
Journal articles and related content.
Journal likes and comments.
Books and Notes metadata.
Contact enquiries.
Issue reports.
Other records required by approved functional requirements.
The exact collections, schemas, validation rules, relationships and indexes will be documented in Section 7 – Database & Data Architecture.
4.3.4 Media Storage
Service: Cloudinary.
Cloudinary will be used for:
Storing project images and media.
Storing Journal article images.
Managing uploaded media assets.
Providing media URLs for frontend display.
Supporting media management functionality.
The exact upload method, file restrictions, access rules and deletion workflow will be documented in Section 12 – External Integrations and Section 13 – Security, Privacy & Data Protection.
4.4 Request and Response Flow
The application will use Axios to communicate with the backend REST API. TanStack Query will manage server-state operations such as data fetching, caching and synchronization.
4.4.1 Standard Request-Response Flow
The visitor opens a website page through the browser.
The React frontend renders the requested page.
When application data is required, the frontend initiates an API request.
Axios sends the request to the relevant Express REST API endpoint.
Express receives the request and processes the applicable middleware.
The backend performs the required validation and authorization checks.
The backend communicates with MongoDB Atlas when database operations are required.
MongoDB Atlas returns the requested data or operation result.
Express prepares the appropriate API response.
Axios receives the response and TanStack Query updates the relevant server state.
React displays the updated information in the user interface.
Request Flow:
Browser → React → Axios → Express REST API → MongoDB Atlas
Response Flow:
MongoDB Atlas → Express REST API → Axios → TanStack Query → React UI
4.4.2 API Base URL
Production API Base URL:
https://abufazal.com/api/
The application will use endpoint-wise REST API routes.
API versioning will not be used by default. If API versioning is introduced later, version 1 (v1) will be used.
Swagger will be used for API documentation.
The exact endpoints, HTTP methods, request parameters, response formats and error structures will be documented in Section 8 – API Design & Contracts.
4.5 Authentication Flow
The application will support separate authentication flows for regular users and administrators.
4.5.1 Regular User Authentication – Google Sign-In + JWT
Authentication Method: Sign in with Google.
Token Strategy: JWT (JSON Web Token).
High-level authentication flow:
The user opens the Login page.
The user selects the Sign in with Google option.
The approved Google Sign-In flow is initiated.
Google provides the authentication result to the application.
The backend verifies the Google authentication credential or token using the approved verification method.
After successful verification, the application generates or issues its JWT.
The application establishes the authenticated user state.
Authenticated users can access features requiring login, including Journal Likes and Comments.
Access Rules:
Guests can read published Journal articles.
Google authentication is required before liking articles.
Google authentication is required before commenting.
Protected user functionality must require valid authentication.
Pending Implementation Details:
Google authentication library or implementation method.
Backend Google token verification configuration.
JWT signing configuration and expiry.
JWT storage strategy.
Refresh token strategy, if required.
4.5.2 Admin Authentication
Authentication Method: Separate Admin ID/Username + Password.
High-level authentication flow:
The administrator opens the Admin Login page.
The administrator enters the approved Admin ID/Username and Password.
The login request is submitted to the backend.
The backend verifies the credentials using the approved admin authentication mechanism.
On successful verification, the application establishes the admin authentication state using the approved JWT strategy.
The administrator receives access to authorized Admin Panel functionality.
Unauthorized users must not access protected admin resources.
Security Requirements:
Admin authentication must remain separate from regular Google user authentication.
Passwords must not be stored in plain text.
Protected admin APIs must verify authentication and authorization.
Unauthorized requests must be rejected.
The exact password hashing, JWT configuration, token storage, session handling and account recovery implementation will be documented in Section 9 – Authentication, Authorization & Sessions.
4.6 External Service Communication
The application will communicate with the following external services.
Service
Purpose
Communication Responsibility
Google
Regular user authentication
Google Sign-In and authentication verification
Cloudinary
Media storage and delivery
Application media integration
MongoDB Atlas
Application data storage
Backend database operations
Vercel
Hosting and backend execution
Frontend deployment and backend request/function execution
4.6.1 Google Authentication Communication
The frontend will initiate the approved Google Sign-In flow.
The authentication result will be handled by the application.
The backend will verify the Google authentication credential or token using the finalized method.
The application will use JWT for its authenticated application access.
4.6.2 Cloudinary Communication
Media-related operations will be coordinated through the application backend and approved Cloudinary integration.
Cloudinary will store and deliver approved media assets.
Media URLs will be used where required by the frontend.
The exact upload method and credential configuration are subject to implementation approval.
4.6.3 MongoDB Atlas Communication
The backend will communicate with MongoDB Atlas.
Database operations will be performed through the approved database integration.
Database credentials must remain private and must not be exposed in frontend code.
4.6.4 External Service Security
Sensitive API credentials must not be committed to GitHub.
Private service credentials must not be exposed in frontend code.
Environment variables must be configured securely.
External service failures must be handled appropriately.
Sensitive internal errors must not be exposed to public users.
4.7 Vercel Serverless Execution Considerations
The frontend and backend will be deployed through Vercel. The backend must be compatible with Vercel's supported request/function execution model.
The following considerations will apply:
Backend request handling must follow the supported Vercel execution model.
Production architecture must not depend on an always-running backend server.
Production code must not assume that a fixed application port will remain available.
Database connections must be managed appropriately for the execution environment.
Environment variables must be configured through the deployment environment.
API handlers must return responses within the platform's execution constraints.
External service failures and execution errors must be handled appropriately.
Local development and production deployment configurations must be maintained separately.
The frontend and backend must be configured to work with the production API base URL.
The exact Vercel project configuration, function entry point, routing and deployment settings will be documented in Section 17 – Deployment, Environments & Recovery.
4.8 High-Level System Architecture Diagram
The following diagram represents the planned relationship between the main system components.
flowchart TD
A[Visitor / Admin] --> B[Browser]
B --> C[React 19 Frontend]
C --> D[Axios + TanStack Query]
D <--> E[Node.js 20 + Express 5 REST API]
E <--> F[(MongoDB Atlas)]
E <--> G[Google Sign-In Integration]
E <--> H[Cloudinary]
I[Vercel Platform] -.-> C
I -.-> E
J[Swagger API Documentation] -.-> E
Diagram Explanation:
React 19 provides the frontend user interface.
Axios handles API communication.
TanStack Query manages server-state operations.
Node.js and Express provide the REST API.
MongoDB Atlas stores application data.
Google provides the regular user authentication service.
Cloudinary manages media storage and delivery.
Vercel hosts the frontend and executes the backend using its supported deployment model.
Swagger provides API documentation.
4.9 Data-Flow Diagram
The following diagram represents the high-level movement of application data.
flowchart TD
A[User / Admin] --> B[React Frontend]
B --> C[Axios API Client]
C --> D[Express REST API]
D --> E{Request Type}
E -->|Application Data| F[(MongoDB Atlas)]
E -->|Authentication| G[Google Authentication]
E -->|Media Operation| H[Cloudinary]
F --> D
G --> D
H --> D
D --> I[Standard API Response]
I --> C
C --> J[TanStack Query]
J --> K[React UI Update]
K --> L[Browser]
Data-Flow Rules:
Frontend API requests will be sent through Axios.
Backend operations will be processed through Express.
Application data will be stored and retrieved through MongoDB Atlas.
Google authentication will follow the approved Google Sign-In integration.
Media operations will use the approved Cloudinary integration.
Backend responses will be returned to the frontend through the REST API.
TanStack Query will manage the relevant server-state updates.
Diagram Note: These diagrams describe the planned logical architecture. They do not represent a verified deployment configuration or finalized implementation of every integration.
4.10 Architecture Decisions & Pending Items
4.10.1 Confirmed Technical Decisions
ID
Decision
Confirmed Approach
ARC-001
Repository
Single GitHub Monorepo
ARC-002
Frontend
React 19
ARC-003
Build Tool
Vite 8
ARC-004
Programming Language
JavaScript
ARC-005
Routing
React Router DOM 7
ARC-006
State Management
Zustand
ARC-007
API Client
Axios
ARC-008
Server State
TanStack Query
ARC-009
Backend Runtime
Node.js 20
ARC-010
Backend Framework
Express 5
ARC-011
API Architecture
REST API
ARC-012
API Base URL
https://abufazal.com/api/
ARC-013
API Documentation
Swagger
ARC-014
Backend Organization
Feature-based folder structure
ARC-015
Middleware Organization
Feature-based middleware folder structure
ARC-016
Database
MongoDB Atlas Free initially
ARC-017
Media Storage
Cloudinary
ARC-018
Regular User Authentication
Google Sign-In
ARC-019
Application Token Strategy
JWT
ARC-020
Admin Authentication
Separate Admin ID/Username + Password
ARC-021
Deployment
Vercel
ARC-022
API Versioning
No versioning by default; if introduced, use v1
4.10.2 Pending Technical Decisions
The following details have not yet been finalized and must be confirmed before the affected implementation is treated as approved.
ID
Pending Item
Required Clarification
P-ARC-001
Google Authentication Implementation
Final Google Sign-In library and backend verification method
P-ARC-002
JWT Configuration
Signing configuration, expiry and refresh strategy
P-ARC-003
JWT Storage
Secure token storage strategy
P-ARC-004
Admin Authentication
Exact admin credential verification and JWT implementation
P-ARC-005
Database Driver
Mongoose or MongoDB Native Driver
P-ARC-006
Database Connection
Connection initialization and reuse strategy
P-ARC-007
API Response Structure
Exact standardized success response JSON
P-ARC-008
API Error Structure
Exact standardized error response JSON
P-ARC-009
API Pagination
Pagination and filtering implementation
P-ARC-010
Swagger Configuration
OpenAPI version and documentation route
P-ARC-011
Cloudinary Upload
Exact upload method and file restrictions
P-ARC-012
Vercel Backend Configuration
Express entry point and function configuration
P-ARC-013
Production Routing
Final frontend and backend routing configuration
P-ARC-014
Environment Configuration
Exact development and production environment variables
P-ARC-015
Architecture Validation
Verification against the actual repository and deployment
4.10.3 Architecture Change Management
Confirmed architecture decisions must be maintained as the project baseline.
Proposed decisions must not be treated as approved implementation requirements.
Pending technical decisions must be resolved before finalizing their affected implementation.
Changes to frontend, backend, database, authentication or deployment architecture must be documented.
Any approved architectural change must be reflected in the relevant TRD sections.
Architecture diagrams must be updated when the actual approved system structure changes.
5. Technology Stack & Dependencies
5.1 Purpose
This section defines the technologies, frameworks, libraries, development tools, external services, and dependencies selected or proposed for the MyPortfolio application.
It separates PRD-confirmed decisions, user-selected technical choices, proposed packages, and implementation details that still require verification.
5.2 Technology Stack Overview
Technology
Purpose
Status / Notes
React 19
Frontend UI framework
Selected
Vite 8
Frontend build tool and development server
Selected
JavaScript
Frontend and backend programming language
Confirmed
React Router DOM 7
Client-side routing
Selected
Zustand
Global client-side state management
Selected
Tailwind CSS
Styling and responsive UI
Selected
Shadcn UI
Reusable UI components
Selected
Axios
HTTP requests to backend APIs
Selected
TanStack Query
Server-state and API data management
Selected
Motion
React animations and transitions
Selected
Lucide React
General interface icons
Selected
React Icons
Social and brand icons
Selected
React Hook Form
Frontend form handling
Selected
Zod
Frontend and backend data validation
Selected
@hookform/resolvers
React Hook Form and Zod integration
Selected
React Toastify
Success, error and information notifications
Selected
TipTap
Journal rich text editor
Selected
React PDF
PDF document viewing
Selected
React Helmet Async
Dynamic SEO metadata management
Selected
Node.js 20
Backend runtime
Confirmed
Express 5
Backend REST API framework
Confirmed
MongoDB Atlas
Cloud database
Confirmed in PRD
Mongoose
MongoDB object modelling and database access
Selected
JWT
Authentication token strategy
Selected
google-auth-library
Google credential/token verification
Selected
bcryptjs
Admin password hashing
Selected
Cloudinary
Image and media storage and delivery
Confirmed in PRD
Sharp
Server-side image processing
Selected
Resend
Transactional email service
Selected
Cloudflare Turnstile
CAPTCHA and bot protection
Selected
TanStack Table
Admin data table management
Recommended; selection pending
Vercel
Frontend and backend deployment
Confirmed in PRD
GitHub
Source code repository and version control
Confirmed
Hostinger
Domain management and DNS configuration
Confirmed
npm
Package management
Selected
VS Code
Code editor
Selected
Windows 11
Development operating system
Confirmed
VS Code Integrated Terminal
Development terminal
Confirmed
5.3 Frontend Technology
The frontend will use React 19 with Vite 8 and JavaScript.
React Router DOM 7 will manage application routes.
Zustand will manage client-side global state.
Axios will handle HTTP requests.
TanStack Query will manage server-side data fetching, caching and synchronization.
Tailwind CSS and Shadcn UI will support styling and reusable components.
Motion will handle animations, transitions and interactive effects.
Lucide React and React Icons will provide interface and brand icons.
React Hook Form with Zod will handle form state and validation.
React Toastify will display application notifications.
TipTap will provide rich text editing functionality in the Journal Admin Panel.
React PDF will display supported PDF documents.
React Helmet Async will manage page-level SEO metadata.
Status: Selected technical stack. Actual package installation and versions require repository verification.
5.4 Backend Technology
The backend will use Node.js 20 and Express 5 with JavaScript.
Express will provide REST API functionality.
Backend modules will follow a feature-based folder structure.
Middleware will follow a feature-based organization.
Axios will not be used as a backend server framework; it is a frontend HTTP client.
Zod will validate incoming API request data.
JWT will support the application's authentication strategy.
bcryptjs will hash admin passwords.
express-rate-limit will provide API rate limiting.
dotenv will manage local environment variables.
cors will configure cross-origin access.
helmet will provide HTTP security headers.
API Base URL: https://abufazal.com/api/
API Documentation:
OpenAPI 3.1 specification.
Swagger UI Express.
Swagger JSDoc.
Documentation route: /api-docs.
API Versioning: No version prefix by default. /v1 may be introduced if versioning is adopted later.
Standard Success Response:
{
"success": true,
"message": "Request completed successfully",
"data": {},
"meta": {}
}
The meta property is optional and may contain pagination or additional response information.
Standard Error Response:
{
"success": false,
"message": "Validation failed",
"error": {
"code": "VALIDATION_ERROR",
"details": []
}
}
Sensitive internal information, database errors and stack traces must not be exposed in API responses.
Status: Main backend technologies and API conventions selected. Package installation and implementation require verification.
5.5 Database Technology
Database: MongoDB Atlas Free Tier.
Database Access: Mongoose.
MongoDB Atlas will provide cloud database hosting.
Mongoose will manage database models, schemas and queries.
The application will initially use the available free tier.
Database capacity can be upgraded when application requirements increase.
Pending implementation details:
Database connection reuse strategy for Vercel serverless functions.
Connection pooling configuration.
Schema validation and indexing strategy.
Backup and recovery configuration.
5.6 Authentication and Security Dependencies
The application will support separate authentication flows for regular users and administrators.
Regular User Authentication:
Google Sign-In.
google-auth-library for Google credential/token verification.
JWT-based authentication.
HttpOnly and Secure cookies for token storage.
Access Token expiry: 30 minutes.
Refresh Token expiry: 30 days.
Admin Authentication:
Separate Admin ID/Username and Password login.
bcryptjs for password hashing.
Separate admin authentication and authorization policies.
Selected security approach:
Access and Refresh Token strategy.
Refresh token rotation and revocation are recommended.
Logout should invalidate the applicable refresh session.
Secrets must remain in server-side environment variables.
Pending decisions:
Admin token expiry and session policy.
Cookie SameSite and domain configuration.
CORS and CSRF protection strategy.
Refresh token storage and revocation implementation.
5.7 Media Storage and Image Processing
Media Service: Cloudinary.
Upload Strategy: Direct Signed Upload.
Upload workflow:
Frontend requests upload signature from the backend.
Backend generates signed upload parameters.
Frontend uploads the file directly to Cloudinary.
Backend/database stores verified file metadata and the resulting media URL.
Image Processing:
Cloudinary transformations will handle image resizing, format conversion, quality optimization and delivery.
Sharp will be used for additional server-side image processing when required.
Sharp processing is separate from the direct signed upload workflow.
File Size Limits:
File Type
Maximum Size
JPG / PNG / WebP
10 MB
SVG
2 MB
PDF
50 MB
GIF
5 MB
Video
Not supported
Additional requirements:
Backend must validate file type and size.
File extensions alone must not be trusted.
SVG sanitization must be considered.
Cloudinary API secrets must never be exposed to the frontend.
Pending: Cloudinary SDK configuration, upload preset/signature implementation and Sharp processing workflow.
5.8 Hosting and Deployment
Service
Purpose
Status
Vercel
Frontend and backend hosting
Confirmed
GitHub
Source code repository
Confirmed
MongoDB Atlas
Cloud database hosting
Confirmed
Hostinger
Domain management and DNS
Confirmed
Cloudinary
Media storage and delivery
Confirmed
Deployment Architecture:
Frontend and backend will be maintained in a single GitHub monorepo.
Vercel will host the frontend and backend.
The production domain will be https://abufazal.com.
Hostinger will manage the domain and DNS records pointing to Vercel.
Backend implementation must follow Vercel's supported serverless execution model.
No always-running production server or fixed production port should be assumed.
Pending:
Vercel serverless entry point and routing configuration.
Production environment variable setup.
Database connection reuse and deployment configuration.
Domain canonicalization and www redirect policy.
5.9 Third-Party Services and Dependencies
Package / Service
Purpose
Status
Resend
Contact and enquiry notification emails
Selected
Cloudflare Turnstile
CAPTCHA and automated bot protection
Selected
express-rate-limit
API rate limiting
Selected
Sharp
Server-side image processing
Selected
Swagger UI Express
Interactive API documentation
Selected
Swagger JSDoc
API documentation generation
Selected
OpenAPI 3.1
API specification
Selected
Postman
API testing
Selected
Swagger UI
API testing and documentation access
Selected
Vitest
Automated testing
Selected
React Testing Library
Frontend component testing
Selected
Supertest
Backend API testing
Selected
jsdom
Browser-like testing environment
Recommended
ESLint
Code quality and linting
Selected
Prettier
Code formatting
Selected
Additional integration requirements:
Resend requires verified sender/domain configuration.
Cloudflare Turnstile tokens must be verified on the backend.
Rate limiting must use a suitable shared/persistent store if required by the production serverless architecture.
API secrets and service credentials must remain server-side.
5.10 Package and Version Management Strategy
npm will be used as the package manager.
package.json will define application dependencies and scripts.
package-lock.json will maintain dependency lock information.
Both files must be committed to GitHub.
npm ci should be used in CI/deployment environments for reproducible dependency installation.
Dependency updates must be tested before production deployment.
Major package updates must not be introduced without compatibility checks.
Package versions must be recorded from the actual project configuration.
Status: Package management strategy selected. Exact installed versions are pending repository inspection.
5.11 Development Environment Requirements
Requirement
Configuration
Status
Operating System
Windows 11
Confirmed
Code Editor
Visual Studio Code
Selected
Terminal
VS Code Integrated Terminal
Confirmed
Backend Runtime
Node.js 20
Confirmed
Package Manager
npm
Selected
Version Control
Git
Selected
Repository Hosting
GitHub
Confirmed
API Testing
Postman and Swagger UI
Selected
Code Linting
ESLint
Selected
Code Formatting
Prettier
Selected
Git Branch Strategy:
main — production-ready code.
develop — development integration branch.
feature/* — new feature development.
fix/* — bug fixes.
Status: Selected workflow; actual repository branch configuration requires verification.
5.12 Pending Technical Decisions and Verification
Item
Current Status
Required Action
Admin Data Table Library
Pending
Decide whether to use TanStack Table
Package Versions
Pending
Verify actual package versions
Package Installation
Pending
Inspect package.json and package-lock.json
Admin Authentication Policy
Pending
Define admin token and session rules
Cookie and CORS Configuration
Pending
Finalize security settings
Database Connection Management
Pending
Define serverless connection strategy
Cloudinary SDK Configuration
Pending
Confirm SDK and signature implementation
Sharp Workflow
Pending
Define server-side processing requirements
Vercel Configuration
Pending
Verify serverless entry point and routing
Production Environment Variables
Pending
Define and configure required variables
Rate Limiting Store
Pending
Confirm production-compatible storage
Resend Domain Verification
Pending
Configure sender domain and email
Turnstile Verification
Pending
Configure frontend and backend verification
5.13 Implementation Verification Note
The technologies and libraries listed as Selected represent documented technical choices, not proof of installation or production implementation.
Before marking this section implementation-verified, inspect the actual GitHub repository, package.json, package-lock.json, environment configuration, deployment settings and integration code.
Any technology that has not been installed or verified must retain its Selected, Proposed or Pending status rather than being marked as Implemented.
6. Repository & Code Organization
Is section ka purpose MyPortfolio project ke repository structure, frontend/backend folder organization, file naming conventions aur code organization ko define karna hai.
Project ek Single GitHub Monorepo mein maintain hoga, jisme frontend aur backend completely separate rahenge.
6.1 Purpose
6.2 Repository Structure
Project ka root structure:
MyPortfolio/
│
├── frontend/
├── backend/
├── docs/
├── .gitignore
└── README.md
Folder/File
Responsibility
frontend/
React frontend application
backend/
Node.js + Express backend
docs/
Project documentation
.gitignore
Ignored files and folders
README.md
Project overview and setup instructions
Frontend aur backend ke dependencies aur package management alag rahenge.
6.3 Frontend Folder Structure
Frontend React + Vite application hoga. Feature-based organization follow ki jayegi, jabki routing, layouts, shared components, global state, API services aur assets centralized rahenge.
frontend/
│
├── public/
│   ├── favicon/
│   └── images/
│
├── src/
│   │
│   ├── app/
│   │   ├── router/
│   │   │   ├── index.jsx
│   │   │   ├── public.routes.jsx
│   │   │   ├── auth.routes.jsx
│   │   │   ├── admin.routes.jsx
│   │   │   └── route-guards.jsx
│   │   │
│   │   ├── providers/
│   │   ├── layouts/
│   │   │   ├── PublicLayout.jsx
│   │   │   ├── AuthLayout.jsx
│   │   │   └── AdminLayout.jsx
│   │   │
│   │   ├── config/
│   │   └── App.jsx
│   │
│   ├── features/
│   │   ├── home/
│   │   ├── about/
│   │   ├── work/
│   │   ├── journal/
│   │   ├── contact/
│   │   ├── auth/
│   │   └── admin/
│   │       ├── dashboard/
│   │       ├── projects/
│   │       ├── journal/
│   │       ├── posts/
│   │       ├── likes/
│   │       ├── comments/
│   │       ├── categories/
│   │       ├── books/
│   │       ├── notes/
│   │       ├── history/
│   │       ├── media/
│   │       ├── users/
│   │       ├── analytics/
│   │       └── issues/
│   │
│   ├── services/
│   │   └── api/
│   │       ├── client.js
│   │       ├── auth.api.js
│   │       ├── project.api.js
│   │       ├── journal.api.js
│   │       └── admin.api.js
│   │
│   ├── shared/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── utils/
│   │   └── store/
│   │       ├── auth.store.js
│   │       ├── theme.store.js
│   │       └── ui.store.js
│   │
│   ├── assets/
│   │   ├── images/
│   │   ├── icons/
│   │   ├── fonts/
│   │   └── styles/
│   │       └── tailwind.css
│   │
│   └── main.jsx
│
├── .env.example
├── vite.config.js
└── package.json
6.3.1 Feature Internal Structure
Har frontend feature apne related components, pages, hooks, utilities, schemas aur entry file ko maintain karega.
Example:
journal/
│
├── components/
├── pages/
│   ├── Journal.jsx
│   └── JournalArticleDetails.jsx
├── hooks/
├── utils/
├── schemas/
└── index.js
Ye structure required features mein follow hoga. Feature ke andar unnecessary folders create nahi kiye jayenge.
6.3.2 Admin Feature Structure
Admin Panel ek single frontend feature hoga. Iske andar individual modules separately organize honge, jaise Dashboard, Projects, Journal, Posts, Users, Media, Analytics aur Issues.
6.3.3 Frontend Organization Rules
Pages feature-based folders mein rahenge.
Routing app/router/ mein centralized rahegi.
Public, Auth aur Admin layouts centralized rahenge.
Shared components, hooks aur utilities shared/ mein rahenge.
API services services/api/ mein centralized rahengi.
Global Zustand stores shared/store/ mein rahenge.
Assets assets/ mein centralized rahenge.
Styling ke liye entire project mein Tailwind CSS use hoga.
Separate conventional CSS architecture maintain nahi ki jayegi. tailwind.css sirf Tailwind ki required entry file hogi.
6.4 Backend Folder Structure
Backend Node.js + Express application hoga. Feature-based architecture follow hogi. Application configuration, database setup, middleware aur error handling centralized rahenge.
backend/
│
├── src/
│   │
│   ├── app/
│   │   ├── config/
│   │   │   └── env.js
│   │   │
│   │   ├── database/
│   │   ├── middleware/
│   │   │
│   │   ├── errors/
│   │   │   ├── AppError.js
│   │   │   ├── error-handler.js
│   │   │   └── error-codes.js
│   │   │
│   │   └── app.js
│   │
│   ├── features/
│   │   ├── auth/
│   │   ├── projects/
│   │   ├── journal/
│   │   ├── users/
│   │   ├── contact/
│   │   └── admin/
│   │
│   ├── shared/
│   │   ├── utils/
│   │   ├── constants/
│   │   └── helpers/
│   │
│   ├── tests/
│   │   ├── auth/
│   │   ├── projects/
│   │   ├── journal/
│   │   └── users/
│   │
│   └── server.js
│
├── .env.example
└── package.json
6.4.1 Backend Feature Internal Structure
Har backend feature mein required controllers, services, routes, models, validators aur middleware separately organize honge.
Example:
auth/
│
├── controllers/
├── services/
├── routes/
├── models/
├── validators/
├── middleware/
└── index.js
Yahi organization Projects, Journal, Users aur other applicable features mein follow hogi.
6.4.2 Backend Admin Structure
Admin backend ek separate feature/module organization follow karega. Ismein Dashboard, Projects, Journal, Posts, Comments, Categories, Books, Notes, Media, Users, Analytics aur Issues jaise modules organize honge.
6.4.3 Backend Organization Rules
Feature-specific business logic usi feature ke andar rahega.
Controllers request handling manage karenge.
Services business logic manage karengi.
Routes API endpoints define karengi.
Models database schemas manage karenge.
Validators request data validation manage karenge.
Shared utilities, constants aur helpers shared/ mein rahenge.
Error handling app/errors/ mein centralized rahegi.
Tests tests/ folder mein feature-wise organize honge.
Application entry point server.js hoga.
6.5 Environment & Configuration Organization
Frontend aur backend ke environment examples aur configurations separate rahenge.
MyPortfolio/
│
├── frontend/
│   ├── .env.example
│   └── vite.config.js
│
├── backend/
│   ├── .env.example
│   └── src/
│       └── app/
│           └── config/
│               └── env.js
│
└── .gitignore
Rules:
Frontend aur backend ke environment variables separate maintain honge.
.env.example mein required variable names aur placeholder values hongi.
Actual .env files Git repository mein commit nahi hongi.
Sensitive credentials aur API secrets source code mein hardcode nahi honge.
.gitignore mein environment files aur generated dependencies ko exclude kiya jayega.
6.6 Documentation Organization
Project documentation root docs/ folder mein maintain hogi.
docs/
│
├── PRD/
├── TRD/
├── UI-UX/
└── Motion/
Har document apne respective folder mein maintain kiya jayega.
6.7 Naming Conventions
Item
Naming Convention
Example
React Components
PascalCase
ProjectCard.jsx
Pages
PascalCase
Journal.jsx
Hooks
camelCase with use
useAuth.js
Services
camelCase
auth.api.js
Controllers
camelCase
auth.controller.js
Models
PascalCase
User.model.js
Validators
camelCase
login.validator.js
Routes
camelCase
auth.routes.js
Zustand Stores
camelCase
auth.store.js
Utilities
camelCase
formatDate.js
Constants
UPPER_SNAKE_CASE
API_BASE_URL
Naming conventions ko consistently frontend aur backend mein follow kiya jayega.
6.8 Code Organization Guidelines
Single Responsibility Principle follow kiya jayega.
Feature-specific code ko unrelated features se separate rakha jayega.
Reusable code ko shared folders mein maintain kiya jayega.
Duplicate code avoid kiya jayega.
Centralized configurations ka use kiya jayega.
Unnecessary nested folders aur files create nahi ki jayengi.
Existing naming conventions follow hongi.
Frontend aur backend ke responsibilities separate rahenge.
Imports aur exports organized rahenge.
Code maintainable, reusable aur scalable rakha jayega.
6.9 Repository & Code Organization Status
Item
Status
Single GitHub Monorepo
Confirmed
Separate Frontend & Backend
Confirmed
Frontend Feature-Based Structure
Confirmed
Backend Feature-Based Structure
Confirmed
Centralized Routing & Layouts
Confirmed
Centralized API Services
Confirmed
Centralized Shared Components
Confirmed
Centralized Global State
Confirmed
Tailwind CSS
Confirmed
Centralized Backend Error Handling
Confirmed
Centralized Backend Tests
Confirmed
Separate Environment Configurations
Confirmed
Implementation Status: Planned. Repository aur folders abhi create nahi hue hain. Actual implementation ke time is structure ko project requirements aur selected technology stack ke against verify kiya jayega.
6.10 Section Completion
Section 6 defines the proposed repository structure, frontend and backend organization, feature boundaries, shared resources, environment configuration, naming conventions and code organization guidelines.
All 20 folder-structure decisions have been collected and incorporated into this section.
7. Database & Data Architecture
7.1 Purpose
This section defines the database architecture, collections, document structures, relationships, validation, indexing, data management, and backup strategy for MyPortfolio.
7.2 Database Selection & Connection
Item
Selected Technology
Database
MongoDB Atlas Free
Database Access
Mongoose
Backend
Node.js + Express
Data Format
BSON / JSON documents
Database Hosting
MongoDB Atlas
Confirmed decisions:
MongoDB Atlas Free tier will be used initially.
Mongoose is the selected ODM.
Available free-tier storage will be used; upgrade can be considered when required.
Proposed connection structure:
backend/src/app/config/database.js
import mongoose from "mongoose";
export const connectDatabase = async () => {
await mongoose.connect(process.env.MONGODB_URI);
console.log("Database connected");
};
The MongoDB connection URI must be stored in environment variables and must never be committed to GitHub.
7.3 Database Collections
The following 12 collections are selected for the planned database design.
No.
Collection
Purpose
1
users
Regular Google-login users
2
admins
Admin authentication and permissions
3
projects
Portfolio projects
4
journalposts
Journal articles
5
categories
Journal categories
6
comments
User comments
7
likes
Likes on supported content
8
books
Book information
9
notes
Educational notes
10
enquiries
Contact and project enquiries
11
issuereports
User-submitted issue reports
12
media
Uploaded media information
These collections form the selected design. Their detailed fields and implementation will be finalized during development against the PRD.
7.4 Document Structure & Field Definitions
The following are proposed field structures, not verified database schemas.
Collection
Proposed fields
users
googleId, name, email, profileImage, status
admins
username, passwordHash, permissions, status
projects
title, slug, description, technologies, githubUrl, liveUrl, status
journalposts
title, slug, content, categoryId, status, authorId
categories
name, slug, description
comments
userId, postId, content, status
likes
userId, contentId, contentType
books
title, description, author, tableOfContents, accessType
notes
title, description, content, subject, accessType
enquiries
name, email, subject, message, status
issuereports
userId, title, description, status
media
fileName, fileUrl, fileType, fileSize, uploadedBy
Example Mongoose Schema
import mongoose from "mongoose";
const projectSchema = new mongoose.Schema({
title: {
type: String,
required: true,
trim: true
},
slug: {
type: String,
required: true,
unique: true
},
description: {
type: String,
required: true
},
status: {
type: String,
enum: ["draft", "published"],
default: "draft"
},
isDeleted: {
type: Boolean,
default: false
},
deletedAt: {
type: Date,
default: null
}
}, {
timestamps: true
});
export default mongoose.model("Project", projectSchema);
7.5 Users & Admins Architecture
Regular users and administrators will use separate collections.
Users
Google authentication.
Store Google ID, name, email and profile information.
Login-required actions such as likes and comments will use the authenticated user.
Admins
Separate admin username/ID and password authentication.
Passwords must be stored as secure hashes, never plain text.
Admin permissions and account status will be stored separately.
7.6 Relationships & References
The following relationships are proposed:
Relationship
Reference
JournalPosts → Categories
categoryId
JournalPosts → Users/Admins
authorId
Comments → Users
userId
Comments → JournalPosts
postId
Likes → Users
userId
Media → Users/Admins
uploadedBy
IssueReports → Users
userId
MongoDB references will use ObjectId where appropriate. The exact reference and deletion behaviour will be finalized during schema implementation.
7.7 Indexing & Query Optimization
Proposed indexes:
Collection
Index
users
googleId, email
admins
username
projects
slug, status
journalposts
slug, categoryId, status
categories
slug
comments
postId, userId
likes
userId, contentId, contentType
books
title, accessType
notes
title, accessType
enquiries
status, createdAt
issuereports
status, createdAt
media
uploadedBy, fileType
Unique indexes will be applied where required, such as usernames, slugs and Google IDs. Compound indexes will be finalized according to actual query patterns.
7.8 Validation & Data Integrity
Required fields must be validated before saving.
Mongoose schemas will define field types, required rules, enums and defaults.
Backend feature-based validators will validate incoming API data.
Duplicate values must be prevented where uniqueness is required.
References must point to valid related records.
User-generated content must be checked before database insertion.
Passwords must never be stored in plain text.
7.9 Timestamps & Data Management
Mongoose timestamps: true will be used for applicable collections.
It automatically maintains:
createdAt — record creation time.
updatedAt — last update time.
Soft Delete Strategy
Confirmed decision: Soft Delete.
Records will be marked as deleted instead of being immediately removed from the database.
{
isDeleted: true,
deletedAt: new Date()
}
Normal queries should exclude deleted records. Restoration may be supported through authorized admin operations.
Retention duration and permanent purge rules are pending and must be finalized before implementation.
7.10 Backup & Recovery
Confirmed decision: Automated backup where supported.
Use MongoDB Atlas backup capabilities if supported by the selected plan.
Verify backup availability and restore options for the actual Atlas Free tier.
Do not assume automated backups are included or enabled.
If the selected tier does not support the required backup feature, use a scheduled manual export as a fallback.
Keep backup files and database credentials secure.
Test database restoration before considering the recovery process verified.
Example manual backup command:
mongodump --uri="$MONGODB_URI" --out="./backup"
7.11 Pending Implementation Details
The following details will be verified or finalized during development:
Exact schema fields and field-level validation.
Final index definitions based on real query patterns.
Detailed Mongoose connection and pooling configuration.
Soft-delete retention and permanent purge policy.
Atlas Free-tier backup availability and recovery testing.
Final data retention and privacy requirements.
Status: Database technology and four major architecture decisions are confirmed. Collection design is selected; detailed schemas, indexes and operational policies remain proposed or pending implementation verification.
8. API Design & Contracts
8.1 Purpose
This section defines the communication contract between the React frontend and Node.js/Express backend.
It specifies API endpoints, HTTP methods, request parameters, request bodies, response formats, status codes, authentication, authorization, validation, pagination, rate limiting and API documentation.
8.2 API Architecture
Confirmed decisions:
Item
Selected Approach
API Type
REST API
Backend
Node.js + Express 5
Base URL
https://abufazal.com/api/
Route Organization
Feature-Based REST API
API Versioning
No version prefix by default
Documentation
OpenAPI 3.1
Documentation UI
Swagger UI Express
API Specification
Swagger JSDoc
Documentation Route
/api-docs
Request Flow
React Frontend
|
v
API Request
|
v
Express Middleware
|
v
Authentication
|
v
Authorization
|
v
Validation
|
v
Feature Routes
|
v
Controller
|
v
Service
|
v
Mongoose / MongoDB
|
v
Standard JSON Response
8.3 API Naming & HTTP Methods
RESTful endpoint naming conventions will be followed.
HTTP Method
Purpose
GET
Retrieve data
POST
Create data or perform an action
PUT
Replace an existing resource
PATCH
Partially update a resource
DELETE
Delete or soft-delete a resource
Naming rules:
Use lowercase resource names.
Use plural nouns for collections.
Use / for resource relationships where appropriate.
Use :id for resource identifiers and :slug for public slug-based routes.
Avoid unnecessary action names in resource URLs.
Use POST for authentication and specific action endpoints.
Examples:
GET    /api/projects
GET    /api/projects/:slug
POST   /api/enquiries
PATCH  /api/admin/projects/:id
DELETE /api/admin/projects/:id
8.4 API Endpoint Catalogue
The following feature-based endpoints form the planned API contract.
A. Authentication APIs
Method
Endpoint
Purpose
Access
POST
/api/auth/google
Google login
Public
POST
/api/auth/refresh
Refresh user session
User
POST
/api/auth/logout
User logout
User
GET
/api/auth/me
Get logged-in user
User
B. Public Project APIs
Method
Endpoint
Purpose
Access
GET
/api/projects
List published projects
Public
GET
/api/projects/:slug
Get project details
Public
C. Public Journal APIs
Method
Endpoint
Purpose
Access
GET
/api/journal
List published posts
Public
GET
/api/journal/:slug
Get published post
Public
GET
/api/categories
List categories
Public
GET
/api/categories/:slug
Get category details
Public
D. Comments & Likes APIs
Method
Endpoint
Purpose
Access
GET
/api/journal/:postId/comments
List comments
Public
POST
/api/journal/:postId/comments
Add comment
User
PATCH
/api/comments/:id
Edit own comment
Owner
DELETE
/api/comments/:id
Soft-delete own comment
Owner
GET
/api/journal/:postId/likes
Get like information
Public
PUT
/api/journal/:postId/likes/me
Add or maintain current user's like
User
DELETE
/api/journal/:postId/likes/me
Remove current user's like
User
E. Books & Notes APIs
Method
Endpoint
Purpose
Access
GET
/api/books
List available books
Public
GET
/api/books/:slug
Get book details and TOC
Public
GET
/api/books/:slug/read
Read free book content
Public, free only
GET
/api/books/:slug/download
Download free book
Public, free only
GET
/api/notes
List available notes
Public
GET
/api/notes/:slug
Get note details
Public
GET
/api/notes/:slug/read
Read free note
Public, free only
GET
/api/notes/:slug/download
Download free note
Public, free only
Paid books and notes will display their available details and table of contents only. Their reading and download endpoints must reject access to paid content. No payment gateway or purchasing API is included.
F. Enquiry & Issue Report APIs
Method
Endpoint
Purpose
Access
POST
/api/enquiries
Submit contact enquiry
Public
POST
/api/issue-reports
Submit issue report
Public
GET
/api/issue-reports/:id
Retrieve permitted report details
Authorized user or admin, subject to ownership rules
G. Admin Authentication APIs
Method
Endpoint
Purpose
Access
POST
/api/admin/auth/login
Admin login
Public
POST
/api/admin/auth/refresh
Refresh admin session
Admin
POST
/api/admin/auth/logout
Admin logout
Admin
GET
/api/admin/auth/me
Get admin profile and permissions
Admin
H. Admin Management APIs
Method
Endpoint
Purpose
Access
GET
/api/admin/dashboard
Dashboard statistics
Admin
GET/POST
/api/admin/projects
List/create projects
Admin
GET/PATCH/DELETE
/api/admin/projects/:id
View/update/delete project
Admin
GET/POST
/api/admin/journal
List/create journal posts
Admin
GET/PATCH/DELETE
/api/admin/journal/:id
View/update/delete post
Admin
GET/POST
/api/admin/categories
List/create categories
Admin
PATCH/DELETE
/api/admin/categories/:id
Update/delete category
Admin
GET/POST
/api/admin/books
List/create books
Admin
PATCH/DELETE
/api/admin/books/:id
Update/delete book
Admin
GET/POST
/api/admin/notes
List/create notes
Admin
PATCH/DELETE
/api/admin/notes/:id
Update/delete note
Admin
GET
/api/admin/comments
Manage comments
Admin
PATCH/DELETE
/api/admin/comments/:id
Moderate/delete comment
Admin
GET
/api/admin/likes
View likes
Admin
GET
/api/admin/enquiries
Manage enquiries
Admin
PATCH
/api/admin/enquiries/:id
Update enquiry status
Admin
GET
/api/admin/issue-reports
Manage issue reports
Admin
PATCH/DELETE
/api/admin/issue-reports/:id
Update/delete report
Admin
GET/POST
/api/admin/media
List/upload media
Admin
DELETE
/api/admin/media/:id
Delete media record
Admin
GET
/api/admin/users
List users
Admin
GET
/api/admin/users/:id
View user details
Admin
PATCH
/api/admin/users/:id
Update permitted user status
Admin
GET
/api/admin/active-logins
View active sessions
Admin
GET
/api/admin/history
View administrative history
Admin
GET
/api/admin/analytics
View analytics
Admin
The endpoint catalogue is the planned baseline. Exact endpoint-specific fields and permission scopes will be validated against the final PRD and feature implementation.
8.5 Request Parameters & Body Schemas
API requests will use:
Path parameters for resource identifiers.
Query parameters for pagination, filtering and sorting.
JSON request bodies for data creation and updates.
Multipart/form-data where file upload is required.
Example 1: Create Enquiry
Endpoint: POST /api/enquiries
Request body:
{
"name": "Example User",
"email": "user@example.com",
"subject": "Website Development",
"message": "I need a portfolio website."
}
Validation:
Name is required.
Email must be valid.
Subject is required.
Message is required.
Request must pass applicable abuse-protection checks.
Example 2: Create Project
Endpoint: POST /api/admin/projects
{
"title": "Example Project",
"slug": "example-project",
"description": "Project description",
"technologies": ["React", "Node.js"],
"githubUrl": "https://github.com/example/project",
"liveUrl": "https://example.com",
"status": "draft"
}
Access: Authorized admin with the required project-management permission.
Example 3: Add Comment
Endpoint: POST /api/journal/:postId/comments
{
"content": "This is an example comment."
}
The user identity must be obtained from the authenticated session, not trusted from a client-supplied user ID.
8.6 Standard API Response Structure
Confirmed decision: Standardized JSON response format.
Success Response
{
"success": true,
"message": "Projects fetched successfully",
"data": [],
"meta": {
"page": 1,
"limit": 10,
"total": 25,
"totalPages": 3
}
}
The meta property is optional and will be included when pagination or additional metadata is applicable.
Error Response
{
"success": false,
"message": "Validation failed",
"code": "VALIDATION_ERROR",
"errors": [
{
"field": "email",
"message": "Please provide a valid email"
}
]
}
Error responses will use the same structure across API features.
8.7 HTTP Status Code Mapping
Status Code
Meaning
Example
200
OK
Data retrieved or updated
201
Created
Resource created
204
No Content
Successful deletion without response body
400
Bad Request
Invalid request
401
Unauthorized
Missing or invalid authentication
403
Forbidden
Insufficient permission
404
Not Found
Resource not found
409
Conflict
Duplicate slug or email
413
Payload Too Large
Upload exceeds size limit
415
Unsupported Media Type
Unsupported file type
422
Unprocessable Entity
Semantic validation failure, if used
429
Too Many Requests
Rate limit exceeded
500
Internal Server Error
Unexpected server error
503
Service Unavailable
Temporary service/database unavailability
A consistent status-code policy will be used. Validation errors may use 400 or 422 according to the final validator and API convention; the implementation must use one consistent rule.
8.8 Pagination, Filtering & Sorting
List endpoints that can return large datasets will support pagination.
Query Parameters
Parameter
Purpose
Example
page
Page number
page=1
limit
Records per page
limit=10
sort
Sort field
sort=createdAt
order
Sort direction
order=desc
search
Search query
search=react
category
Category filter
category=web-development
status
Status filter
status=published
Example:
GET /api/journal?page=1&limit=10&sort=createdAt&order=desc&category=web-development
Pagination Rules
Default page: 1.
Default limit: 10.
Maximum limit: 100.
Page and limit must be positive integers.
Sort fields must be allowlisted.
Sort order must be asc or desc.
Search and filters must be validated.
Deleted records must be excluded from normal listing queries.
Public endpoints must return published content only.
The default and maximum values are proposed API standards approved for this design.
8.9 Authentication & Authorization
Regular User Authentication
Google Sign-In will be used.
Google identity will be verified using google-auth-library.
JWT-based authentication will be used.
Access token duration: 30 minutes.
Refresh token duration: 30 days.
Tokens will use HttpOnly and Secure cookies in production.
Login-required actions include likes and comments.
Admin Authentication
Admin login will use a separate username/ID and password.
Passwords will be hashed using bcryptjs.
Admin authentication will use a separate protected session.
Admin endpoints will require authentication and permission checks.
Regular users must not access admin-only endpoints.
Admin actions will be subject to permission-based authorization.
Authorization Rules
Role
Access
Guest
Public published content and public forms
Logged-in User
User profile, likes, comments and permitted user actions
Admin
Authorized administrative operations
Unauthorized User
No protected resource access
Users may update or delete only their own permitted content. Admin permissions will be checked on the backend, not only through frontend route guards.
8.10 CORS & CSRF Protection
CORS
Only explicitly configured frontend origins will be allowed.
Production origin will use the approved portfolio domain.
Development origins will be configured through environment variables.
Credentials will be enabled where cookie-based authentication requires them.
Wildcard origins must not be used with credentialed requests.
Unapproved origins must be rejected.
CSRF
Because authentication uses cookies, state-changing requests require CSRF protection.
Planned protections:
Use a CSRF token mechanism for cookie-authenticated state-changing requests.
Validate request origin where appropriate.
Use secure cookie attributes.
Configure SameSite according to the production deployment.
GET requests must not perform state-changing operations.
Exact cookie domain, SameSite policy, CSRF token mechanism and production origin configuration must be verified during deployment.
8.11 Rate Limiting & Abuse Protection
Confirmed decision: Endpoint-specific rate limiting using express-rate-limit.
Rate limits will be applied primarily per client IP, with additional account-level protection for authenticated actions where appropriate.
Approved Initial Rate Limits
API Category
Maximum Requests
Time Window
General API
300
15 minutes
Google Authentication
10
15 minutes
Admin Login
5
15 minutes
Enquiry Submission
5
15 minutes
Comment Submission
10
15 minutes
Likes
30
15 minutes
Issue Reports
5
15 minutes
These are initial approved limits. They may be adjusted after monitoring actual traffic and abuse patterns.
Rate Limiting Rules
General API rate limiting will apply to normal API traffic.
Sensitive endpoints will have stricter endpoint-specific limits.
Endpoint-specific limits will take precedence over the general limit.
Repeated failed login attempts will be restricted.
Cloudflare Turnstile will protect applicable public forms.
Validation and authorization will run independently of rate limiting.
Rate-limit responses must use HTTP 429.
Rate-limit configuration must account for Vercel deployment and trusted proxy handling.
Production deployments with multiple serverless instances must use a suitable shared rate-limit store if shared enforcement is required; an in-memory store alone must not be assumed to provide global limits.
Rate Limiter Example
import rateLimit from "express-rate-limit";
export const adminLoginLimiter = rateLimit({
windowMs: 15 * 60 * 1000,
limit: 5,
standardHeaders: true,
legacyHeaders: false,
message: {
success: false,
message: "Too many login attempts. Try again later.",
code: "RATE_LIMIT_EXCEEDED",
errors: []
}
});
Rate Limit Exceeded Response
{
"success": false,
"message": "Too many requests. Please try again later.",
"code": "RATE_LIMIT_EXCEEDED",
"errors": []
}
8.12 Validation & Error Handling
Request bodies must be validated before controller processing.
Invalid IDs, missing fields and invalid formats must be rejected.
Mongoose schema validation will enforce database-level document rules.
Duplicate records must return a consistent conflict response.
Authentication failures must return 401.
Authorization failures must return 403.
Missing resources must return 404.
Rate-limit violations must return 429.
Unexpected errors must be handled by centralized error middleware.
Internal stack traces and secrets must never be exposed in production responses.
8.13 API Documentation
Confirmed documentation approach: OpenAPI 3.1 and Swagger.
Selected tools:
Tool
Purpose
OpenAPI 3.1
API specification
Swagger JSDoc
Generate API documentation
Swagger UI Express
Interactive API documentation
Postman
Manual API testing
Supertest
Backend API testing
Documentation route:
https://abufazal.com/api-docs
Every documented endpoint should include:
HTTP method and URL.
Purpose.
Access role.
Path and query parameters.
Request body schema.
Success response.
Error responses.
Validation rules.
Authentication requirements.
8.14 API Testing Requirements
The following API behaviours must be tested:
Successful public API requests.
Invalid request bodies and parameters.
Authentication and authorization failures.
Admin-only endpoint protection.
Duplicate resource handling.
Pagination, filtering and sorting.
Soft-delete behaviour.
Rate-limit enforcement.
CORS and CSRF protection.
Standard success and error response formats.
Free versus paid book/note content access.
File upload validation and size restrictions.
8.15 Pending Implementation Verification
The API design and initial configuration have been approved. The following items require implementation-time verification:
Exact field-level schemas for every endpoint.
Final CORS origin and cookie configuration.
CSRF implementation and testing.
Admin permission matrix.
Shared rate-limit store and Vercel proxy configuration.
Endpoint-specific response examples in Swagger.
Final HTTP validation status convention (400 versus 422).
API integration and security test results.
Section Status: API architecture, route organization, response format, security approach, pagination defaults, documentation tools and initial endpoint-specific rate limits are approved. Endpoint implementation and testing remain pending.
9. Authentication, Authorization & Sessions
9.1 Purpose
Is section ka purpose MyPortfolio ke authentication, authorization, session management aur access-control system ko define karna hai.
System mein regular users Google Sign-In se authenticate honge, jabki Admin ke liye separate Admin ID/Username aur Password login hoga.
Security implementation ka focus secure authentication, controlled access, session revocation, password recovery aur activity auditing par hoga.
9.2 Authentication Methods
A. Regular User Authentication
Authentication method: Google Sign-In only.
Google token verification: google-auth-library.
Successful verification ke baad backend user identity validate karega.
User record users collection mein manage hoga.
Successful authentication ke baad JWT-based session create hogi.
Regular users ke liye password-based login available nahi hoga.
B. Admin Authentication
Login credentials: Admin ID/Username + Password.
Password hashing: bcryptjs.
Admin records separate admins collection mein store honge.
Admin authentication regular user authentication se separate rahega.
Admin password plain text mein store nahi hoga.
Admin access backend authorization middleware se verify hoga.
9.3 Token & Session Configuration
System server-side session management use karega.
Configuration
Planned Value
Authentication
JWT
Access Token Expiry
30 minutes
Refresh Token Expiry
30 days
Cookie Security
HttpOnly + Secure
Refresh Token Storage
Database mein token hash
Token Rotation
Enabled
Session Revocation
Server-side
Session Flow
User/Admin successfully authenticate karega.
Backend session record create karega.
Refresh token ka hash database mein store hoga.
Access token aur refresh cookie issue honge.
Access token expire hone par refresh process execute hoga.
Successful refresh par old refresh token invalidate aur new token issue hoga.
Reused refresh token detect hone par suspicious session revoke ki jayegi.
Session Security Rules
Raw refresh tokens database mein store nahi honge.
Refresh tokens HttpOnly aur Secure cookies ke through manage honge.
Production environment mein HTTPS required hoga.
Cookie ka SameSite, Domain aur Path configuration environment ke according define hoga.
Cookie-authenticated state-changing requests par CSRF protection apply hogi.
Logout par current session revoke hogi.
Password reset par existing sessions invalidate hongi.
9.4 Authorization & Role Management
System Role-Based Access Control (RBAC) follow karega.
Role
Access Permissions
Guest
Public pages aur published content read
User
Guest access + Like and Comment
Admin
Admin panel aur authorized management actions
Authorization Rules
Public pages guest users ke liye accessible honge.
Like aur Comment ke liye authenticated user required hoga.
Admin routes sirf authorized admins access kar sakenge.
Frontend route guards navigation-level protection provide karenge.
Backend middleware har protected API par authentication aur authorization verify karega.
Frontend restrictions ko security ka replacement nahi maana jayega.
Unauthorized requests reject ki jayengi.
Admin Permissions
Admin permissions backend par enforce hongi. Admin ke sensitive actions ke liye permission checks required honge.
Detailed permission matrix aur future multi-admin/staff roles implementation se pehle define kiye jayenge.
9.5 Protected Routes & Middleware
Frontend centralized routing architecture use karega:
public.routes.jsx — Public pages.
auth.routes.jsx — Authentication-related pages.
admin.routes.jsx — Admin panel routes.
route-guards.jsx — Frontend route protection.
Backend authentication aur authorization middleware protected API requests validate karega.
Access Flow
Request backend API par receive hogi.
Authentication middleware token/session verify karega.
Authorization middleware role/permission check karega.
Validation middleware request data validate karega.
Authorized request controller/service tak proceed karegi.
9.6 Logout & Session Invalidation
Regular Logout
Current session server-side revoke hogi.
Refresh cookie clear hogi.
Expired/revoked session se refresh request reject hogi.
Admin Logout
Current admin session revoke hogi.
Admin authentication cookie clear hogi.
Revoked session dobara use nahi ki ja sakegi.
Global Session Invalidation
All existing sessions revoke karne ki planned situations:
Admin password reset.
Account disablement.
Suspicious refresh-token reuse.
Security-related administrative action.
Exact session record schema aur revocation implementation coding stage mein finalize hogi.
9.7 Admin Password Recovery
Selected Method: Email-Based Secure Recovery
Admin password recovery verified admin email ke through hogi.
Recovery Flow
Admin password recovery request submit karega.
Backend generic response return karega.
Eligible admin account ke liye cryptographically secure random one-time reset token generate hoga.
Raw token email ke reset link mein send hoga.
Database mein sirf token hash store hoga.
Reset token 15–30 minutes ke andar expire hoga.
Valid token ke through new password set kiya ja sakega.
Password bcryptjs se hash hoga.
Token invalidate hoga aur existing admin sessions revoke hongi.
Recovery activity audit log mein record hogi.
Security Rules
Reset token single-use hoga.
Expired ya invalid token reject hoga.
Password email mein send nahi hoga.
Account existence reveal karne wale responses avoid honge.
Recovery requests rate-limited hongi.
Email delivery ke liye Resend use hoga.
Admin email configuration required hogi.
9.8 Login Protection & Rate Limiting
Authentication endpoints par brute-force protection apply hogi.
Endpoint Category
Initial Rate Limit
General API
300 requests / 15 minutes
Google Authentication
10 requests / 15 minutes
Admin Login
5 attempts / 15 minutes
Additional limits:
Password recovery requests rate-limited hongi.
Repeated invalid authentication attempts monitor honge.
Suspicious activity audit logs mein record hogi.
Rate limiting shared storage ke saath configure hogi, taaki multiple serverless instances par limits consistently apply ho saken.
Rate limits initial planned values hain; production traffic aur security testing ke baad tune kiye ja sakte hain.
9.9 Login Activity & Audit Logs
Admin panel mein login history aur relevant security activity available hogi.
Events to Record
Successful login.
Failed login.
Logout.
Password recovery request.
Successful password reset.
Session revocation.
Sensitive admin actions.
Proposed Audit Fields
Event type.
User/Admin reference.
Timestamp.
Success/failure status.
IP address, where appropriate.
User-agent/device information, where appropriate.
Relevant action reference.
Logging Security
Passwords, access tokens aur refresh tokens log nahi honge.
Sensitive personal data unnecessarily collect nahi kiya jayega.
Audit log access authorized admins tak restricted hoga.
Retention period privacy and data-retention policy finalize hone ke baad define hoga.
9.10 Security Dependencies
Technology
Purpose
google-auth-library
Google Sign-In verification
JWT
Access authentication
HttpOnly + Secure Cookies
Secure token transport
bcryptjs
Admin password hashing
express-rate-limit
Request rate limiting
Backend Auth Middleware
Authentication checks
Backend Authorization Middleware
Role/permission checks
Resend
Admin recovery emails
CSRF Protection
Cookie-based request protection
9.11 Pending Configurations
Following details implementation se pehle finalize aur verify karni hongi:
Cookie SameSite, Domain and Path settings.
Exact CSRF token mechanism.
Session database schema and indexes.
Refresh-token rotation and reuse-detection implementation.
Admin permission matrix.
Admin verified email configuration.
Login/audit log retention policy.
Rate-limit shared storage and Vercel trusted-proxy configuration.
Session/device management policy.
Account disablement and account deletion behaviour.
9.12 Security Verification & Testing
Authentication aur authorization implementation ke baad following cases test honge:
Valid and invalid Google Sign-In.
Invalid or expired JWT.
Refresh-token rotation.
Refresh-token reuse detection.
Logout and session revocation.
Admin login with valid/invalid credentials.
Unauthorized admin API access.
CSRF validation.
Password recovery with expired, invalid and reused tokens.
Rate-limit enforcement.
Audit log generation.
Password reset ke baad existing session invalidation.
Testing tools: Vitest, React Testing Library and Supertest, as applicable.
9.13 Final Decision Summary
Decision
Selected Approach
Regular User Login
Google Sign-In
Admin Login
Admin ID/Username + Password
Authentication
JWT
Access Token
30 minutes
Refresh Token
30 days
Session Management
Server-Side
Refresh Token Storage
Hashed database record
Token Rotation
Enabled
Admin Recovery
Email-Based Secure Recovery
Password Hashing
bcryptjs
Authorization
RBAC
Route Protection
Frontend Guards + Backend Middleware
Activity Tracking
Admin Audit Logs
Implementation Status: Planned — decisions confirmed; implementation and security testing pending.
10. Module-wise Technical Design
10.1 Home Module — Technical Design
10.1.1 Purpose
Home Module portfolio ki main landing page hogi. Iska purpose profile introduction, featured work aur project enquiry form ke through visitors ko portfolio aur services se connect karna hai.
10.1.2 Route
Frontend Route: /
Access: Public (Guest + Logged-in User)
Authentication: Not required to view the Home page or submit an enquiry.
10.1.3 Main Components
Hero / Introduction Section
Featured Projects Section
Services / Skills Overview (as defined in the approved UI design)
Call-to-Action Section
Project Enquiry Form
Shared Navbar and Footer
10.1.4 Project Enquiry Form
Form Fields
Field
Type
Requirement
Name
Text Input
Required
Phone Number
Phone Input
Required
Email
Email Input
Required
Project Type
Single-select Dropdown
Required
Budget Range
Dual-handle Slider + Numeric Inputs
Required
Message / Project Requirements
Textarea
Optional
Subject Field: Not included.
Project Type Options
Dropdown mein ye 12 options available honge:
Frontend Development
Backend Development
Full Stack Development
SaaS Development
Web Application
PWA Development
UI/UX Design
Website Redesign
API Integration
SEO Optimization
Animation & Interaction
Testing & Maintenance
Selection Rule: User ek enquiry mein sirf ek Project Type select kar sakta hai.
Budget Range Selection
Budget field mein dual-handle range slider hoga, jisme user minimum aur maximum budget select kar sakega.
Minimum Allowed Budget: ₹10,000
Maximum Allowed Budget: ₹5,00,000
Minimum Budget aur Maximum Budget dono manually enter karne ka option hoga.
Slider aur manual inputs ek doosre ke saath synchronized rahenge.
Minimum Budget, Maximum Budget se zyada nahi ho sakta.
Values allowed range ke bahar accept nahi hongi.
Example:
Minimum Budget: ₹50,000
Maximum Budget: ₹2,00,000
Invalid budget par message:
"Please select a budget between ₹10,000 and ₹5,00,000 only."
Form Submission Flow
User enquiry form fill karega.
Frontend required fields aur input values validate karega.
Valid data backend API ko send hoga.
Backend dobara validation karega.
Valid enquiry MongoDB ki Enquiries collection mein save hogi.
Successful submission par inline success message display hoga.
API Dependency
Endpoint: POST /api/enquiries
Request Data:
name
phone
email
projectType
budgetMin
budgetMax
message (optional)
Success Response: Standard API success response format follow karega.
Error Response: Standard API error response format follow karega.
Exact request/response schemas Section 8 ke API contracts ke according maintain honge.
10.1.5 Validation Rules
Field
Validation
Name
Required; empty value not allowed
Phone Number
Required; valid phone number
Email
Required; valid email format
Project Type
Required; only predefined options
Budget Minimum
Required; ₹10,000–₹5,00,000
Budget Maximum
Required; ₹10,000–₹5,00,000
Budget Relationship
Minimum must not exceed Maximum
Message
Optional
Frontend aur backend dono taraf validation implement hogi. Backend validation ko final authority maana jayega.
10.1.6 Submission Feedback & UI States
Loading State
Submit button loading state show karega.
Duplicate submissions prevent ki jayengi.
Success State
Page reload nahi hoga.
Form ke andar ya uske paas inline success confirmation display hogi.
Successful submission ke baad form reset hoga.
Error State
Inline error message display hoga.
Entered form data preserve rahega.
User correction karke dobara submit kar sakega.
Validation State
Invalid fields ke paas clear validation messages show honge.
Budget range errors clearly display honge.
10.1.7 Data Model
MongoDB Collection: Enquiries
Proposed fields:
Field
Data Type
_id
ObjectId
name
String
phone
String
email
String
projectType
String
budgetMin
Number
budgetMax
Number
message
String (Optional)
createdAt
Date
updatedAt
Date
Schema, indexes aur timestamps implementation ke waqt Mongoose model mein define honge.
10.1.8 Permissions & Access
Guest visitors Home page access kar sakte hain.
Logged-in users bhi Home page access kar sakte hain.
Enquiry submit karne ke liye login required nahi hoga.
Enquiry records public users ko expose nahi honge.
Enquiry management authorized Admin ke liye restricted hoga.
10.1.9 Security Requirements
Frontend aur backend validation.
Enquiry API par rate limiting.
Input sanitization and safe handling.
Server-side error handling.
Database credentials aur environment variables secure rahenge.
Enquiry data unauthorized access se protected rahega.
10.1.10 Testing Requirements
Home page public access test.
Required field validation test.
Invalid email aur phone validation test.
Single-select Project Type test.
Dual-handle slider test.
Manual budget input test.
Slider aur manual input synchronization test.
Minimum/maximum budget boundary test.
Invalid budget relationship test.
Optional message field test.
Successful enquiry submission test.
API failure par form data preservation test.
Loading state aur duplicate submission test.
Rate limiting and unauthorized data access test.
10.1.11 Acceptance Criteria
Home page public visitors ke liye accessible ho.
Enquiry form mein all six specified fields hon.
Subject field present na ho.
Project Type single-select ho aur 12 approved options hon.
Budget slider minimum aur maximum dono values select kar sake.
Manual numeric entry bhi available ho.
Budget ₹10,000–₹5,00,000 ke beech validate ho.
Message optional ho.
Successful enquiry MongoDB mein save ho.
Success aur error feedback inline display ho.
Error par entered data preserve rahe.
Enquiry data unauthorized users ko accessible na ho.
10.1.12 Implementation Status
Requirement Status: ConfirmedTechnical Design: DocumentedImplementation Status: PendingTesting Status: Pending
Note: UI reference, final component styling, exact validation messages beyond the approved budget message, and implementation-specific schema details will be finalized during development. No implementation or testing is claimed as completed.
10.2 Work & Project Details Module
10.2.1 Purpose
Work & Project Details Module portfolio ke completed projects ko visitors ke saamne professionally display karega.
Is module mein:
All published projects ki listing hogi.
Visitors projects search aur category ke through filter kar sakenge.
Har project ka detailed information page hoga.
GitHub aur Live Website links available hone par show honge.
Related projects aur Contact CTA provide kiya jayega.
10.2.2 Routes
Page
Route
Access
Work Listing
/work
Public
Project Details
/work/:slug
Public
Project Not Found
Custom 404 state
Public
Current Project Examples:
Sabr Studio
Jamia Academy
Unite for Nation
Note: Ye currently confirmed project examples hain. Actual published project records database se load honge.
10.2.3 Work Listing Page
Project Card Components
Har project card mein ye information hogi:
Project Cover Image
Project Name
Short Description
Project Category
Technology Tags
GitHub Button (if available)
Live URL Button (if available)
Project Details Button
Important: Work cards mein separate Skills section nahi hoga.
Project Card Preview
Example:
Sabr Studio
Project Image
Modern website and project description
Category: Full Stack Development
Technology Tags: React, Node.js, MongoDB
Available Actions:
GitHub
Live URL
Project Details
Link Visibility Rules
GitHub URL available ho to GitHub button display hoga.
Live URL available ho to Live URL button display hoga.
URL unavailable ya empty ho to corresponding button hide hoga.
Project Details button published project ke slug page par navigate karega.
External links ko secure new-tab handling ke saath open kiya jayega.
10.2.4 Search & Category Filtering
Work listing mein Search aur Category Filter dono available honge.
Search
Visitors project name aur relevant searchable keywords ke through projects search kar sakenge.
Proposed search behaviour:
Search input.
Case-insensitive matching.
Search query change hone par listing update.
Empty query par all matching published projects.
Category Filter
Category filter mein available project categories display hongi.
Proposed options database categories ke according dynamically load hongi.
Example:
All
Frontend
Backend
Full Stack
SaaS
Search aur category filter ek saath work karenge.
Empty Search Result
Agar koi matching project available nahi hai:
"No projects found."
Saath mein search clear karne ka option diya jayega.
10.2.5 Project Listing Loading
Selected Behaviour: Load More Button
Initial project list limited records load karegi.
User Load More button click karke additional projects load kar sakega.
Already loaded projects duplicate nahi honge.
Additional records available na hone par Load More button hide hoga.
Loading state ke dauran button loading indicator show karega.
API error par clear error message aur retry option available hoga.
Pagination backend API ke through implement hogi.
Proposed defaults:
Initial page: 1
Default limit: 10
Maximum limit: 100
Ye Section 8 ke API pagination standards ke saath consistent rahega.
10.2.6 Project Details Page
Purpose
Har published project ka dedicated detail page hoga, jahan visitors project ke development process, features, technology aur results ke baare mein information dekh sakenge.
Project Details Sections
1. Project Overview
Project name
Short introduction
Project cover image
Category
Project summary
2. Challenge
Project development ke dauran face ki gayi problem ya requirements explain hongi.
3. Solution
Project mein implement kiye gaye solution aur approach explain honge.
4. Key Features
Project ke important features aur functionality display hogi.
5. Technologies Used
Project mein use ki gayi technologies aur tools display honge.
Example:
React
Node.js
Express
MongoDB
Tailwind CSS
Actual technology list project data ke according hogi.
6. Screenshots & Gallery
Project screenshots interactive gallery mein display honge.
7. Results / Outcomes
Available verified project outcomes, achievements ya relevant results display honge.
Unknown results invent nahi kiye jayenge. Missing information par section hide ya approved fallback behaviour use hoga.
8. GitHub & Live Website
GitHub repository link, if available.
Live website link, if available.
Unavailable links hide rahenge.
10.2.7 Interactive Project Gallery
Selected Behaviour: Interactive Gallery
Gallery mein:
Multiple project images.
Responsive image grid.
Image click par enlarged lightbox.
Next Image navigation.
Previous Image navigation.
Lightbox close action.
Gallery States
State
Behaviour
Loading
Image loading indicator
Success
Images display
Empty
Gallery section hide or fallback
Error
Image fallback display
Images Cloudinary se load hongi, aur media references project records ke saath maintain honge.
10.2.8 Project Slug & Data Handling
Har published project ka unique slug hoga.
Example:
/work/sabr-studio
/work/jamia-academy
/work/unite-for-nation
Slug ke through backend corresponding project record fetch karega.
Slug Rules
Slug unique hona chahiye.
Slug URL-friendly format mein hoga.
Project title update hone par slug handling controlled hogi.
Existing project URLs ko unnecessarily break nahi kiya jayega.
Exact slug update/redirect policy implementation ke waqt finalize hogi.
10.2.9 Missing Project & Invalid Slug Handling
Selected Behaviour: Custom 404 Page
Agar:
Project exist nahi karta.
Slug invalid hai.
Project unpublished hai.
Project deleted hai ya public access ke liye unavailable hai.
To custom Project Not Found page display hogi.
404 Page Components
404 heading.
Project Not Found message.
Back to Work button.
Unpublished aur deleted projects public API response mein expose nahi honge.
10.2.10 Related Projects & Contact CTA
Selected Behaviour: Both
Project Details page ke end mein do sections honge.
Related Projects
Similar ya relevant published projects display honge.
Current project related list mein repeat nahi hoga.
Related project cards se corresponding detail page open hoga.
Agar related projects available nahi hain to section hide hoga.
Related project matching ke liye category aur relevant project data use kiya ja sakta hai.
Contact / Hire Me CTA
Example content:
"Have a project in mind? Let's discuss your next project."
CTA user ko Contact page par navigate karega.
CTA ka purpose project enquiry generate karna hoga; direct purchase ya checkout functionality nahi hogi.
10.2.11 API Dependencies
Proposed API endpoints:
Method
Endpoint
Purpose
GET
/api/projects
Published project listing
GET
/api/projects/:slug
Project details
GET
/api/categories
Available categories
Listing Query Parameters
Proposed parameters:
page
limit
search
category
sort
order
Search, filtering aur pagination backend par validate honge.
API Response
Section 8 ke standardized response contract follow hoga.
Success:
success
message
data
meta (when required)
Error:
success
message
code
errors
Public APIs sirf published aur publicly accessible projects return karengi.
10.2.12 Data Model
MongoDB Collection: Projects
Proposed project fields:
Field
Type
_id
ObjectId
title
String
slug
String
shortDescription
String
overview
String
challenge
String
solution
String
features
Array
technologies
Array
category
ObjectId / Reference
coverImage
Object / Media Reference
gallery
Array
githubUrl
String (Optional)
liveUrl
String (Optional)
results
String / Structured Data
relatedProjects
Array of References
status
String
isDeleted
Boolean
deletedAt
Date
createdAt
Date
updatedAt
Date
Suggested Indexes
Unique slug index.
Status index.
Category index.
isDeleted index.
Exact schema, references, validation and indexes Mongoose implementation ke waqt finalize honge.
10.2.13 Permissions & Access
Guest
Work listing view.
Search and category filter.
Project details view.
Project gallery view.
GitHub and Live URL open.
Contact CTA access.
Logged-in User
Guest ke same public access.
Admin
Authorized project management.
Project create, update, publish and unpublish.
Project images and gallery management.
GitHub and Live URL update.
Project category and related project management.
Admin permissions Section 9 ke RBAC rules follow karengi.
10.2.14 Security Requirements
Public API sirf published projects expose karegi.
Admin project management backend authorization se protected hoga.
Project input server-side validate hoga.
Slug uniqueness enforce hogi.
External URLs validate hongi.
HTML/rich content safe handling follow karega.
Database credentials aur Cloudinary secrets environment variables mein rahenge.
Unpublished/deleted project records public API se accessible nahi honge.
10.2.15 UI States
State
Behaviour
Initial Loading
Project skeleton/loading UI
Loaded
Project cards display
Load More
Additional projects fetch
Empty Listing
No projects available message
No Search Result
No matching projects message
API Error
Error message and retry
Detail Loading
Project detail skeleton
Invalid Slug
Custom 404 page
Missing Image
Image fallback
Missing External URL
Corresponding button hidden
Empty Gallery
Gallery section hidden or fallback
10.2.16 Testing Requirements
Work Listing
Published projects loading.
Project card content.
Search functionality.
Category filtering.
Combined search and filtering.
Load More functionality.
Duplicate project prevention.
Empty and error states.
Project Details
Valid slug loading.
Invalid slug handling.
Unpublished project access restriction.
Project overview and section rendering.
Missing optional content handling.
GitHub link visibility.
Live URL visibility.
External link security.
Gallery
Image grid rendering.
Lightbox open/close.
Next/previous navigation.
Missing image fallback.
Gallery empty state.
Related Projects & CTA
Related project loading.
Current project exclusion.
Related project navigation.
Contact CTA navigation.
Security
Public API access restrictions.
Admin authorization.
Invalid input validation.
Slug uniqueness.
Deleted project visibility restriction.
10.2.17 Acceptance Criteria
Work page all published projects display kare.
Project cards detailed design follow karein.
Skills section Work cards mein present na ho.
Search aur category filter work karein.
Load More additional projects fetch kare.
Har published project ka dedicated slug page ho.
Project details mein all approved sections support hon.
Gallery interactive lightbox aur navigation support kare.
Unavailable GitHub/Live URL buttons hide hon.
Invalid/unpublished project par custom 404 display ho.
Related Projects aur Contact CTA page ke end mein hon.
Public visitors aur logged-in users projects access kar sakein.
Admin actions RBAC se protected hon.
10.2.18 Implementation Status
Requirement Status: ConfirmedTechnical Design: DocumentedAPI Design: ProposedDatabase Schema: ProposedImplementation Status: PendingTesting Status: Pending
Note: Ye TRD technical design aur planned behaviour define karta hai. Actual code, API endpoints, database schema, UI reference matching aur test results implementation ke baad verify honge.
10.3 Journal Module — Technical Design
10.3.1 Purpose
The Journal Module allows visitors to read articles about life, education, books, free notes, web development, programming, databases, and AI.
It provides article discovery, detailed reading, likes, comments, threaded replies, and email subscriptions.
10.3.2 Routes
Page
Route
Access
Journal Listing
/journal
Public
Journal Article Details
/journal/:slug
Public
Login
/login
Public
Confirmed: Guests can read published articles. Login is required for likes and comments.
10.3.3 Journal Listing Page
Article Card
Confirmed — Option A: Detailed Article Card
Each article card will display:
Cover image
Article title
Short excerpt
Category
Author
Publish date
Estimated reading time
Search and Category Filter
Confirmed — Option A: Combined Search + Single Category Filter
Search articles using keywords.
Filter articles using one selected category.
Search and category filter should work together.
An All Categories option should display all categories.
Display a suitable empty state when no articles match.
Listing Navigation
Confirmed — Option B: Numbered Pagination
Display numbered pagination.
Include Previous and Next navigation where applicable.
Maintain the selected search and category filters when changing pages.
10.3.4 Journal Article Details Page
Confirmed — Option A: Complete Article Layout
The article details page will contain:
Article title
Cover image
Category
Author information
Publish date
Estimated reading time
Table of Contents
Complete article content
Like and Unlike functionality
Comments and threaded replies
Related articles
The Table of Contents should be generated from supported article headings and link to the corresponding sections.
10.3.5 Rich Article Content
Confirmed — Option A: Advanced Rich Content
The article editor and content renderer must support:
Headings
Paragraphs
Bold and italic formatting
Ordered and unordered lists
Links
Images
Video embeds
Code blocks
Tables
Quotes
Proposed technical design:
Use TipTap as the rich-text editor.
Store structured editor content in MongoDB.
Render published content through a controlled article renderer.
Validate and sanitize supported content before rendering.
Restrict video embeds to approved providers.
Validate image uploads and use the existing Cloudinary media workflow.
10.3.6 Likes
Confirmed — Option A: Like / Unlike Toggle
Only logged-in users can like an article.
A user can have only one active like per article.
Clicking Like creates a like.
Clicking again removes the like.
Display the current like count.
Update the interface after a successful action.
Proposed API:
Method
Endpoint
Purpose
POST
/api/journal/:postId/likes
Like an article
DELETE
/api/journal/:postId/likes
Unlike an article
GET
/api/journal/:postId/likes
Get like count and user like status
Proposed data: Use the existing Likes collection with a unique user-and-post combination to prevent duplicate likes.
10.3.7 Comments and Threaded Replies
Confirmed — Option A: Comments + Threaded Replies
Only logged-in users can comment.
Users can reply to existing comments.
Display replies under their parent comment.
Provide Load More functionality for additional comments.
Display author and comment date.
Show suitable loading, empty, and error states.
Proposed API:
Method
Endpoint
Purpose
GET
/api/journal/:postId/comments
Fetch comments
POST
/api/journal/:postId/comments
Add a comment
POST
/api/journal/:postId/comments/:commentId/replies
Add a reply
DELETE
/api/journal/:postId/comments/:commentId
Delete a comment, subject to authorization
Proposed data: Use the Comments collection. A reply can reference its parent comment through parentCommentId.
Comment pagination should use the existing API pagination conventions.
10.3.8 Journal Subscription
Confirmed — Option A: Email Notifications for Every New Article
Visitors can subscribe using their email address.
When a new article is published, subscribed email addresses should receive a notification.
Proposed technical design:
Store subscription records in MongoDB.
Use Resend for email delivery.
Send notifications when an article changes to Published.
Do not send notifications for drafts or unpublished articles.
Avoid duplicate notifications for the same published article and subscriber.
Proposed API:
Method
Endpoint
Purpose
POST
/api/journal/subscriptions
Subscribe using email
DELETE
/api/journal/subscriptions
Unsubscribe
Email verification, unsubscribe-token handling, consent wording, and notification retry policy require final technical definition.
10.3.9 Categories and Content Management
Confirmed scope:
Journal articles belong to categories.
Categories are manageable through the Admin Panel.
No tags feature.
Do not create an Engineering category.
Content topics include life, education, books, free notes, web development, programming, databases, and AI.
Proposed technical design:
Store category references with journal posts.
Use a unique category slug.
Only published and active categories should appear on the public Journal page.
Prevent deletion or deactivation from breaking existing article references.
10.3.10 Journal Data Models
The following collections are planned:
Collection
Purpose
JournalPosts
Article content and publishing information
Categories
Journal categories
Likes
User article likes
Comments
Comments and threaded replies
Users
User identity and ownership
Media
Article images and uploaded media
Subscription records
Subscriber email and subscription status
Proposed JournalPosts fields:
title
slug
excerpt
coverImage
content
categoryId
authorId
readingTime
status
publishedAt
isDeleted
deletedAt
createdAt
updatedAt
Exact schemas, indexes, validation rules, and references must be finalized during implementation.
10.3.11 Permissions
Role
Permission
Guest
Read published articles and browse categories
User
Guest permissions + like, unlike, comment, and reply
Admin
Manage articles, categories, comments, and journal content according to admin permissions
All protected actions must be validated on the backend. Frontend route guards alone are not sufficient.
10.3.12 Validation and Security
Validate article title, slug, excerpt, category, and content.
Prevent duplicate article slugs.
Validate comment and reply content.
Require authentication for likes, comments, and replies.
Enforce authorization before modifying or deleting content.
Apply endpoint-specific rate limits.
Sanitize rich content to prevent XSS.
Validate uploaded file types and sizes.
Protect subscription endpoints against abuse.
Never expose private subscriber information through public APIs.
10.3.13 UI States
The Journal Module should support:
Loading state
Article list populated state
Empty article state
No search results state
Article not found state
Published article state
Like and Unlike state
Comment and reply loading state
Comment submission success/error state
Subscription success/error state
Pagination active/disabled state
Network/API error state
10.3.14 Testing Requirements
Proposed tests:
Journal listing displays published articles.
Article cards display all required information.
Search and category filters work together.
Numbered pagination works correctly.
Article slug opens the correct article.
Table of Contents navigates to article headings.
Supported rich content renders correctly.
Guests cannot like or comment.
Users can like and unlike an article.
Duplicate likes are prevented.
Users can add comments and threaded replies.
Load More retrieves additional comments.
Subscription requests are validated.
New published articles trigger subscriber notifications.
Draft articles do not trigger notifications.
Unauthorized users cannot perform admin actions.
10.3.15 Implementation Status
Confirmed decisions: All eight Journal Module decisions have been approved.
Proposed technical design: API contracts, data fields, subscription workflow, content validation, and testing approach are proposed for implementation.
Pending decisions / verification:
Exact MongoDB schemas and indexes.
Comment editing, deletion, and moderation rules.
Subscription verification and unsubscribe workflow.
Email notification retry and failure handling.
Related article selection logic.
Reading-time calculation method.
Rich-content sanitization configuration.
Final API request and response schemas.
Final UI/UX reference mapping.
Implementation status: Planned only. No claim is made that the Journal Module, APIs, database models, or email workflows have been implemented or tested.
10.4 Books & Notes Module — Technical Design
10.4.1 Purpose
The Books & Notes Module allows visitors to explore educational books and study notes.
Users can browse, search, filter, view resource details, and access resources according to their Free or Paid status.
Confirmed access policy:
Free resources: Read online and download.
Paid resources: View details and Table of Contents (TOC) only.
Paid resources cannot be read or downloaded.
10.4.2 Routes
Page
Route
Access
Books Listing
/books
Public
Book Details
/books/:slug
Public
Notes Listing
/notes
Public
Notes Details
/notes/:slug
Public
All listing and details pages are publicly accessible. Resource access is controlled by its Free/Paid status.
10.4.3 Books Listing Page
Book Card
Confirmed — Option A: Detailed Book Card
Each book card displays:
Book cover image
Book title
Author name
Category
Short description or summary
Free/Paid status
The card should provide a View Details action. Read and Download actions are available only for Free resources.
Book Listing Navigation
Confirmed — Option A: Numbered Pagination
Display numbered pagination.
Provide Previous and Next navigation where applicable.
Maintain search and filter selections when changing pages.
Display a suitable empty state when no books match.
10.4.4 Book Details Page
Confirmed — Option A: Complete Book Details
The Book Details page contains:
Book cover image
Book title
Author name
Description
Category
Table of Contents
File format
Resource information
Free/Paid status
Access actions based on resource status
Access behaviour:
Free: Read online and Download.
Paid: Display details and TOC only.
Paid: Read and Download actions must not be available.
10.4.5 Notes Listing Page
Notes Card
Confirmed — Option A: Detailed Notes Card
Each Notes card displays:
Notes title
Subject
Topic
Short description
File format
Free/Paid status
The card should provide a View Details action. Read and Download actions are available only for Free resources.
Notes Listing Navigation
Confirmed — Option A: Numbered Pagination
Display numbered pagination.
Provide Previous and Next navigation where applicable.
Preserve search and filter selections between pages.
Display a suitable empty state.
10.4.6 Notes Details Page
Confirmed — Option A: Complete Notes Details
The Notes Details page contains:
Notes title
Subject
Topic
Description
Contents or Table of Contents
File format
File information
Free/Paid status
Access actions based on resource status
Access behaviour:
Free: Read online and Download.
Paid: Display details and TOC only.
Paid: Read and Download actions must not be available.
10.4.7 Free and Paid Access Control
Confirmed — Option A: Strict Free/Paid Access
Feature
Free Resource
Paid Resource
View Details
Yes
Yes
View TOC
Yes
Yes
Read Online
Yes
No
Download
Yes
No
No payment gateway, purchase flow, or checkout functionality is included in this module.
Proposed technical design:
Store resource access type as free or paid.
Validate access on the backend.
Do not expose private file URLs or unrestricted storage paths for Paid resources.
Generate or provide authorized access to Free resource files.
Do not rely only on frontend button visibility for access control.
Return an appropriate authorization response when a Paid resource is requested through a protected read or download endpoint.
10.4.8 Search and Filters
Confirmed — Option A: Combined Search + Filters
Users can search and filter Books and Notes using:
Keyword search
Resource type: Books or Notes
Category
Access type: Free or Paid
Search and filters should work together.
Proposed technical design:
Support search by title and relevant descriptive fields.
Use allowlisted category and access-type filters.
Preserve filters during pagination.
Show an empty state when no resources match.
Validate and normalize search input.
10.4.9 Supported File Formats
Confirmed — Option A: PDF Only
Books and Notes will use PDF files only.
PDF is the supported resource format.
Read Online should use a PDF viewer.
Download should provide the authorized PDF file.
EPUB and DOCX are not included in the current scope.
Proposed technical design:
Validate PDF MIME type and file extension.
Apply the existing PDF upload size limit of 50 MB.
Store resource files using the existing Cloudinary media workflow, subject to configuration and access verification.
Keep Paid resource files protected from public direct access.
10.4.10 Admin Management
Books and Notes will have separate management modules in the Admin Panel.
Proposed capabilities:
Create and edit Books.
Create and edit Notes.
Upload PDF files and cover images.
Set resource title, description, category, and other metadata.
Set Free/Paid status.
Manage publication status.
Preview resource details.
Remove resources using the project's approved soft-delete approach.
Only authorized Admin users can manage these resources.
10.4.11 Proposed Data Models
The existing database architecture uses MongoDB Atlas and Mongoose.
Separate Books and Notes collections are proposed.
Books
Proposed fields:
title
slug
author
description
coverImage
categoryId
tableOfContents
fileUrl or protected file reference
fileFormat
accessType
status
isDeleted
deletedAt
createdAt
updatedAt
Notes
Proposed fields:
title
slug
subject
topic
description
categoryId
contents
fileUrl or protected file reference
fileFormat
accessType
status
isDeleted
deletedAt
createdAt
updatedAt
Exact schemas, indexes, references, and validation rules must be finalized during implementation.
10.4.12 Proposed API Design
The following endpoints are proposed for implementation.
Method
Endpoint
Purpose
GET
/api/books
Fetch books with search, filters and pagination
GET
/api/books/:slug
Fetch book details
GET
/api/books/:id/read
Access an authorized Free book for reading
GET
/api/books/:id/download
Download an authorized Free book
GET
/api/notes
Fetch notes with search, filters and pagination
GET
/api/notes/:slug
Fetch notes details
GET
/api/notes/:id/read
Access authorized Free notes for reading
GET
/api/notes/:id/download
Download authorized Free notes
Admin create, update, publish, and delete endpoints will follow the established feature-based API architecture and Admin authorization rules.
The exact HTTP status codes, request/response schemas, and file-delivery strategy must be finalized before implementation.
10.4.13 Permissions and Security
Role
Permission
Guest
Browse listings and view resource details
User
Guest permissions; access Free resources
Admin
Manage Books and Notes according to Admin permissions
Security requirements:
Enforce Free/Paid access on the backend.
Protect Paid PDF files from direct public access.
Validate file type and size during upload.
Validate resource IDs and slugs.
Restrict resource management to authorized Admin users.
Apply API rate limiting.
Sanitize user-controlled metadata.
Prevent access to unpublished or deleted resources.
Avoid exposing internal storage credentials or private file paths.
10.4.14 UI States
The module should support:
Loading state
Books/Notes listing state
Empty listing state
No search results state
Active pagination state
Resource details loading state
Resource not found state
Free resource read state
Free resource download state
Paid resource restricted-access state
PDF loading or rendering error state
API/network error state
10.4.15 Testing Requirements
Proposed tests:
Books listing displays published books.
Notes listing displays published notes.
Book cards display all required information.
Notes cards display all required information.
Book and Notes details pages display complete information.
Numbered pagination works correctly.
Search and filters work together.
Resource type filtering works.
Category filtering works.
Free/Paid filtering works.
Free resources can be read online.
Free resources can be downloaded.
Paid resources expose details and TOC only.
Paid resources cannot be read or downloaded through direct API requests.
Invalid or deleted resource slugs return the appropriate response.
Unauthorized users cannot manage Books or Notes.
Invalid file uploads are rejected.
PDF rendering and error states work correctly.
10.4.16 Implementation Status
Confirmed decisions: All eight Books & Notes Module decisions have been approved.
Proposed technical design: Data fields, API endpoints, access validation, PDF delivery, Admin workflows, and test cases are proposed for implementation.
Pending decisions / verification:
Final category structure and whether Books and Notes share categories.
Exact PDF viewer implementation.
Protected PDF storage and delivery mechanism.
Whether PDF reading uses signed URLs or backend streaming.
Final resource metadata and validation rules.
Exact API request/response schemas.
Final Admin management interface and UI/UX reference mapping.
Resource preview behaviour for large PDF files.
Implementation status: Planned only. No claim is made that Books, Notes, PDF viewing, file protection, APIs, or Admin workflows have been implemented or tested.
10.5 Authentication, User Account & Admin Panel — Technical Design
10.5.1 Purpose
This module provides authentication, user account management, and administrative management for MyPortfolio.
It includes:
Regular user account.
Google-based user authentication.
Admin authentication.
Admin dashboard.
Content and resource management.
User and session management.
Media Library.
Analytics and Issue Reports.
Activity History and Audit Logs.
Authentication, session management, password recovery, and role-based access control follow the confirmed decisions in Section 9.
10.5.2 Routes
Page
Route
Access
User Login
/login
Public
User Account
/account
Authenticated User
Admin Login
/admin/login
Public
Admin Dashboard
/admin
Admin
Admin Management Pages
/admin/*
Admin
Exact nested Admin routes will be finalized during implementation.
10.5.3 User Authentication
Confirmed requirements:
Regular users authenticate through Google Sign-In only.
Admin authentication uses a separate Admin ID/Username and Password.
Regular users and Admins have separate authentication flows.
Protected actions require valid authentication.
Role-based permissions are enforced by the backend.
Proposed technical design:
Use Google authentication with google-auth-library.
Use JWT-based access authentication.
Store refresh tokens in HttpOnly and Secure cookies.
Follow the session management policy defined in Section 9.
Apply rate limiting and input validation.
Use frontend route guards alongside backend authorization.
10.5.4 User Account Page
Confirmed — Q1 Option A: Complete User Account
The User Account page will contain:
Profile Information
Liked Articles
My Comments
Account Settings
Logout
User Profile Editing
Confirmed — Q2 Option A: Name + Profile Photo Editable
Field
Permission
Name
Editable
Profile Photo
Editable
Google Email
Read-only
Proposed technical design:
Fetch user profile information from the backend.
Allow users to update their name.
Allow users to upload or change their profile photo.
Store profile images through the existing Cloudinary workflow.
Keep the Google account email read-only.
Validate profile updates on the backend.
Proposed API:
Method
Endpoint
Purpose
GET
/api/users/me
Fetch current user profile
PATCH
/api/users/me
Update editable profile fields
GET
/api/users/me/likes
Fetch liked articles
GET
/api/users/me/comments
Fetch user's comments
The exact request and response schemas remain subject to implementation verification.
10.5.5 Admin Authentication
Admin login is separate from regular user login.
Confirmed requirements:
Admin ID/Username and Password authentication.
Secure password recovery through verified admin email.
One-time password reset token.
Store only the reset-token hash.
Short token expiry (15–30 minutes).
Generic recovery responses to prevent account enumeration.
Rate limiting.
Invalidate existing sessions after password reset.
Record relevant audit events.
Proposed technical design:
Use bcryptjs for password hashing.
Use Resend for password recovery emails.
Use cryptographically secure random reset tokens.
Store reset-token hashes rather than raw tokens.
Enforce server-side session validation.
The detailed authentication and session policies are defined in Section 9.
10.5.6 Admin Dashboard
Confirmed — Q3 Option A: Complete Analytics Dashboard
The Admin Dashboard will include:
A. Statistics
Display relevant summary statistics, such as:
Total Projects
Total Journal Posts
Total Users
Total Enquiries
Total Books
Total Notes
Total Comments
Total Issue Reports
B. Analytics Charts
Display relevant analytics and engagement information.
C. Recent Activity
Show recent administrative and content-related activities.
D. Quick Actions
Provide shortcuts to frequently used management tasks.
Proposed technical design:
Fetch dashboard statistics through dedicated API endpoints.
Use aggregated database queries where appropriate.
Apply authorization to dashboard data.
Provide loading, empty, and error states.
Use date-range filters for analytics where required.
Dashboard preview numbers must come from actual database data, not hardcoded statistics.
10.5.7 Admin Panel Navigation
Confirmed — Q4 Option A: Grouped Sidebar Navigation
Admin modules will be organized into expandable sidebar groups.
Proposed grouping:
1. Dashboard
Dashboard Overview
2. Content Management
Projects
Journal Posts
Categories
Likes
Comments
3. Resources
Books
Notes
4. User Management
Users
Active Logins / Sessions
5. Media
Media Library
6. Monitoring & Reports
Analytics
Issue Reports
Activity History
7. Settings
Admin Account and relevant settings
The sidebar should support expandable groups, active-route highlighting, and responsive navigation.
10.5.8 Admin Management Pages
Confirmed — Q5 Option A: Dedicated Management Pages
Each Admin module will have its own dedicated management page.
Management modules include:
Module
Main Purpose
Projects
Manage portfolio projects
Journal Posts
Create, edit, publish and manage articles
Categories
Manage content categories
Likes
View and manage relevant like records
Comments
Review and manage comments
Books
Manage books and their resources
Notes
Manage study notes and resources
Users
View and manage user accounts
Active Logins
Review active sessions
Media Library
Manage uploaded media
Analytics
Review website and engagement analytics
Issue Reports
Review and manage reported issues
Activity History
Review administrative activity
Each management page should provide functionality appropriate to its data type and permissions.
10.5.9 Admin Data Tables
Confirmed — Q6 Option A: Advanced Data Tables
Management tables should support:
Search
Sorting
Filters
Numbered pagination
Row selection
Bulk actions
Proposed technical design:
Use server-side pagination for large datasets.
Use allowlisted sorting and filtering fields.
Validate all bulk actions on the backend.
Show confirmation before destructive actions.
Provide empty, loading, and error states.
Preserve filters and sorting when navigating between pages where practical.
Table library: TanStack Table is a proposed option, but the final library selection is pending.
10.5.10 Media Library
Confirmed — Q7 Option A: Complete Media Library
The Media Library will support:
Upload media
Search media
Filter media
Preview media
Copy media URL
Delete media
View media usage information
The library will support the project's approved media types and existing upload limits.
Proposed technical design
Use Cloudinary for media storage.
Use the existing signed-upload workflow.
Store media metadata in the Media collection.
Maintain references to media used by projects, journal posts, books, notes, and profile images.
Display file type, name, size, and usage information where available.
Confirm before deletion.
Prevent deletion of media that is actively referenced, or require an explicit safe replacement/removal workflow.
Validate media operations through backend authorization.
The approved upload limits and supported file types are defined in Section 5.
10.5.11 Activity History and Audit Logs
Confirmed — Q8 Option A: Detailed Audit Logs
Record important events, including:
Authentication Events
Successful login
Failed login
Logout
Password recovery
Password reset
Session revocation
Content Management Events
Create
Update
Delete
Publish
Unpublish
Security and Permission Events
Permission changes
Sensitive administrative actions
Relevant security events
Proposed audit record fields:
actorId
actorType
action
resourceType
resourceId
timestamp
ipAddress (where appropriate)
userAgent (where appropriate)
metadata
Security requirements:
Never store passwords, raw tokens, or secrets in logs.
Restrict audit-log access to authorized Admins.
Avoid recording unnecessary personal information.
Use server-generated timestamps.
Protect audit records against unauthorized modification or deletion.
Audit retention and archival policies remain pending.
10.5.12 Analytics
Analytics functionality is included in the Admin Panel.
Proposed capabilities:
Website traffic overview.
Page and section engagement.
Project engagement.
Journal engagement.
User activity summaries.
Enquiry statistics.
Date-range reporting.
Analytics implementation must follow the project's pending privacy and consent requirements.
Do not collect or display unnecessary personal information.
10.5.13 Issue Reports
Issue Reports will have a dedicated Admin management page.
Proposed capabilities:
View submitted reports.
Search and filter reports.
Review report details.
Track report status.
Update report status.
Maintain relevant report history.
The exact status workflow, notification behaviour, and report-retention policy remain pending.
10.5.14 Permissions
Role
Permissions
Guest
Public pages and published content
User
Guest permissions + account features, likes and comments
Admin
Authorized Admin Panel and management operations
Backend authorization is mandatory for every protected operation.
Frontend visibility and route guards are additional controls, not substitutes for backend permissions.
Detailed Admin permission levels and any future sub-admin roles require separate definition.
10.5.15 UI States
The module should support:
Login loading state
Login success and failure states
Session expired state
Access denied state
User profile loading state
Profile update success/error state
Dashboard loading state
Dashboard empty/error state
Table loading and empty states
Search/filter no-results state
Media upload progress and error states
Delete confirmation state
Audit history empty state
Issue report status states
10.5.16 Testing Requirements
Proposed tests:
Regular users can authenticate through Google.
Admins can authenticate through the separate Admin login.
Regular users cannot access Admin routes or APIs.
Admin password recovery follows the secure reset flow.
User profile name can be updated.
User profile photo can be updated.
Google email remains read-only.
Liked Articles and My Comments display the correct user data.
Dashboard statistics are fetched from actual data.
Dashboard analytics and recent activity load correctly.
Grouped sidebar navigation works correctly.
Admin management pages enforce permissions.
Advanced data-table search, sorting, filters and pagination work.
Bulk actions validate selected records and permissions.
Media upload and preview work correctly.
Media deletion respects resource references.
Audit logs record required events.
Sensitive credentials and tokens are not stored in logs.
Unauthorized users cannot access analytics or issue reports.
Session revocation and expiry are enforced.
10.5.17 Pending Decisions and Verification
The following details are not yet fully finalized:
Exact Admin nested route structure.
Final Admin permission matrix.
Specific data-table library selection.
Dashboard chart types and analytics definitions.
User account deletion/deactivation policy.
Active-session management actions.
Media usage reference-tracking strategy.
Media deletion and Cloudinary cleanup workflow.
Audit log retention and archival policy.
Issue Report status workflow.
Analytics privacy and consent implementation.
Exact API request/response schemas.
Final UI/UX reference mapping.
Final implementation and security testing.
10.5.18 Implementation Status
Confirmed decisions: All eight Section 10.5 decisions have been approved.
Previously confirmed architecture: Authentication, session management, RBAC, database, API security, and media upload foundations are documented in Sections 5–9.
Proposed technical design: Dashboard APIs, Admin management workflows, advanced data tables, Media Library operations, analytics, and audit-log implementation details are proposed.
Implementation status: Planned only. No claim is made that the User Account, Admin Dashboard, management pages, Media Library, analytics, or audit logging have been implemented or tested.
11. Frontend Technical Requirements
11.1 Purpose
Is section ka purpose MyPortfolio frontend ke implementation requirements define karna hai. Ismein page routes, navigation, component architecture, responsive behaviour, theme management, forms, UI states, accessibility aur design-token implementation cover kiye jayenge.
Frontend implementation React 19, Vite 8, JavaScript, React Router DOM 7, Tailwind CSS, Zustand, React Hook Form aur Zod par based planned hai.
11.2 Frontend Technology Baseline
Area
Technology / Approach
UI Framework
React 19
Build Tool
Vite 8
Language
JavaScript
Routing
React Router DOM 7
Styling
Tailwind CSS
UI Components
Shadcn UI + reusable custom components
Global State
Zustand
API Communication
Axios
Server State
TanStack Query
Form Handling
React Hook Form
Form Validation
Zod + @hookform/resolvers
Icons
Lucide React + React Icons
Animation
Motion
Notifications
React Toastify
Technology selection Section 5 ke confirmed stack decisions par based hai. Exact installed package versions aur compatibility implementation se pehle verify karni hogi.
11.3 Page Routes and Access Control
Frontend routes centralized routing architecture ke through manage honge. Route definitions public, authenticated-user aur admin access ke according organized rahengi.
Route
Page / Module
Access
/
Home
Public
/about
About
Public
/work
Work
Public
/work/:slug
Project Details
Public
/journal
Journal
Public
/journal/:slug
Journal Article Details
Public
/contact
Contact
Public
/login
User Login
Public
/account
User Account
Authenticated User
/admin/login
Admin Login
Public Login Route
/admin/*
Admin Panel
Admin Only
/privacy-policy
Privacy Policy
Public
*
404 Not Found
Public
Access rules:
Public visitors published public content access kar sakenge.
User Account route ke liye authenticated user required hoga.
Admin routes ke liye valid admin authentication aur backend authorization required hogi.
Admin login regular user login se separate rahega.
Frontend route guards navigation-level protection provide karenge. Backend permission checks actual security enforcement karenge.
Unauthenticated user ko protected route access karne par login flow mein redirect kiya jayega.
Unauthorized admin access ko deny kiya jayega.
Invalid, unavailable ya unpublished project/article slug ke liye appropriate not-found UI show hogi.
Navigation behaviour:
Public navigation mein Home, About, Work, Journal aur Contact links rahenge.
Login ka visible text navbar mein required nahi hai; user icon login entry point hoga.
Mobile navigation hamburger menu ke through accessible hogi, jo navbar ke right-most position par rahega.
Footer sabhi applicable pages par consistent rahega.
Privacy Policy footer se accessible hogi.
Admin navigation Section 10.5 ke confirmed grouped, expandable sidebar design ko follow karegi.
11.4 Frontend Component Architecture
Frontend component architecture feature-based structure follow karegi.
A. Shared Components
Reusable aur generic UI components centralized shared components directory mein maintain honge.
Examples:
Button
Input
Textarea
Select
Checkbox
Modal
Dialog
Card
Badge
Loader
Skeleton
Pagination
Toast / Notification
Empty State
Error State
In components ko multiple features mein reuse kiya ja sakega.
B. Feature-Specific Components
Business-specific components unke respective feature modules ke andar maintain honge.
Examples:
Feature
Components
Home
EnquiryForm, ProjectTypeSelect, BudgetRange
Work
ProjectCard, ProjectGrid, ProjectFilter
Project Details
ProjectGallery, ProjectOverview, RelatedProjects
Journal
JournalCard, JournalFilters, ArticlePagination
Journal Details
ArticleContent, TableOfContents, CommentList, LikeButton
Books
BookCard, BookDetails, BookAccess
Notes
NoteCard, NoteDetails, NoteAccess
Account
ProfileForm, LikedArticles, MyComments
Admin
AdminSidebar, AdminHeader, DashboardStats, AdminTable, MediaLibrary
Feature-specific components ko unnecessary shared components mein move nahi kiya jayega.
C. Layout Components
Section 6 mein confirmed centralized layout structure follow hoga:
PublicLayout
AuthLayout
AdminLayout
Public pages, authentication pages aur Admin Panel apne relevant layouts use karenge.
D. Component Design Rules
Components reusable, maintainable aur single-purpose honge.
UI rendering aur business logic ko reasonably separate rakha jayega.
Shared components mein feature-specific business rules hardcode nahi honge.
Forms, tables, dialogs aur navigation components consistent interaction patterns follow karenge.
Component structure existing feature-based frontend architecture ke saath compatible rahega.
11.5 Responsive Design Requirements
Confirmed responsive target: 320px minimum width se 4K displays tak.
Device Category
Breakpoint
Expected Behaviour
Mobile
320–639px
Single-column layouts, compact navigation, mobile-friendly forms and controls
Tablet
640–1023px
Adapted layouts, suitable spacing, responsive grids and navigation
Desktop
1024px and above
Full navigation, multi-column layouts and desktop-oriented content presentation
Large Desktop / 4K
2560px and above
Fluid scaling with controlled content width and readable spacing
Mobile Implementation
Mobile navigation hamburger menu ke through work karegi.
Multi-column layouts zarurat ke according single-column mein convert honge.
Cards aur forms available width use karenge.
Buttons aur interactive controls touch-friendly honge.
Tables zarurat ke according responsive layout ya horizontal scrolling support karengi.
Content overflow aur horizontal page scrolling prevent ki jayegi.
Tablet Implementation
Tablet-specific Figma screens currently verified nahi hain.
Tablet behaviour approved desktop aur mobile designs se derive kiya jayega.
Layout, navigation, grid columns, typography aur spacing available screen width ke according adapt honge.
Final tablet behaviour implementation review ke dauran owner ke saath verify hoga.
Desktop and 4K Implementation
Desktop layouts approved design structure follow karenge.
Wide screens par content readability maintain karne ke liye suitable maximum content widths use ki jayengi.
Images aur grids available space ke according scale honge.
Excessively stretched text aur content layouts avoid kiye jayenge.
Responsive testing target: 320px, mobile, tablet, desktop aur 4K viewport sizes. Exact intermediate test widths implementation ke waqt test matrix mein finalize honge.
11.6 Light and Dark Theme
Application Light aur Dark dono themes support karegi.
Confirmed Theme Behaviour
Navbar mein theme toggle available hoga.
User manually Light ya Dark theme select kar sakega.
User ki selected preference persist hogi.
First visit par, jab saved preference available nahi hogi, system theme detect ki jayegi.
Saved preference available hone par system theme ke bajaye saved preference apply hogi.
Theme change application ke relevant pages aur shared components par consistently apply hoga.
Proposed Technical Implementation
Theme state Zustand ke centralized theme store mein manage hogi.
Theme preference browser storage mein persist ki ja sakti hai.
CSS variables aur Tailwind theme configuration ke through theme values manage ki jayengi.
Initial render par theme preference apply karne ka mechanism flash of incorrect theme ko minimize karega.
Exact storage mechanism aur initial theme hydration behaviour implementation se pehle verify honge.
11.7 Form Handling and Validation
Frontend forms React Hook Form aur Zod ke through implement honge.
Confirmed Form Behaviour
Field-level validation errors relevant fields ke paas display honge.
Invalid form submission prevent hogi.
Submission ke dauran loading state show hogi.
Duplicate submission prevent karne ke liye submit button disabled hoga.
Successful submission par success feedback show hoga.
Failed submission par understandable error feedback show hoga.
Error aane par user ke entered form data ko unnecessarily clear nahi kiya jayega.
Validation Implementation
Zod schemas form validation rules define karengi.
React Hook Form form state aur submission handle karega.
@hookform/resolvers React Hook Form aur Zod ke beech integration provide karega.
Frontend validation ke saath backend validation bhi mandatory hogi.
Server-side validation ko frontend validation ka replacement nahi maana jayega.
Form State Examples
State
Behaviour
Default
Normal input fields
Focus
Visible focus indication
Invalid
Field-level error message
Submitting
Loading indicator and disabled submit
Success
Confirmation message / toast
Error
Understandable error message
Disabled
Non-interactive control where applicable
Home Enquiry Form ke specific fields, budget range, project type aur optional message requirements Section 10.1 mein defined hain.
11.8 Loading, Empty, Error and Success States
Application ke data-driven pages aur interactions ke liye dedicated UI states implement ki jayengi.
State
Implementation
Loading
Skeleton UI or suitable loading indicator
Empty
Helpful empty-state message and relevant next action
Error
Understandable error message with retry action where applicable
Success
Toast or inline confirmation
Not Found
Custom 404 page
Disabled
Clear disabled visual and interaction state
Loading State
Data fetching ke dauran skeleton UI preferred hogi.
Small actions ke liye compact spinner use kiya ja sakta hai.
Unnecessary full-page loading avoid ki jayegi.
Empty State
No projects, no articles, no comments ya no search results ke liye contextual message show hoga.
Jahan useful ho, user ko relevant next action provide kiya jayega.
Error State
API ya network failure par understandable error message show hoga.
Retry action applicable data-fetching operations mein available hoga.
Sensitive backend error details user ko expose nahi ki jayengi.
Success State
Successful form submission aur user actions par toast ya inline confirmation show hoga.
Feedback accessible aur understandable hona chahiye.
11.9 Accessibility and Keyboard Interaction
Accessibility target: WCAG 2.2 Level AA.
Frontend development mein accessibility ko implementation requirement maana jayega.
Accessibility Requirements
Semantic HTML elements use honge.
Interactive controls keyboard se accessible honge.
Visible keyboard focus indicators available honge.
Images ke liye meaningful alternative text diya jayega.
Forms ke labels aur validation errors properly associated honge.
Colour contrast WCAG 2.2 AA requirements meet karne ka target rakhega.
Buttons, links aur form controls ke accessible names honge.
Dialogs aur modals keyboard interaction support karenge.
Focus management aur focus return behaviour appropriate hoga.
ARIA attributes tab use honge jab native semantic HTML sufficient na ho.
Dynamic success/error messages assistive technologies ke liye appropriately announce honge.
Motion-sensitive users ke liye reduced-motion preferences consider ki jayengi.
Keyboard Interaction
Tab aur Shift + Tab se logical navigation.
Enter aur Space se applicable controls activate honge.
Escape se applicable dialogs/overlays close honge.
Focus order visual aur logical content order ke consistent rahega.
WCAG compliance ko sirf design assumption nahi maana jayega; implementation ke baad accessibility testing required hogi.
11.10 Design Tokens and Typography
Application centralized design-token approach follow karegi.
Confirmed Design Direction
Primary visual direction black and white hai.
Light aur Dark themes supported hongi.
Clean layouts aur sufficient whitespace maintain ki jayegi.
Typography, spacing aur component styling mein consistency rakhi jayegi.
Proposed Design Tokens
Token Category
Examples
Colours
Background, foreground, primary, secondary, border, muted, error, success
Typography
Font family, font size, font weight, line height, letter spacing
Spacing
4px-based spacing scale
Radius
Small, medium, large, full
Shadows
Small, medium, large
Breakpoints
Mobile, tablet, desktop
Layers
Header, dropdown, modal, toast, overlay
Typography Implementation
Typography styles centralized rakhe jayenge.
Heading, body, caption, label aur button text ke consistent styles define honge.
Responsive typography screen size ke according adjust ho sakti hai.
Line length aur line height readability ke liye consider honge.
Proposed Implementation
Tailwind CSS configuration aur CSS custom properties ke through tokens manage kiye jayenge.
Light aur Dark theme ke token values centralized rahenge.
Shared components hardcoded theme values ke bajaye centralized tokens use karenge.
Exact font family, typography scale, spacing values aur token naming implementation se pehle final design specifications ke saath verify honge.
11.11 Implementation and Verification Status
Area
Decision Status
Implementation Status
Page Routes
Confirmed
Pending
Navigation
Confirmed baseline
Pending
Component Architecture
Confirmed
Pending
Route Lazy Loading
Confirmed
Pending
Responsive Breakpoints
Confirmed
Pending
Tablet Layout
Derived approach confirmed
Design/implementation verification pending
Light/Dark Theme
Confirmed
Pending
Form Validation
Confirmed
Pending
UI States
Confirmed
Pending
Accessibility Target
Confirmed
WCAG verification pending
Design Tokens
Approach confirmed
Exact values pending
Typography
Centralized approach
Exact font and scale pending
11.12 Pending Technical Decisions
Implementation se pehle ya implementation ke dauran following details finalize/verify karni hongi:
Exact font family, font weights aur typography scale.
Complete design-token names aur numerical values.
Tablet-specific layout behaviour and design review.
Theme preference storage mechanism and initial hydration.
Exact intermediate responsive testing widths.
Route-level error boundary and lazy-loading fallback details.
Accessibility audit tools and WCAG 2.2 AA verification process.
Browser compatibility and final viewport testing matrix.
11.13 Final Notes
Section 5 defines the selected frontend technology stack.
Section 6 defines the frontend folder structure, routing organization, shared state and layout architecture.
Section 9 defines authentication, route protection and authorization requirements.
Section 10 defines module-specific UI and functional requirements.
This section defines how those frontend requirements will be implemented.
Confirmed technical decisions are planning decisions; they do not indicate that implementation or testing has already been completed.
PRD remains the source of truth if any conflict is identified.
12. External Integrations
12.1 Purpose
Is section ka purpose MyPortfolio application mein use hone wali third-party services aur external integrations ki technical requirements document karna hai.
Ismein integration ka purpose, data exchange, authentication, credentials, permissions, service limits, error handling, fallback behaviour aur deployment configuration define ki jayegi.
Application ke planned external integrations:
Google Authentication
MongoDB Atlas
Cloudinary
Vercel
Resend
Cloudflare Turnstile
Analytics Provider (approval pending)
12.2 Integration Overview
Service
Purpose
Decision Status
Google Authentication
Regular user sign-in
Confirmed
MongoDB Atlas
Database hosting
Confirmed
Cloudinary
Image and document storage
Confirmed
Vercel
Frontend/backend hosting and deployment
Confirmed
Resend
Transactional email delivery
Confirmed
Cloudflare Turnstile
Bot protection
Technology selected
Analytics Provider
Website analytics
Pending approval
All selected services are planned integrations. Their actual connection, configuration and production verification remain pending.
12.3 Google Authentication Integration
Purpose
Google Authentication regular users ko Google account ke through application mein securely sign in karne ki facility provide karega.
Admin authentication is integration se separate rahega. Admin apne configured Admin ID/Username aur Password ke through login karega.
Data Exchange
Google se minimum required identity information request ki jayegi.
Data
Requirement
Purpose
Google Unique ID
Required
User identity verification and account mapping
Name
Required
User profile
Email
Required
Account identification
Profile Photo URL
Optional
User profile image
Authentication Workflow
User frontend par Google Sign-In initiate karega.
Google authentication process complete karega.
Backend Google identity/token ko verify karega.
Verified Google Unique ID ke basis par user account find ya create hoga.
User record MongoDB mein maintain hoga.
Application apni authentication/session policy ke according user ko access provide karegi.
Security Requirements
Minimum required OAuth scopes request honge.
Google password application ko kabhi receive ya store nahi hoga.
Google credentials aur client secrets secure environment variables mein rahenge.
Google identity verification backend par mandatory hogi.
Invalid ya unverified identity ko authentication grant nahi ki jayegi.
Application ke JWT/session rules Section 9 ke according follow honge.
Permissions
Google integration regular user authentication ke liye use hogi. Google account se unnecessary additional personal information request nahi ki jayegi.
12.4 MongoDB Atlas Integration
Purpose
MongoDB Atlas application ka primary database hosting service hoga.
Application ke user accounts, admin accounts, projects, journal content, categories, comments, likes, books, notes, enquiries, issue reports aur media metadata database mein maintain honge.
Technology
Database: MongoDB Atlas Free Tier
ODM: Mongoose
Backend: Node.js and Express
Connection: Secure environment-based configuration
Connection Workflow
Backend environment configuration se MongoDB connection URI read karega.
Mongoose ke through Atlas connection establish hogi.
Backend database availability verify karega.
Application required database operations execute karegi.
Connection failure par controlled error handling apply hogi.
Confirmed Connection Requirements
MongoDB URI environment variable mein stored hoga.
Credentials source code mein hardcode nahi honge.
Connection pooling appropriately configure hoga.
Database connection errors handle honge.
Health checks database availability monitor karne ke liye available honge.
Safe retry strategy use hogi.
Database credentials aur connection strings logs mein expose nahi honge.
Failure Behaviour
Database unavailable hone par affected database-dependent operations fail safely hongi.
User ko generic, understandable error response milega.
Sensitive database details frontend ko expose nahi hongi.
Recovery ke baad application database connectivity restore kar sakegi.
Service Limitations
MongoDB Atlas Free Tier ki actual storage, connection aur backup capabilities deployment ke waqt verify ki jayengi.
Paid-tier features ko Free Tier mein available assume nahi kiya jayega.
12.5 Cloudinary Media Storage Integration
Purpose
Cloudinary application ke images aur PDF documents ke storage, delivery aur media management ke liye use hoga.
Cloudinary integration following modules ko support karegi:
Projects and project screenshots
Journal article cover images and content images
Books and Notes PDF files
User profile photos
Admin Media Library
Upload Architecture
Backend-authorized signed direct upload workflow use hoga.
Workflow:
Authorized frontend user upload initiate karega.
Backend upload authorization aur signed parameters generate karega.
Frontend signed parameters ke through directly Cloudinary par upload karega.
Backend upload result aur relevant file information verify karega.
Verified media metadata MongoDB ki Media collection mein save hogi.
Application authorized modules mein stored media reference use karenge.
File Limits
File Type
Maximum Size
JPG
10 MB
PNG
10 MB
WebP
10 MB
SVG
2 MB
GIF
5 MB
PDF
50 MB
Video
Not Supported
Security Requirements
Cloudinary API Secret frontend mein expose nahi hoga.
Signed upload parameters backend generate karega.
Upload authorization verify hogi.
Allowed MIME types, extensions aur size limits validate honge.
File metadata verification mandatory hogi.
Unauthorized users protected media upload nahi kar sakenge.
Paid Books/Notes ke protected file access rules Section 10.4 ke according apply honge.
Cloudinary public URLs ko private file access ka substitute nahi maana jayega.
Media Processing
Sharp server-side image processing ke liye selected hai.
Exact image transformation, thumbnail generation aur optimization settings implementation ke dauran finalize hongi.
Failure Handling
Failed upload par clear error feedback show hoga.
Retry only safe and appropriate upload operations ke liye available hoga.
Incomplete uploads ko successful media records nahi maana jayega.
Media metadata aur Cloudinary asset references consistent maintain kiye jayenge.
12.6 Vercel Hosting and Deployment Integration
Purpose
Vercel application ke frontend aur backend deployment environment ke roop mein selected hai.
Custom domain:
https://abufazal.com
Repository monorepo structure follow karegi.
Deployment Architecture
Application Part
Deployment Platform
Frontend
Vercel
Backend
Vercel
Source Repository
GitHub Monorepo
Database
MongoDB Atlas
Media Storage
Cloudinary
Deployment Workflow
GitHub-connected automatic deployment planned hai.
Development branches ke liye Preview Deployments.
main branch ke liye Production Deployment.
Feature changes ko merge karne se pehle preview environment mein verify kiya ja sakega.
Production environment mein production-specific environment variables use honge.
Deployment Requirements
Frontend aur backend ke build/runtime configurations separately maintain honge.
Environment variables Vercel project settings mein configure honge.
Production secrets source code ya GitHub repository mein commit nahi honge.
Deployment failures monitor aur troubleshoot kiye jayenge.
API routes aur frontend routing Vercel configuration ke saath compatible honi chahiye.
Important Platform Considerations
Vercel serverless execution model ko consider karte hue:
Database connections efficiently reuse/manage honge.
In-memory state ko persistent storage nahi maana jayega.
Rate limiting ke liye shared storage ya suitable distributed strategy required ho sakti hai.
Background email/retry workflows deployment execution limits ke according design honge.
Exact function limits, runtime compatibility aur deployment settings actual Vercel configuration se verify hongi.
12.7 Resend Email Integration
Purpose
Resend application ke transactional emails send karne ke liye selected hai.
Confirmed Email Use Cases
Email Event
Purpose
Admin Password Reset
Secure password recovery
Journal Subscription
New article notification
Enquiry Acknowledgement
User ko enquiry submission confirmation
Security Notifications
Relevant account/security events
Email Workflow
Application mein relevant event trigger hoga.
Backend email request prepare karega.
Resend API ke through email send request jayegi.
Delivery response process aur log kiya jayega.
Failure par appropriate retry ya error-handling mechanism apply hoga.
Security Requirements
Resend API Key backend environment variable mein stored hogi.
API Key frontend mein expose nahi hogi.
Email templates controlled aur validated hongi.
Password reset email mein plain-text password kabhi send nahi hoga.
Password recovery Section 9 ke secure token workflow ko follow karegi.
Journal subscription emails consent aur unsubscribe requirements follow karengi.
Sensitive authentication tokens logs mein expose nahi honge.
Failure Handling
Email API failure par user ko misleading success confirmation nahi diya jayega.
Appropriate failure logging maintain hogi.
Safe retry mechanism planned hoga.
Duplicate emails prevent karne ke liye event/idempotency handling consider hogi.
Email delivery status aur provider response appropriate way mein track honge.
12.8 Cloudflare Turnstile Integration
Purpose
Cloudflare Turnstile application ke public forms aur sensitive entry points ko automated bot abuse se protect karne ke liye selected hai.
Proposed Integration Points
Home Enquiry Form
Contact/Enquiry submission
Other public forms where abuse risk requires protection
Verification Workflow
Frontend Turnstile challenge/token obtain karega.
Token backend ko submit hoga.
Backend Cloudflare verification service se token verify karega.
Valid verification ke baad relevant request process hogi.
Invalid ya expired token par request reject hogi.
Security Requirements
Turnstile Secret Key backend-only environment variable mein rahegi.
Frontend par sirf public/site configuration use hogi.
Backend verification mandatory hogi.
Invalid token ko bypass karke request process nahi ki jayegi.
Turnstile verification failure ko safely handle kiya jayega.
Exact protected endpoints aur challenge configuration implementation ke waqt finalize honge.
12.9 Analytics Integration
Current Decision
Analytics provider abhi approve nahi kiya gaya hai.
Privacy aur consent requirements finalize hone ke baad suitable provider select kiya jayega.
Proposed Analytics Scope
Future analytics integration mein following metrics consider kiye ja sakte hain:
Page views
Traffic sources
Page/section engagement
Relevant application usage metrics
Privacy Requirements
Analytics implementation privacy aur consent requirements follow karegi.
Unnecessary personal information collect nahi ki jayegi.
Sensitive authentication, payment ya private account data analytics events mein include nahi hoga.
User consent requirements applicable hone par analytics tracking consent ke according control hogi.
Status: Provider selection, tracking configuration aur consent mechanism pending.
12.10 Integration Credentials and Environment Variables
Credential Management Policy
Frontend aur backend environment variables separately maintain honge.
Production secrets Vercel Environment Variables mein configure honge.
Local development ke liye environment-specific .env files use hongi.
.env.example mein sirf variable names aur placeholder values rahengi.
Actual credentials GitHub ya source code mein commit nahi honge.
Public frontend variables aur private backend secrets clearly separate honge.
Proposed Backend Environment Variables
# Database
MONGODB_URI=
# Google Authentication
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
# Cloudinary
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
# Resend
RESEND_API_KEY=
# Cloudflare Turnstile
TURNSTILE_SECRET_KEY=
# Application
FRONTEND_URL=
BACKEND_URL=
NODE_ENV=
Proposed Frontend Environment Variables
# Backend API
VITE_API_BASE_URL=
# Google Sign-In public configuration
VITE_GOOGLE_CLIENT_ID=
# Cloudflare Turnstile public configuration
VITE_TURNSTILE_SITE_KEY=
Actual variable names aur values final application configuration ke according verify kiye jayenge.
Credential Security
Private API keys backend-only rahengi.
Frontend build mein private credentials include nahi honge.
Secret rotation process maintain karna recommended hai.
Credentials logs, error messages aur public API responses mein expose nahi honge.
Production aur development credentials separate rahenge.
12.11 Integration Failure Handling and Availability
Har external integration ke liye service-specific error handling implement hogi.
Confirmed Failure Handling Strategy
Service-specific request timeouts.
Limited retries with exponential backoff where appropriate.
Structured error logging.
User-friendly error feedback.
Safe fallback behaviour.
Sensitive credentials aur tokens ko logs mein exclude karna.
Integration Failure Matrix
Integration
Failure Scenario
Expected Behaviour
Google
Authentication verification failure
Login reject; safe error message
MongoDB
Database unavailable
Affected operation fail safely; health status indicate issue
Cloudinary
Upload failure
Upload error feedback; safe retry where appropriate
Vercel
Deployment failure
Production deployment status indicate failure; existing deployment unaffected where platform supports it
Resend
Email request failure
No false success; controlled retry/logging
Turnstile
Verification failure
Protected request reject
Analytics
Provider unavailable
Core application functionality continue
Retry Rules
Retry only operations that are safe to repeat.
Exponential backoff with a bounded retry count use karne ka approach proposed hai.
Non-idempotent operations bina duplicate protection ke automatically repeat nahi hongi.
User-triggered retry option applicable operations mein available hogi.
Permanent failures ko repeated retry se overload nahi kiya jayega.
Logging and Monitoring
Integration failures structured logs mein record hongi.
Logs mein credentials, passwords, JWTs, refresh tokens ya reset tokens store nahi honge.
Important service availability failures monitor kiye ja sakenge.
Exact alerting and monitoring provider abhi select nahi hua hai.
12.12 Integration Permissions and Data Boundaries
Integration
Allowed Responsibility
Restricted Responsibility
Google
User identity verification
Google password access
MongoDB Atlas
Application data storage
Public exposure of database credentials
Cloudinary
Authorized media storage and delivery
Unauthorized uploads or protected-file access
Vercel
Hosting and deployment
Exposure of production secrets
Resend
Transactional email delivery
Sending passwords or unauthorized notifications
Turnstile
Bot verification
Replacing backend authorization
Analytics
Approved usage metrics
Unapproved personal/sensitive data collection
12.13 Implementation and Verification Status
Integration / Requirement
Decision Status
Implementation Status
Google Authentication
Confirmed
Pending
MongoDB Atlas Connection
Confirmed
Pending
Cloudinary Signed Upload
Confirmed
Pending
Cloudinary File Limits
Confirmed
Pending
Vercel Deployment
Confirmed
Pending
Resend Email Scope
Confirmed
Pending
Cloudflare Turnstile
Technology selected
Integration verification pending
Analytics Provider
Pending approval
Not started
Environment Variable Strategy
Confirmed
Pending
Failure Handling Strategy
Confirmed
Pending
12.14 Pending Technical Decisions
Following details implementation se pehle ya implementation ke dauran finalize/verify karne honge:
Google OAuth consent configuration, authorized origins aur redirect URLs.
Google token verification configuration and exact OAuth library setup.
MongoDB Atlas connection limits, backup availability and production monitoring.
Cloudinary folder naming, transformations, signed-upload expiry and cleanup workflow.
Cloudinary media deletion and reference-tracking rules.
Vercel project structure, build settings, runtime compatibility and deployment configuration.
Resend sender domain verification, email templates, retry policy and bounce handling.
Journal subscription consent, verification and unsubscribe workflow.
Turnstile protected endpoints and verification configuration.
Analytics provider, privacy review and consent mechanism.
Exact environment-variable names and production values.
Service monitoring, alerting and incident response approach.
Integration-specific rate limits, timeouts and retry counts.
12.15 Final Notes
Section 5 defines the selected technology stack.
Section 7 defines database and data architecture.
Section 8 defines API design and contracts.
Section 9 defines authentication and session security.
Section 10 defines module-specific integration requirements.
Section 11 defines frontend technical requirements.
This section defines external service communication and integration responsibilities.
PRD remains the source of truth in case of any conflict.
Confirmed decisions represent planned architecture; they do not prove that integrations are already configured, deployed or tested.
Section 12 Status: Integration choices and high-level technical requirements confirmed. Analytics approval and detailed provider configurations pending. Implementation and verification pending.
13. Security, Privacy & Data Protection
13.1 Purpose
This section defines the security, privacy and data protection requirements for the MyPortfolio application.
The objective is to protect user accounts, administrator accounts, personal information, application data, uploaded files and backend services against unauthorized access, data leakage, malicious requests, account compromise and accidental data loss.
The application will follow a Defense-in-Depth approach, where multiple independent security controls protect different layers of the system.
No system can guarantee complete protection against every attack. Security controls must therefore be implemented, tested, monitored and reviewed regularly.
13.2 Security Decision Status
The following status categories are used throughout this section:
Confirmed: Decision approved during TRD discussion.
Proposed: Technical implementation approach recommended for development.
Pending: Exact configuration, policy or technical detail requires further verification.
Not Verified: Implementation or security testing has not yet been demonstrated.
All 12 decisions in this section are confirmed at the TRD planning level. Their implementation and effectiveness remain unverified.
13.3 Input Validation & Output Security
13.3.1 Backend Input Validation
Status: Confirmed — Option A
The application will use Zod schemas with strict backend validation.
Validation will be applied to:
Request body.
Query parameters.
URL/route parameters.
Required and optional fields.
Data types and allowed values.
String length and numeric boundaries.
IDs, slugs and pagination values.
Unexpected or unsupported request properties.
Additional controls:
Invalid requests must be rejected before database operations.
Frontend validation is for user experience only.
Backend validation is mandatory for protected and public API endpoints.
User-provided values must not be directly interpreted as database query operators.
Database queries must use safe, controlled Mongoose query construction.
Proposed implementation: Centralized or feature-specific Zod schemas integrated into Express validation middleware.
13.3.2 XSS & User-Generated Content Protection
Status: Confirmed — Option A
MyPortfolio supports rich Journal content, including headings, paragraphs, links, images, tables, quotations and code blocks.
To reduce Cross-Site Scripting (XSS) risks, the application will use multiple protection layers:
Strict backend HTML sanitization.
Explicit allowlist of permitted HTML tags and attributes.
Contextual output encoding.
Content Security Policy (CSP).
Rejection of dangerous scripts and event-handler attributes.
Rejection of unsafe URL schemes.
Safe rendering of user-generated content.
Additional rules:
Uncontrolled use of React dangerouslySetInnerHTML is prohibited.
Rich-content rendering must use an approved sanitization workflow.
Code blocks must display code as text rather than execute it.
Embedded external content must use approved sources and safe embedding rules.
Proposed implementation: A maintained HTML sanitization library with strict allowlists, safe React rendering and a tested CSP configuration.
13.4 Authentication, Authorization & Session Security
13.4.1 Authentication
Status: Previously Confirmed
The application uses separate authentication approaches for regular users and administrators.
Regular User Authentication:
Google Sign-In.
Google unique identifier.
Name and email.
Optional profile photo URL.
Google password must never be collected or stored.
Admin Authentication:
Separate Admin ID/Username and Password.
Admin password stored as a secure hash.
Admin authentication must not be treated as regular Google user authentication.
13.4.2 Authorization & RBAC
Status: Previously Confirmed
The application will use Role-Based Access Control (RBAC).
Roles:
Role
Access
Guest
Public pages and published content
User
Guest permissions + likes and comments
Admin
Authorized Admin Panel and management operations
Security requirements:
Backend authorization is mandatory for protected operations.
Frontend route guards are additional navigation controls, not a security boundary.
Admin permissions must be checked for every protected backend action.
Users must not access another user's private data without authorization.
13.4.3 Secure Cookies & Sessions
Status: Confirmed — Section 13 Q3, Option A
Production authentication cookies will use:
HttpOnly
Secure
SameSite=Lax
Path=/
Domain attribute omitted unless genuinely required.
Additional requirements:
CSRF protection for state-changing cookie-authenticated requests.
Refresh token rotation.
Refresh token hash storage in the database.
Session revocation on logout, expiry and password reset.
Suspicious refresh-token reuse detection.
Consider the __Host- cookie prefix where compatible with the required cookie configuration.
Previously approved token lifetime:
Token
Lifetime
Access Token
30 minutes
Refresh Token
30 days
Pending: Exact cookie name, cookie configuration, CSRF mechanism, OAuth compatibility and production/local-development differences.
13.4.4 Admin Password Hashing
Status: Confirmed — Section 13 Q4, Option A
Admin passwords will use bcryptjs password hashing.
Approved configuration:
Cost factor: 12.
Unique salt for each password.
Never store plaintext passwords.
Never expose passwords in logs or API responses.
Verify passwords using secure password comparison.
Proposed implementation: Benchmark password verification latency and resource consumption in a production-like environment. Re-evaluate the cost factor if required by performance or security testing.
13.5 Secrets & Environment Variable Management
Status: Confirmed — Section 13 Q5, Option A
The application will follow strict secret isolation and credential management.
13.5.1 Secret Management Rules
Production secrets must be stored in Vercel environment settings.
Frontend and backend credentials must remain separate.
Backend secrets must never be exposed in frontend bundles.
Frontend VITE_ variables must contain only intentionally public configuration.
.env files must not be committed to Git.
.env.example must contain placeholders only.
Development, Preview and Production environments must use appropriately separated credentials.
Compromised credentials must be revoked and rotated.
Secrets, passwords and raw authentication tokens must be redacted from logs.
13.5.2 Sensitive Credentials
Examples include:
MongoDB connection URI.
Google OAuth credentials.
Cloudinary API secret.
Resend API key.
JWT signing secrets.
Turnstile secret key.
Proposed implementation: Environment-variable validation during backend startup, restricted production access and a documented credential rotation procedure.
13.6 CORS & Security Headers
Status: Confirmed — Section 13 Q6, Option A
The backend will use a strict CORS allowlist and comprehensive browser security headers.
13.6.1 CORS Rules
Only explicitly approved frontend origins will be allowed.
Wildcard * must not be used with credentialed requests.
Allowed methods must be explicitly defined.
Allowed request headers must be restricted.
Untrusted origins must not receive credentialed API access.
CORS must not be considered a replacement for authentication or authorization.
13.6.2 Security Headers
The following headers are planned:
Header
Purpose
Content-Security-Policy
Restrict permitted content sources
X-Content-Type-Options
Prevent MIME type sniffing
Referrer-Policy
Restrict unnecessary referrer information
Strict-Transport-Security
Enforce HTTPS in supported production contexts
Content-Security-Policy frame-ancestors
Restrict unauthorized framing and clickjacking
Proposed implementation: Centralized Express security-header middleware.
Pending: Exact allowed origins, CSP source allowlist, HSTS parameters and integration testing with Google authentication and Cloudinary.
13.7 Rate Limiting & Abuse Protection
Status: Confirmed — Section 13 Q7, Option A
The application will use endpoint-specific multi-layer rate limiting.
Previously approved initial limits:
Endpoint
Initial Limit
General API
300 requests / 15 minutes
Google Authentication
10 requests / 15 minutes
Admin Login
5 requests / 15 minutes
Enquiry
5 requests / 15 minutes
Comments
10 requests / 15 minutes
Likes
30 requests / 15 minutes
Issue Reports
5 requests / 15 minutes
Additional security controls:
IP-based and account-based limits where appropriate.
Cloudflare Turnstile for selected public abuse-prone forms.
Trusted proxy configuration for Vercel.
Shared rate-limit storage suitable for serverless deployment.
In-memory-only rate limiting must not be treated as sufficient across independent serverless instances.
HTTP 429 responses for exceeded limits.
Suspicious authentication attempts must be monitored.
Proposed implementation: Express rate-limit middleware with a suitable shared store and endpoint-specific configurations.
Pending: Shared storage provider, exact thresholds after traffic testing, trusted proxy configuration and monitoring rules.
13.8 File Upload Security
Status: Confirmed — Section 13 Q8, Option A
The application will use strict multi-layer file validation for Cloudinary uploads and resource files.
13.8.1 Approved File Types & Size Limits
File Type
Maximum Size
JPG / JPEG
10 MB
PNG
10 MB
WebP
10 MB
SVG
2 MB
GIF
5 MB
PDF
50 MB
Video
Not Allowed
13.8.2 Upload Security Controls
Backend-authorized signed uploads.
File extension validation.
MIME type validation.
File signature/magic-byte verification where applicable.
Strict size limits.
Reject unsupported, malformed or mismatched files.
Use controlled Cloudinary folders.
Use safe generated filenames.
Apply Sharp processing to supported images where appropriate.
Sanitize or rasterize SVG files before public rendering.
Do not trust uploaded SVG content.
Enforce resource limits during file processing.
Verify authorization before upload and access.
13.8.3 PDF Access Protection
Books and Notes may contain free and paid resources.
Free resources: authorized online reading and downloading.
Paid resources: details and table of contents only.
Paid files must not be exposed through publicly accessible download URLs.
Backend authorization must control read/download operations.
Signed URLs or controlled file streaming may be considered after the access architecture is finalized.
Pending: Exact upload verification workflow, PDF viewer implementation, protected PDF delivery method and media cleanup workflow.
13.9 Personal Data Collection & Privacy
Status: Confirmed — Section 13 Q9, Option A
The application will follow Privacy-by-Design and Data Minimization principles.
13.9.1 Data Collection Principles
Collect only information necessary for the requested feature.
Document the purpose of each personal-data field.
Avoid unnecessary sensitive information.
Restrict access to personal data.
Provide clear privacy information.
Redact sensitive data from application logs.
13.9.2 User Data
For Google authentication, the application will use only the required identity information:
Google unique ID.
Name.
Email.
Optional profile photo URL.
The application must never collect or store Google account passwords.
13.9.3 Enquiry Data
The enquiry form will collect only its approved fields:
Name.
Phone.
Email.
Project Type.
Budget.
Optional Message / Project Requirements.
13.9.4 Analytics & Consent
Analytics provider selection and tracking requirements will remain pending until privacy and consent requirements are finalized.
Proposed implementation: Maintain a data inventory describing each collected field, its purpose, access permissions and retention category.
13.10 Data Retention, Backup & Deletion
Status: Confirmed — Section 13 Q10, Option A
The application will use a defined retention and controlled deletion lifecycle.
13.10.1 Data Retention
Active account data will be retained while the account remains active, subject to applicable obligations.
Refresh sessions must be invalidated on logout, expiry, password reset or revocation.
Deleted content will use the approved soft-delete workflow.
A recovery window must be defined before permanent deletion.
Security and audit logs must have documented retention rules.
Legal obligations or valid disputes may require certain records to be retained.
Exact retention durations are not yet finalized.
13.10.2 Controlled Deletion
User account deletion must follow a controlled workflow.
Personal data should be removed or anonymized where appropriate and legally permissible.
Related user content and records must follow a documented deletion policy.
Media files must not be deleted while actively referenced.
Safe media cleanup must verify references before deletion.
Backup copies must expire according to the verified backup-retention policy.
Soft deletion alone must not be treated as permanent privacy deletion.
13.10.3 Backup & Disaster Recovery
Status: Confirmed — Section 13 Q11, Option A
The application will follow a layered backup and tested recovery approach.
Requirements:
Verify MongoDB Atlas backup capabilities for the selected plan.
Do not assume automated backup is included in Atlas Free.
Use manual database exports as a fallback where required.
Encrypt backup files at rest.
Restrict backup access.
Perform backup integrity checks.
Test database restoration.
Consider Cloudinary media recovery separately.
Define RPO and RTO after infrastructure assessment.
Pending: Actual backup schedule, automation capability, retention period, storage location, recovery objectives and restore-test frequency.
13.11 Security Incident Response
Status: Confirmed — Section 13 Q12, Option A
The application will use a formal incident response procedure.
13.11.1 Incident Response Workflow
1. Detect
Monitor suspicious login attempts.
Identify unusual API traffic.
Detect suspicious account and session activity.
Review relevant security events.
2. Contain
Revoke compromised sessions.
Disable affected accounts where necessary.
Revoke and rotate compromised credentials.
Restrict affected application resources.
Stop unsafe uploads or compromised operations.
3. Investigate
Preserve relevant audit logs.
Record incident timestamps.
Identify affected accounts and resources.
Assess the potential scope and impact.
Protect investigation evidence against unauthorized modification.
4. Recover
Fix the identified vulnerability.
Rotate affected credentials.
Restore from a verified clean backup if required.
Recheck affected services.
Verify that access controls are working.
5. Notify
Assess applicable privacy and legal obligations.
Notify affected users and relevant authorities where required.
Do not send notifications without an appropriate incident assessment.
6. Review
Document the root cause.
Record impact and corrective actions.
Improve security controls.
Review whether additional testing or monitoring is required.
13.11.2 Incident Handling Rules
Never log passwords, raw access tokens, refresh tokens or secrets.
Protect security logs from unauthorized modification.
Maintain an incident escalation process.
Keep credential revocation and session revocation procedures documented.
Pending: Incident severity levels, responsible contacts, notification timelines, monitoring thresholds and periodic incident-response drills.
13.12 Proposed Technical Security Architecture
The following controls are proposed to organize the confirmed decisions into the application architecture.
Layer
Proposed Security Control
Frontend
Safe rendering, route guards, input validation
API
Zod validation, rate limiting, CORS
Authentication
Google authentication, JWT and secure cookies
Authorization
Backend RBAC and permission checks
Database
Mongoose validation, safe query construction
File Upload
Signed upload, file validation and access control
Infrastructure
Environment secret isolation and HTTPS
Monitoring
Security events and protected audit logs
Recovery
Verified backups and restore testing
These are technical design requirements, not proof that the controls have already been implemented.
13.13 Pending Security Decisions
The following details must be finalized before or during implementation:
Exact cookie name and cookie configuration.
Final CSRF protection mechanism.
Exact production CORS origins.
CSP directives and trusted content sources.
Environment-specific secret rotation procedure.
Shared rate-limit storage provider and thresholds.
File signature verification and safe-processing workflow.
Protected PDF delivery mechanism.
Privacy notice and data inventory.
Analytics provider and consent policy.
Exact personal-data retention durations.
Account deletion and permanent data-erasure workflow.
Audit-log retention duration.
MongoDB Atlas backup availability for the selected tier.
Backup schedule, encryption and restore-test frequency.
RPO and RTO.
Incident severity levels and escalation contacts.
Incident notification requirements and timelines.
13.14 Implementation & Verification Status
Security Area
TRD Decision
Implementation Status
Backend Input Validation
Confirmed
Not Verified
XSS Protection
Confirmed
Not Verified
Secure Cookies & CSRF
Confirmed
Not Verified
Admin Password Hashing
Confirmed
Not Verified
Secret Management
Confirmed
Not Verified
CORS & Security Headers
Confirmed
Not Verified
Rate Limiting
Confirmed
Not Verified
File Upload Security
Confirmed
Not Verified
Privacy & Data Minimization
Confirmed
Not Verified
Data Retention & Deletion
Confirmed
Not Verified
Backup & Recovery
Confirmed
Not Verified
Incident Response
Confirmed
Not Verified
Verification requirements:
Unit and integration tests for validation and authorization.
Authentication and session security tests.
XSS and CSRF security tests.
CORS and security-header verification.
Rate-limit and abuse testing.
Malicious and malformed file-upload tests.
Backup restoration testing.
Account deletion and data-retention verification.
Security review before production release.
13.15 Final Security Principle
MyPortfolio will follow a security-first development approach.
Every sensitive operation must be validated, authenticated, authorized and logged appropriately. Personal data must be minimized, secrets must remain protected, and backup and incident-response procedures must be documented and tested.
Security implementation must be verified through code review, configuration review and testing before any control is considered production-ready.
Final Status: Section 13 decisions completed and approved at TRD planning level. Technical implementation, configuration, legal/privacy review and security verification remain pending.
14. Performance, SEO & Accessibility
14.1 Purpose & Scope
Is section ka purpose MyPortfolio website ke performance, search engine discoverability, AI-powered search discoverability, answer-engine readiness aur accessibility ke technical standards define karna hai.
Website ko sirf visually attractive banana sufficient nahi hai. Website fast load honi chahiye, search engines aur AI systems ke liye understandable honi chahiye, aur different abilities aur devices wale users ke liye accessible honi chahiye.
Is section mein following areas cover kiye gaye hain:
Performance Optimization
Core Web Vitals
Performance Budget
Images, Fonts & Media Optimization
JavaScript, Rendering & API Optimization
Performance Monitoring & Testing
Technical SEO & Indexing
SEO Metadata, Canonical URLs & Sitemap
Structured Data (Schema.org)
On-Page SEO & Internal Linking
Generative Engine Optimization (GEO)
AI Crawler Access Policy
Answer Engine Optimization (AEO)
AEO Content Quality & Validation
Accessibility Implementation — WCAG 2.2 AA
Accessibility Testing & Acceptance Criteria
All decisions in this section are confirmed at the TRD planning level. Actual implementation, testing and compliance are not yet verified.
14.2 Performance Optimization
14.2.1 Mobile Performance Target
Confirmed Decision: Option A — Mobile Lighthouse Performance 90+
Key public pages ke liye mobile Lighthouse Performance score ka target 90+ hoga.
Requirements:
Mobile Lighthouse Performance score: 90+ target.
Desktop performance separately measure aur report ki jayegi.
Production-like optimized build par performance audits run honge.
Realistic mobile network throttling aur device conditions use hongi.
Multiple audit runs ke results evaluate kiye jayenge.
Performance regressions identify aur fix kiye jayenge.
Performance ko sirf Lighthouse score se judge nahi kiya jayega; Core Web Vitals bhi measure honge.
Important: Lighthouse score device, browser, network, third-party scripts aur test conditions ke according vary kar sakta hai. Isliye 90+ ek engineering target hai, har device aur har test run par guaranteed result nahi.
14.2.2 Core Web Vitals
Confirmed Decision: Option A — Complete Core Web Vitals Monitoring
Google ke Good thresholds ko target kiya jayega:
Metric
Target
Meaning
LCP
≤ 2.5 seconds
Main content loading performance
INP
≤ 200 milliseconds
Interaction responsiveness
CLS
≤ 0.1
Visual layout stability
Requirements:
LCP ke liye main content aur critical images optimize honge.
INP ke liye unnecessary JavaScript execution aur long-running tasks reduce honge.
CLS ke liye images, embeds aur dynamic components ke dimensions reserve honge.
Lab testing aur available real-user field data dono use honge.
Core Web Vitals performance issues ko identify aur prioritize kiya jayega.
Core Web Vitals ko actual user experience ke basis par evaluate karna preferred hoga. Field data availability traffic aur measurement source par depend karegi.
14.2.3 Performance Budget
Confirmed Decision: Option A — Balanced Performance Budget
Initial performance budget:
Resource
Maximum Target
Initial JavaScript
250 KB gzipped
CSS
75 KB gzipped
Initial page transfer
2 MB
Additional requirements:
Initial JavaScript aur CSS bundle sizes monitor honge.
Non-critical resources initial load se defer honge.
Lazy-loaded images, videos aur non-critical resources separately track honge.
Bundle analysis se heavy dependencies identify ki jayengi.
Performance budget violations development/CI process mein detect karne ka mechanism plan kiya jayega.
Feature-heavy routes ko code splitting aur asset optimization se manage kiya jayega.
Note: Ye initial planning budgets hain. Production build aur real asset sizes verify karne ke baad final feasibility validate hogi. Initial page transfer measurement ka scope consistently define kiya jayega.
14.2.4 Images, Fonts & Media Optimization
Confirmed Decision: Option A — Advanced Asset Optimization
Images:
AVIF aur WebP formats use honge where supported.
Responsive images ke liye srcset aur sizes use honge.
Cloudinary transformations ke through optimized image delivery plan hogi.
Below-the-fold images par lazy loading use hogi.
Hero aur LCP-critical images ko unnecessarily lazy-load nahi kiya jayega.
Critical images ko appropriate loading priority di jayegi.
Images ke width aur height reserve honge, taaki layout shifts reduce hon.
Image quality aur dimensions use case ke according optimize hongi.
Fonts:
WOFF2 format preferred hoga.
Sirf required font families aur weights load honge.
Critical fonts ko zarurat ke according preload kiya jayega.
font-display: swap use hoga.
Unused font files aur weights remove kiye jayenge.
Media:
Video embeds ko lazy-load kiya jayega.
Non-critical media initial page rendering ko block nahi karega.
Media dimensions aur loading behaviour manage kiya jayega.
14.3 JavaScript, Rendering & API Optimization
14.3.1 Application Optimization
Confirmed Decision: Option A — Balanced Application Optimization
Requirements:
React Router ke through route-based code splitting implement hoga.
Route-level lazy loading use hogi.
Non-critical JavaScript ko defer/delay kiya jayega where appropriate.
Unnecessary dependencies aur duplicate packages avoid honge.
React memo, useMemo aur useCallback ka use profiling aur actual performance benefit ke basis par hoga.
Unnecessary re-renders identify aur optimize honge.
Large data lists pagination ke through load hongi.
14.3.2 API Caching & Request Optimization
TanStack Query selected frontend stack ka part hai.
Requirements:
TanStack Query se API caching manage hogi.
Duplicate requests reduce karne ke liye request deduplication use hogi.
Refetching policies feature requirements ke according configure hongi.
Public content ke liye suitable cache policies define hongi.
Private user aur Admin responses shared public cache mein expose nahi honge.
Authentication-dependent data ko appropriately isolate kiya jayega.
Cache invalidation aur stale data handling properly implement hogi.
Static assets CDN aur browser caching ke through deliver honge.
Compression enabled hogi where supported.
Security consideration: User-specific aur Admin-specific information ko publicly cache nahi kiya jayega. Sensitive API responses ke liye appropriate cache-control headers required honge.
14.3.3 Performance-Safe Rendering
Initial page rendering ko unnecessary JavaScript se block nahi kiya jayega.
Heavy components ko zarurat ke according lazy-load kiya jayega.
Unnecessary animation aur rendering work reduce hoga.
Public aur private route data fetching appropriately separate hogi.
Prefetching sirf justified use cases mein use hogi.
14.4 Performance Monitoring & Testing
Confirmed Decision: Option A — Continuous Performance Monitoring
14.4.1 Monitoring Tools
Planned tools and methods:
Lighthouse CI
Google PageSpeed Insights
Chrome UX Report (CrUX), where data is available
Google Search Console Core Web Vitals reports
Privacy-compliant Real User Monitoring (RUM), subject to privacy and consent requirements
Browser/device/network-based manual performance testing
14.4.2 Important Pages for Testing
Performance testing mein following pages include honge:
Home
About
Work
Project Details
Journal
Journal Article Details
Contact
Login, Account aur Admin routes ke performance ko bhi functional testing ke dauran evaluate kiya jayega, lekin unhe public SEO pages nahi maana jayega.
14.4.3 Testing Requirements
Production-like builds par audits run honge.
Mobile devices aur desktop browsers par testing hogi.
Slow-network conditions test hongi.
Initial aur repeat navigation behaviour evaluate hoga.
Bundle size changes monitor honge.
Performance budget violations record honge.
Major regressions fix karke retest kiye jayenge.
14.4.4 Monitoring Acceptance
Lighthouse CI integration planned.
Key public pages ke performance checks planned.
Core Web Vitals targets defined.
Performance budget monitoring planned.
Real-user monitoring privacy approval ke baad implement hogi.
Actual monitoring integration implementation ke baad verify hogi.
14.5 Technical SEO & Indexing
14.5.1 Rendering & Indexing Strategy
Confirmed Decision: Option A — Pre-render Public Pages
Existing React + Vite stack retain kiya jayega.
Public routes ke liye static pre-rendering implement karne ka approach select kiya gaya hai.
Target public routes:
/
/about
/work
/work/:slug
/journal
/journal/:slug
/contact
Requirements:
Public pages ka meaningful HTML initial response mein available hona chahiye.
Dynamic project aur Journal article routes ke liye content-based pre-rendering strategy define hogi.
Published content update hone par affected pages regenerate ya redeploy hone ka mechanism define hoga.
Pre-rendered content aur client-side rendered content consistent hone chahiye.
Missing aur unpublished content ke liye appropriate HTTP status codes return hone chahiye.
Google Search Console URL Inspection se rendered content aur indexing verify hogi.
14.5.2 Private Route Indexing
Following routes search indexing ke liye intended nahi hain:
Login
Account
Admin
Admin Login
Other private/authenticated routes
Requirements:
Private routes par appropriate noindex directive.
Sitemap mein private routes include nahi honge.
Sensitive content authentication aur backend authorization se protected rahega.
Sirf robots.txt par depend karke private content secure nahi maana jayega.
14.5.3 Pre-rendering Technical Considerations
Vite-compatible pre-rendering solution select aur validate karna hoga.
Dynamic project/article slugs ke liye build-time content source define hoga.
Content changes aur deleted/unpublished pages ka handling define hoga.
Deployment environment ke saath pre-rendering compatibility verify hogi.
React Helmet Async metadata management ke liye use ho sakta hai, lekin Helmet alone pre-rendering ya server-rendering ka replacement nahi hai.
Important: Pre-rendering architecture abhi planned hai; implementation aur crawler verification pending hain.
14.6 SEO Metadata, Canonical URLs & Sitemap
Confirmed Decision: Option A — Complete Technical SEO Setup
14.6.1 Page Metadata
Har indexable public page ke liye:
Unique page title.
Unique meta description.
Correct canonical URL.
Appropriate Open Graph metadata.
Twitter/X social sharing metadata.
Relevant page-specific metadata.
Metadata actual page content ke according generate hogi.
14.6.2 Canonical URLs
Har indexable page ka canonical URL defined hoga.
Duplicate URL variations avoid ki jayengi.
Canonical URLs configured primary domain ke according honge.
Project aur Journal slug pages ke canonical URLs unique honge.
Redirected ya outdated URLs ke canonical behaviour ko properly handle kiya jayega.
14.6.3 XML Sitemap
Public indexable routes sitemap mein include honge.
Published project aur Journal article routes include honge.
Private, unpublished aur deleted content include nahi hoga.
Sitemap valid canonical URLs use karega.
Content update aur publication ke baad sitemap freshness maintain hogi.
Search Console mein sitemap submission planned hai.
14.6.4 robots.txt
Appropriate search crawler rules define hongi.
Sitemap location robots.txt mein mention hogi.
Private routes ke liye suitable crawl restrictions define hongi.
robots.txt ko authentication ya security control nahi maana jayega.
14.6.5 HTTP Status & Indexing
Valid pages: HTTP 200.
Missing pages: HTTP 404.
Permanently changed URLs: appropriate redirect status.
Server-side failures: correct 5xx status.
Unpublished content public indexing ke liye available nahi hoga.
Search Console se indexing errors monitor honge.
14.7 Structured Data — Schema.org
Confirmed Decision: Option A — Relevant Structured Data Setup
Structured data JSON-LD format mein implement karne ka approach select kiya gaya hai.
14.7.1 Planned Schema Types
Schema
Usage
Person
Verified developer/author profile
WebSite
Portfolio website identity
WebPage
Individual public pages
BreadcrumbList
Work, Project Details and Journal navigation
Article / BlogPosting
Published Journal articles
Organization
Only when actual verified organization details are applicable
14.7.2 Implementation Requirements
JSON-LD format use hoga.
Schema properties actual content se derive hongi.
Structured data visible page content se match karega.
Invalid, misleading aur unsupported properties avoid hongi.
Person information verified profile details se generate hogi.
Article schema mein relevant author, headline, publication date aur update date where applicable include honge.
Breadcrumb schema actual navigation structure reflect karega.
Organization schema bina verified organization details ke generate nahi hoga.
14.7.3 Validation
Planned validation tools:
Google Rich Results Test
Schema Markup Validator
Google Search Console reports, where available
Important: Structured data implement karne se rich results, featured snippets ya search ranking guaranteed nahi hoti.
14.8 On-Page SEO & Internal Linking
Confirmed Decision: Option A — Complete On-Page SEO Standards
14.8.1 Content Structure
Har public page par unique title aur description.
Ek clear primary H1.
Logical H2/H3 heading hierarchy.
Descriptive headings.
Human-readable URLs.
Duplicate aur thin content avoid karna.
14.8.2 Image SEO
Meaningful images ke liye descriptive alt text.
Decorative images ke liye empty alt (alt="").
Image filenames meaningful honge where practical.
Image dimensions aur optimized formats use honge.
Alt text keyword stuffing ke liye use nahi hoga.
14.8.3 Internal Linking
Relevant pages ke beech internal links provide honge:
Home to About
Home to Work
Work to Project Details
Project Details to Related Projects
Project Details to Contact
Journal to Article Details
Article Details to Related Articles
Relevant content to Books and Notes, where applicable
Requirements:
Descriptive anchor text.
Meaningful navigation.
Broken internal links avoid karna.
Breadcrumbs where useful.
Orphan public pages identify karna.
14.8.4 Content Quality
Project pages mein genuine information include hogi:
Project overview
Challenge
Solution
Features
Technologies
Results/outcomes, only when verified
Journal articles mein:
Accurate author information.
Publish date.
Updated date where applicable.
Relevant sources and references.
Useful explanations and examples.
Keyword stuffing, fabricated claims aur unsupported achievements strictly avoid honge.
14.9 Generative Engine Optimization (GEO)
14.9.1 Author Identity & Entity Signals
Confirmed Decision: Option A — Complete GEO Foundation
GEO ka purpose website content ko AI-powered discovery systems ke liye understandable aur context-rich banana hai.
Requirements:
Consistent author identity.
Verified name and professional role.
Accurate About page.
Verified skills and experience.
Actual project information.
Genuine teaching experience.
Consistent website, GitHub aur LinkedIn profile references.
Journal articles par author information.
Publish date and updated date where applicable.
Relevant external references and original sources.
Person aur Article structured data visible content ke saath consistent honge.
14.9.2 First-Hand Experience & Trust
Project content mein actual experience explain kiya jayega:
Project ka purpose.
Actual development challenges.
Implemented solutions.
Technologies actually used.
Verified features.
Genuine outcomes, where measurable and available.
Fake credentials, invented statistics aur unsupported expertise claims allowed nahi honge.
14.9.3 GEO Expectations
Content clear aur crawlable hona chahiye.
Author identity understandable honi chahiye.
Relevant source references provide honge.
Structured content aur meaningful headings use hongi.
AI systems mein citation ya recommendation guaranteed nahi hai.
14.10 AI Crawler Access Policy
Confirmed Decision: Option A — Selective AI Crawler Policy
14.10.1 Public Content Access
Relevant public-content discovery crawlers ko allow karne ki policy define hogi.
Search/discovery crawlers aur AI training crawlers ke purposes separately evaluate honge.
Recognized crawler policies periodically review hongi.
Public portfolio aur published Journal content ke access rules explicit honge.
14.10.2 Private Content Restrictions
Following paths ko crawling se restrict karne ki policy hogi:
Admin Panel
Admin Login
User Account
Login
Sensitive API routes
Other private or authenticated resources
14.10.3 robots.txt Requirements
Recognized crawlers ke liye crawler-specific rules.
Public content access policy.
Private paths ke liye suitable disallow rules.
Policy changes ka periodic review.
14.10.4 Security Limitations
robots.txt access control nahi hai.
robots.txt rules voluntary crawler directives hain.
Sensitive content backend authentication aur authorization ke peeche rahega.
Unpublished content public URL par expose nahi hoga.
AI crawler access se indexing ya AI citation guaranteed nahi hai.
14.11 Answer Engine Optimization (AEO)
14.11.1 Answer-First Content Structure
Confirmed Decision: Option A — Answer-First Content Standards
Journal aur educational content ke liye following structure follow kiya jayega:
Clear question-based headings where relevant.
Heading ke immediately baad concise direct answer.
Short answer ke baad detailed explanation.
Complex topics ke liye logical H2/H3 sections.
Comparisons ke liye meaningful tables.
Steps aur features ke liye ordered/unordered lists.
Genuine FAQs where useful.
Technical examples aur code snippets.
Practical explanations.
Natural language and meaningful terminology.
Keyword stuffing aur forced Q&A avoid karna.
Example structure:
Question heading:
"What is React?"
Direct answer:
"React is a JavaScript library used to build user interfaces."
Detailed explanation:
Uske baad components, state, props, rendering aur practical examples explain honge.
Har article ko forcefully Q&A format mein convert nahi kiya jayega. Personal essays aur narrative content ke liye natural editorial structure retain ho sakta hai.
14.11.2 AEO Content Quality & Validation
Confirmed Decision: Option A — Complete Answer Quality Standards
Requirements:
Important topics ke liye concise answer/summary where useful.
Relevant FAQs only when actual user questions exist.
FAQPage ya other schema only when applicable and supported by current guidelines.
Article author information.
Published date.
Updated date where applicable.
Reliable sources for technical and changing information.
Outdated information ka periodic review.
Structured data visible content se match karega.
Search Console reports aur schema validation where available.
Fake FAQs, fake ratings, misleading structured data aur unsupported claims avoid honge.
14.11.3 AEO Limitations
AEO implementation ka purpose content clarity aur answer extraction readiness improve karna hai.
Featured snippets, AI Overviews, answer-engine citations aur search ranking guaranteed nahi hain.
14.12 Accessibility Standards — WCAG 2.2 AA
14.12.1 Accessibility Implementation
Confirmed Decision: Option A — Complete WCAG 2.2 AA Implementation
Website ke liye WCAG 2.2 Level AA ko accessibility target select kiya gaya hai.
14.12.2 Semantic HTML
Correct HTML landmarks.
Logical heading hierarchy.
Semantic buttons and links.
Correct form controls.
Meaningful labels.
Accessible navigation structure.
Appropriate ARIA only where necessary.
14.12.3 Keyboard Navigation
Important functionality keyboard se accessible hogi.
Logical tab order.
Visible focus indicators.
Focus management for dialogs and lightboxes.
Keyboard-accessible menus and dropdowns.
Skip-to-content link.
Keyboard trap avoid karna.
14.12.4 Screen Reader Support
Meaningful accessible names.
Form labels.
Appropriate ARIA labels and roles.
Dynamic status announcements where necessary.
Accessible validation errors.
Meaningful image descriptions.
Decorative images assistive technology se ignored rahengi.
14.12.5 Colour Contrast
Target contrast requirements:
Element
Minimum Contrast
Normal text
4.5:1
Large text
3:1
Applicable UI components and graphical objects
3:1
Status aur important information sirf colour ke through communicate nahi hogi.
14.12.6 Zoom & Reflow
200% text zoom support.
Responsive reflow.
Content ya functionality loss avoid karna.
Horizontal scrolling ko appropriate cases tak limit karna.
Mobile aur desktop accessibility separately test karna.
14.12.7 Accessible Forms
Visible labels.
Clear instructions.
Required field identification.
Accessible validation messages.
Error summary where useful.
Keyboard-accessible controls.
Loading and submission status announcements where appropriate.
14.12.8 Target Sizes
WCAG 2.2 AA target-size requirements follow honge:
Applicable pointer targets ke liye minimum 24 × 24 CSS pixels, defined exceptions ke subject to.
Practical usability ke liye comfortable touch targets aim kiye jayenge.
Mobile navigation aur interactive controls ke sizes verify honge.
14.12.9 Motion & Animation Accessibility
prefers-reduced-motion support.
Unnecessary motion reduce/disable karne ka behaviour.
Flashing content avoid karna.
Moving content ke liye required controls.
Animation ke through essential information alone communicate nahi hogi.
14.12.10 Interactive Component Accessibility
Following components accessible hone chahiye:
Navbar and hamburger menu
Theme toggle
Dialogs and modals
Project image gallery
Lightbox
Journal pagination
Comment and reply interface
Data tables
Dropdowns
Forms
Admin sidebar
Third-party widgets ke liye accessibility verification aur zarurat par alternatives/remediation required hogi.
14.13 Accessibility Testing & Acceptance Criteria
Confirmed Decision: Option A — Comprehensive Accessibility Testing
14.13.1 Automated Testing
Planned tools:
axe-core
axe DevTools
Lighthouse Accessibility
React Testing Library
Tests include:
Accessible names.
Labels and roles.
Semantic structure.
Keyboard interaction.
Automated accessibility violations.
14.13.2 Manual Testing
Keyboard-only navigation.
Logical focus order.
Visible focus indicators.
Screen-reader testing.
Form validation and error announcements.
Dialog and lightbox focus management.
Navigation and pagination accessibility.
Theme control accessibility.
Reduced-motion behaviour.
14.13.3 Screen Reader Testing
Suitable assistive technologies:
NVDA
VoiceOver
Actual browser and operating-system combinations implementation/testing ke waqt define honge.
14.13.4 Visual Accessibility Testing
Contrast verification.
200% zoom testing.
Responsive reflow.
Mobile touch-target checks.
Focus visibility.
Reduced-motion testing.
Colour-independent status communication.
14.13.5 Accessibility Issue Register
Accessibility issues track karne ke liye register maintain hoga.
Suggested fields:
Issue ID
Page/component
Description
Severity
Reproduction steps
Assigned owner
Fix status
Verification status
14.13.6 Release Acceptance Criteria
Release ke liye target:
No known unresolved critical or serious accessibility defects.
Remaining issues documented and prioritized.
Important routes par keyboard testing complete.
Automated accessibility checks performed.
Forms and interactive components tested.
Screen-reader testing performed for important user flows.
Significant UI/component changes ke baad regression testing repeated.
Automated tools alone full WCAG conformance prove nahi kar sakte. WCAG 2.2 AA compliance ka final assessment automated aur manual evaluation dono se hoga.
14.14 Overall Acceptance Criteria
Section 14 ke technical objectives ko following acceptance checklist se evaluate kiya jayega:
Area
Acceptance Target
Mobile Performance
Key public pages par Lighthouse 90+ target
Core Web Vitals
LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1
JavaScript Budget
Initial JS ≤ 250 KB gzipped
CSS Budget
CSS ≤ 75 KB gzipped
Initial Transfer
≤ 2 MB target
Asset Optimization
Responsive AVIF/WebP, optimized fonts and media
Rendering
Public routes pre-rendered with meaningful HTML
Metadata
Unique titles, descriptions and canonical URLs
Sitemap
Valid public URLs only
robots.txt
Defined search and AI crawler policy
Structured Data
Applicable JSON-LD schemas validated
On-Page SEO
Semantic headings, alt text and internal linking
GEO
Verified author identity and first-hand content
AEO
Answer-first structure and accurate content
Accessibility
WCAG 2.2 AA implementation target
Accessibility Testing
Automated + manual verification
Release Accessibility
No known unresolved critical or serious defects
Targets ko real implementation, production deployment aur testing results ke through verify kiya jayega.
14.15 Pending Technical Decisions & Verification
Following details abhi final implementation se pehle verify/define karne honge:
Performance
Final bundle measurement methodology.
Exact page-transfer budget measurement.
Lighthouse CI thresholds and configuration.
RUM provider and privacy approval.
Final performance test device/network matrix.
Rendering & SEO
Vite-compatible pre-rendering solution.
Dynamic route regeneration mechanism.
Content update and deletion handling.
Canonical URL generation and redirect rules.
Final sitemap generation strategy.
Final robots.txt crawler rules.
Search Console ownership and configuration.
Structured Data & GEO
Final JSON-LD property mapping.
Verified Person/profile information.
Organization schema applicability.
AI crawler names and their current policies.
External profile consistency checks.
AEO
Editorial review/update frequency.
FAQ and answer-summary publishing guidelines.
Relevant schema eligibility verification.
Accessibility
Final browser and assistive-technology test matrix.
Automated testing integration.
Manual audit schedule.
Third-party widget accessibility review.
Accessibility issue ownership and remediation process.
14.16 Implementation Status
Planning Status: Complete — 16/16 decisions confirmed.
Implementation Status: Pending / Not Verified.
Is section mein defined technologies, targets, standards aur workflows approved technical planning decisions hain. Inhe implemented, tested ya production-verified tabhi maana jayega jab actual code, deployment aur testing evidence available ho.
Performance 90+, Core Web Vitals, search rankings, GEO/AEO visibility aur WCAG 2.2 AA conformance ko guaranteed outcomes nahi maana jayega. Ye measurable targets aur verification standards hain.
15. Error Handling, Logging & Monitoring
15.1 Purpose
Is section ka purpose MyPortfolio application ke frontend, backend, database aur third-party integrations mein hone wali errors aur failures ko consistently detect, handle, record, monitor aur investigate karne ke liye technical requirements define karna hai.
System mein centralized error handling, standardized API error responses, structured application logging, sensitive-data protection, error tracking, uptime monitoring aur alerting workflows planned honge.
Is section ka objective hai:
Application failures ko predictable aur controlled manner mein handle karna.
Users ko understandable aur safe error messages provide karna.
Developers aur authorized maintainers ko failures investigate karne ke liye sufficient diagnostic information dena.
Database aur third-party service failures ko safely handle karna.
Sensitive information ko logs aur monitoring events mein expose hone se prevent karna.
Critical failures detect karne aur appropriate response initiate karne ke liye monitoring and alerting establish karna.
Implementation Status: Section 15 ke decisions TRD planning level par confirmed hain. Actual implementation, provider configuration, automated testing aur production verification pending hain.
15.2 Scope
Is section mein following areas cover honge:
Frontend error handling.
Backend exception handling.
Standardized API error responses.
Authentication and authorization errors.
Database connection and query failures.
Third-party integration failures.
Structured application logging.
Log levels and event classification.
Log storage and retention.
Log access control and protection.
Error tracking.
Uptime and health monitoring.
Alert severity and notification policy.
Vercel/serverless monitoring.
Sensitive-data redaction.
Monitoring verification and release acceptance criteria.
15.3 Relationship with Other TRD Sections
Related Section
Responsibility
Section 8 — API Design & Contracts
Standardized API responses, error codes, HTTP status codes and API security
Section 9 — Authentication, Authorization & Sessions
User/Admin authentication failures, session expiry, refresh and permission handling
Section 12 — External Integrations
MongoDB, Google Authentication, Cloudinary, Resend, Turnstile and integration failure handling
Section 13 — Security, Privacy & Data Protection
Sensitive-data redaction, privacy, retention, incident response and security requirements
Section 15 in decisions ko operational error handling, logging and monitoring workflows mein apply karega. Existing decisions ko duplicate ya contradict nahi karega.
15.4 Frontend Error Handling
Confirmed Decision: Option A — Complete Frontend Error Handling
Frontend mein reusable error-handling mechanisms plan kiye jayenge, jisse different pages, components aur user interactions ke failures consistently handle ho sakein.
15.4.1 Error Handling Components
Following mechanisms planned hain:
React Error Boundaries: Unhandled component rendering errors ko contain karne ke liye.
Route-Level Error Pages: Route loading ya rendering failures ke liye appropriate fallback pages.
Reusable Error UI: Consistent error messages, retry actions aur recovery controls.
Inline Errors: Forms aur individual components ke context mein errors display karna.
Toast Notifications: Short-lived success or error feedback ke liye, where appropriate.
Loading States: API requests aur asynchronous operations ke dauran.
Empty States: Jab requested data available nahi ho.
Offline/Network Feedback: Network failure ya connectivity loss ke waqt user ko information dena.
15.4.2 Form Error Handling
Forms mein:
Field-level validation messages show honge.
Backend validation errors appropriate fields se associate kiye jayenge.
Submit ke waqt loading and disabled states honge.
Failure ke baad non-sensitive entered data preserve kiya jayega, where safe.
Successful submission ke baad appropriate confirmation display hogi.
Duplicate submissions ko prevent karne ke liye suitable request-state handling hogi.
15.4.3 Retry and Recovery
Recoverable errors par retry option provide kiya ja sakta hai.
Retry behaviour:
Network-related recoverable failures.
Temporary service unavailability.
Failed data-fetch operations.
Retry ke dauran duplicate non-idempotent actions avoid karna.
Sensitive actions aur submissions ko blindly repeat nahi kiya jayega.
Unexpected errors par friendly fallback UI show hogi. Internal stack traces, database details, API credentials ya confidential technical information users ko expose nahi hogi.
15.5 Backend Exception Handling
Confirmed Decision: Option A — Centralized Backend Exception Handling
Backend Express application mein centralized exception-handling architecture planned hai.
15.5.1 Centralized Error Middleware
Expected application errors ke liye custom AppError class use ki jayegi.
Centralized Express error middleware:
Errors receive aur classify karega.
Appropriate HTTP status code determine karega.
Standardized API error response generate karega.
Safe error information application logs mein record karega.
Request/correlation ID ke through error trace karne mein support karega.
Production aur development environments ke according error details control karega.
15.5.2 Error Categories
Category
Examples
Handling
Operational Errors
Resource unavailable, invalid operation
Safe application error response
Validation Errors
Invalid fields, missing required values
Field-level validation details
Authentication Errors
Missing or invalid credentials
HTTP 401
Authorization Errors
Insufficient permissions
HTTP 403
Database Errors
Connection/query failure
Controlled service error and protected logging
Integration Errors
Cloudinary, Resend or Google service failure
Service-specific handling
Unexpected Errors
Unhandled exceptions
Generic production response and protected internal logging
Async controllers and services ke exceptions centralized error handler tak forward kiye jayenge.
15.5.3 Production and Development Behaviour
Production:
Generic user-safe error messages.
No stack traces in API responses.
No database connection strings or provider credentials.
No internal implementation details.
Development:
Additional diagnostic details authorized development environment mein available ho sakte hain.
Sensitive information kabhi expose nahi ki jayegi.
Stack traces only protected server-side logs mein record kiye jayenge, subject to redaction and access restrictions.
15.6 Standardized API Error Responses
Confirmed Decision: Option A — Standardized API Error Management
Section 8 mein approved API response contract reuse hoga.
15.6.1 Standard Error Response
{
"success": false,
"message": "A user-friendly error message",
"code": "ERROR_CODE",
"errors": []
}
Field responsibilities:
Field
Purpose
success
Indicates unsuccessful operation
message
Safe, understandable error message
code
Machine-readable error identifier
errors
Optional validation or field-level error details
Actual response contract and optional fields Section 8 ke final API specifications ke saath consistent rahenge.
15.6.2 HTTP Status Codes
Section 8 ke approved status-code mapping ko follow kiya jayega:
Status
Meaning
200
Successful request
201
Resource created
204
Successful operation with no response body
400
Bad request
401
Unauthenticated request
403
Insufficient permission
404
Resource not found
409
Resource conflict
413
Payload too large
415
Unsupported media type
422
Validation failure
429
Rate limit exceeded
500
Unexpected server error
503
Service temporarily unavailable
15.6.3 Request/Correlation ID
Requests ko trace karne ke liye request/correlation ID mechanism planned hai.
Each request ke saath unique trace identifier associate kiya jayega.
Identifier application logs mein include hoga.
Relevant error responses mein agreed response field or HTTP header ke through expose kiya ja sakta hai.
Frontend reports aur support investigations mein identifier useful hoga.
Client-provided identifiers ko blindly trusted nahi kiya jayega; server-side validation or generation required hogi.
Error codes and correlation IDs ka exact naming and response-header contract implementation se pehle finalize hoga.
15.6.4 Retry Behaviour
Retries only safe and recoverable operations par apply honge.
Transient failures par bounded retries.
Exponential backoff where appropriate.
Non-idempotent requests ko blindly repeat nahi karna.
Duplicate creation/submission prevent karne ke liye appropriate safeguards.
Retry exhausted hone par controlled error response.
15.7 Authentication & Authorization Error Handling
Confirmed Decision: Option A — Complete Authentication Error Handling
Section 9 ke authentication, session and RBAC decisions reuse honge.
15.7.1 Authentication Failures
Unauthenticated requests: HTTP 401.
Authenticated but unauthorized requests: HTTP 403.
Invalid or expired access token: secure session recovery workflow.
Invalid/revoked refresh session: appropriate login flow.
Failed login: generic safe message.
Repeated failures: approved security logging and rate-limit policy.
15.7.2 User and Admin Separation
Regular users Google Authentication use karenge.
Admin ka separate Admin ID/Username + Password login mechanism hoga.
Backend protected operations par actual authentication and authorization verify karega.
Frontend route guards sirf navigation and user-experience protection ke liye honge; they are not a substitute for backend authorization.
15.7.3 Session Recovery
Approved Section 9 session policy:
Access token lifetime: 30 minutes.
Refresh token lifetime: 30 days.
Refresh token: HttpOnly + Secure cookie.
Refresh-token rotation on use.
Suspicious refresh-token reuse detection and revocation.
Logout par current session revoke karna.
Password reset par existing sessions invalidate karna.
Refresh failure ke baad user ko appropriate login flow mein redirect kiya jayega.
Sensitive unsaved information ko failed session recovery ke baad automatically preserve nahi kiya jayega.
15.8 Database Failure Handling
Confirmed Decision: Option A — Resilient Database Failure Handling
MongoDB Atlas and Mongoose connection behaviour ko Section 12 ke approved integration requirements ke saath implement kiya jayega.
15.8.1 Database Error Scenarios
Initial connection failure.
Connection timeout.
Database disconnection.
Query failure.
Connection pool exhaustion.
Temporary database unavailability.
Recovery after disconnection.
15.8.2 Handling Strategy
Planned mechanisms:
Centralized Mongoose connection error and disconnection monitoring.
Controlled connection-pool configuration.
Appropriate connection and operation timeouts.
Bounded retry strategy with exponential backoff for safe recovery operations.
Controlled API responses when database is unavailable.
Health endpoint integration without sensitive database information.
Database recovery ke baad connection health verification.
Structured error logging.
User-facing temporary-service-unavailable feedback.
Database writes ko blindly repeat nahi kiya jayega. Duplicate operations prevent karne ke liye appropriate idempotency or application-level safeguards evaluate honge.
15.8.3 Health Status
Database connectivity and application readiness ko health-monitoring workflow mein include kiya jayega.
Health responses mein database credentials, internal URLs, connection strings ya sensitive infrastructure details expose nahi honge.
15.9 Third-Party Integration Failure Handling
Confirmed Decision: Option A — Service-Specific Failure Management
Section 12 mein approved external integrations ke liye service-specific error handling planned hai.
Integration
Failure Scenario
Planned Handling
Google Authentication
Authentication/token verification failure
Safe login error and controlled authentication response
Cloudinary
Upload timeout or rejection
Clear failure feedback; retry without falsely reporting success
Resend
Email delivery failure
Record delivery status and controlled retry
Cloudflare Turnstile
Verification failure
Reject protected action
MongoDB Atlas
Connection/query failure
Section 15.8 database failure workflow
15.9.1 Common Integration Rules
Service-specific timeouts.
Bounded retry for transient failures.
Exponential backoff where appropriate.
Separate classification for authentication, quota, timeout and outage failures.
No blind retry of non-idempotent actions.
Structured logs with safe integration context.
User-friendly failure feedback.
Critical dependency failures ke liye alerts.
Provider credentials and internal details must never appear in user-facing errors.
External logging or monitoring provider unavailable hone par application requests ko block nahi kiya jayega solely because telemetry delivery failed.
15.10 Application Logging Architecture
Confirmed Decision: Option A — Structured JSON Logging
Production environment mein structured JSON logging planned hai.
15.10.1 Standard Log Fields
Proposed log fields:
Field
Description
timestamp
Event date and time
level
Log severity
message
Event description
environment
Development, preview or production
service
Frontend/backend/integration context
requestId
Request/correlation identifier
method
HTTP method, where applicable
route
Request route, without sensitive parameters
statusCode
HTTP status code
duration
Request or operation duration
errorCode
Safe machine-readable error identifier
category
Error/event category
Additional user/admin identifiers only when operational or security purpose requires them.
Request and response bodies default mein log nahi honge.
15.10.2 Development and Production Logs
Development:
Human-readable formatted logs.
Useful diagnostic details.
No secrets or sensitive information.
Production:
Structured JSON logs.
Controlled log verbosity.
Protected stack traces.
Redacted error context.
Searchable request/correlation IDs.
Consistent logging utility planned hai. Scattered, uncontrolled console.log statements production logging architecture ka replacement nahi honge.
15.11 Log Levels & Event Classification
Confirmed Decision: Option A — Complete Log Level Classification
Level
Purpose
Example
DEBUG
Detailed development diagnostics
Internal diagnostic event
INFO
Normal application events
Successful request
WARN
Recoverable or unusual conditions
Retry or degraded service
ERROR
Failed operations
Database or API failure
FATAL
Critical application/service failure
Application startup failure
15.11.1 Event Categories
Logs ko following categories mein classify kiya jayega:
HTTP requests.
Authentication.
Authorization.
Database.
External integrations.
Validation.
Background operations, where applicable.
Application exceptions.
Service lifecycle events.
Production log level environment configuration se control kiya jayega.
Excessive DEBUG logging production mein avoid hogi.
Security audit logs application logs se logically separate rahenge, as defined in Sections 9 and 10.5.
15.12 Log Storage & Retention
Confirmed Decision: Option A — Platform Logs + Centralized Log Aggregation
15.12.1 Initial Storage Strategy
Vercel runtime logs initial operational diagnostic source honge.
Important structured logs ke liye centralized logging provider/integration evaluate ki jayegi.
Required capabilities:
Search and filtering.
Time-based investigation.
Cross-service log correlation.
Export capability evaluation.
Retention-policy configuration.
Application logs and security audit logs ka separation.
15.12.2 Provider and Retention
Centralized logging provider abhi selected nahi hai.
Exact retention duration provider features, selected plan, storage cost, privacy requirements and applicable policies verify karne ke baad finalize hogi.
Vercel log retention and export capabilities bhi selected plan ke according verify hongi.
Logging provider unavailable hone par application functionality block nahi honi chahiye.
15.13 Log Access Control & Protection
Confirmed Decision: Option A — Restricted Role-Based Log Access
Logs mein internal operational information aur potentially sensitive metadata ho sakta hai.
Planned security requirements:
Only authorized maintainers/administrators may access logs.
Least-privilege, role-based permissions.
TLS for log transmission.
Encryption at rest where supported by provider.
Protected log search and export.
Access/view/export monitoring where supported.
No public frontend or normal user-account access to internal logs.
Retention and deletion according to approved privacy policy.
Application-log and security-audit-log access boundaries clearly defined honge.
15.14 Error Tracking
Confirmed Decision: Option A — Dedicated Error Tracking Service
Sentry or equivalent dedicated error-tracking provider evaluate kiya jayega.
15.14.1 Planned Capabilities
Frontend React error capture.
Backend Express exception capture.
Duplicate error grouping.
Stack-trace collection.
Release and environment context.
Request/correlation ID association where available.
Error severity, volume and recurrence analysis.
Source-map upload through secure configuration.
Sensitive-data scrubbing before sending events.
Publicly accessible source maps mein sensitive source or internal information expose nahi honi chahiye.
15.14.2 Provider Selection
Final provider selection pending hai.
Evaluation criteria:
React and Node.js support.
Vercel/serverless compatibility.
Error grouping and search.
Release tracking.
Privacy and data handling.
Retention.
Free-tier limits and paid pricing.
Integration and maintenance effort.
Error-tracking provider unavailable hone par core application requests fail nahi honi chahiye.
15.15 Uptime & Health Monitoring
Confirmed Decision: Option A — External Uptime + Application Health Monitoring
External uptime-monitoring provider evaluate kiya jayega.
15.15.1 Health Endpoints
Proposed backend health endpoint:
GET /api/health
Liveness and readiness responsibilities logically separate rakhi jayengi.
Liveness: Application process/function basic execution health.
Readiness: Application critical request processing ke liye ready hai ya nahi, including required dependency status.
Health responses:
No secrets or connection strings.
No detailed infrastructure internals.
Controlled database/dependency health information.
Appropriate HTTP status.
Consistent and lightweight response.
Exact health-check contract and dependency timeout behaviour implementation se pehle finalize hoga.
15.15.2 Uptime Monitoring
Monitoring targets:
Public website availability.
Backend health endpoint.
Critical service readiness where appropriate.
Repeated failed checks.
Response timeout and availability status.
Provider, frequency, timeout and exact alert thresholds pending verification.
15.16 Alert Severity & Notification Policy
Confirmed Decision: Option A — Severity-Based Alerting
Monitoring alerts severity ke basis par classify honge.
Severity
Example
Planned Response
Critical
Application unavailable, complete database outage, major security incident
Immediate notification and urgent investigation
High
Major API outage, repeated authentication failures, critical integration failure
Urgent investigation
Medium
Degraded service, elevated error rate, recurring non-critical errors
Prompt review
Low
Isolated recoverable warnings
Dashboard/log review
15.16.1 Alert Requirements
Threshold-based alerting.
Error-rate monitoring.
Failed health-check detection.
Uptime alerts.
Alert deduplication and grouping.
Severity, service, timestamp, environment and investigation reference.
Acknowledgement and escalation workflow.
Email notification and optional messaging channel.
Exact channels, thresholds, ownership and response times pending hain.
Alert noise reduce karne ke liye repeated identical failures ko group/deduplicate kiya jayega.
15.17 Vercel & Serverless Monitoring
Confirmed Decision: Option A — Serverless-Aware Monitoring Strategy
MyPortfolio deployment Vercel par planned hai. Isliye monitoring architecture serverless execution model ko consider karega.
15.17.1 Monitoring Requirements
Vercel function/runtime logs.
Function execution duration.
Timeout and invocation failures.
Resource limits where platform telemetry provides them.
Cold-start behaviour where observable.
Preview and production environment separation.
Request/correlation ID tracing.
Function-level vs application-level error classification.
15.17.2 Serverless Constraints
Following assumptions avoid ki jayengi:
In-memory logs durable storage nahi hain.
In-memory counters shared rate-limit storage ka replacement nahi hain.
In-memory sessions serverless instances ke beech reliable shared state nahi hain.
Function lifecycle ko continuously running traditional server ki tarah assume nahi kiya jayega.
Centralized logging and error-tracking delivery non-blocking honi chahiye.
Vercel plan and runtime ke actual telemetry limits implementation ke waqt verify honge.
15.18 Sensitive Data Redaction
Confirmed Decision: Option A — Strict Allowlist-Based Logging & Redaction
Section 13 ke privacy and data-protection requirements ko logging and monitoring pipeline mein enforce kiya jayega.
15.18.1 Never-Log Data
Following information logs, error events or monitoring payloads mein record nahi honi chahiye:
Passwords.
OTPs.
API keys and secrets.
Cookies.
Authorization headers.
JWT access tokens.
Refresh tokens.
Password-reset tokens.
Google authentication secrets/payload details.
Sensitive personal information beyond approved operational necessity.
15.18.2 Allowlist-Based Logging
Request and event logging mein only explicitly approved fields record honge.
Complete request/response bodies default mein log nahi honge.
Query parameters and URL paths mein tokens or sensitive values hon to unhe remove/redact kiya jayega.
IP address, user-agent and internal IDs only when necessary for approved operational/security purposes.
15.18.3 Centralized Redaction
A centralized redaction utility planned hai jo backend logging, frontend telemetry and external error-tracking events par consistently apply hogi.
Error-tracking provider ko event transmit karne se pehle scrubbing required hogi.
15.18.4 Redaction Verification
Automated tests planned hain jo sample secrets and sensitive values insert karke verify karenge ki ye logs/events mein appear nahi hote.
Redaction failure hone par raw payload log nahi kiya jayega; safe fallback behaviour apply hoga.
15.19 Monitoring and Error Handling Workflow
Planned operational workflow:
Frontend, backend, database or integration failure occurs.
Relevant layer error classify karta hai.
Centralized error handler safe API response or UI feedback generate karta hai.
Structured application log record hota hai.
Request/correlation ID related events ko associate karta hai.
Sensitive data redaction apply hoti hai.
Relevant error-tracking event capture hota hai, if configured.
Monitoring system severity and threshold evaluate karta hai.
Required alert notification generate hoti hai.
Authorized maintainer issue investigate karta hai.
Corrective action and recovery verify ki jati hai.
Relevant incident and audit records approved retention policy ke according maintain hote hain.
Incident response lifecycle Section 13 ke approved detect, contain, investigate, recover and review process ke saath aligned rahega.
15.20 Monitoring Verification & Acceptance Criteria
Confirmed Decision: Option A — Comprehensive Monitoring Verification
Production release se pehle logging and monitoring workflows verify karne ke liye test checklist maintain ki jayegi.
15.20.1 Frontend Verification
React Error Boundary fallback.
Route-level error UI.
Failed API request feedback.
Retry behaviour.
Offline/network failure feedback.
Form validation and safe data preservation.
Loading, empty and error states.
15.20.2 Backend and API Verification
Centralized exception middleware.
Custom AppError handling.
Unexpected exception response.
Standardized API error structure.
Correct HTTP status codes.
Request/correlation ID generation and propagation.
Production-safe error messages.
15.20.3 Authentication Verification
HTTP 401 and 403 distinction.
Expired access session.
Refresh success and failure.
Revoked refresh session.
Logout/session revocation.
Separate User/Admin permission enforcement.
15.20.4 Database and Integration Verification
MongoDB connection failure.
Database timeout and disconnection.
Controlled retry and recovery.
Failed database write behaviour.
Google authentication failure.
Cloudinary upload failure.
Resend delivery failure.
Turnstile verification failure.
Provider timeout and outage behaviour.
15.20.5 Logging and Security Verification
Required structured JSON fields.
Correct log severity.
Request/correlation ID association.
Protected stack-trace storage.
Sensitive-data redaction.
Automated secret-leak tests.
Log access restrictions.
Log retention and export capability where available.
15.20.6 Monitoring and Alert Verification
Error-tracking event capture.
Duplicate error grouping.
Uptime check failure detection.
Health endpoint response.
Critical and High alert delivery.
Alert acknowledgement and escalation workflow.
Preview/production environment separation.
Logging/error-tracking provider outage fallback.
15.20.7 Test Evidence and Release Acceptance
Each verification item ke liye following information maintain ki jayegi:
Test scenario.
Expected result.
Actual result.
Pass/Fail status.
Evidence or test reference.
Issue severity.
Assigned owner.
Resolution status.
Release acceptance criteria:
No unresolved critical monitoring or security failures.
Standardized error responses verified.
Sensitive-data redaction tests passed.
Critical monitoring and alert-delivery paths verified.
Remaining limitations documented with owner and follow-up plan.
Automated tests alone complete operational reliability or security prove nahi karte. Relevant manual and environment-specific checks bhi required honge.
15.21 Proposed Technical Components
Area
Proposed Component/Approach
Status
Frontend error boundaries
React Error Boundaries
Confirmed requirement
Backend error handling
Express centralized error middleware + AppError
Confirmed requirement
API contracts
Section 8 standardized response format
Previously confirmed
Structured logs
JSON logging utility
Confirmed requirement
Error tracking
Sentry or equivalent
Provider pending
Uptime monitoring
External uptime provider
Provider pending
Health endpoint
/api/health
Proposed route
Log aggregation
Centralized logging provider
Provider pending
Log protection
Allowlist and centralized redaction
Confirmed requirement
Alert notifications
Email + optional messaging channel
Channel configuration pending
Monitoring tests
Automated + manual verification
Confirmed requirement
Specific library, provider and version selection must be verified before implementation.
15.22 Confirmed Decisions, Proposed Details & Pending Items
A. Confirmed Decisions
Section 15 ke all 16 decisions approved hain:
Complete frontend error handling.
Centralized backend exception handling.
Standardized API error management.
Complete authentication and authorization error handling.
Resilient database failure handling.
Service-specific integration failure management.
Structured JSON logging.
Complete log-level and event classification.
Platform logs plus centralized log aggregation approach.
Restricted role-based log access.
Dedicated error-tracking service approach.
External uptime and health monitoring approach.
Severity-based alerting.
Serverless-aware monitoring.
Strict allowlist-based sensitive-data redaction.
Comprehensive monitoring verification and release acceptance.
B. Proposed Technical Details
Following implementation details are planned but must be validated against the final architecture:
AppError class and centralized Express error middleware.
Request/correlation ID middleware.
Structured JSON logging utility.
/api/health endpoint and liveness/readiness separation.
Centralized redaction utility.
Sentry or equivalent error-tracking SDK.
Centralized logging provider.
External uptime-monitoring provider.
Alert notification integration.
Automated error-handling and redaction tests.
C. Pending Decisions
Following items still require final selection or technical verification:
Centralized logging provider and pricing.
Error-tracking provider and pricing.
Uptime-monitoring provider.
Exact log retention duration.
Exact alert thresholds and notification channels.
Alert acknowledgement and escalation ownership/response times.
Correlation ID response-header/field contract.
Final error-code catalogue.
Exact health-check response contract.
Provider-specific access controls, encryption and export capabilities.
Vercel plan/runtime telemetry and log-retention limitations.
Final test matrix and evidence-storage workflow.
Log retention/deletion alignment with Section 13 privacy policy.
D. Implementation Status
All decisions in this section are confirmed at the TRD planning level.
Not yet verified as implemented:
Frontend error components and boundaries.
Backend centralized error middleware.
Standardized error responses and correlation IDs.
Database and third-party failure workflows.
Structured logging and redaction utility.
Log storage and access configuration.
Error-tracking and uptime integrations.
Alert delivery and escalation.
Automated and manual verification tests.
No production implementation, provider integration, test pass or monitoring coverage is claimed by this document until supported by actual code, configuration and test evidence.
15.23 Final Outcome
MyPortfolio ke liye centralized, secure, observable and recoverable error-handling and monitoring architecture define ki gayi hai.
System frontend se backend, database aur third-party integrations tak failures ko consistently handle karne ke liye designed hoga.
Sensitive information protected rahegi, errors traceable honge, critical failures alerts generate karenge aur release se pehle monitoring workflows verify kiye jayenge.
Section Status: Decisions Confirmed — Technical Implementation, Provider Selection and Verification Pending.
16. Testing Strategy & Acceptance
16.1 Purpose
Is section ka purpose MyPortfolio application ke liye comprehensive testing strategy, quality standards, test coverage, automation, security verification aur release acceptance criteria define karna hai.
Testing ka objective ensure karna hai ki application:
Functional requirements aur approved PRD/TRD decisions ke according work kare.
Frontend, backend, APIs, database aur external integrations correctly operate karein.
Authentication, authorization, sessions aur user data secure rahein.
Mobile se lekar 4K displays tak responsive aur usable rahe.
Accessibility, performance, SEO, GEO aur AEO requirements satisfy kare.
Animations smooth, accessible aur interaction-friendly hon.
New changes existing functionality ko break na karein.
Production deployment se pehle mandatory quality aur security checks pass kare.
Important: Is document mein defined tests planned requirements hain. Actual test execution, results, screenshots, reports aur compliance status implementation ke baad verify karke record kiye jayenge.
16.2 Testing Scope
Testing poore MyPortfolio system par apply hogi.
Area
Testing Scope
Frontend
React components, pages, hooks, stores, forms, routing, UI states
Backend
Express routes, controllers, services, middleware, validation
API
Endpoints, contracts, response formats, status codes, authorization
Database
MongoDB schemas, queries, indexes, relationships, data integrity
Authentication
Google login, Admin login, JWT, refresh tokens, sessions
Authorization
Guest, User aur Admin permissions
Integrations
Google, MongoDB Atlas, Cloudinary, Resend, Turnstile, Vercel
Responsive UI
Mobile, tablet, desktop aur 4K
Compatibility
Chrome, Edge, Firefox, Safari aur Android Chrome
Accessibility
WCAG 2.2 AA
Animation
Timing, smoothness, frame performance, reduced motion
Performance
Lighthouse, Core Web Vitals, bundle size, API performance
Load Testing
Concurrent requests, stress, resource usage aur recovery
SEO
Technical SEO, metadata, sitemap, schema aur indexing
GEO
Author credibility, factual accuracy aur source consistency
AEO
Answer-first content, FAQs, structured answers
Security
OWASP risks, authentication, uploads, secrets, dependencies
Code Quality
Linting, formatting, static analysis aur maintainability
Monitoring
Logs, error tracking, health checks aur alerts
Release
E2E, regression, smoke tests aur final acceptance
16.3 Testing Tools & Frameworks
Following tools planned testing stack ka hissa honge. Exact versions, configuration aur CI integration implementation ke waqt verify ki jayegi.
Purpose
Planned Tool
Unit Testing
Vitest
Frontend Component Testing
React Testing Library
Frontend DOM Environment
jsdom
Backend/API Integration
Supertest
Browser E2E Testing
Playwright
API Documentation/Contract
OpenAPI 3.1, Swagger
API Manual Testing
Postman
Accessibility
axe-core, Lighthouse Accessibility
Screen Reader Testing
NVDA, VoiceOver
Performance
Lighthouse CI, PageSpeed Insights
Real-User Performance
CrUX, consent-compliant RUM where configured
Load/Stress Testing
k6 or equivalent
Security DAST
OWASP ZAP or equivalent
Dependency Audit
npm audit or equivalent
Secret Scanning
Dedicated secret-scanning tool
Static Code Analysis
SonarQube, SonarCloud or equivalent
Code Formatting
Prettier
Code Linting
ESLint
SEO Validation
Google Search Console
Structured Data
Rich Results Test, Schema Validator
Browser Performance
Browser Developer Tools and performance traces
Visual Regression
Playwright screenshots or equivalent
Tool selection ka matlab ye nahi hai ki tools already installed ya configured hain. Actual setup implementation ke baad verify hoga.
16.4 Test Coverage Targets
16.4.1 Overall Coverage
Overall statement/line coverage target: 80% or above.
Critical business logic, authentication aur security modules: 90% or above.
Branch coverage separately track ki jayegi.
Critical conditions, error paths aur negative scenarios ko cover karna important hoga.
Test exclusions documented aur justified honge.
Coverage percentage ko code correctness ka proof nahi maana jayega. High coverage ke saath meaningful assertions aur realistic test scenarios bhi required honge.
16.4.2 Critical Modules
Following modules ko higher testing priority di jayegi:
Authentication and session management.
Admin authentication and authorization.
Role-Based Access Control.
API validation and error handling.
Enquiry submission.
Journal likes and comments.
Book and Notes access restrictions.
Media uploads and Cloudinary integration.
Paid-resource access protection.
Sensitive data handling and logging.
Database operations and data integrity.
16.5 Testing Levels & Strategy
16.5.1 Unit Testing
Individual functions, components aur modules ko independently test kiya jayega.
Frontend Unit Tests:
React components ka rendering.
Props aur state behavior.
Custom hooks.
Zustand stores.
Utility functions.
Form validation.
Conditional rendering.
Loading, error, empty aur success states.
Theme and UI behavior.
Backend Unit Tests:
Services.
Controllers ke isolated logic.
Validators.
Middleware.
Utility functions.
Authentication helpers.
Authorization rules.
Error-handling logic.
Data transformation and business rules.
Acceptance Criteria:
Expected input par correct output mile.
Invalid input safely handle ho.
Error conditions test hon.
Critical business logic ke positive aur negative scenarios covered hon.
Defined coverage targets satisfy hon.
16.5.2 Integration Testing
Different application layers ke beech interactions verify kiye jayenge.
Testing scope:
Frontend API integration.
Express routes and controllers.
Controllers and services.
Services and Mongoose models.
MongoDB operations.
Authentication and protected APIs.
File upload workflow.
Email notification workflow.
Enquiry submission.
Journal likes and comments.
Admin operations.
Database integration tests ke liye isolated test database use hoga. External integrations ko controlled mocks, test credentials ya authorized test environments ke through verify kiya jayega.
Acceptance Criteria:
Connected layers expected behavior follow karein.
Database operations consistent hon.
Invalid operations safe errors return karein.
Test data production data se isolated rahe.
Tests repeatable aur cleanup-friendly hon.
16.5.3 API Contract Testing
OpenAPI 3.1 specification aur actual backend implementation ke beech consistency verify ki jayegi.
Testing scope:
Request fields and data types.
Required and optional fields.
Response structure.
Success and error formats.
HTTP status codes.
Authentication requirements.
Authorization rules.
Validation failures.
Pagination, sorting and filtering.
Unexpected payload fields.
Invalid and malformed requests.
Standard API response contract:
Success:
{ success, message, data, meta? }
Error:
{ success, message, code, errors }
Acceptance Criteria:
Actual API documented contract follow kare.
Response fields aur data types correct hon.
Correct HTTP status codes return hon.
Invalid payloads safely reject hon.
Contract mismatch mandatory CI check fail kare.
16.5.4 Authentication & Authorization Testing
Authentication system mein Google User login aur separate Admin ID/Username + Password login use honge.
Google Authentication Tests:
Valid Google authentication.
Invalid or expired Google token.
Authentication failure.
Duplicate identity handling.
Minimum required user information.
Unauthorized account access attempts.
Admin Authentication Tests:
Correct credentials.
Incorrect credentials.
Invalid or disabled account.
Brute-force/rate-limit protection.
Password reset workflow.
Password reset token expiry and reuse prevention.
JWT & Session Tests:
Access token expiry.
Refresh token validity.
Refresh token rotation.
Refresh token reuse detection.
Session revocation.
Logout behavior.
Password reset ke baad session invalidation.
Concurrent sessions.
Cookie flags and secure transmission.
RBAC Tests:
Role
Expected Access
Guest
Public pages aur published content read
User
Guest permissions + authorized likes/comments
Admin
Authorized Admin Panel modules and operations
Additional tests:
Frontend route guards.
Backend permission checks.
Direct protected API access.
IDOR/BOLA vulnerabilities.
Unauthorized resource modification.
Cross-user data access attempts.
CSRF protection.
CORS restrictions.
Acceptance Criteria:
Unauthorized users protected resources access na kar sakein.
Frontend restrictions ke saath backend authorization bhi enforce ho.
Session expiry aur revocation correctly work kare.
Role escalation ya cross-user data access possible na ho.
16.6 Security Testing Strategy
Security testing multiple layers par conduct ki jayegi.
16.6.1 Static Application Security Testing (SAST)
Source code security review.
Unsafe coding patterns.
Injection-related risks.
Authentication and authorization logic.
Sensitive data exposure.
Unsafe file handling.
Security-related configuration.
16.6.2 Dependency Security
Direct dependencies.
Transitive dependencies.
Known vulnerabilities.
Outdated or unsupported packages.
Risky package versions.
Dependency update impact.
npm audit or equivalent security auditing tool planned hai.
16.6.3 Secret Scanning
Check:
Source code.
Environment files.
Git history.
CI/CD configuration.
Accidentally committed credentials.
API keys and access tokens.
Production secrets source code ya public repositories mein expose nahi hone chahiye.
16.6.4 Dynamic Application Security Testing (DAST)
Authorized staging deployment par OWASP ZAP or equivalent tool se security scanning planned hai.
Testing scope:
Exposed endpoints.
Common web vulnerabilities.
Authentication weaknesses.
Session handling.
Security headers.
API access controls.
Unexpected server responses.
Production environment par uncontrolled ya destructive security tests allowed nahi honge.
16.6.5 API Security Testing
OWASP API Security risks ko target karke testing ki jayegi.
Broken Object Level Authorization.
Broken Authentication.
Broken Function Level Authorization.
Unrestricted resource consumption.
Mass assignment.
Injection.
Excessive data exposure.
Improper API access controls.
Rate-limit bypass attempts.
16.6.6 Upload Security Testing
Cloudinary uploads aur protected resource handling verify ki jayegi.
File extension validation.
MIME type validation.
File signature validation.
File size limits.
Invalid and malformed files.
Filename handling.
SVG sanitization.
Unauthorized uploads.
Paid PDF access restrictions.
Upload failure handling.
Cloudinary response validation.
Approved file limits:
File Type
Maximum Size
JPG / PNG / WebP
10 MB
SVG
2 MB
GIF
5 MB
PDF
50 MB
Video
Not allowed
16.6.7 Security Acceptance Criteria
No unresolved critical security vulnerabilities.
Authentication and authorization tests pass.
Sensitive information expose na ho.
Secrets public code/logs mein appear na hon.
Upload restrictions enforce hon.
Paid resource access unauthorized users ke liye blocked ho.
Security findings documented and reviewed hon.
16.7 Responsive & Device Testing
Application ko 320px se 4K displays tak responsive behavior support karna hoga.
16.7.1 Viewport Matrix
Device Category
Viewport Widths
Mobile
320, 360, 375, 390, 414, 480px
Tablet
640, 768, 820, 1024px
Desktop
1280, 1366, 1440, 1920px
Large Display
2560, 3840px
16.7.2 Testing Scope
Portrait and landscape orientation.
Touch and mouse interactions.
Keyboard interactions.
200% zoom and reflow.
Navigation and menus.
Forms and validation.
Project cards and detail pages.
Journal listing and article pages.
Admin sidebar and tables.
Dialogs and lightbox.
PDF viewer.
Media library.
Animations and transitions.
Representative real-device smoke tests use kiye jayenge where available. Otherwise browser emulators ya device-testing services use ki ja sakti hain.
Acceptance Criteria:
Unintended horizontal overflow nahi hona chahiye.
Content clipping ya overlapping controls nahi hone chahiye.
Important actions accessible hone chahiye.
Layout approved responsive behavior follow kare.
Mobile aur desktop workflows usable hon.
16.8 Cross-Browser Compatibility Testing
Following browsers target honge:
Browser
Platform
Google Chrome
Desktop and Android
Microsoft Edge
Desktop
Mozilla Firefox
Desktop
Safari
macOS and iOS
Android Chrome
Android devices
Latest stable version aur practical availability ke according one previous supported major version bhi verify ki jayegi.
Testing Scope:
Page rendering.
Navigation.
Google authentication.
Admin login.
Cookies and sessions.
Forms and validation.
API requests.
Media and gallery.
PDF access.
Admin tables.
Animations and transitions.
Playwright Chromium, Firefox aur WebKit projects ke through automated coverage planned hai. Real Safari/iOS smoke testing where available conduct ki jayegi.
Acceptance Criteria:
Critical user journeys supported browsers mein work karein.
Browser-specific errors documented aur fixed hon.
Authentication, forms aur protected operations consistently behave karein.
16.9 Accessibility Testing
Accessibility verification ka target WCAG 2.2 Level AA hoga.
16.9.1 Automated Accessibility Testing
Planned tools:
axe-core.
Lighthouse Accessibility.
Browser accessibility inspection tools.
16.9.2 Manual Accessibility Testing
Keyboard navigation:
Tab.
Shift + Tab.
Enter.
Space.
Escape.
Arrow keys where applicable.
Visible focus.
Logical focus order.
Screen-reader testing:
NVDA on Windows.
VoiceOver on Apple platforms where available.
16.9.3 Accessibility Verification Matrix
Requirement
Acceptance Criteria
Normal text contrast
Minimum 4.5:1
Large text contrast
Minimum 3:1
UI component contrast
Minimum 3:1
Keyboard access
Important controls keyboard accessible
Focus visibility
Visible and logical focus
Zoom/reflow
200% zoom and reflow verification
Semantic HTML
Appropriate semantic elements
Forms
Labels and understandable validation
Images
Meaningful alternative text where needed
Dialogs
Accessible focus management
Screen readers
Accessible names and status announcements
Motion
Reduced-motion preference respected
Navigation
Understandable labels and focus order
Forms, tables, pagination, menus, modals, lightbox, PDF controls aur admin components separately verify honge.
Release Rule: Unresolved critical or serious accessibility defects release block karenge. Lower-severity issues documented remediation plan ke saath track honge.
Automated scans alone WCAG conformance prove nahi karte; manual testing bhi mandatory hogi.
16.10 Animation & Motion Testing
Motion-based UI interactions ko visual quality ke saath performance aur accessibility perspective se test kiya jayega.
16.10.1 Animation Timing
Verify:
Animation duration.
Delay.
Easing.
Sequence order.
Enter and exit transitions.
Interaction feedback.
Page transition behavior.
Actual timing values approved Motion specification/design ke according verify honge. Unspecified timings ko implementation ke waqt document karna hoga.
16.10.2 Animation Performance
Testing scope:
Frame smoothness.
Dropped frames.
Animation jank.
CPU usage where measurable.
Main-thread blocking.
Long tasks.
Excessive simultaneous animations.
Unnecessary layout recalculation.
Component unmount ke baad animation cleanup.
Suitable devices par 60 FPS target rakha jayega. Lower-end devices ka behavior separately record hoga; 60 FPS ko har device par guaranteed result nahi maana jayega.
16.10.3 Layout Stability
Transform/opacity-based animations prefer ki jayengi where suitable.
Unintended layout shifts avoid honge.
Animation-related CLS impact measure kiya jayega.
Content movement aur unexpected jumps inspect honge.
16.10.4 Interaction Testing
Animation ke dauran buttons responsive rahen.
Rapid repeated clicks safely handle hon.
Interrupted animations expected state mein recover karein.
Route changes ke baad stale animations na chalti rahen.
Dialogs and menus correctly open/close hon.
Background tab behavior verify ho.
Reduced-motion preference respect ho.
16.10.5 Visual Regression
Important animation states aur UI transitions ke screenshots/video traces controlled baselines ke against compare kiye ja sakte hain.
Acceptance Criteria:
Animations approved design behavior follow karein.
No blocking or broken interactions.
No unintended layout shifts.
Reduced-motion mode correctly work kare.
Critical animations mein obvious jank ya rendering defects na hon.
Performance issues documented and addressed.
16.11 Performance Testing
Performance verification lab testing aur real-user evidence dono ko consider karegi.
16.11.1 Lighthouse Testing
Key public routes:
Home.
About.
Work.
Project Details.
Journal.
Journal Article Details.
Contact.
Mobile aur desktop performance reports separately generate ki jayengi.
Target: Mobile Lighthouse Performance score 90+.
Desktop score separately measure aur report hoga. Scores controlled conditions aur repeated runs ke saath evaluate honge.
16.11.2 Core Web Vitals
Metric
Good Target
LCP
≤ 2.5 seconds
INP
≤ 200 milliseconds
CLS
≤ 0.1
Lab results aur CrUX/consent-compliant real-user monitoring data separately interpret honge.
16.11.3 Performance Budgets
Resource
Target
Initial JavaScript
≤ 250 KB gzipped
Initial CSS
≤ 75 KB gzipped
Initial Page Transfer
≤ 2 MB
Lazy-loaded assets separately track honge. Initial page transfer budget ko full-site download size nahi maana jayega.
16.11.4 Additional Performance Checks
Image optimization.
AVIF/WebP delivery.
Responsive image sizes.
Font loading.
Lazy loading.
Route-based code splitting.
Non-critical JavaScript.
Browser caching.
API response contribution.
Database query performance.
Unnecessary dependencies.
CDN and caching behavior.
Acceptance Criteria:
Defined performance budgets satisfy hon.
Core Web Vitals targets meet karne ka evidence available ho.
Mobile performance target evaluate ho.
Unexpected regressions CI mein fail hon ya documented approval require karein.
Lab aur real-user data separately report ho.
Performance targets are acceptance goals, guaranteed results nahi.
16.12 Load, Stress & Resilience Testing
Backend APIs, database aur application workflows ki load capacity controlled environments mein test ki jayegi.
16.12.1 Load Test Scope
Public content reads.
Project listing and search.
Journal listing and pagination.
Authentication.
Enquiry submissions.
Likes and comments.
Admin operations.
Media uploads.
16.12.2 Initial Load Profiles
Profile
Concurrent Virtual Users
Profile 1
10
Profile 2
25
Profile 3
50
Profile 4
100
Ye initial planning profiles hain. Actual load limits baseline measurement, Vercel hosting limits aur MongoDB Atlas tier ke according adjust honge.
16.12.3 Metrics
p50 response time.
p95 response time.
p99 response time.
Throughput.
Error rate.
Request timeout rate.
CPU/memory where available.
Database connection usage.
Database query performance.
Rate-limit behavior.
External service latency.
Recovery after load reduction.
16.12.4 Stress & Resilience Scenarios
Gradual traffic increase.
Sustained load.
Peak load.
Controlled stress.
Slow database response.
External integration failure.
Rate-limit activation.
Connection exhaustion behavior.
Retry and timeout handling.
Graceful recovery.
Uploads ke load tests separate honge aur approved file limits follow karenge.
Vercel serverless function duration, cold-start behavior aur runtime constraints bhi evaluate honge.
Tools: k6 or equivalent, API metrics, MongoDB monitoring aur Vercel runtime observations.
Acceptance Criteria:
Baseline ke baad realistic latency/error thresholds define hon.
Critical APIs expected load par stable rahen.
Resource exhaustion gracefully handle ho.
Rate limits correctly enforce hon.
Failure ke baad system recover kar sake.
Test results aur infrastructure constraints documented hon.
Final capacity ya concurrent-user guarantee baseline testing ke bina claim nahi ki jayegi.
Load/stress tests staging ya explicitly authorized environments mein run honge. Uncontrolled production stress testing allowed nahi hai.
16.13 SEO Testing
Technical SEO validation mein following checks include honge:
Unique page titles.
Unique meta descriptions.
Canonical URLs.
Open Graph and social metadata.
Sitemap validity.
robots.txt rules.
Indexability.
Correct HTTP status codes.
Redirect behavior.
Broken links.
Private pages ka noindex behavior.
Internal links and breadcrumbs.
Image alternative text.
Public pages ka crawler-accessible HTML.
16.13.1 Structured Data Validation
Planned schema types:
Person.
WebSite.
WebPage.
BreadcrumbList.
Article / BlogPosting.
Organization schema only tab use hoga jab organization-related facts verified aur applicable hon.
Schema visible page content ke saath match karna chahiye.
Acceptance Criteria:
Invalid or misleading structured data na ho.
Metadata unique aur relevant ho.
Private pages search indexing ke liye exposed na hon.
Sitemap aur robots.txt intended policy follow karein.
Public content crawler rendering mein accessible ho.
16.14 GEO & AEO Validation
16.14.1 GEO Validation
Generative Engine Optimization ke liye content credibility aur factual consistency verify ki jayegi.
Checks:
Verified author profile.
Consistent author details.
Accurate professional background.
Verified project descriptions.
Genuine first-hand experience.
Reliable source references where relevant.
Clear content structure.
Public content discoverability.
No invented achievements or unsupported claims.
AI crawler policy consistency.
16.14.2 AEO Validation
Answer Engine Optimization ke liye:
Question-based headings where relevant.
Heading ke immediately baad concise direct answer.
Logical H2/H3 structure.
Genuine FAQs.
Useful comparison tables.
Ordered/unordered lists.
Practical code examples.
Clear explanations.
Accurate author/date/source details.
Updated content.
No forced Q&A or keyword stuffing.
16.14.3 Content Integrity Testing
Duplicate content.
Thin content.
Missing author information.
Missing publication/update dates where required.
Incorrect schema/content relationship.
Unsupported statements.
Misleading descriptions.
Broken references.
Acceptance Criteria:
GEO/AEO content verified facts par based ho.
Answer-first structure relevant content mein follow ho.
Structured data actual visible content represent kare.
Search crawler access intended public/private policy follow kare.
Search rankings, AI citations, indexing timing ya rich-result display guarantee nahi kiye ja sakte.
16.15 Code Quality & Maintainability Testing
16.15.1 Static Code Quality
ESLint ke through:
JavaScript errors.
Unsafe patterns.
Agreed coding rules.
Unused variables/imports.
Risky code patterns.
Prettier ke through consistent formatting verify hogi.
16.15.2 Build & Dependency Checks
Frontend production build.
Backend build/runtime checks where applicable.
Unused/dead code detection.
Dependency vulnerabilities.
Outdated packages.
Package compatibility.
16.15.3 Maintainability Analysis
SonarQube, SonarCloud or equivalent tool se following aspects evaluate honge:
Code complexity.
Duplicate code.
Maintainability issues.
Code smells.
Risky implementation patterns.
Critical module quality.
Exact numerical thresholds initial baseline scan ke baad define honge. Arbitrary complexity limits apply nahi kiye jayenge.
16.15.4 Pull Request Review
PR review checklist:
Naming conventions.
Separation of concerns.
Error handling.
Security.
Accessibility.
Test coverage.
API contract consistency.
Unnecessary dependencies.
Documentation updates.
Existing functionality par impact.
Acceptance Criteria:
Lint and format checks pass.
Production build pass.
Critical security/quality findings unresolved na hon.
Quality exceptions documented hon.
Mandatory CI gates pass hon.
16.16 End-to-End & Regression Testing
Playwright-based E2E suite planned hai.
16.16.1 Public User Journeys
Home page load and navigation.
About page.
Work listing.
Project details.
Journal listing.
Article details.
Contact page.
Enquiry form submission.
Form validation and error states.
16.16.2 Registered User Journeys
Google login.
User account.
Profile update.
Article like/unlike.
Comment creation.
Comment replies.
Logout.
Session expiry and re-authentication.
16.16.3 Admin Journeys
Admin login.
Dashboard.
Project management.
Journal post management.
Category management.
Books and Notes management.
Media Library.
Users.
Active sessions.
Issue Reports.
Activity History.
Analytics.
16.16.4 Negative Scenarios
Invalid form data.
Unauthorized API access.
Expired session.
Invalid credentials.
Unavailable API.
Failed uploads.
Missing/deleted resources.
Forbidden paid-resource access.
Duplicate or invalid operations.
External service failure.
16.16.5 Regression Strategy
Relevant tests every feature change ke baad run hon.
Critical regression suite before production deployment run ho.
Full regression suite scheduled or major-release workflows mein run ki ja sakti hai.
API and database state UI behavior ke saath verify ki jayegi.
Test setup and cleanup automated where practical.
Production user data test fixtures mein use nahi hoga.
Visual regression screenshots controlled baselines ke against compare kiye jayenge. Dynamic content aur intentional design changes ke liye baselines update process documented hoga.
Acceptance Criteria:
Critical user journeys pass hon.
Existing features par unintended regression na ho.
Tests repeatable aur isolated hon.
Test data cleanup safely work kare.
Production deployment se pehle critical E2E suite pass ho.
16.17 Monitoring & Operational Verification
Section 15 ke logging, monitoring aur error-handling decisions ke according operational checks include honge.
Testing scope:
Structured log generation.
Sensitive data redaction.
Request/correlation ID.
Error tracking integration.
API health checks.
Database connectivity.
External integration failures.
Uptime monitoring.
Alert generation.
Severity classification.
Recovery behavior.
Vercel runtime errors.
Acceptance Criteria:
Sensitive credentials or tokens logs mein expose na hon.
Critical errors detectable hon.
Health checks correct status return karein.
Monitoring alerts configured severity rules follow karein.
Recovery and escalation process documented ho.
16.18 Automated CI/CD Testing Gates
GitHub-based workflow aur Vercel deployment process ke saath automated checks integrate karne planned hain.
16.18.1 Pull Request Checks
Mandatory checks:
Dependency installation.
ESLint.
Prettier verification.
Frontend build.
Backend validation/build checks.
Unit tests.
Integration tests.
API contract tests.
Coverage thresholds.
Dependency vulnerability scan.
Secret scanning.
Configured security checks.
Feasible accessibility/performance checks.
Mandatory checks fail hone par merge block hoga.
16.18.2 Preview Deployment Checks
Preview deployment health.
Critical page smoke tests.
Critical API checks.
Authentication and authorization smoke tests.
Important responsive checks.
Deployment error verification.
16.18.3 Production Release Checks
Critical E2E suite.
Regression suite.
Production-like smoke tests.
Health checks.
Monitoring and alert readiness.
Security and accessibility gate review.
Rollback readiness.
Expensive browser matrix, detailed DAST, full load tests aur real-device tests scheduled ya release workflows mein run ho sakte hain.
CI pipeline ka final configuration implementation ke waqt verify hoga.
16.19 Bug Severity Classification
Severity
Description
Release Decision
Critical / Blocker
Authentication bypass, severe data exposure/loss, severe security issue, core outage or critical workflow failure
Release blocked
High
Major feature unusable, serious authorization/accessibility issue or major performance regression
Block unless formally risk-assessed and explicitly approved
Medium
Limited impact, workaround available
May release with documented owner and fix plan
Low
Minor visual/content issue
Track for future fix
Har defect ke liye where applicable:
Unique issue ID.
Description.
Reproduction steps.
Expected result.
Actual result.
Severity.
Affected module.
Evidence.
Assigned owner.
Fix status.
Retest result.
16.20 Release Acceptance Criteria
Production release se pehle following criteria satisfy hone chahiye:
Functional Acceptance
Approved PRD requirements implemented and verified hon.
Critical public, user aur admin workflows pass hon.
No unresolved critical functional defects.
Test Acceptance
Mandatory unit/integration/API tests pass hon.
Overall coverage target 80%+ satisfy ho.
Critical modules coverage target 90%+ satisfy ho.
Branch coverage tracked ho.
Critical E2E and regression tests pass hon.
Security Acceptance
No unresolved critical security findings.
Authentication and authorization checks pass hon.
Secret scanning and dependency checks pass hon.
Upload and protected-resource access restrictions work karein.
Accessibility Acceptance
WCAG 2.2 AA verification conducted ho.
No unresolved critical/serious accessibility defects.
Keyboard and screen-reader checks complete hon.
Performance Acceptance
Defined bundle and transfer budgets reviewed and satisfied hon.
Core Web Vitals targets evaluated.
Lighthouse mobile 90+ target evaluated.
Major performance regressions unresolved na hon.
SEO/GEO/AEO Acceptance
Metadata and canonical checks pass hon.
Sitemap and robots.txt correct hon.
Structured data validation complete ho.
Public crawler rendering verify ho.
Content factual accuracy and answer structure reviewed ho.
Operational Acceptance
Health checks work karein.
Logging and redaction verify hon.
Monitoring and alert configuration reviewed ho.
Backup/recovery and rollback readiness reviewed ho.
Documentation Acceptance
Test reports available hon.
Known issues documented hon.
Accepted exceptions recorded hon.
Release notes and sign-off record maintained ho.
16.21 Release Sign-off & Exception Policy
Final release approval Project Owner/Release Owner ke through record ki jayegi.
Release record mein include hoga:
Release version/build.
Deployment environment.
Test execution date.
Test suite results.
Coverage report.
Security scan report.
Accessibility report.
Performance report.
E2E/regression report.
Known defects.
Accepted risks.
Deployment health status.
Rollback readiness.
Final approval.
Kisi mandatory check ko bypass karna ho toh written exception required hoga.
Exception record mein:
Reason.
Risk description.
Impact.
Approver.
Mitigation plan.
Expiry/review date.
Follow-up action.
Critical security defects ya unresolved critical data-integrity issues ko ordinary exception ke through release approval nahi diya jayega.
16.22 Pending Decisions & Implementation Dependencies
Following items implementation/configuration ke waqt finalize ya verify karne honge:
Exact package versions and test dependencies.
Test database provisioning and cleanup strategy.
Test accounts and safe test data fixtures.
Playwright browser/device execution environment.
Real-device testing availability.
Exact previous browser-version support policy.
CI pipeline configuration and execution schedules.
Security scanner selection and configuration.
DAST scan profile and authorized testing scope.
Secret scanner selection.
Static-analysis tool and baseline thresholds.
Exact load-test duration, ramp-up, sustained-load profile and pass thresholds.
Production-like performance test conditions.
Animation timing values from approved Motion specification.
Device-specific animation performance baselines.
Visual regression baseline approval process.
SEO/GEO/AEO audit frequency.
RUM and analytics consent implementation.
Accessibility issue severity mapping and audit schedule.
Monitoring provider and alert thresholds.
Release sign-off record format.
Rollback execution procedure.
These pending items do not invalidate the approved testing strategy; they require implementation-specific confirmation.
16.23 Testing Execution Status
Current documentation status:
Section 16 testing strategy: Defined.
Eight decision rounds: Completed.
Sixteen decisions: Confirmed.
Testing tools: Planned.
Test cases and acceptance criteria: Specified at strategy level.
CI/CD integration: Pending implementation.
Automated test suites: Not verified.
Actual test execution: Not performed/verified in this documentation stage.
Test reports and coverage results: Pending.
Security audit results: Pending.
Performance and load-test results: Pending.
Accessibility audit results: Pending.
SEO/GEO/AEO validation results: Pending.
Production release approval: Pending.
No test should be marked Passed unless it has actually been executed and supporting evidence is available.
16.24 Final Testing Principle
MyPortfolio ka release sirf successful build ke basis par approve nahi hoga. Functional correctness, security, accessibility, performance, responsiveness, browser compatibility, content quality, monitoring aur regression testing ko combined acceptance process ka part maana jayega.
Testing results evidence-based honge. Failed tests, unresolved defects, known limitations aur approved exceptions clearly document kiye jayenge.
The objective is to deliver a reliable, secure, accessible, performant and maintainable portfolio application without claiming unverified test results or unsupported quality guarantees.
17. Deployment, Environments & Recovery
Project: MyPortfolioSection Status: Planning Decisions ConfirmedImplementation Status: Not Yet Verified
17.1 Purpose
Is section ka purpose MyPortfolio ke deployment architecture, environment management, CI/CD workflow, production configuration, database connectivity, backup, disaster recovery, rollback aur post-deployment monitoring ko technically define karna hai.
Deployment process secure, controlled, repeatable aur recoverable hona chahiye. Production release se pehle mandatory quality checks pass hone chahiye aur authorized approval required hoga.
Is section mein approved deployment decisions aur proposed technical procedures document kiye gaye hain. Inhe implementation-complete ya production-tested nahi maana jayega jab tak actual configuration aur verification evidence available na ho.
17.2 Deployment Architecture
17.2.1 Repository Structure
MyPortfolio ek single GitHub monorepo structure follow karega.
Planned root structure:
MyPortfolio/
├── frontend/
├── backend/
├── docs/
├── .gitignore
└── README.md
frontend/: React + Vite application.
backend/: Node.js + Express API.
docs/: PRD, TRD, UI-UX aur Motion documentation.
Root-level Vercel configuration frontend build aur backend API routing ko coordinate karegi.
17.2.2 Hosting Architecture
Approved deployment approach: Single Vercel Project
Frontend aur backend ek hi Vercel project ke through deploy honge.
Planned routing:
Public website: https://abufazal.com
Backend API: https://abufazal.com/api/
API documentation: https://abufazal.com/api-docs
API health endpoint: https://abufazal.com/api/health (proposed endpoint; implementation pending)
Vercel configuration mein following responsibilities define hongi:
Frontend build command aur output directory.
Backend API functions/routing.
Frontend aur backend ke beech required rewrites.
Root-level monorepo install/build behavior.
Environment-specific configuration.
Build aur deployment failure handling.
Vercel ki current deployment capabilities, supported Node.js runtime, function limits, routing behavior aur project configuration ko implementation ke waqt verify karna hoga.
17.2.3 Serverless-Compatible Backend
Vercel deployment ke liye backend architecture serverless-compatible rakha jayega.
Requirements:
API requests stateless aur short-lived honge.
Persistent in-memory background jobs par dependency nahi hogi.
Application local filesystem ko permanent file storage ke roop mein use nahi karegi.
Images/documents ke liye Cloudinary use hoga.
Email delivery ke liye Resend use hoga.
Long-running ya scheduled processing ke liye suitable external job/scheduling mechanism evaluate kiya jayega.
External requests mein appropriate timeout aur bounded retry strategy hogi.
Retry-sensitive operations mein idempotency aur duplicate processing prevention consider ki jayegi.
Database connections ko serverless execution environment ke hisaab se manage kiya jayega.
Vercel function duration, execution limits, scheduled execution availability aur external job requirements ko actual deployment plan ke saath verify karna pending hai.
17.3 Deployment Environments
System mein four distinct environments maintain kiye jayenge.
Environment
Purpose
Database
Local
Developer machine par development
Separate Local/Test DB
Preview
Feature aur branch deployment testing
Separate Preview DB
Staging
Production-like acceptance testing
Separate Staging DB
Production
Live public application
Dedicated Production DB
17.3.1 Local Environment
Developer machine par application development.
Local environment variables.
Local/Test database.
Test credentials aur dummy data.
Production secrets ka access nahi hoga.
17.3.2 Preview Environment
Feature branches aur development changes ki preview deployment.
UI, API integration aur feature validation.
Separate Preview database aur credentials.
Production database se isolation.
17.3.3 Staging Environment
Production-like configuration.
Dedicated Staging database.
Separate credentials aur test accounts.
Release se pehle integration, acceptance aur smoke testing.
Production data ka direct copy allowed nahi hoga, jab tak safely anonymized aur explicitly approved na ho.
17.3.4 Production Environment
Public-facing live application.
Dedicated production database.
Strong credentials aur restricted database access.
Production-only environment secrets.
HTTPS enforcement.
Deployment monitoring aur error tracking.
Production access sirf authorized accounts ko diya jayega.
Har environment ke variables aur credentials independently manage honge. Ek environment ke secrets doosre environment mein reuse nahi kiye jayenge.
17.4 CI/CD & Deployment Workflow
17.4.1 Git Branch Strategy
Approved branch workflow:
Branch
Purpose
main
Production-ready code
develop
Development integration
feature/*
New feature development
fix/*
Bug fixes
17.4.2 Deployment Flow
Planned CI/CD workflow:
Feature / Fix Branch
|
v
Preview Deployment
|
v
Code Review + CI Checks
|
v
Develop Branch
|
v
Staging Deployment
|
v
Staging Smoke & Acceptance Tests
|
v
Production Release Approval
|
v
Main Branch
|
v
Production Deployment
|
v
Post-Deployment Smoke Tests
|
v
Monitoring & Release Verification
17.4.3 Mandatory CI Checks
Merge/release se pehle applicable checks:
ESLint.
Formatting checks.
Frontend build.
Backend validation/build checks.
Unit tests.
Integration tests.
API and authorization tests.
Coverage thresholds defined in Section 16.
Dependency vulnerability scanning.
Secret scanning.
Applicable accessibility/performance checks.
Required E2E or preview smoke tests.
Mandatory checks fail hone par merge/release block hona chahiye.
Exact GitHub Actions/Vercel CI workflow configuration implementation ke waqt finalize hogi.
17.4.4 Production Release Approval
Approved approach: Owner-Controlled Production Release
Production deployment sirf approved main branch se hoga.
Mandatory CI checks pass hone chahiye.
Project Owner/Release Owner ki approval required hogi.
Production environment settings aur secrets sirf authorized accounts modify kar sakenge.
Unapproved production deployments prevent karne ke liye suitable branch/environment protection configure hogi.
Deployment history aur approval records maintain kiye jayenge.
GitHub branch protection aur Vercel production protection ke exact available controls verify karna pending hai.
17.5 Build & Deployment Configuration
Root-level Vercel configuration frontend aur backend ko ek project mein coordinate karegi.
17.5.1 Frontend Build
Planned frontend stack:
React 19
Vite 8
JavaScript
Tailwind CSS
Build configuration mein following define hoga:
Frontend root directory.
Install behavior.
Build command.
Vite production output directory.
Static asset handling.
SPA route fallback, where required.
Preview/Production environment variables.
Actual build command aur output configuration repository implementation ke waqt verify ki jayegi.
17.5.2 Backend Deployment
Planned backend stack:
Node.js 20
Express 5
JavaScript
MongoDB Atlas
Mongoose
Backend API ko Vercel-compatible serverless functions/routing ke through expose kiya jayega.
Configuration mein:
API routing and rewrites.
Supported Node.js runtime.
Environment variables.
Database connection management.
Function timeout compatibility.
Error handling and logging.
Actual Vercel runtime aur configuration compatibility verify karna mandatory hoga.
17.5.3 Deployment Failure Handling
Failed build ko successful production release nahi maana jayega.
Mandatory CI failure release block karega.
Failed deployment ke baad Vercel deployment logs inspect honge.
Production deployment status verify kiya jayega.
Critical failure hone par approved rollback procedure follow hoga.
17.6 Domain, DNS & HTTPS
17.6.1 Primary Domain
Approved primary domain:
https://abufazal.com
Domain Hostinger par registered hai; application hosting Vercel par planned hai.
17.6.2 WWW Redirect
https://www.abufazal.com ko permanent redirect ke through apex domain par redirect kiya jayega:
https://abufazal.com
17.6.3 DNS & SSL Requirements
Domain ko Vercel ke saath configure kiya jayega.
Required DNS records Vercel ke current instructions ke according set honge.
Domain ownership verify hogi.
SSL certificate active aur valid hona chahiye.
HTTP traffic HTTPS par redirect hoga.
Canonical URLs apex domain use karenge.
Unnecessary duplicate domain indexing avoid ki jayegi.
DNS propagation, domain verification, SSL issuance aur redirect behavior production release se pehle verify karna mandatory hoga.
17.7 Environment Variables & Secrets Management
17.7.1 Environment Separation
Har environment ke liye separate environment variables maintain honge:
Local
Preview
Staging
Production
17.7.2 Secrets Storage
Vercel environment settings mein deployment secrets store honge.
Local secrets local .env files mein rahenge.
Real secrets GitHub repository mein commit nahi honge.
.env.example mein sirf placeholder values hongi.
Production credentials Local aur Preview environments mein expose nahi honge.
Secrets rotation process document kiya jayega.
17.7.3 Planned Environment Variables
Exact names implementation ke waqt finalize/verify honge. Proposed examples:
Backend
NODE_ENV
PORT
MONGODB_URI
GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET
JWT_ACCESS_SECRET
JWT_REFRESH_SECRET
CLOUDINARY_CLOUD_NAME
CLOUDINARY_API_KEY
CLOUDINARY_API_SECRET
RESEND_API_KEY
TURNSTILE_SECRET_KEY
FRONTEND_URL
Frontend
VITE_API_BASE_URL
VITE_GOOGLE_CLIENT_ID
VITE_TURNSTILE_SITE_KEY
Secret values documentation ya source control mein kabhi store nahi honge.
Frontend variables mein expose hone wale VITE_ values ko public-readable consider kiya jayega. Secret credentials frontend variables mein nahi rakhe jayenge.
17.7.4 Secret Rotation
Credentials rotate karne ka documented process hoga.
Compromised secret ko promptly revoke/replace kiya jayega.
Rotation ke baad affected integrations verify hongi.
Old credentials ka access remove kiya jayega.
17.8 Production Database Configuration
17.8.1 Database Isolation
MongoDB Atlas use hoga, with Mongoose as ODM.
Har environment ke liye separate database maintain ki jayegi:
Local/Test
Preview
Staging
Production
Production database dedicated hoga.
17.8.2 Production Security
Approved production configuration requirements:
Restricted production database user.
Strong unique database credentials.
Credentials Vercel production secrets mein.
Network access restrictions, subject to verified Vercel deployment requirements.
TLS-enabled database connections.
Mongoose connection pooling and sensible timeouts.
Required database indexes.
Query performance monitoring.
Health checks.
Safe database connection failure handling.
Production credentials ka non-production environments se complete separation.
MongoDB Atlas Free tier ki available capabilities aur Vercel serverless networking requirements implementation se pehle verify karni hongi.
17.8.3 Database Availability
Database connection failure par safe error response return hoga.
Sensitive database details public response mein expose nahi honge.
Connection retries bounded honge.
Health monitoring database connectivity ko report karegi.
Application unavailable database ko healthy report nahi karegi.
17.9 Backup Strategy
17.9.1 Approved Backup Approach
Automated Backup Where Available + Manual Fallback
MongoDB Atlas automated backups sirf tab use honge jab selected plan unhe support karta ho.
Agar selected Atlas tier automated backup support nahi karta, toh scheduled manual database exports fallback honge.
Backups application deployment directory se bahar secure storage mein rakhe jayenge.
Backup storage access restricted hoga.
Backup credentials securely manage honge.
Backup frequency aur retention policy document hogi.
Restore instructions maintain hongi.
Periodic backup integrity aur restore verification hogi.
MongoDB Atlas Free tier mein automated backup availability assume nahi ki jayegi. Selected plan ke actual features verify karna mandatory hai.
17.9.2 Backup Retention
Exact retention duration aur backup frequency infrastructure, storage aur recovery requirements assess karne ke baad finalize hongi.
Backup files ko unauthorized access se protect kiya jayega.
17.9.3 Cloudinary Assets
Database backup aur Cloudinary media backup/recovery alag responsibilities hongi.
Cloudinary assets aur metadata ke recovery options independently assess kiye jayenge. Sirf MongoDB backup ko complete media backup nahi maana jayega.
17.10 Disaster Recovery & Database Restore
17.10.1 Approved Recovery Procedure
Database corruption, accidental deletion ya production database unavailability ki situation mein documented recovery procedure follow hoga.
Planned steps:
Incident identify aur assess karna.
Zaroorat padne par risky database writes temporarily stop/restrict karna.
Latest verified backup identify karna.
Backup ko separate recovery database mein restore karna.
Records, indexes aur data integrity validate karna.
Recovery results review aur approve karna.
Approval ke baad application ko recovered production database se connect karna.
Health checks aur critical smoke tests run karna.
Recovery actions aur incident details document karna.
Direct unverified backup ko production database par restore nahi kiya jayega.
17.10.2 RTO & RPO
RTO (Recovery Time Objective): acceptable recovery duration.
RPO (Recovery Point Objective): acceptable data-loss window.
Exact RTO/RPO values infrastructure, backup frequency, service limits aur business impact assess karne ke baad finalize hongi.
Abhi numerical RTO/RPO targets confirmed nahi hain.
17.11 Deployment Rollback Strategy
17.11.1 Approved Approach
Controlled Vercel Rollback
Faulty production release ya critical application failure ki situation mein:
Incident identify karna.
Latest stable/known-good deployment identify karna.
Vercel ke supported rollback/promote mechanism se previous stable deployment restore karna.
Production domain aur traffic verify karna.
API health endpoint check karna.
Critical smoke tests run karna.
Logs aur error monitoring inspect karna.
Incident aur corrective action document karna.
Exact rollback mechanism Vercel ke current platform behavior ke against verify kiya jayega.
17.11.2 Database Migration Safety
Code rollback automatically database changes ko reverse nahi karta.
Isliye:
Database migrations backward-compatible honi chahiye.
Expand-and-contract migration approach where applicable use hogi.
Destructive schema/data changes carefully plan honge.
Database rollback separate recovery decision hoga.
Database restoration bina impact assessment aur approval ke nahi hogi.
17.12 Post-Deployment Smoke Testing
17.12.1 Approved Strategy
Comprehensive Automated Smoke Tests
Har production deployment ke baad critical application flows verify kiye jayenge.
Planned smoke checks:
Public Website
Homepage response.
Important public routes.
Frontend assets loading.
Work/project listing and detail read APIs.
Journal listing and published article read APIs.
Backend & Database
API health endpoint.
Database connectivity.
Critical API response.
Safe error handling.
Authentication & Authorization
Google login health using controlled test accounts.
Admin login health using controlled test accounts.
Protected-route access checks.
Unauthorized access rejection.
Contact/Enquiry
Form validation.
Enquiry API behavior.
Safe test execution without unwanted real enquiries.
12. External Integrations
Critical integration availability.
Integration failure handling.
Deployment logs and monitoring.
17.12.2 Failure Handling
Critical smoke-test failure par release ko successful mark nahi kiya jayega.
Critical production failure par incident alert trigger hoga.
Rollback decision documented severity and impact criteria ke according liya jayega.
Smoke-test accounts aur test data securely manage honge.
Automated test credentials, test-data cleanup aur exact rollback trigger rules implementation ke waqt finalize honge.
17.13 Monitoring, Logging & Alerts
17.13.1 Approved Monitoring Strategy
Centralized Monitoring + Severity-Based Alerts
Planned monitoring sources:
Vercel deployment logs.
Vercel runtime logs.
Dedicated error tracking service.
External uptime monitoring.
API health monitoring.
Database connectivity monitoring.
Error tracking aur uptime monitoring ke exact providers abhi select nahi hue hain.
17.13.2 Severity Classification
Severity
Handling
Critical
Immediate alert and urgent incident response
High
Prompt review and corrective action
Medium
Track and resolve according to priority
Low
Record and monitor
17.13.3 Alert Requirements
Critical outage/security alerts immediately notify karenge.
High-severity issues promptly review honge.
Duplicate alerts reduce karne ke liye deduplication use hogi.
Escalation rules define honge.
Alert mein environment aur deployment version identify karne layak context hoga.
Logs aur alerts mein passwords, tokens, API keys aur other secrets expose nahi honge.
Alert channels, recipients, thresholds aur escalation timings implementation se pehle finalize honge.
17.14 Scheduled Recovery Drills
17.14.1 Approved Strategy
Scheduled Recovery Drills
Recovery documentation ko periodically practically verify kiya jayega.
Planned drill activities:
Separate recovery environment prepare karna.
Selected backup restore karna.
Database records, indexes aur integrity verify karna.
Previous Vercel deployment rollback test karna.
Recovery ke baad health checks run karna.
Critical smoke tests execute karna.
Actual recovery duration record karna.
Observed data-loss window document karna.
Failures aur corrective actions record karna.
Major infrastructure/database changes ke baad recovery process dobara review karna.
Exact drill frequency aur responsible owner implementation planning ke waqt finalize honge.
Production data ko recovery drills mein use karne se pehle appropriate security, access aur data-handling controls apply honge.
17.15 Release Acceptance Criteria
Production release ko successful tabhi maana jayega jab applicable mandatory conditions satisfy hon:
Approved main branch se deployment.
Required production release approval.
Mandatory CI checks pass.
Frontend aur backend deployment successful.
Environment variables correctly configured.
Production database connectivity verified.
Domain, HTTPS aur redirect behavior verified.
Critical smoke tests pass.
No unresolved Critical/Blocker release issue.
No unresolved critical security finding.
No unresolved serious accessibility defect.
Monitoring and critical alerting operational.
Rollback procedure documented and available.
Release version aur deployment record maintained.
High-severity issues default mein release block karenge. Exception sirf formal risk assessment aur explicit authorized approval ke saath possible hogi, with documented mitigation and expiry.
Medium-severity issues owner aur fix plan ke saath track kiye ja sakte hain. Low-severity issues documented backlog mein rahenge.
17.16 Implementation & Verification Status
Is section ke decisions approved planning decisions hain. Inhe actual implementation ka proof nahi maana jayega.
Area
Decision Status
Implementation/Verification
Monorepo deployment architecture
Confirmed
Pending
Single Vercel project
Confirmed
Pending
Four deployment environments
Confirmed
Pending
CI/CD promotion workflow
Confirmed
Pending
Environment-specific secrets
Confirmed
Pending
Separate database per environment
Confirmed
Pending
Production-hardened database
Confirmed
Pending
Domain and HTTPS strategy
Confirmed
Pending
Backup and restore strategy
Confirmed
Pending
Disaster recovery procedure
Confirmed
Pending
Vercel rollback strategy
Confirmed
Pending
Post-deployment smoke testing
Confirmed
Pending
Centralized monitoring and alerts
Confirmed
Pending
Owner-controlled production approval
Confirmed
Pending
Scheduled recovery drills
Confirmed
Pending
17.17 Pending Decisions & Verification
Following details implementation planning ke waqt finalize/verify karne honge:
Vercel monorepo build configuration, routing/rewrites aur supported runtime.
Actual CI/CD workflow aur GitHub branch/environment protection.
Staging environment availability and configuration.
Vercel function duration, serverless constraints and scheduling/job mechanism.
Hostinger DNS records, Vercel domain verification and SSL status.
MongoDB Atlas Free tier capabilities, connection limits and backup support.
Production database network access restrictions and connection-pooling configuration.
Backup frequency, retention, secure storage and responsible owner.
Cloudinary asset recovery/backup procedure.
RTO and RPO numerical targets.
Exact rollback mechanism and database migration procedure.
Smoke-test automation, test accounts and safe test-data cleanup.
Error-tracking and uptime-monitoring providers.
Alert channels, thresholds, recipients and escalation timings.
Recovery drill frequency and ownership.
Production release approver and emergency release procedure.
Actual deployment, configuration, restore and rollback test evidence.
17.18 Final Technical Summary
MyPortfolio ka deployment architecture single GitHub monorepo aur single Vercel project par based hoga. Frontend React + Vite aur backend Node.js + Express ke saath serverless-compatible deployment approach follow karenge.
System Local, Preview, Staging aur Production environments maintain karega, with independently managed environment variables and databases.
Production release mandatory CI checks aur authorized owner approval ke baad hi proceed karega. Production database ke liye restricted access, secure credentials, TLS, connection management aur monitoring requirements follow hongi.
Backup strategy Atlas automated backups par tabhi depend karegi jab selected plan support kare; otherwise secure manual exports fallback honge. Disaster recovery, Vercel rollback, automated smoke testing, centralized monitoring aur scheduled recovery drills operational reliability ka part honge.
Final Status: Section 17 ke 8 rounds aur 16 decisions confirmed hain. Actual deployment, infrastructure configuration, backup availability, monitoring setup, smoke-test execution aur recovery drills implementation ke baad separately verify kiye jayenge.
18. Technical Decisions & Change Management
18.1 Purpose
Is section ka purpose MyPortfolio ke important technical decisions ko centrally document karna aur future changes ko controlled, traceable aur approved process ke through manage karna hai.
Project development ke dauran architecture, technology stack, authentication, privacy, database, integrations, deployment aur user-access requirements mein changes ho sakte hain. Agar ye changes bina documentation aur approval ke implement kiye jaate hain, toh PRD, TRD, architecture aur actual implementation ke beech contradictions create ho sakte hain.
Isliye:
Har important technical decision ka unique ID hoga.
Decision ka problem/context aur considered alternatives document honge.
Selected option aur uska rationale record hoga.
Decision ka impact aur trade-offs identify honge.
Decision owner aur approval details maintain hongi.
Affected documents aur implementation dependencies track hongi.
Pending questions ko confirmed decisions se separate rakha jayega.
Har approved change ka history maintain hoga.
Important: Decision confirmed hone ka matlab implementation complete hona nahi hai. Implementation aur verification status separately maintain kiya jayega.
18.2 Decision Status Definitions
Decision register mein following statuses use honge:
Status
Meaning
Confirmed
Authorized owner ne decision select/approve kar diya hai
Pending
Decision ya required detail abhi finalize nahi hui
Proposed
Technical recommendation di gayi hai, approval pending hai
Reopened
Previously confirmed decision dobara review ke liye open hai
Superseded
New approved decision ne previous decision replace kar diya hai
Rejected
Considered option approve nahi hua
Implemented — Unverified
Implementation hone ki report hai, lekin verification evidence pending hai
Implemented — Verified
Actual implementation inspect/test karke evidence record kiya gaya hai
Agar kisi decision ka main direction confirmed hai lekin kuch details pending hain, toh main decision Confirmed rahega aur pending details separately record hongi.
18.3 Decision Register — C-01 to C-08
ID
Decision / Question
Decision Status
Source of Truth
C-01
Free Books/Notes reading and download access
Confirmed — Option B; documentation reconciliation pending
Section 18 + Section 10.4
C-02
Analytics provider, events and consent
Confirmed — privacy-first approach; details pending
Section 12 + Section 13 + Section 18
C-03
Issue report fields, guest access and notifications
Confirmed — Option A; detailed schema pending
Section 10.5 + Section 18
C-04
Admin password recovery
Confirmed — existing Section 9 decision
Section 9
C-05
Privacy, retention, deletion and backup rules
Confirmed — lifecycle policy; exact durations pending
Sections 7, 13, 17 and 18
C-06
Upload size and allowed file types
Confirmed — existing upload policy
Sections 5, 12 and 13
C-07
Domain, DNS and canonical URL configuration
Confirmed — existing Section 17 decision
Sections 14 and 17
C-08
Framework, TypeScript, DB driver and editor choices
Confirmed — existing Section 5 technology stack
Section 5
18.3.1 Decision Ownership & Approval Record
All decisions in this register have been selected through the project owner's decision process.
However, formal approval dates and individual approval records were not separately supplied. Therefore, they must not be invented.
Field
Value
Decision Owner
[Project Owner / Authorized Decision Owner]
Approval Authority
[Project Owner / Authorized Approver]
Approval Date
[To be formally recorded]
Register Last Reviewed
[To be recorded]
Implementation Verification
Pending unless separately evidenced
18.4 Detailed Technical Decision Records
C-01 — Free Books/Notes Reading & Download Access
Problem / Context
Free Books and Notes ke access behavior mein PRD ke andar public downloads aur login-protected downloads ke beech difference tha.
Is conflict ko resolve kiye bina access-control implementation finalize karna appropriate nahi hoga.
Options Considered
Option
Description
A
Guests aur logged-in users dono free resources read aur download kar sakte hain
B
Guests free resources online read kar sakte hain; download ke liye login required hai
C
Reading aur downloading dono ke liye login required hai
D
PRD reconciliation tak decision pending rakha jaye
Selected Decision: Option B — Confirmed
Guest users free Books/Notes online read kar sakenge.
Free resources download karne ke liye login required hoga.
Logged-in users free resources read aur download kar sakenge.
Paid resources ke liye existing decision unchanged rahega: users sirf details aur Table of Contents dekh sakenge; paid content read/download nahi kar sakenge.
Login requirement download operation par backend level par enforce hogi.
Reason
Public visitors ko free educational content discover aur read karne ki facility milegi.
Download activity authenticated account ke saath associate ki ja sakegi.
Reading aur downloading ke access rules clearly separate rahenge.
Impact & Trade-offs
Frontend mein free resource viewer aur download action alag manage honge.
Download API/backend authorization implement karna hoga.
Direct public file URL se login restriction bypass nahi honi chahiye.
Paid resources ke file URLs protected rahenge.
PRD aur Section 10.4 mein conflicting access wording reconcile karni hogi.
Affected Documents
PRD: Books and Notes access requirements.
TRD Section 10.4: Books & Notes module.
TRD Section 9: Authentication and authorization, where relevant.
TRD Section 13: File access security.
TRD Section 18: Decision register.
Pending Actions
PRD aur Section 10.4 mein access wording update karna.
Confirmed decision ke according endpoint authorization define karna.
PDF delivery aur protected URL mechanism verify karna.
Guest read, authenticated download aur paid-resource denial test cases define karna.
Decision Owner: [Project Owner]Approval Date: [To be formally recorded]Status: Confirmed — documentation reconciliation and implementation pending.
C-02 — Analytics Provider, Events & Consent
Problem / Context
Portfolio analytics ke liye provider, event tracking aur consent behavior finalize nahi tha.
Analytics implementation se pehle privacy requirements aur minimum necessary data collection define karna required hai.
Options Considered
Option
Description
A
Privacy-first analytics; provider privacy assessment ke baad select hoga
B
Google Analytics 4
C
Self-hosted privacy-focused analytics
Selected Decision: Option A — Confirmed
Analytics provider privacy assessment ke baad select hoga.
Page views, page-section engagement aur important interactions jaise events define kiye jayenge.
Non-essential analytics applicable consent requirements define hone ke baad hi activate honge.
Minimum necessary data collect kiya jayega.
Data retention aur deletion policy document hogi.
Analytics data mein unnecessary personal information collect nahi ki jayegi.
Reason
Privacy requirements ko provider selection se independent rakha ja sakta hai.
Unnecessary tracking aur excessive data collection avoid ki ja sakti hai.
Future mein suitable provider select karne ki flexibility rahegi.
Impact & Trade-offs
Analytics integration provider selection tak pending rahegi.
Consent management aur privacy documentation required hogi.
Event names, payloads aur reporting structure define karna hoga.
Analytics implementation ke bina initial dashboard mein analytics data unavailable ho sakta hai.
Affected Documents
PRD: Analytics requirements.
TRD Section 10.5: Admin analytics.
TRD Section 12: External integrations.
TRD Section 13: Security, privacy and consent.
TRD Section 14: Performance monitoring and privacy-compliant RUM.
TRD Section 18: Decision register.
Pending Questions
Analytics provider kaun sa select hoga?
Exact event catalogue kya hoga?
Consent mechanism aur categories kya hongi?
Retention duration kya hogi?
Analytics data ko delete/export karne ki requirements kya hongi?
Decision Owner: [Project Owner]Approval Date: [To be formally recorded]Status: Confirmed — provider, event schema and consent details pending.
C-03 — Issue Report Fields, Guest Access & Notifications
Problem / Context
Portfolio users ko website, project, journal ya other application features mein problems report karne ki facility chahiye.
Issue report ka access, fields aur admin notification workflow finalize karna required tha.
Options Considered
Option
Description
A
Guests aur logged-in users dono issue reports submit kar sakte hain
B
Sirf authenticated users report submit kar sakte hain
C
Minimal issue reporting form
Selected Decision: Option A — Confirmed
Guests aur authenticated users dono issue reports submit kar sakenge.
Planned Report Fields
Issue Type.
Title.
Description.
Affected Page/URL.
Optional Email.
Optional Screenshot.
Reporter Identification
Logged-in user ki identity account se associate hogi.
Guest user ke liye email optional rahega.
Guest aur authenticated submissions mein appropriate reporter information record hogi.
Admin Status Workflow
Status
Meaning
New
New report received
In Progress
Admin is investigating
Resolved
Issue resolved
Rejected
Report invalid, duplicate or not actionable
Notifications & Feedback
Successful submission par user ko confirmation feedback milega.
Admin ko new report notification bhejne ka workflow planned hoga.
Notification provider aur exact email templates implementation planning mein finalize honge.
Security Requirements
Guest spam prevention.
Rate limiting.
Input validation.
Screenshot file-type and size validation.
Sensitive data handling.
Safe error messages.
Unauthorized access prevention.
Reason
Guests ko account create kiye bina problems report karne ka option milega.
Logged-in users ke reports account ke saath associate ho sakenge.
Admin ke liye report tracking structured rahegi.
Impact & Trade-offs
Guest submissions ke liye spam controls required honge.
Optional screenshot upload additional validation aur storage requirements create karega.
Admin panel mein issue report management workflow maintain karna hoga.
Notifications external integration par depend karengi.
Affected Documents
PRD: Issue reporting and admin requirements.
TRD Section 10.5: Admin Panel and Issue Reports.
TRD Section 8: API Design.
TRD Section 12: External Integrations.
TRD Section 13: Security.
TRD Section 18: Decision register.
Pending Questions
Exact issue type categories.
Final field schema and validation rules.
Maximum screenshot size and permitted formats.
Guest anti-spam/Turnstile workflow.
Admin notification recipient and email template.
Duplicate report handling.
Report retention and deletion period.
Decision Owner: [Project Owner]Approval Date: [To be formally recorded]Status: Confirmed — detailed schema and notification implementation pending.
C-04 — Admin Password Recovery
Problem / Context
Admin account ke liye secure password recovery mechanism required hai. Existing authentication decisions ko duplicate ya contradict kiye bina maintain karna necessary hai.
Options Considered
Section 9 mein secure email-based password recovery aur alternative recovery approaches evaluate kiye gaye the.
Selected Decision: Section 9 — Option A
Section 9 ka existing decision authoritative source rahega.
Confirmed Requirements
Verified admin email required hoga.
Cryptographically random one-time reset token generate hoga.
Database mein raw reset token ke bajaye token hash store hoga.
Token expiry 15–30 minutes ke range mein hogi.
Generic response messages use honge to reduce account enumeration.
Reset endpoint rate-limited hoga.
Resend ke through recovery email send hogi.
Email mein password kabhi send nahi hoga.
Successful password reset ke baad existing sessions invalidate honge.
Password reset event audit log mein record hoga.
Reason
Secure and controlled recovery process.
Password disclosure avoid hota hai.
One-time expiring token unauthorized reuse ka risk reduce karta hai.
Existing sessions invalidate karne se compromised sessions ka risk reduce hota hai.
Impact & Trade-offs
Verified admin email configuration required hogi.
Resend integration aur reset-token storage required hoga.
Token expiry, rate limits aur session invalidation correctly implement karne honge.
Recovery email delivery external service availability par depend karegi.
Affected Documents
TRD Section 5: Technology stack and Resend.
TRD Section 9: Authentication and sessions.
TRD Section 12: External integrations.
TRD Section 13: Security.
TRD Section 15: Logging and monitoring.
TRD Section 18: Decision register.
Pending Details
Admin verified email configuration.
Exact token schema and database indexes.
Exact rate-limit values.
Reset URL/domain configuration.
Email template and delivery verification.
Session invalidation verification.
Decision Owner: [Project Owner]Approval Date: [To be formally recorded]Status: Confirmed — Section 9 authoritative; implementation pending.
C-05 — Privacy, Retention, Deletion & Backup Rules
Problem / Context
Application multiple categories ka data maintain karegi, including users, comments, enquiries, issue reports, media, admin activity logs aur database backups.
In data categories ke retention, deletion aur recovery rules clearly define karna required hai.
Options Considered
Option
Description
A
Complete data lifecycle and retention policy
B
Basic retention and deletion rules
Selected Decision: Option A — Confirmed
Har data category ke liye documented lifecycle policy maintain hogi.
Required Policy Areas
Data category and collection purpose.
Data minimization.
Retention period.
Account deactivation and deletion.
Soft-delete recovery window.
Secure deletion after expiry.
Audit and security log retention.
Legal/security holds.
Database backup expiry and deletion.
Cloudinary media retention and deletion.
Referenced media protection.
Backup and restore implications.
Data Lifecycle Rules
Soft-deleted records existing database strategy ke according manage honge.
Recovery window ke baad eligible records secure deletion ke liye process honge.
Referenced media ko bina dependency check ke delete nahi kiya jayega.
Audit/security logs ke retention rules normal user-content retention se separately define honge.
Legal/security holds applicable hone par normal deletion process temporarily restrict ho sakta hai.
Backup expiry ke baad secure backup deletion process defined hoga.
Backup Consistency
Database backup and recovery strategy Section 7 and Section 17 ke according maintain hogi.
Atlas automated backup sirf supported plan mein use hoga.
Manual export fallback secure storage mein maintain hoga.
Cloudinary assets ka lifecycle separately manage hoga.
Backup deletion aur data deletion ke relationship ko document kiya jayega.
Reason
Data lifecycle transparent aur manageable rahega.
Unnecessary long-term data storage avoid ki ja sakegi.
Recovery aur audit requirements preserve rahengi.
Privacy requirements aur operational backup requirements coordinate hongi.
Impact & Trade-offs
Multiple collections ke liye separate retention rules define karne honge.
Scheduled cleanup jobs ya maintenance workflows required ho sakte hain.
Backups mein deleted data kuch time tak retained reh sakta hai; is behavior ko policy mein clearly disclose/document karna hoga.
Exact retention durations applicable legal requirements aur operational needs ke assessment par depend karengi.
Affected Documents
PRD: Privacy, account deletion and data requirements.
TRD Section 7: Database and data architecture.
TRD Section 10.5: Users, reports and audit history.
TRD Section 12: External integrations and storage.
TRD Section 13: Security, privacy and data protection.
TRD Section 17: Backup and recovery.
TRD Section 18: Decision register.
Pending Questions
User account deletion ke liye exact retention/recovery duration.
Enquiries and issue reports ka retention period.
Audit/security log retention period.
Backup frequency and expiry.
Cloudinary asset retention and deletion policy.
Applicable legal/privacy requirements.
Legal hold process and approval owner.
Decision Owner: [Project Owner]Approval Date: [To be formally recorded]Status: Confirmed — exact retention periods and legal requirements pending.
C-06 — Upload Size & Allowed File Types
Problem / Context
Application mein project images, journal media, book/notes PDFs aur other assets upload honge. Allowed file types, maximum sizes aur upload security consistent honi chahiye.
Options Considered
Existing approved file-type and size limits retain karna.
File types and size limits reopen karke revise karna.
Selected Decision: Option A — Retain Existing Upload Policy
File Type
Maximum Size
JPG
10 MB
PNG
10 MB
WebP
10 MB
SVG
2 MB
GIF
5 MB
PDF
50 MB
Video
Not allowed
Confirmed Technical Requirements
Cloudinary signed uploads.
Backend authorization.
Uploaded file metadata verification.
File extension validation.
MIME type validation.
File signature validation.
SVG sanitization/rasterization.
Sharp image processing where applicable.
Paid PDF file access protection.
Referenced media ko safe deletion rules ke according manage karna.
Reason
Existing Section 5 and Section 12 upload policy consistent rahegi.
Upload limits predictable rahenge.
Unsafe or unsupported file types ka risk reduce hoga.
Media handling centralized rahegi.
Impact & Trade-offs
SVG sanitization additional processing introduce karega.
Large PDFs ke liye upload timeout and delivery limits evaluate karne honge.
Cloudinary plan and file transformation compatibility verify karni hogi.
Video uploads supported nahi honge.
Affected Documents
TRD Section 5: Technology stack.
TRD Section 10.4: Books and Notes.
TRD Section 10.5: Media Library.
TRD Section 12: Cloudinary integration.
TRD Section 13: Upload security.
TRD Section 18: Decision register.
Pending Verification
Actual Cloudinary plan compatibility.
Signed-upload workflow.
Backend file signature validation.
SVG sanitization implementation.
PDF access protection.
Maximum-size behavior in actual deployment environment.
Decision Owner: [Project Owner]Approval Date: [To be formally recorded]Status: Confirmed — implementation and provider compatibility pending.
C-07 — Domain, DNS & Canonical URL Configuration
Problem / Context
Application domain, apex/www redirect, HTTPS and canonical URL strategy consistent honi chahiye.
Options Considered
Existing Section 17 domain strategy retain karna.
Domain/canonical configuration reopen karna.
Selected Decision: Option A — Retain Section 17 Decision
Confirmed Requirements
Primary domain: https://abufazal.com
WWW domain: https://www.abufazal.com
WWW se apex domain par permanent redirect.
HTTPS enforcement.
Apex domain canonical URLs.
Domain Vercel ke saath configure hoga.
DNS records Vercel ke current instructions ke according set honge.
Domain ownership verification required hogi.
SSL certificate active and valid hona chahiye.
Reason
Single canonical domain maintain hoga.
Duplicate domain indexing reduce karne mein help milegi.
SEO canonicalization consistent rahegi.
Section 17 ka approved deployment architecture unchanged rahega.
Impact & Trade-offs
DNS configuration aur propagation verify karni hogi.
SSL certificate issuance and renewal behavior verify karna hoga.
Redirect loops aur incorrect canonical URLs test karne honge.
Actual domain settings Vercel and registrar configuration par depend karengi.
Affected Documents
TRD Section 14: SEO and canonical URLs.
TRD Section 17: Deployment, domain and DNS.
TRD Section 18: Decision register.
Pending Verification
DNS records.
Domain ownership verification.
SSL status.
WWW-to-apex redirect.
Canonical tags and sitemap host.
Production URL behavior.
Decision Owner: [Project Owner]Approval Date: [To be formally recorded]Status: Confirmed — configuration and verification pending.
C-08 — Framework, TypeScript, Database Driver & Editor Choices
Problem / Context
Project ke framework, programming language, database driver, editor aur major development tools ke choices consistent hone chahiye.
Options Considered
Existing Section 5 technology stack retain karna.
Framework/language/database/editor choices reopen karna.
Selected Decision: Option A — Retain Section 5 Technology Stack
Confirmed Technology Decisions
Area
Selected Technology
Frontend framework
React 19
Frontend build tool
Vite 8
Frontend language
JavaScript
TypeScript
Not selected
Frontend routing
React Router DOM 7
State management
Zustand
UI styling
Tailwind CSS
UI components
Shadcn UI
API client
Axios
Server state
TanStack Query
Backend runtime
Node.js 20
Backend framework
Express 5
Backend language
JavaScript
Database
MongoDB Atlas
Database ODM
Mongoose
Rich text editor
TipTap
Development editor
Visual Studio Code
Previously approved additional frontend/backend libraries Section 5 ke according retain honge.
Reason
Existing architecture and technical design ke saath consistency.
JavaScript-based frontend/backend development.
React/Vite and Node/Express architecture aligned rahega.
Mongoose ke through MongoDB data management.
TipTap rich-content editing requirements support karega.
Impact & Trade-offs
JavaScript maintain karne se TypeScript migration ka initial overhead avoid hoga, lekin static type safety ke liye additional validation and coding discipline required hogi.
Mongoose MongoDB schema/model abstraction provide karega; database-specific behavior implementation mein verify karna hoga.
Package compatibility and supported runtime versions verify karne honge.
Major framework migration future mein architecture aur documentation updates require karegi.
Affected Documents
PRD: Technology and system requirements where applicable.
TRD Section 5: Technology stack.
TRD Section 6: System architecture.
TRD Section 10: Module-wise technical design.
TRD Section 12: External integrations.
TRD Section 16: Testing strategy.
TRD Section 18: Decision register.
Pending Verification
Exact package versions.
Dependency compatibility.
Installation/build verification.
Node.js and Vercel runtime compatibility.
MongoDB/Mongoose connection compatibility.
TipTap extension compatibility.
Actual development environment verification.
Decision Owner: [Project Owner]Approval Date: [To be formally recorded]Status: Confirmed — Section 5 authoritative; package/runtime verification pending.
18.5 Change Management Policy
Confirmed technical decisions ko bina review aur approval ke silently change nahi kiya jayega.
Agar kisi existing decision ko modify, replace ya remove karna required ho, toh formal Change Request (CR) create karna hoga.
18.5.1 Change Request Requirements
Har change request mein following information required hogi:
Change Request ID.
Related Decision ID.
Change title.
Current approved decision.
Proposed modification.
Reason/problem.
Options considered.
Expected benefits.
Risks and trade-offs.
Technical and business impact.
Security/privacy impact.
Performance and cost impact.
Affected PRD/TRD sections.
Affected architecture, UI-UX or Motion documentation.
Implementation dependencies.
Testing and migration requirements.
Rollback/recovery considerations.
Requester.
Decision owner/approver.
Approval date.
Final status.
18.5.2 Change Request Workflow
Change Identified
|
v
Change Request Created
|
v
Technical Impact Assessment
|
v
Affected Documents Identified
|
v
Options & Risks Reviewed
|
v
Owner / Authorized Approval
|
v
Decision Register Updated
|
v
PRD / TRD / Architecture Updated
|
v
Implementation & Testing
|
v
Verification Evidence Recorded
|
v
Change Closed
18.5.3 Approval Rules
Project Owner ya authorized decision owner approval dega.
Security/privacy-impacting changes relevant requirements review ke bina approve nahi honge.
High-impact architecture changes ke liye affected sections ka coordinated review required hoga.
Rejected changes ka reason record hoga.
Approved changes ke liye implementation aur verification status separately track hoga.
Emergency changes bhi incident/change record mein document honge aur appropriate retrospective review se pass honge.
18.5.4 No Silent Changes
Following changes formal review ke bina introduce nahi honge:
Framework or language changes.
Database or schema strategy changes.
Authentication/session policy changes.
User/admin authorization changes.
File upload and access policy changes.
Privacy and data-retention changes.
External integration/provider changes.
Deployment architecture changes.
Domain and canonical URL changes.
Backup, restore and rollback policy changes.
API contract changes.
Major UI/UX behavior changes that affect approved requirements.
18.6 Change Impact Assessment
Har change ke liye applicable impact areas evaluate honge.
Impact Area
Assessment
Functional
Existing feature behavior change
Architecture
Frontend/backend/database structure impact
Security
Authentication, authorization, secrets and attack surface
Privacy
Personal data, consent, retention and deletion
Performance
Latency, loading, resource and scalability
SEO/GEO/AEO
Metadata, indexing, structured data and discoverability
Accessibility
Keyboard, screen reader and WCAG impact
Deployment
Environment, Vercel and CI/CD changes
Database
Schema, migration, indexes and data integrity
Testing
Unit, integration, E2E, regression and acceptance
Documentation
PRD, TRD and supporting document updates
Cost/Operations
Hosting, provider usage and maintenance
18.7 Document Traceability
Har approved change ke saath affected documents ka record maintain hoga.
Decision ID
Primary Source
Other Affected Documents
C-01
Section 18
PRD, TRD 9, TRD 10.4, TRD 13
C-02
Section 18
PRD, TRD 10.5, TRD 12, TRD 13, TRD 14
C-03
Section 18
PRD, TRD 8, TRD 10.5, TRD 12, TRD 13, TRD 15
C-04
Section 9
TRD 5, TRD 12, TRD 13, TRD 15, TRD 18
C-05
Section 18
TRD 7, TRD 10.5, TRD 12, TRD 13, TRD 17
C-06
Section 5 / 12
TRD 10.4, TRD 10.5, TRD 13, TRD 18
C-07
Section 17
TRD 14, TRD 18
C-08
Section 5
TRD 6, TRD 10, TRD 12, TRD 16, TRD 18
Source of Truth Rule
C-04 ke detailed recovery requirements ke liye Section 9 authoritative hai.
C-06 ke upload limits ke liye Sections 5 and 12 authoritative hain.
C-07 ke deployment/domain configuration ke liye Section 17 authoritative hai.
C-08 ke technology choices ke liye Section 5 authoritative hai.
Section 18 central decision register aur change history maintain karega.
Duplicate sections mein conflicting technical specifications create nahi ki jayengi.
18.8 Change Request Template
Future technical changes ke liye following template use hoga:
Change Request Record
Field
Details
Change Request ID
CR-[Number]
Related Decision ID
C-[Number] / New Decision
Title
[Change Title]
Requester
[Name / Role]
Request Date
[Date]
Current Decision
[Existing Decision]
Proposed Change
[New Requirement]
Reason
[Problem / Context]
Options Considered
[Option A / B / C]
Selected Option
[Selected Option]
Benefits
[Expected Benefits]
Risks & Trade-offs
[Risks]
Impacted Modules
[Affected Modules]
Affected Documents
[Document + Section IDs]
Security/Privacy Impact
[Assessment]
Testing Required
[Test Scope]
Rollback Plan
[Recovery Procedure]
Decision Owner
[Authorized Owner]
Approval Date
[Date]
Implementation Status
[Pending / In Progress / Implemented]
Verification Evidence
[Test / Review Reference]
Final Status
[Open / Approved / Rejected / Closed]
18.9 Pending Technical Questions
Following details abhi finalization ya implementation planning require karte hain:
ID
Pending Question
Responsible Area
C-01
PRD and Section 10.4 conflicting access wording reconcile karna
Product / Documentation
C-01
Guest reading and authenticated download backend behavior verify karna
Backend / Security
C-02
Analytics provider select karna
Privacy / Integration
C-02
Event catalogue and event payload define karna
Analytics
C-02
Consent mechanism and retention policy finalize karna
Privacy
C-03
Issue types and exact field validation define karna
Product / Backend
C-03
Screenshot limits and guest spam controls define karna
Security / Backend
C-03
Notification recipients and email templates define karna
Admin / Integration
C-04
Admin email, reset schema and rate limits verify karna
Authentication
C-05
Exact retention durations define karna
Privacy / Data
C-05
Account deletion and legal-hold procedure define karna
Privacy / Backend
C-05
Cloudinary asset retention/deletion define karna
Media / Storage
C-06
Cloudinary plan and upload compatibility verify karna
Infrastructure
C-07
DNS, ownership, SSL and redirects verify karna
Deployment
C-08
Package versions and runtime compatibility verify karna
Development
18.10 Implementation & Verification Status
All eight decision records have confirmed selections or confirmed cross-references. However, approval does not establish that the technical behavior is implemented.
ID
Decision
Decision Status
Implementation Status
C-01
Free resource access
Confirmed
Pending
C-02
Analytics privacy strategy
Confirmed
Pending
C-03
Issue reporting approach
Confirmed
Pending
C-04
Admin password recovery
Confirmed
Pending
C-05
Data lifecycle policy
Confirmed
Pending
C-06
Upload policy
Confirmed
Pending
C-07
Domain strategy
Confirmed
Pending
C-08
Technology stack
Confirmed
Pending
Verification evidence may include:
Updated approved PRD/TRD sections.
Reviewed architecture/configuration.
Verified environment settings.
Successful automated/manual tests.
API contract and authorization test results.
Security/privacy review records.
DNS/SSL verification.
Upload/download behavior tests.
Backup/restore evidence.
Deployment and monitoring verification.
Jab tak actual evidence record nahi hota, implementation status Pending ya Implemented — Unverified hi rahega.
18.11 Final Summary
MyPortfolio ke liye C-01 se C-08 tak eight technical decision records review aur selection ke through complete kiye gaye hain.
C-01 se C-03 ke liye specific module-level decisions approve hue hain.
C-04 ko Section 9 ke authoritative authentication decision ke saath link kiya gaya hai.
C-05 mein complete data lifecycle policy approve hui hai, lekin exact retention durations pending hain.
C-06 mein existing upload limits and file-security approach retain ki gayi hai.
C-07 ko Section 17 ke domain/deployment decisions ke saath link kiya gaya hai.
C-08 mein Section 5 ka existing technology stack retain kiya gaya hai.
Future changes formal Change Request process, impact assessment, authorized approval, document traceability aur implementation verification ke through manage honge.
Final Status: All 4 decision rounds and all 8 decision records are complete. Technical decisions are confirmed, while specified details, documentation reconciliation and implementation verification remain pending. No deployment, configuration or test completion is claimed.
19. Final TRD Review Checklist
19.1 Purpose
Is section ka purpose complete Technical Requirements Document (TRD) ka final review karna hai, taaki confirm kiya ja sake ki:
PRD ke functional aur non-functional requirements TRD mein properly covered hain.
Saare planned pages, routes, modules aur user roles documented hain.
System architecture, application structure aur data flows clearly defined hain.
Database collections, relationships, indexes aur data-integrity rules documented hain.
API endpoints aur unke request/response contracts defined hain.
Authentication, authorization, session management aur security requirements consistent hain.
Responsive design, accessibility, performance aur SEO-related requirements covered hain.
Testing, deployment, backup, recovery aur monitoring plans documented hain.
Pending technical decisions, assumptions aur unresolved dependencies visible hain.
Important technical decisions ke liye responsible owner aur approval record available hai.
Implementation readiness ko actual evidence ke basis par assess kiya gaya hai.
Important: TRD mein kisi requirement ka documented hona aur uska actual implementation mein verified hona alag baatein hain. Sirf documentation complete hone se implementation-ready status establish nahi hota.
19.2 Final Review Scope
Final review mein following areas cover honge:
PRD Functional Requirement Traceability
Figma Design Reference Verification
Routes and Modules Coverage
System Architecture and Data Flow
Database Structure and Data Architecture
API Design and Contracts
Authentication, Authorization and Sessions
Frontend, Responsive Design and Accessibility
Security, Privacy and Data Protection
Performance, SEO, GEO and AEO
Testing Strategy and Acceptance Criteria
Deployment, Environments and Recovery
Pending Decisions, Ownership and Approvals
Implementation Evidence and Final Readiness Assessment
19.3 Final Review Checklist
Checklist ke har item ko available documentation aur actual verification evidence ke basis par assess kiya jayega.
19.3.1 PRD Functional Requirement Traceability
Authoritative PRD version identify aur verify kiya gaya hai.
PRD ke saare actual functional requirement IDs extract kiye gaye hain.
Har requirement ka title, description aur acceptance criteria record kiya gaya hai.
Har PRD requirement ko relevant TRD section, module aur implementation area se map kiya gaya hai.
Missing, partially covered aur conflicting requirements identify kiye gaye hain.
PRD aur TRD ke beech unresolved differences record kiye gaye hain.
Requirement inventory ka total count source document se reconcile kiya gaya hai.
Special verification note: Existing planning notes mein 33 functional requirements ka reference milta hai, jabki kuch earlier review notes mein FR-001 se FR-074 tak ka reference raha hai. Actual authoritative PRD inventory inspect kiye bina inmein se kisi count ko final nahi maana jayega.
19.3.2 Figma Design Reference Verification
Current authoritative Figma file identify ki gayi hai.
Figma file accessible hai aur correct project se related hai.
Relevant pages aur frames identify kiye gaye hain.
Desktop aur mobile screens verify kiye gaye hain.
Har relevant frame ko corresponding website route aur TRD module se map kiya gaya hai.
Missing, outdated ya inaccessible screens record kiye gaye hain.
Design references aur documented requirements ke conflicts record kiye gaye hain.
Har Figma reference ke liye file link, page name, frame name/ID, related route aur verification status record hoga.
Unverified ya inaccessible frame ko Verified mark nahi kiya jayega.
19.3.3 Routes and Modules Coverage
All public routes documented hain.
User account routes documented hain.
Admin routes aur admin login documented hain.
Project details aur journal article details routes included hain.
Privacy Policy aur wildcard/404 route included hain.
Har route ka access role defined hai.
Frontend feature aur backend API mapping documented hai.
Route guards aur unauthorized access behavior defined hai.
Missing pages, routes ya modules identify kiye gaye hain.
Planned route inventory:
Route
Module/Page
Access
/
Home
Public
/about
About
Public
/work
Work
Public
/work/:slug
Project Details
Public
/journal
Journal
Public
/journal/:slug
Journal Article Details
Public
/contact
Contact
Public
/login
User Login
Public
/account
User Account
Authenticated User
/admin/login
Admin Login
Admin authentication
/admin/*
Admin Panel
Authorized Admin
/privacy-policy
Privacy Policy
Public
*
Not Found / 404
Based on requested route
Yeh planned route inventory hai. Actual router configuration ke saath verification pending hai.
19.3.4 System Architecture and Data Flow
Monorepo architecture documented hai.
Frontend aur backend boundaries clear hain.
Frontend feature-based structure documented hai.
Backend feature-based structure documented hai.
Shared components, utilities aur services ka ownership defined hai.
Routing, middleware, controller aur service responsibilities clear hain.
Frontend-to-backend API communication documented hai.
Authentication aur authorization flow documented hai.
Database aur external integration flows documented hain.
Error handling, logging aur monitoring flow documented hai.
Serverless deployment constraints considered hain.
Architecture diagrams aur folder structure documentation consistent hain.
Expected high-level flow:
Frontend → API Request → Middleware → Authentication/Authorization → Validation → Controller → Service → Database/External Service → Standardized Response → Frontend UI.
Actual implementation ke saath comparison evidence ke basis par kiya jayega.
19.3.5 Database Structures and Data Architecture
All planned collections documented hain.
Har collection ka purpose defined hai.
Fields aur data types documented hain.
Required aur optional fields identified hain.
References aur relationships documented hain.
Unique constraints aur indexes reviewed hain.
Validation rules documented hain.
Soft-delete behavior consistent hai.
Data ownership aur access permissions reviewed hain.
Backup, retention aur deletion policies consistent hain.
Planned collections:
Users
Admins
Projects
JournalPosts
Categories
Comments
Likes
Books
Notes
Enquiries
IssueReports
Media
Har collection ka actual schema, index aur relationship implementation se verify hona baaki hai. Proposed schema ko implemented schema nahi maana jayega.
19.3.6 API Design and Contracts
API architecture documented hai.
Endpoint catalogue available hai.
Har endpoint ka HTTP method aur path defined hai.
Authentication aur required role defined hai.
Request parameters aur body schema documented hain.
Success response schema consistent hai.
Error response schema consistent hai.
HTTP status codes documented hain.
Validation aur field-level error handling defined hai.
Pagination, filtering, sorting aur search behavior defined hai.
Rate limits documented hain.
CORS, CSRF aur authorization requirements covered hain.
OpenAPI 3.1 / Swagger documentation reviewed hai.
API contracts aur frontend service usage cross-checked hain.
Approved standard response structure:
Success:{ success, message, data, meta? }
Error:{ success, message, code, errors }
API contract review endpoint-by-endpoint hoga. Documentation aur actual API behavior ka comparison implementation access milne ke baad hoga.
19.3.7 Authentication, Authorization and Sessions
Google User Login flow documented hai.
Admin Login ka separate authentication flow documented hai.
Guest, User aur Admin permissions defined hain.
Frontend route guards documented hain.
Backend authorization checks documented hain.
Access token aur refresh token lifecycle documented hai.
Refresh token rotation aur reuse detection covered hain.
Logout aur session revocation behavior defined hai.
Admin password recovery flow documented hai.
Password reset ke baad session invalidation covered hai.
Unauthorized aur forbidden access behavior defined hai.
Sensitive authentication events ke audit logs covered hain.
Actual cookie configuration, CSRF protection, session storage, token rotation aur permission enforcement implementation evidence se verify kiye jayenge.
19.3.8 Frontend, Responsive Design and Accessibility
Public, User aur Admin layouts documented hain.
Reusable component architecture defined hai.
Lazy loading aur route splitting documented hain.
Loading, empty, success aur error states covered hain.
Form validation aur feedback behavior defined hai.
Light/Dark theme behavior documented hai.
Mobile, tablet aur desktop breakpoints documented hain.
Large-screen aur 4K behavior covered hai.
Keyboard navigation aur focus behavior defined hai.
Semantic HTML aur accessible labels covered hain.
WCAG 2.2 AA target documented hai.
Reduced-motion behavior covered hai.
Figma references ke against responsive layout reviewed hai.
Planned responsive ranges:
Mobile: 320–639px
Tablet: 640–1023px
Desktop: 1024px and above
Large screens: Fluid scaling up to 4K
Tablet-specific Figma screens available na hone par tablet behavior approved mobile/desktop design aur responsive rules se derive hoga. Actual rendering verification pending hai.
19.3.9 Security, Privacy and Data Protection
Backend input validation documented hai.
XSS protection strategy documented hai.
CSRF protection documented hai.
CORS allowlist defined hai.
Secure cookie configuration documented hai.
Rate limiting aur abuse prevention covered hain.
Upload validation aur file restrictions documented hain.
SVG sanitization/rasterization requirements covered hain.
Secrets aur environment variable protection documented hai.
Sensitive logging redaction rules defined hain.
Privacy notice aur consent requirements documented hain.
Analytics consent behavior defined hai.
Data retention aur deletion lifecycle documented hai.
Backup expiry aur recovery policy covered hai.
Incident response procedure documented hai.
Security requirements documented hone se security compliance automatically establish nahi hoti. Actual configuration, code review, scans aur testing evidence required hoga.
19.3.10 Performance, SEO, GEO, AEO and Accessibility
Performance targets documented hain.
Core Web Vitals targets defined hain.
Image aur font optimization strategy covered hai.
Lazy loading aur caching strategy documented hai.
Lighthouse testing strategy defined hai.
SEO metadata aur canonical URLs covered hain.
Sitemap aur robots.txt requirements documented hain.
Structured data requirements covered hain.
Pre-rendering/crawler visibility strategy documented hai.
GEO aur AEO content requirements covered hain.
Author aur project information verified facts par based honi chahiye.
Accessibility audit strategy documented hai.
Planned targets:
Lighthouse mobile target: 90+
LCP: ≤ 2.5 seconds
INP: ≤ 200 milliseconds
CLS: ≤ 0.1
Initial JavaScript: ≤ 250 KB gzipped
Initial CSS: ≤ 75 KB gzipped
Initial page transfer: ≤ 2 MB
Yeh targets hain, achieved performance results nahi. Actual measurements testing evidence se confirm honge.
19.3.11 Testing Strategy and Acceptance
Unit testing strategy documented hai.
Integration testing strategy documented hai.
API contract testing covered hai.
Authentication aur authorization test matrix documented hai.
Security testing strategy documented hai.
Responsive aur cross-browser testing covered hai.
Accessibility testing covered hai.
Performance aur load testing covered hai.
E2E aur regression testing covered hai.
CI/CD quality gates documented hain.
Release acceptance criteria defined hain.
Critical defects ke release-blocking rules defined hain.
Planned tools include Vitest, React Testing Library, Supertest, Playwright, Lighthouse, axe, k6 aur relevant security scanners.
Verification rule: Test plan documented hone ka matlab tests execute hona nahi hai. Actual test reports, CI results aur defect records required honge.
19.3.12 Deployment, Environments and Recovery
Local, Preview, Staging aur Production environments documented hain.
Environment variables aur secrets separation covered hai.
Database environment separation documented hai.
Vercel monorepo deployment configuration documented hai.
GitHub-based CI/CD flow documented hai.
Production release approval process defined hai.
Apex domain aur www redirect strategy documented hai.
Post-deployment smoke testing covered hai.
Rollback strategy documented hai.
Backup aur restore procedures defined hain.
Recovery drills planned hain.
RTO/RPO assessment pending items identified hain.
Monitoring, alerts aur deployment history covered hain.
Actual DNS, SSL, Vercel configuration, database backup capability, deployment logs aur recovery drills evidence ke basis par verify honge.
19.4 Requirement Traceability Matrix
Har PRD functional requirement ko unique ID ke through TRD aur implementation se map kiya jayega.
PRD Requirement ID
Requirement Title
Related TRD Section
Module / Route
Evidence
Status
[FR-ID]
[Requirement title]
[Section number]
[Module/route]
[Document/code/test reference]
Pending
[FR-ID]
[Requirement title]
[Section number]
[Module/route]
[Evidence reference]
Pending
[FR-ID]
[Requirement title]
[Section number]
[Module/route]
[Evidence reference]
Pending
Rules:
Actual PRD IDs source document se extract honge.
Requirement count verify hone ke baad hi final total record hoga.
Har requirement ka at least one relevant TRD mapping hona chahiye.
Unmapped requirement ko Gap mark kiya jayega.
Partially covered requirement ko Partial mark kiya jayega.
Implementation evidence ke bina requirement ko Implemented/Verified mark nahi kiya jayega.
19.5 Route-to-Module Traceability Matrix
Route / Page
Frontend Feature
User Role
Backend API Mapping
TRD Reference
Verification
/
Home
Guest
Enquiry API, if submitted
Section 10.1
Pending
/about
About
Guest
Content source
Section 11
Pending
/work
Work
Guest
Project APIs
Section 10.2
Pending
/work/:slug
Project Details
Guest
Project detail API
Section 10.2
Pending
/journal
Journal
Guest
Journal APIs
Section 10.3
Pending
/journal/:slug
Article Details
Guest/User
Article, comments and likes APIs
Section 10.3
Pending
/contact
Contact
Guest
Enquiry API
Section 10.1 / 10.3 as applicable
Pending
/login
User Login
Guest
Google authentication APIs
Section 9 / 10.5
Pending
/account
User Account
User
User account APIs
Section 10.5
Pending
/admin/login
Admin Login
Guest/Admin
Admin authentication APIs
Section 9 / 10.5
Pending
/admin/*
Admin Panel
Admin
Admin module APIs
Section 10.5
Pending
/privacy-policy
Privacy Policy
Guest
No protected API required
Section 13
Pending
*
404
Route-dependent
Not applicable
Section 11
Pending
Yeh initial planned mapping hai. Exact endpoints aur frontend implementation se verification required hai.
19.6 Architecture and Data-Flow Review Matrix
Review Area
Expected Review
Related Sections
Status
Monorepo
Frontend/backend structure
5, 6, 17
Documented; source verification pending
Frontend routing
Routes, layouts and guards
6, 9, 11
Documented; implementation pending
API flow
Middleware, validation, controllers and services
6, 8, 15
Documented; implementation pending
Authentication
User/Admin login and session lifecycle
9, 10.5, 13
Documented; implementation pending
Database
Models, references and indexes
7, 8
Proposed/documented; schema verification pending
External services
Google, Cloudinary, Resend, Turnstile
12, 13, 15
Documented; integration verification pending
Error handling
Frontend/backend error flow
15
Documented; implementation pending
Deployment
Vercel, environments and routing
17
Documented; deployment verification pending
Recovery
Backup, restore and rollback
13, 17
Planned; drill evidence pending
19.7 Database Review Matrix
Collection
Purpose
Schema Review
Index Review
Implementation Verification
Users
User accounts
Pending
Pending
Pending
Admins
Admin accounts
Pending
Pending
Pending
Projects
Portfolio projects
Pending
Pending
Pending
JournalPosts
Journal articles
Pending
Pending
Pending
Categories
Content categories
Pending
Pending
Pending
Comments
Comments and replies
Pending
Pending
Pending
Likes
User/article likes
Pending
Pending
Pending
Books
Book records
Pending
Pending
Pending
Notes
Notes/resources
Pending
Pending
Pending
Enquiries
Project enquiries
Pending
Pending
Pending
IssueReports
Issue submissions
Pending
Pending
Pending
Media
Uploaded media metadata
Pending
Pending
Pending
Review mein field definitions, required constraints, references, unique constraints, soft-delete behavior aur indexes include honge.
19.8 API Contract Review Matrix
API Group
Review Scope
Related TRD Section
Status
Authentication
Google/Admin login, refresh, logout, recovery
8, 9
Pending
Users
Profile and account management
8, 10.5
Pending
Projects
Listing, details and admin management
8, 10.2
Pending
Journal
Posts, categories and article details
8, 10.3
Pending
Comments
Create, reply, edit/delete and moderation
8, 10.3
Pending
Likes
Like/unlike and uniqueness
8, 10.3
Pending
Books and Notes
Listing, details, free/paid access
8, 10.4
Pending
Enquiries
Project enquiry submission
8, 10.1
Pending
Media
Upload and media management
8, 10.5, 12
Pending
Issue Reports
Report submission and admin workflow
8, 10.5, 18
Pending
Admin
Dashboard and protected management APIs
8, 9, 10.5
Pending
Har endpoint ka method, path, role, request, response, validation, status codes, pagination, rate limits aur error behavior verify kiya jayega.
19.9 Security and Responsive Compliance Matrix
Area
Expected Verification
Related Sections
Status
Authentication
Google and Admin flows
9, 13
Pending
Authorization
Guest/User/Admin access boundaries
9, 10.5
Pending
Session security
Cookies, token rotation and revocation
9, 13
Pending
Input security
Validation, XSS and CSRF
8, 13
Pending
API protection
CORS, rate limits and permissions
8, 13
Pending
Upload security
File checks and signed uploads
12, 13
Pending
Privacy
Consent, retention and deletion
13, 18
Pending
Logging
Sensitive-data redaction
15
Pending
Responsive behavior
Mobile/tablet/desktop/4K
11, 16
Pending
Accessibility
WCAG 2.2 AA target
11, 14, 16
Pending
19.10 Testing and Deployment Evidence Matrix
Area
Required Evidence
Status
Unit testing
Test results and coverage report
Not Verified
Integration testing
Integration test report
Not Verified
API contracts
OpenAPI validation and contract test results
Not Verified
Authentication
Auth/session/RBAC test results
Not Verified
Security
SAST, dependency, secret and DAST reports
Not Verified
E2E
Playwright execution report
Not Verified
Responsive
Viewport and browser test evidence
Not Verified
Accessibility
axe/Lighthouse and manual audit report
Not Verified
Performance
Lighthouse and Core Web Vitals results
Not Verified
Load testing
k6 or equivalent test report
Not Verified
CI/CD
Successful pipeline and release gate records
Not Verified
Deployment
Production deployment and smoke-test records
Not Verified
Backup
Backup and integrity verification evidence
Not Verified
Recovery
Restore drill and rollback evidence
Not Verified
No test execution or successful deployment is claimed by this document.
19.11 Status Definitions
Review ke dauran following status labels use honge:
Status
Meaning
Confirmed
Project Owner ne decision explicitly approve kiya hai.
Documented
Requirement ya decision TRD mein written hai.
Proposed
Suggested technical approach hai; final verification/approval required ho sakta hai.
Pending
Review, evidence, decision ya action abhi outstanding hai.
Not Verified
Relevant implementation/source/test evidence inspect nahi kiya gaya.
Verified
Relevant evidence inspect karke requirement satisfy hoti hui confirm hui hai.
Gap
Required documentation, implementation ya evidence missing hai.
Partial
Requirement ka kuch hissa covered hai, lekin complete nahi.
Blocked
External dependency, access, approval ya unresolved issue ki wajah se review proceed nahi kar sakta.
Not Applicable
Documented reason ke saath requirement applicable nahi hai.
Important status distinction:
Confirmed ka matlab decision approved hai; implementation complete nahi.
Documented ka matlab requirement likhi hui hai; actual behavior verified nahi.
Verified ka matlab specific evidence check hua hai; iska scope evidence reference ke saath record hoga.
Implementation-ready ka matlab required documentation, approvals, dependencies aur implementation evidence release criteria ke according satisfactory hain.
19.12 Pending Items and Ownership Register
Har unresolved issue ke liye owner, next action, due date aur evidence reference maintain kiya jayega.
ID
Pending Item
Required Action
Responsible Owner
Target Date
Status
P-01
PRD requirement inventory
Actual FR IDs/count extract aur reconcile karna
[Project Owner]
[Date]
Pending
P-02
PRD traceability
Har FR ko TRD/module se map karna
[TRD Reviewer]
[Date]
Pending
P-03
Figma verification
Current file/pages/frames inspect karna
[Design Owner]
[Date]
Pending
P-04
Route matrix
Actual frontend router aur API mapping compare karna
[Frontend/Backend Owner]
[Date]
Pending
P-05
Architecture
Repository structure aur data flows verify karna
[Technical Owner]
[Date]
Pending
P-06
Database
Actual schemas, references and indexes inspect karna
[Backend Owner]
[Date]
Pending
P-07
API contracts
Endpoint catalogue and OpenAPI compare karna
[Backend Owner]
[Date]
Pending
P-08
Authentication/security
Auth, RBAC, cookies, CSRF and security controls verify karna
[Security/Backend Owner]
[Date]
Pending
P-09
Privacy
Consent, retention and deletion policy finalize karna
[Project Owner]
[Date]
Pending
P-10
Responsive/accessibility
Actual screens and WCAG checks perform karna
[Frontend/QA Owner]
[Date]
Pending
P-11
Testing
Planned automated/manual tests execute karna
[QA Owner]
[Date]
Pending
P-12
Deployment
Vercel configuration and production release checks verify karna
[DevOps/Technical Owner]
[Date]
Pending
P-13
Backup/recovery
Backup capability and restore drills verify karna
[Backend/DevOps Owner]
[Date]
Pending
P-14
Technical approvals
Final decisions and exceptions approve karna
[Authorized Decision Owner]
[Date]
Pending
Actual names aur dates approval ke waqt fill kiye jayenge. Owner ya deadline invent nahi ki jayegi.
19.13 Technical Decision Approval Register
Important technical decisions ke liye approval history maintain ki jayegi.
Decision ID
Decision
Reference
Decision Owner
Approval Date
Status
C-01
Free Books/Notes online reading public; download requires login
Section 18
[Project Owner]
[Date]
Confirmed
C-02
Privacy-first analytics and consent requirements
Section 18
[Project Owner]
[Date]
Confirmed
C-03
Guest and authenticated user issue reporting
Section 18
[Project Owner]
[Date]
Confirmed
C-04
Secure admin password recovery
Sections 9, 18
[Project Owner]
[Date]
Confirmed
C-05
Data lifecycle and retention policy
Sections 13, 18
[Project Owner]
[Date]
Confirmed
C-06
Upload types, limits and security policy
Sections 12, 13, 18
[Project Owner]
[Date]
Confirmed
C-07
Apex domain and www redirect strategy
Sections 17, 18
[Project Owner]
[Date]
Confirmed
C-08
Approved technology stack retention
Sections 5, 18
[Project Owner]
[Date]
Confirmed
Approval dates, formal signatures aur implementation evidence separately record honge. Decision confirmation ko production implementation approval nahi maana jayega.
19.14 Final Readiness Assessment
Final review ke baad project ko following categories mein classify kiya jayega:
A. Ready
Tabhi assign kiya jayega jab:
PRD requirement traceability complete ho.
All routes, modules, architecture, database and API contracts verified hon.
Authentication, authorization, security and privacy requirements satisfactory hon.
Responsive and accessibility requirements verified hon.
Required testing pass ho.
Deployment, rollback and recovery evidence satisfactory ho.
Critical blockers aur unresolved high-risk gaps na hon.
Required technical approvals available hon.
B. Conditionally Ready
Tab assign kiya ja sakta hai jab:
Core documentation aur verification satisfactory ho.
Kuch non-critical pending items remain karte hon.
Har pending item ka owner, action aur target date assigned ho.
Known risks formally accepted aur documented hon.
Release Owner explicitly conditional approval de.
C. Not Ready
Tab assign kiya jayega jab:
Critical requirements missing ya unverified hon.
Important security, privacy, authorization ya data-integrity gaps remain karte hon.
Required tests execute nahi hue hon ya fail hue hon.
Deployment/rollback/recovery readiness establish na hui ho.
Required approvals ya evidence unavailable hon.
High-risk blockers unresolved hon.
Current Assessment
Current status: NOT READY — Final evidence verification pending.
Reason:
Actual authoritative PRD requirement inventory is review workflow mein inspect nahi hua.
Current Figma file aur individual frames verify nahi kiye gaye.
Actual source repository, routes, database schemas aur API endpoints inspect nahi kiye gaye.
Security, responsive aur accessibility implementation audits execute nahi hue.
Automated/manual test reports available nahi hain.
Vercel deployment, production smoke tests, backup/restore aur rollback evidence inspect nahi hua.
Formal approval dates aur remaining owner assignments pending hain.
Iska matlab yeh nahi ki implementation necessarily incomplete hai. Iska matlab hai ki available evidence se implementation readiness establish nahi ki ja sakti.
19.15 Final Review Sign-Off
Final review complete hone par following information fill ki jayegi:
Field
Value
Project Name
MyPortfolio
Document
Technical Requirements Document (TRD)
TRD Version
[Version]
Review Date
[Date]
PRD Version Reviewed
[Version / File Reference]
Figma Reference
[Verified Figma Link]
Repository Reference
[Verified Repository Link]
Review Owner
[Name / Role]
Technical Reviewer
[Name / Role]
QA Reviewer
[Name / Role]
Project Owner
[Name / Role]
Final Readiness Status
[Ready / Conditionally Ready / Not Ready]
Outstanding Blockers
[List / None]
Approval Date
[Date]
Approval Record
Prepared By: [Name / Role]
Reviewed By: [Name / Role]
Approved By: [Authorized Project Owner / Decision Owner]
Approval Date: [Date]
Approval Notes: [Comments, exceptions or conditions]
19.16 Final Review Conclusion
MyPortfolio TRD ke Sections 2–18 mein architecture, technology stack, database, API design, authentication, module-wise technical requirements, frontend, integrations, security, performance, SEO, accessibility, error handling, testing, deployment, recovery aur technical change management cover kiye gaye hain.
Section 19 in requirements ke liye final review, traceability, evidence verification, ownership aur approval process define karta hai.
Is section mein four review rounds ke total eight decisions confirm kiye gaye hain:
PRD-first requirement traceability and Figma frame-level verification.
Complete route-to-module matrix and end-to-end architecture/data-flow audit.
Collection/schema-level database audit and endpoint-by-endpoint API contract audit.
Cross-section security/privacy/responsive audit and evidence-based release-readiness gate.
Final rule: Documentation, decision approval, implementation verification aur release readiness ko separate stages maana jayega. Jab tak relevant source, test, deployment aur approval evidence inspect nahi hota, kisi requirement ko Verified ya project ko Implementation Ready declare nahi kiya jayega.
Section 19 ka objective sirf TRD ko complete mark karna nahi, balki project ko evidence-based technical review aur controlled implementation/release ke liye ready karna hai.
20. TRD Completion Order
20.1 Purpose
Is section ka purpose MyPortfolio Technical Requirements Document (TRD) ko prepare, review, verify aur finalize karne ke liye ek practical, dependency-based completion workflow define karna hai.
TRD completion ka objective sirf saare sections likhna nahi hai. Iska objective hai ki:
Approved PRD ko authoritative requirements baseline banaya jaye.
Current Figma screens aur Motion Spec ko verify kiya jaye.
Actual GitHub repository aur existing implementation inspect ki jaye.
Architecture aur deployment constraints confirm kiye jayein.
Technology stack, dependencies, database aur API contracts properly document kiye jayein.
Authentication, permissions aur module-wise technical designs finalize kiye jayein.
Security, performance, accessibility aur testing requirements review ki jayein.
Deployment, backup, recovery aur rollback plans complete kiye jayein.
Pending decisions aur implementation gaps ko track aur resolve kiya jaye.
Final TRD ko formally review, approve, version aur hand over kiya jaye.
Important distinction: Is workflow mein select kiye gaye technical decisions confirmed hain, lekin PRD, Figma, Motion Spec, GitHub repository aur actual implementation ki verification tabhi complete maani jayegi jab corresponding evidence inspect aur record ho.
20.2 Completion Principles
TRD completion ke dauran following principles follow kiye jayenge:
PRD-first approach: Approved PRD requirements TRD ka primary functional baseline rahengi.
Dependency-based sequence: Earlier stages ke required outputs ke bina dependent stages ko final approve nahi kiya jayega.
Source-based verification: PRD, Figma, Motion Spec aur GitHub repository ko actual references ke against verify kiya jayega.
Evidence-based status: Kisi task ko Verified tabhi mark kiya jayega jab supporting evidence available aur reviewed ho.
Confirmed vs Proposed: Approved decisions, proposed technical approaches aur pending questions ko clearly separate rakha jayega.
Implementation alignment: Planned architecture aur actual implementation ke differences record kiye jayenge.
Stage-gate control: Har stage ke exit criteria defined honge. Missing evidence ko Blocked/Pending mark kiya jayega.
Change control: Approved technical changes ka impact assessment aur revision history maintain hogi.
Owner accountability: Har pending action aur approval ka responsible owner record hoga.
Formal handover: Final TRD aur supporting technical references organized package ke roop mein hand over honge.
20.3 Practical TRD Completion Sequence
TRD ko following order mein prepare aur finalize kiya jayega.
Stage 1 — Read and Freeze the Approved PRD Baseline
Activities:
Authoritative PRD file aur version identify karo.
Project Owner se approved baseline confirm karo.
PRD ke functional aur non-functional requirements extract karo.
Actual requirement IDs, titles aur acceptance criteria verify karo.
Requirement inventory aur total count reconcile karo.
Duplicate, conflicting ya incomplete requirements identify karo.
PRD-to-TRD traceability mapping prepare karo.
Unresolved requirements ko pending register mein record karo.
Required output:
Approved PRD reference.
PRD version and baseline date.
Verified requirement inventory.
PRD-to-TRD traceability matrix.
Open requirements and clarification register.
Exit criteria:
Authoritative PRD identified ho.
Requirement inventory source document se verified ho.
Baseline approval record available ho.
Unresolved requirements explicitly documented hon.
Current status: PRD baseline ka approval/version aur actual requirement inventory independently verify karna pending hai.
Stage 2 — Verify Current Figma Screens and Motion Spec
Activities:
Current authoritative Figma file identify karo.
Figma pages, frames aur relevant screen variants inspect karo.
Desktop aur mobile screen coverage verify karo.
Screens ko website routes aur TRD modules se map karo.
Motion Spec aur animation behavior documentation inspect karo.
Animation triggers, timing, duration, easing, reduced-motion behavior aur interaction states cross-check karo.
Missing, outdated ya inaccessible references record karo.
Design aur technical requirements ke conflicts identify karo.
Required output:
Verified Figma file reference.
Page/frame inventory.
Route-to-frame mapping.
Motion Spec reference.
Design and motion gap register.
Exit criteria:
Relevant Figma references accessible aur identified hon.
Required screens ka route/module mapping complete ho.
Motion requirements documented ya explicitly pending hon.
Unverified references ko Verified mark na kiya gaya ho.
Current status: Current Figma frames aur Motion Spec ki actual inspection pending hai.
Stage 3 — Inspect the Actual GitHub Repository
Activities:
Authoritative repository URL aur branch identify karo.
Current branch, commit aur repository status record karo.
Actual monorepo structure inspect karo.
Frontend aur backend entry points identify karo.
Existing routes, features, services aur middleware inspect karo.
Package manifests aur dependency versions review karo.
Environment configuration aur deployment-related files inspect karo.
Existing tests aur CI/CD workflows review karo.
Planned architecture se differences identify karo.
Required output:
Repository reference and inspected commit.
Branch and inspection date.
Verified folder structure.
Existing dependency inventory.
Implementation-gap register.
Exit criteria:
Actual repository and relevant branch identified hon.
Major application structures inspect kiye gaye hon.
Planned aur existing implementation differences record hon.
Current status: Repository inspection ka evidence is section mein available nahi hai; actual inspection pending hai.
Stage 4 — Confirm Architecture and Deployment Constraints
Activities:
Approved system architecture review karo.
Frontend/backend responsibilities confirm karo.
Monorepo structure aur application boundaries review karo.
Feature-based folder structure compare karo.
Frontend-to-backend communication flow verify karo.
Database aur external integration boundaries inspect karo.
Vercel deployment and serverless constraints evaluate karo.
Domain, DNS, HTTPS aur routing requirements review karo.
Environment separation aur production release constraints confirm karo.
Required output:
Final architecture reference.
Application and data-flow diagrams.
Deployment architecture.
Environment matrix.
Architecture and deployment gap register.
Exit criteria:
Architecture decisions internally consistent hon.
Actual deployment constraints documented hon.
Unverified infrastructure assumptions pending mark hon.
Current status: Architecture decisions documented hain; actual repository aur deployment configuration ke against verification pending hai.
Stage 5 — Document Technology Stack and Dependencies
Activities:
Approved frontend and backend technologies list karo.
Runtime and framework versions identify karo.
Database and ORM/ODM dependencies record karo.
Authentication and security packages document karo.
UI, form, editor aur animation libraries record karo.
Cloud and external service dependencies identify karo.
Testing, linting and formatting tools document karo.
Package compatibility, installation aur version constraints verify karo.
Unselected tools aur optional dependencies separately record karo.
Required output:
Technology stack table.
Dependency inventory.
Runtime/version compatibility notes.
Environment variable reference.
Pending dependency decisions.
Exit criteria:
Selected stack aur dependency purpose documented ho.
Version compatibility verified ho ya pending mark ho.
Unselected libraries ko approved dependency ke roop mein present na kiya gaya ho.
Current status: Section 5 mein stack decisions documented hain; actual package installation aur compatibility verification pending hai.
Stage 6 — Design Database and API Contracts
Activities:
Database:
Planned collections aur unke purposes verify karo.
Schema fields, types aur constraints document karo.
Required/optional fields define karo.
References and relationships review karo.
Indexes and unique constraints define karo.
Soft-delete and data lifecycle behavior confirm karo.
Backup and recovery requirements cross-check karo.
API:
Endpoint catalogue prepare karo.
HTTP methods and paths define karo.
Authentication and authorization requirements map karo.
Request and response schemas document karo.
Validation and error behavior define karo.
Status codes, pagination and filtering document karo.
Rate limits and API security controls review karo.
OpenAPI/Swagger contracts maintain karo.
Required output:
Database schema documentation.
Collection relationship reference.
Index and validation plan.
API endpoint catalogue.
Request/response contracts.
API error and status-code reference.
Exit criteria:
Planned database and API designs documented hon.
PRD requirements se mapping complete ho.
Proposed schemas/endpoints ko implemented declare na kiya gaya ho jab tak actual evidence available na ho.
Current status: Database aur API designs documented/proposed hain; actual schema aur endpoint verification pending hai.
Stage 7 — Document Authentication and Permissions
Activities:
Guest, User aur Admin roles define karo.
Google User Login flow document karo.
Separate Admin Login flow document karo.
Route guards and backend authorization rules define karo.
Access and refresh token lifecycle document karo.
Session rotation, expiry and revocation behavior define karo.
Admin password recovery process document karo.
Cookie, CSRF and CORS requirements review karo.
Sensitive authentication events ke audit logging rules define karo.
Required output:
Authentication flow diagrams.
Role and permission matrix.
Session lifecycle documentation.
Route/API authorization mapping.
Security-related pending decisions.
Exit criteria:
Every protected route and API ka required role defined ho.
User aur Admin authentication boundaries clear hon.
Session and recovery policies internally consistent hon.
Current status: Authentication and authorization decisions documented hain; actual enforcement implementation verification pending hai.
Stage 8 — Prepare Module-wise Technical Designs
Activities:
Home and Enquiry module design review karo.
Work and Project Details modules document karo.
Journal and Article Details modules document karo.
Books and Notes access behavior define karo.
User Account and Authentication modules document karo.
Admin Panel modules and permissions document karo.
Contact, Issue Reports and Media Library flows cover karo.
Each module ke frontend components, APIs, database dependencies aur validation rules map karo.
Loading, empty, success, error and unauthorized states define karo.
Required output:
Module-wise technical design.
Module-to-route mapping.
Module-to-API mapping.
Module-to-database mapping.
Module-specific acceptance criteria.
Exit criteria:
Every approved PRD module ka technical coverage available ho.
Cross-module dependencies documented hon.
Missing requirements aur design gaps pending register mein hon.
Current status: Sections 10.1–10.5 mein module-wise technical decisions documented hain; implementation alignment pending hai.
Stage 9 — Document Security, Performance and Testing
Activities:
Security controls and privacy requirements cross-check karo.
Input validation, XSS, CSRF, CORS and upload security document karo.
Secrets and logging redaction rules verify karo.
Data retention, consent and deletion requirements review karo.
Performance budgets and Core Web Vitals targets document karo.
SEO, GEO, AEO and accessibility requirements review karo.
Unit, integration, API and E2E test plans prepare karo.
Security, load, browser and responsive test coverage define karo.
CI/CD quality gates and release acceptance criteria review karo.
Required output:
Security and privacy checklist.
Performance requirements.
SEO/GEO/AEO checklist.
Accessibility requirements.
Testing matrix and acceptance criteria.
Open compliance and testing gaps.
Exit criteria:
Required quality and security controls documented hon.
Test coverage requirements and release gates defined hon.
Actual compliance/test results ko planned targets se clearly separate rakha gaya ho.
Current status: Requirements and testing strategy documented hain; actual security audit, performance measurements aur test execution evidence pending hai.
Stage 10 — Complete Deployment and Recovery Plan
Activities:
Local, Preview, Staging and Production environments document karo.
Environment variables and secrets separation define karo.
Vercel build and routing configuration review karo.
GitHub branching and CI/CD flow define karo.
Production deployment approval process document karo.
Domain, DNS, HTTPS and canonical redirect requirements review karo.
Post-deployment smoke testing define karo.
Rollback process document karo.
Database and media backup approach review karo.
Restore procedure and recovery drills plan karo.
RTO/RPO targets assessment ke baad define karo.
Required output:
Environment matrix.
Deployment workflow.
Production release checklist.
Rollback procedure.
Backup and recovery plan.
Monitoring and alerting requirements.
Exit criteria:
Deployment architecture documented ho.
Release and rollback responsibilities assigned hon.
Recovery requirements and unresolved provider/tier limitations visible hon.
Current status: Deployment and recovery plans documented hain; actual Vercel configuration, backups aur recovery drills verify karna pending hai.
Stage 11 — Resolve Pending Decisions
Activities:
All pending technical decisions consolidate karo.
Har decision ka impact assess karo.
Available options and trade-offs document karo.
Responsible decision owner assign karo.
Required approval and target date record karo.
PRD, TRD, Figma, Motion Spec, APIs aur implementation par approved changes ka impact evaluate karo.
Affected documentation update karo.
Superseded decisions aur revisions archive karo.
Required output:
Centralized decision register.
Change request register.
Approved deviation records.
Updated documentation references.
Remaining blockers list.
Exit criteria:
Critical decisions resolved hon ya formally Blocked/Pending hon.
Every pending item ka owner and next action available ho.
Unapproved changes ko approved baseline mein include na kiya gaya ho.
Current status: Section 18 mein technical decisions C-01 to C-08 confirmed hain. Remaining details and verification tasks ko decision register mein separately track kiya jayega.
Stage 12 — Review, Approve and Version the Final TRD
Activities:
All TRD sections ka consistency review karo.
PRD traceability and route/module mapping cross-check karo.
Figma and Motion references verify karo.
Architecture, database and API contracts review karo.
Security, privacy, testing and deployment sections cross-check karo.
Pending items and implementation gaps review karo.
Technical reviewers se feedback lo.
Project Owner/authorized decision owner se approval lo.
Version number, revision date and change summary update karo.
Final approved TRD freeze karo.
Required output:
Final reviewed TRD.
Approval record.
Version history.
Outstanding risks and pending actions.
Final completion checklist.
Exit criteria:
Required reviews complete hon.
Approval owner and approval status recorded ho.
Open issues clearly visible hon.
Approved version identifiable and archived ho.
Current status: Section 19 and Section 20 review decisions confirmed hain; formal final TRD approval and version freeze pending hain.
20.4 Stage Gate and Dependency Control
Har stage ke liye entry criteria, required output aur exit criteria maintain kiye jayenge.
Stage
Required Input
Exit Evidence
1. PRD Baseline
Authoritative PRD
Approved PRD and FR inventory
2. Figma/Motion
Current design references
Verified frame and motion inventory
3. Repository
GitHub access
Repository/commit inspection record
4. Architecture
PRD, design and repository findings
Architecture/deployment review
5. Stack
Approved architecture
Dependency and compatibility record
6. Database/API
Requirements and architecture
Schema and API contracts
7. Authentication
Roles and security requirements
Auth flow and permission matrix
8. Module Designs
Approved requirements and contracts
Module technical designs
9. Quality
Architecture and module designs
Security/performance/testing plan
10. Deployment
Runtime and infrastructure constraints
Deployment/recovery plan
11. Decisions
Review findings
Decision/change register
12. Final Approval
Complete TRD and evidence
Approved, versioned TRD
Blocker Handling
Agar kisi stage ka required source, approval ya evidence unavailable ho:
Stage ko Blocked ya Pending mark karo.
Missing information clearly identify karo.
Responsible owner assign karo.
Next action and target date record karo.
Dependent decisions ko provisional rakho.
Unverified information ko Confirmed ya Verified mark na karo.
Dependency resolve hone ke baad stage dobara review karo.
Earlier stage ke unresolved blocker ko silently bypass karke dependent technical decision final approve nahi kiya jayega.
20.5 Completion Status and Evidence Register
Har stage aur important deliverable ke liye following fields maintain honge:
Field
Description
Item ID
Unique task/stage reference
Completion Stage
Relevant stage number
Deliverable
Required document or technical output
Status
Current completion status
Source Reference
PRD, Figma, repository or other source
Evidence
Link, file, commit, test report or approval record
Responsible Owner
Assigned person/role
Pending Action
Remaining work
Target Date
Planned completion date
Reviewer
Person responsible for verification
Review Date
Actual review date
Approval
Approval status and reference
Status Definitions
Status
Meaning
Not Started
Work abhi begin nahi hua.
In Progress
Work currently ongoing hai.
Documented
Requirement ya design TRD mein written hai.
Confirmed
Relevant decision explicitly approved hai.
Verified
Supporting source/implementation/evidence inspect karke requirement confirm hui hai.
Blocked
Missing dependency, access, evidence or approval ke karan progress ruk gayi hai.
Pending
Action, review or decision outstanding hai.
Approved
Authorized owner ne relevant deliverable formally approve kiya hai.
Status rules:
Documented ka matlab implemented nahi hota.
Confirmed ka matlab actual source verification nahi hota.
Verified ke saath evidence reference mandatory hoga.
Approved status ke liye authorized approval record required hoga.
Kisi task ko Completed mark karne se pehle uske defined exit criteria satisfy hone chahiye.
20.6 Documented vs Implemented Comparison
Planned TRD aur actual project implementation ke differences separately track kiye jayenge.
Area
Planned TRD Reference
Actual Evidence
Comparison Status
Next Action
Architecture
Section 6
[Repository/diagram]
Not Verified
Inspect
Technology Stack
Section 5
[Package manifests]
Not Verified
Compare versions
Database
Section 7
[Models/indexes]
Not Verified
Inspect schemas
API
Section 8
[Routes/OpenAPI]
Not Verified
Compare contracts
Authentication
Section 9
[Auth implementation]
Not Verified
Test flows
Modules
Section 10
[Feature files]
Not Verified
Map features
Frontend
Section 11
[Screens/router]
Not Verified
Inspect
Integrations
Section 12
[Provider configuration]
Not Verified
Verify
Security
Section 13
[Code/config/test evidence]
Not Verified
Audit
Performance
Section 14
[Performance reports]
Not Verified
Measure
Error Handling
Section 15
[Logging/error code]
Not Verified
Inspect
Testing
Section 16
[CI/test reports]
Not Verified
Execute/review
Deployment
Section 17
[Vercel/DNS records]
Not Verified
Inspect
Change Management
Section 18
[Decision/change history]
Not Verified
Reconcile
Comparison results ko following labels diye jayenge:
Implemented
Partially Implemented
Not Implemented
Different from Plan
Not Verified
Agar actual implementation approved TRD se different hai, toh deviation ka reason, impact, approval aur updated documentation record ki jayegi.
20.7 Ownership and Responsibility
Har stage ke liye accountable owner aur supporting reviewer define kiya jayega.
Work Area
Responsible Role
Responsibility
PRD Baseline
Project Owner / Requirements Owner
PRD approval and requirement baseline
Figma Verification
Design Owner
Screen and frame verification
Motion Spec
Motion/Design Owner
Animation and interaction verification
Repository Inspection
Technical Lead / Developer
Actual codebase inspection
Architecture
Technical Lead
Architecture and deployment review
Technology Stack
Technical Lead
Dependencies and compatibility
Database
Backend Owner
Schema and index design
API Contracts
Backend Owner
Endpoint and contract review
Authentication
Backend/Security Owner
Auth and permissions review
Module Designs
Frontend and Backend Owners
Module-wise technical design
Security and Privacy
Security Owner / Project Owner
Security and privacy requirements
Testing
QA Owner
Test planning and evidence
Deployment and Recovery
DevOps/Technical Owner
Release, backup and recovery
Final Approval
Authorized Decision Owner
Final TRD approval
Actual individual names, assignment and target dates project ownership confirm hone ke baad fill kiye jayenge.
20.8 Pending Decisions and Change Control
All pending technical decisions ek centralized register mein maintain kiye jayenge.
Decision Register Fields
Decision ID
Decision title and description
Related TRD section
Reason for decision
Available options
Technical and business impact
Security/privacy impact
Responsible decision owner
Required reviewer
Target decision date
Current status
Final decision
Approval reference
Change Control Process
Change request create karo.
Change ka reason aur scope document karo.
Affected PRD requirements identify karo.
TRD sections and technical architecture ka impact assess karo.
Figma and Motion Spec impact review karo.
Database and API compatibility impact check karo.
Implementation and deployment impact assess karo.
Relevant owner/reviewer approval obtain karo.
Affected documents and technical references update karo.
Version history and change log maintain karo.
Approved changes ko current baseline mein include kiya jayega. Unapproved suggestions ko Proposed/Pending status mein rakha jayega.
20.9 Final Approval and Version Control
Final TRD ko controlled versioning process ke through freeze kiya jayega.
Required Version Information
Field
Value
Document Name
MyPortfolio Technical Requirements Document
Version
[Version Number]
Revision Date
[Date]
Prepared By
[Name/Role]
Reviewed By
[Name/Role]
Approved By
[Authorized Owner]
Approval Date
[Date]
Version Status
[Draft / Under Review / Approved / Superseded]
Change Summary
[Summary]
Version History
Version
Date
Author
Change Summary
Approval Status
0.1
[Date]
[Name]
Initial working draft
Draft
[Version]
[Date]
[Name]
[Revision details]
[Status]
Version numbers and dates actual revision ke waqt assign honge. Example entries ko actual historical records nahi maana jayega.
Version Control Rules
Approved TRD ko baseline version ke roop mein freeze karo.
Significant approved changes par new revision publish karo.
Har revision ka change summary maintain karo.
Superseded versions archive karo.
Current approved version clearly identify karo.
Unapproved edits ko approved baseline ke roop mein circulate na karo.
20.10 Final TRD Completion Criteria
TRD ko final completion ke liye following criteria satisfy karne honge:
Approved PRD baseline identified and frozen.
Actual PRD requirement inventory verified.
PRD-to-TRD traceability complete.
Current Figma screens verified.
Motion Spec reviewed.
Actual GitHub repository inspected.
Architecture and deployment constraints reviewed.
Stack and dependencies documented.
Database schema and API contracts reviewed.
Authentication and permission matrix complete.
Module-wise technical designs complete.
Security, privacy and data protection reviewed.
Performance, SEO and accessibility requirements reviewed.
Testing strategy and acceptance criteria complete.
Deployment and recovery plan reviewed.
Pending decisions and change register updated.
Implementation gaps recorded.
Required technical reviews completed.
Authorized approval obtained.
Final version number and revision history recorded.
Handover package prepared.
Agar koi mandatory item unavailable hai, toh uska status Pending/Blocked hoga aur final readiness assessment mein explicitly disclose kiya jayega.
20.11 Final TRD Handover Package
Final approval ke baad implementation/development team ko following organized package hand over kiya jayega:
Approved and versioned TRD.
Frozen PRD baseline reference.
Verified Figma file, page and frame references.
Verified Motion Spec reference.
Repository URL, branch and inspected commit reference.
Architecture diagrams and data-flow documentation.
Technology stack and dependency inventory.
Database schema and relationship documentation.
API endpoint catalogue and contracts.
Authentication and permission matrix.
Module-wise technical designs.
Security, privacy and performance requirements.
Testing strategy and acceptance criteria.
Deployment, backup and recovery plan.
Pending-decision register.
Implementation-gap and deviation register.
Approval and change history.
Next implementation actions with responsible owners.
Handover package mein sirf verified references ko Verified label diya jayega. Missing documents ya unavailable evidence ko Pending mark kiya jayega.
20.12 Current Completion Position
Section 20 ke four review rounds aur eight decisions confirm kiye gaye hain:
Dependency-based sequential workflow.
Evidence-based completion register.
Stage gates with explicit blockers.
Controlled approval and version history.
Source-by-source baseline verification.
Documented-vs-implemented comparison.
Centralized decision and change register.
Formal TRD completion and handover package.
Yeh workflow decisions approved hain. Lekin actual PRD, Figma, Motion Spec, GitHub repository, deployment configuration aur implementation ka verification is section ke preparation ke dauran perform nahi hua hai.
Current position: Completion process defined; source verification, implementation comparison, formal approval and handover pending.
20.13 Conclusion
MyPortfolio TRD ko dependency-based stages mein prepare aur finalize kiya jayega. Har stage ke defined inputs, outputs, exit criteria, evidence aur responsible owner honge.
Missing information ko assumptions ke through silently complete nahi kiya jayega. Usse Pending/Blocked mark karke responsible owner aur next action assign kiya jayega.
Final TRD tabhi approved baseline banega jab requirements traceability, technical documentation, source verification, implementation-gap assessment, required approvals aur version control complete hon.
Is process ka final objective ek accurate, traceable, maintainable aur implementation-focused technical specification hand over karna hai.
17. Critical Technical Implementation Risks & Mitigations
This section outlines engineering-level failure modes, architectural friction points, and concrete technical mitigations identified during pre-implementation review.
Technical Area
Failure Mode & Risk Analysis
Architectural & Technical Solution
Vercel Serverless & Express Compatibility
Standard app.listen() is unsupported on Vercel Serverless. Direct MongoDB Atlas connections on every invocation exhaust connection limits and increase cold-start latency.
Wrap Express app with serverless-http export. Implement global cached connection caching for Mongoose with optimized poolSize and bufferCommands disabled.
Dual Authentication Separation
Handling Google OAuth ID tokens alongside Admin username/bcrypt password tokens risks session confusion, payload token collisions, and improper route elevation.
Enforce separate JWT secret signing or role-based claims (role: admin vs role: user). Isolate Admin token cookie/header namespace from visitor session cookies. Implement distinct verifyUser and verifyAdmin middleware.
Recursive Comments & Moderation Workflow
Unbounded tree recursion in comment threads leads to heavy MongoDB aggregation overhead. Multi-state appeal processing adds excessive backend complexity for MVP scope.
Constrain data model to parentId reference with max 1 level of nesting (parent-child). Moderation appeals simplified to status enum (pending, reviewed) with direct Admin toggle rather than multi-stage queue.
Resource Access Gating (Paid vs Free)
Attempting to enforce paid access gating without an active payment processor/checkout creates dead-end API states and poor UX.
Free resources served directly from Cloudinary/CDN with rate limiting. Paid resources expose only metadata and Table of Contents with disabled download links and an Inquire trigger.
Double Opt-in Newsletter Execution
Multi-step token verification via Resend risks orphaned records, token expiry race conditions, and lack of background worker queues.
Design lightweight NewsletterSubscriber schema with verificationToken, tokenExpiry, and status (pending/verified). Auto-expire unverified subscriptions via MongoDB TTL index.
TipTap Editor & XSS Prevention
Raw HTML produced by TipTap rich text editor in Admin Panel can contain malicious script vectors and broken formatting.
Integrate DOMPurify with strict HTML tag allowlists on both frontend display components and backend ingestion controllers before saving to MongoDB.
