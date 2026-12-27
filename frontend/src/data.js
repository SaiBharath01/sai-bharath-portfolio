export const profile = {
  name: "Sai Bharath Gollavilli",
  role: "Associate Software Engineer",
  location: "Andhra Pradesh, India",
  email: "Sai10122000@gmail.com",
  phone: "+91 7993395238",
  github: "https://github.com/YOUR-GITHUB-USERNAME",
  linkedin: "https://www.linkedin.com/in/YOUR-LINKEDIN-USERNAME/",
  intro: "MCA graduate and software developer interested in building reliable, user-friendly web applications. I work with Java, Spring Boot, SQL and web technologies, and I am continuously expanding my skills across Python and modern development tools."
};

export const skills = [
  { group: "Programming languages", items: ["Java", "Python", "SQL", "PL/SQL", "JavaScript"] },
  { group: "Backend & frameworks", items: ["Spring", "Spring Boot", "REST APIs", "JDBC"] },
  { group: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "Responsive UI"] },
  { group: "Database & tools", items: ["MySQL", "Git", "GitHub", "Maven"] }
];

export const projects = [
  {
    number: "01",
    title: "Employee Management Application",
    category: "Full-stack web application",
    description: "Developed an employee management system with CRUD operations to add, update, delete and view employee records. Built REST endpoints with Spring Boot, connected MySQL through JDBC, and included Spring Security authentication and authorization.",
    features: ["Employee CRUD operations", "Spring Boot REST API", "MySQL data storage", "Spring Security"],
    stack: ["Java", "Spring Boot", "REST API", "JDBC", "MySQL", "HTML", "CSS", "JavaScript"]
  },
  {
    number: "02",
    title: "Health Care Management Web Project",
    category: "Healthcare application",
    description: "Created a web-based healthcare management application focused on appointment scheduling and medical-record management, with separate role-based experiences for patients and doctors.",
    features: ["Online appointment booking", "Patient medical records", "Doctor schedule management", "Patient and doctor roles"],
    stack: ["Java", "MySQL", "HTML", "CSS", "JavaScript"]
  }
];

export const education = [
  { period: "2022 — 2024", degree: "Master of Computer Applications (MCA)", school: "B.V. Raju College, Bhimavaram", score: "CGPA 7.4" },
  { period: "2018 — 2021", degree: "Bachelor of Science", school: "Sri Raja Degree College, Rajahmundry", score: "CGPA 7.31" },
  { period: "2016 — 2018", degree: "Intermediate — MPC", school: "Tulasi Murari Junior College, Visakhapatnam", score: "94%" },
  { period: "2015 — 2016", degree: "SSC", school: "Geethanjali Public School, Ravulapalem", score: "CGPA 8.2" }
];

export const certifications = [
  "Two-month virtual internship — Online Social Network, Vcube Software Solutions",
  "Java online certification — SoloLearn",
  "AVISHKAR 1.0 workshop boot camp — SVECW AICTE IDEA LAB"
];
