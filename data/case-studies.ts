type Media = { src: string; width: number; height: number; alt: string; caption: string };

export type CaseStudy = {
  problem: string;
  /** What I did myself. Checked against the commit history of each repository. */
  role: string[];
  /** What exists today. No usage or impact figures: none were measured. */
  result: string[];
  demo?: { src: string; poster: string; captions: string; duration: string; width: number; height: number; label: string; caption: string };
  shots?: Media[];
  facts: { value: string; label: string }[];
  flow: { title: string; text: string }[];
  decisions: { title: string; text: string }[];
  next: string[];
  links: { label: string; url: string }[];
  figure?: Media;
};

/** Every figure and rule below comes from the project's source code. */
export const caseStudies: Record<string, CaseStudy> = {
  supplychainx: {
    problem:
      "Purchasing, production, and delivery all depend on the same stock. SupplyChainX brings them into one REST API, so an order is only accepted when the materials or products behind it are really there.",
    role: [
      "Modeled the domain and its rules: suppliers, materials, bills of materials, production, customers, and deliveries.",
      "Wrote the whole API in Java 17 and Spring Boot 3, with DTOs, mappers, validation, and centralized error handling.",
      "Set up JWT authentication, the Docker image, and the GitHub Actions pipeline.",
    ],
    result: [
      "One API covers procurement, production, and distribution, with 59 REST endpoints.",
      "An order that the stock cannot cover is refused, and stock levels follow the status of each order.",
      "Every change goes through the same automated path, from tests to a Docker image.",
    ],
    demo: {
      src: "/demos/supplychainx-walkthrough.mp4", poster: "/demos/supplychainx-walkthrough.webp", captions: "/demos/supplychainx-walkthrough.vtt", duration: "PT1M32S", width: 1920, height: 1200,
      label: "Narrated walkthrough of the SupplyChainX API",
      caption: "1 minute 30, with sound: from the supplier to the delivery. The API has no interface of its own, so I send live requests from a small console made for this video.",
    },
    facts: [
      { value: "3", label: "Business modules" },
      { value: "59", label: "REST endpoints" },
      { value: "11", label: "User roles modeled" },
    ],
    flow: [
      { title: "Supply order", text: "Raw materials are ordered from suppliers and tracked until they are received." },
      { title: "Production order", text: "The bill of materials is compared with the stock before the order is accepted." },
      { title: "Customer order", text: "Finished products are taken out of stock as soon as the order is placed." },
      { title: "Delivery", text: "A delivery can be planned once the customer order is in preparation or on its way." },
    ],
    decisions: [
      { title: "Stock follows the order status", text: "Starting production checks the materials again and deducts them. Finishing it adds the products to stock. Nobody has to adjust the quantities by hand." },
      { title: "Rules live in the service layer", text: "A finished production order cannot be edited, and only a pending one can be deleted. Controllers stay thin, and the same rules apply to every endpoint." },
      { title: "Stateless authentication", text: "Spring Security validates a JWT on each request and passwords are hashed with BCrypt. User management is reserved for administrators." },
      { title: "A pipeline from commit to image", text: "GitHub Actions runs the tests with a JaCoCo report. If they pass, it builds the Docker image and pushes it to Docker Hub." },
    ],
    next: [
      "Run each stock movement in a single transaction, so a failure cannot leave quantities half updated.",
      "Apply the modeled roles to every module, beyond user management.",
      "Extend the tests to the production and delivery rules.",
    ],
    links: [{ label: "View code", url: "https://github.com/harit-ennair/SupplyChainX" }],
  },
  "aptiv-quiz": {
    problem:
      "During my internship at Aptiv in Tangier, I built an internal platform to help automate technical assessments, from preparing the questions to producing the result.",
    role: [
      "Designed the database: processes, categories, questions, answers, tests, and trainers.",
      "Built the test-taking flow and its scoring, from registration to the result page.",
      "Built the admin dashboard with Laravel, Blade, and AJAX, including the three levels of access.",
    ],
    result: [
      "Creating a test, taking it, and reading the result now happen in one application instead of a manual process.",
      "Employees get their score as soon as they submit, and admins find it in the dashboard.",
    ],
    demo: {
      src: "/demos/aptiv-walkthrough.mp4", poster: "/demos/aptiv-walkthrough.webp", captions: "/demos/aptiv-walkthrough.vtt", duration: "PT2M2S", width: 1920, height: 1200,
      label: "Narrated walkthrough of the Aptiv quiz application",
      caption: "2 minutes, with sound: taking a test, then every section of the admin dashboard. The narration is in English and the interface is in French.",
    },
    shots: [
      { src: "/projects/aptiv-question.webp", width: 1440, height: 900, alt: "A test in progress: the first of three questions, with one answer selected and a progress bar.", caption: "Taking a test, one question at a time." },
      { src: "/projects/aptiv-dashboard.webp", width: 1440, height: 900, alt: "Admin dashboard with totals for users, processes, categories, tests, and trainers, and two charts.", caption: "Admin dashboard, filtered by period." },
    ],
    facts: [
      { value: "3", label: "User roles" },
      { value: "9", label: "Admin dashboard sections" },
      { value: "3 months", label: "Internship, May to July 2025" },
    ],
    flow: [
      { title: "Prepare", text: "Admins organize questions by process and category, with images when a question needs one." },
      { title: "Register", text: "An employee enters their ID number, then chooses a category and a trainer." },
      { title: "Answer", text: "The test loads every question in that category, with one or several correct answers." },
      { title: "Review", text: "The score is calculated on submission and appears in the admin dashboard." },
    ],
    decisions: [
      { title: "Exact scoring for multiple answers", text: "A question only counts when the selected answers match the full set of correct ones. Ticking every box does not earn a point." },
      { title: "Clear rules for retakes", text: "Before a retake, the employee sees the date and score of the previous attempt and is told that the new result will replace it." },
      { title: "Separate levels of access", text: "Employees take tests, admins manage the content, and only super admins can create users or change their roles." },
      { title: "A dashboard that updates in place", text: "Test results, trainer performance, and recent activity load over AJAX, so changing the period does not reload the page." },
    ],
    next: [
      "Keep the history of attempts, so progress can be followed over time.",
      "Add automated tests around the scoring rules.",
    ],
    links: [{ label: "View code", url: "https://github.com/harit-ennair/Aptiv_Quiz_Application" }],
  },
  "inspire-environment": {
    problem:
      "A program with students, staff, and activities needs to know who is on site and who took part in what. Inspire Environment manages both, with a Spring Boot API and an Angular application.",
    role: [
      "Designed the data model and the API: users, roles, departments, activities, presences, and attendances.",
      "Built the Spring Boot backend with JWT security and role-based access.",
      "Built the Angular application, with separate areas for admins, staff, and students.",
    ],
    result: [
      "Admins, staff, and students work in one application, each with their own pages.",
      "Staff can see who is on site, review the attendance of an activity, and correct a status in one click.",
    ],
    demo: {
      src: "/demos/inspire-walkthrough.mp4", poster: "/demos/inspire-walkthrough.webp", captions: "/demos/inspire-walkthrough.vtt", duration: "PT1M54S", width: 1920, height: 1200,
      label: "Narrated walkthrough of the Inspire Environment application",
      caption: "2 minutes, with sound: the application as an admin, a staff member, and a student.",
    },
    shots: [
      { src: "/projects/inspire-presence.webp", width: 1440, height: 900, alt: "Presence list: each student with a status, check-in time, and check-out time.", caption: "Presence: who is on site today." },
      { src: "/projects/inspire-attendance.webp", width: 1440, height: 900, alt: "Attendance of one activity: each student with a check-in time, a status, and buttons to change it.", caption: "Attendance for one activity." },
    ],
    facts: [
      { value: "50", label: "REST endpoints" },
      { value: "3", label: "User roles" },
      { value: "2", label: "Applications: API and web" },
    ],
    flow: [
      { title: "Set up", text: "Admins create the departments, roles, and staff accounts." },
      { title: "Plan", text: "Staff create workshops, visits, and sessions, then assign students to them." },
      { title: "Check in", text: "Students check in on site and in each activity." },
      { title: "Follow up", text: "Staff review attendance and correct it when needed." },
    ],
    decisions: [
      { title: "Presence and attendance are separate", text: "Presence records when a student enters and leaves the site. Attendance belongs to one activity. Keeping them apart lets each one answer its own question." },
      { title: "Duplicates are refused", text: "A student cannot check in twice on site or in the same activity. The API answers with a clear conflict error." },
      { title: "Access is checked on both sides", text: "Angular guards keep each role in its own area, and Spring Security applies the rules again on every request." },
      { title: "One format for every error", text: "A global exception handler gives the front end the same structure for validation, access, and missing data errors." },
    ],
    next: [
      "Extend the tests to the check-in and attendance rules.",
      "Move the environment settings, such as the allowed front-end address, out of the code.",
    ],
    links: [
      { label: "API code", url: "https://github.com/harit-ennair/Inspire-Environment" },
      { label: "Angular code", url: "https://github.com/harit-ennair/Inspire_Environment_Front" },
    ],
    figure: {
      src: "/projects/inspire-classes.webp", width: 1254, height: 840,
      alt: "Class diagram: Staff and Student inherit from User, which belongs to a Role and a Department. Students have presences, and attendances link them to activities managed by staff.",
      caption: "Class diagram from the design phase.",
    },
  },
};
