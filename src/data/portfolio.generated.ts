const portfolio = {
  "skills": [
    {
      "title": "Core CS",
      "items": [
        "Object-Oriented Programming (OOP)"
      ],
      "order": 1
    },
    {
      "title": "Languages",
      "items": [
        "Java 17",
        "Python",
        "SQL",
        "JavaScript",
        "TypeScript"
      ],
      "order": 2
    },
    {
      "title": "Backend",
      "items": [
        "Spring Boot",
        "Spring MVC",
        "Spring Security",
        "Hibernate",
        "JPA",
        "REST APIs",
        "Node.js",
        "Express.js",
        "Maven"
      ],
      "order": 3
    },
    {
      "title": "Frontend",
      "items": [
        "React.js",
        "HTML5",
        "CSS3",
        "Tailwind CSS"
      ],
      "order": 4
    },
    {
      "title": "Databases",
      "items": [
        "MySQL",
        "PostgreSQL",
        "MongoDB"
      ],
      "order": 5
    },
    {
      "title": "Testing",
      "items": [
        "JUnit 5",
        "Mockito",
        "MockMvc",
        "JaCoCo"
      ],
      "order": 6
    },
    {
      "title": "Cloud & DevOps",
      "items": [
        "AWS EC2",
        "AWS S3",
        "AWS RDS",
        "Google Cloud Platform",
        "Docker",
        "Terraform",
        "GitHub Actions",
        "CI/CD",
        "Git",
        "GitHub"
      ],
      "order": 7
    },
    {
      "title": "API & Security",
      "items": [
        "Swagger / OpenAPI",
        "Postman",
        "JWT",
        "RBAC"
      ],
      "order": 8
    },
    {
      "title": "AI Tools",
      "items": [
        "Claude Code",
        "GitHub Copilot"
      ],
      "order": 9
    }
  ],
  "experience": [
    {
      "role": "Java Full Stack Developer Trainee",
      "company": "Codegnan IT Solutions",
      "location": "Hyderabad, India",
      "period": "Aug 2025 — May 2026",
      "details": [
        "Designed and built 8 Spring Boot REST endpoints with Hibernate, JPA, and MySQL using a controller-service-repository architecture.",
        "Developed 6 React screens consuming REST APIs with client-side state handling and input validation to block invalid entries.",
        "Collaborated on technical approaches, service-class validation, and peer code reviews across Agile sprints using Git and GitHub."
      ],
      "order": 1
    }
  ],
  "education": [
    {
      "degree": "Bachelor of Technology (B.Tech), Computer Science and Engineering",
      "institution": "JNTUH University College of Engineering",
      "location": "Rajanna Sircilla",
      "period": "Nov 2022 — Nov 2025",
      "order": 1
    },
    {
      "degree": "Diploma, Computer Science and Engineering",
      "institution": "Sri Indu Institute of Engineering and Technology",
      "location": "Hyderabad",
      "period": "Jun 2018 — Nov 2021",
      "order": 2
    }
  ],
  "credentials": [
    {
      "name": "Microsoft GitHub Foundations",
      "issuer": "Microsoft",
      "description": "Git version control, branching workflows, and GitHub Actions CI/CD.",
      "kind": "certification",
      "order": 1
    },
    {
      "name": "Oracle Generative AI Professional",
      "issuer": "Oracle",
      "description": "Large language models, prompt engineering, and generative AI architectures.",
      "kind": "certification",
      "order": 2
    },
    {
      "name": "Harvard CS50 Introduction to Databases with SQL",
      "issuer": "Harvard University",
      "description": "Relational schema design, SQL querying, and indexing.",
      "kind": "certification",
      "order": 3
    },
    {
      "name": "Postman Student Expert",
      "issuer": "Postman",
      "description": "REST API testing, automated test collections, and OpenAPI validation.",
      "kind": "certification",
      "order": 4
    },
    {
      "name": "TCS iON Career Edge: Young Professional",
      "issuer": "TCS iON",
      "description": "Business communication, analytical thinking, and IT readiness.",
      "kind": "certification",
      "order": 5
    },
    {
      "name": "Google Cloud Arcade 2026 — Legend Tier",
      "issuer": "Google Skills",
      "description": "GKE orchestration, IAM security, infrastructure as code, and applied AI.",
      "kind": "achievement",
      "order": 6
    }
  ]
} as const;

export default portfolio;
