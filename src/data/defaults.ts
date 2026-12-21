// Default site content. Admin edits are saved to DynamoDB and override these per section.
// Media paths are keys under the S3 portfolio/ folder (see src/lib/media.ts).
import type { SiteContent } from './types';

export const defaults: SiteContent = {
 "profile": {
  "name": "R Balaji",
  "headline": "Junior Research Fellow · Incoming PhD Scholar",
  "affiliation": "BITS Pilani, Hyderabad Campus",
  "tagline": "AI for climate and health — remote sensing of heat stress and AI-driven analysis of historical records.",
  "statement": "I am a Junior Research Fellow on the British Academy-funded BREATHE project at BITS Pilani, Hyderabad Campus, in collaboration with the University of Warwick and One Health Trust. My work brings together satellite and climate reanalysis data with AI-based analysis of multilingual archival records to understand how heat stress has built up in peri-urban Karnataka and who carries its burden. I begin my PhD coursework at BITS Pilani in January 2027.",
  "photo": "images/site/my-image.webp",
  "location": "Hyderabad, India",
  "email": "rrbalaji2020@gmail.com",
  "cvUrl": "https://1drv.ms/w/c/4dba723c3a32d248/IQDB-JC5iYzkS4YVaP5wPXYYAciotiOitKDzs2CZVf2ewDY?e=P7sF8g",
  "status": "Open to research collaborations",
  "interests": [
   "Remote Sensing",
   "Heat Stress & UTCI",
   "Climate–Health Analytics",
   "Historical Data Analysis",
   "NLP & RAG",
   "Geospatial AI"
  ],
  "stats": [
   {
    "value": "BREATHE",
    "label": "British Academy-funded project"
   },
   {
    "value": "46 yrs",
    "label": "ERA5 heat data (1980–2025)"
   },
   {
    "value": "18",
    "label": "Historical data themes"
   },
   {
    "value": "AIR 7217",
    "label": "GATE DA 2025"
   }
  ],
  "socials": [
   {
    "label": "LinkedIn",
    "url": "https://linkedin.com/in/rrbalaji"
   },
   {
    "label": "GitHub",
    "url": "https://github.com/Balaji5359"
   },
   {
    "label": "Credly",
    "url": "https://www.credly.com/users/rbalaji"
   },
   {
    "label": "YouTube",
    "url": "https://youtube.com/@rrbalaji"
   }
  ]
 },
 "research": {
  "title": "Research",
  "intro": "BREATHE — Building Resilience through Equitable Action on Temperature, Heat, and indoor Emissions — studies how historical and intersectional inequalities shape exposure to heat and indoor air pollution in peri-urban Bidar and Chikkaballapur, Karnataka. I work on two strands of the project.",
  "items": [
   {
    "id": "breathe",
    "title": "BREATHE Project",
    "subtitle": "British Academy · International Interdisciplinary Research Projects 2026",
    "org": "University of Warwick · BITS Pilani Hyderabad · One Health Trust",
    "date": "Sep 2026 – present",
    "featured": true,
    "description": "An interdisciplinary project combining remote sensing, historical and archival analysis, household surveys and participatory mapping to understand gendered and intersectional exposure to heat and indoor air pollution.",
    "tags": [
     "British Academy",
     "University of Warwick",
     "BITS Pilani",
     "One Health Trust"
    ],
    "links": [
     {
      "label": "My monthly research log",
      "url": "/jrf-experience"
     }
    ]
   },
   {
    "id": "remote-sensing",
    "title": "Remote Sensing of Heat Stress",
    "subtitle": "Strand 1",
    "category": "Remote Sensing",
    "description": "Long-term, fine-scale evidence of how heat stress has changed across Bidar and Chikkaballapur.",
    "points": [
     "MODIS Terra/Aqua land surface temperature at hobli level, March–June 2000–2026, in Google Earth Engine",
     "ERA5 / ERA5-HEAT reanalysis: hourly UTCI and air temperature, 1980–2025, split into daytime and night-time per grid square",
     "Trend and extreme-heat analysis, interactive map viewers, and documentation of every product used",
     "Land-use / land-cover change to support selection of field localities"
    ],
    "tags": [
     "MODIS LST",
     "ERA5",
     "UTCI",
     "Google Earth Engine",
     "QGIS",
     "Python"
    ]
   },
   {
    "id": "historical",
    "title": "Historical Data Analysis",
    "subtitle": "Strand 2",
    "category": "Historical Data",
    "description": "AI pipelines that turn multilingual archival records into structured, searchable evidence.",
    "points": [
     "OCR and NLP extraction pipeline for historical documents across 18 themes",
     "RAG-based question answering over district records such as the 1937 economic bulletin and the 1977 Bidar District Gazetteer",
     "Evaluation with automated metrics and human review",
     "Feeds the BREATHE Atlas of Lived Experiences and the project web platform"
    ],
    "tags": [
     "OCR",
     "NER",
     "LLMs",
     "RAG",
     "Evaluation",
     "Kannada · Telugu · English"
    ]
   }
  ]
 },
 "phd": {
  "title": "PhD Journey",
  "intro": "Admitted to the PhD programme at BITS Pilani, Hyderabad Campus. Coursework begins in January 2027 alongside my JRF work on BREATHE.",
  "items": [
   {
    "id": "jrf",
    "date": "Sep 2026",
    "title": "Junior Research Fellow, BREATHE",
    "description": "Working on remote sensing and historical data analysis at BITS Pilani, Hyderabad Campus.",
    "status": "current"
   },
   {
    "id": "admission",
    "date": "Nov 2026",
    "title": "PhD admission, BITS Pilani Hyderabad",
    "description": "Cleared the written test and interview.",
    "status": "done"
   },
   {
    "id": "coursework",
    "date": "Jan 2027",
    "title": "PhD coursework begins",
    "description": "Core coursework and shaping a focused research problem.",
    "status": "next"
   },
   {
    "id": "thesis",
    "date": "2027 →",
    "title": "Thesis direction (tentative)",
    "description": "Integrating remote sensing and AI-driven historical data analysis to understand heat-stress vulnerability in peri-urban India.",
    "status": "next"
   }
  ]
 },
 "publications": {
  "title": "Publications",
  "intro": "Papers from the BREATHE project are in preparation. This list will grow as they are submitted and published.",
  "items": []
 },
 "experience": {
  "title": "Experience",
  "items": [
   {
    "id": "bits-pilani-hyderabad-campus",
    "title": "Junior Research Fellow — BREATHE Project",
    "org": "BITS Pilani, Hyderabad Campus",
    "date": "Sep 2026 – present",
    "location": "Hyderabad, India",
    "subtitle": "British Academy (UK) Funded",
    "points": [
     "Remote sensing of heat stress: MODIS LST at hobli level (2000–2026) and ERA5 UTCI / air temperature, day vs night, 1980–2025, for Bidar and Chikkaballapur.",
     "Historical data analysis: OCR/NLP and RAG pipelines extracting 18 themes from multilingual archival records, evaluated with automated metrics and human review.",
     "Building the project web platform and atlas; working with an international team across BITS Pilani, the University of Warwick and One Health Trust."
    ],
    "tags": [
     "Google Earth Engine",
     "ERA5",
     "MODIS",
     "QGIS",
     "Python",
     "LLMs & RAG"
    ],
    "featured": true,
    "links": [
     {
      "label": "Monthly research log",
      "url": "/jrf-experience"
     }
    ]
   },
   {
    "id": "rizzle-technology",
    "title": "Software Engineer Intern",
    "org": "Rizzle Technology",
    "date": "Apr 2026 – Jun 2026",
    "location": "Bengaluru, India",
    "subtitle": "",
    "points": [
     "Investigated slow ERP search performance; redesigned data structure and added caching/indexing — reduced average search response time by 95–98%.",
     "Developing backend APIs with Java + Spring Boot and integrating MongoDB and DynamoDB for data persistence."
    ],
    "tags": [
     "React.js",
     "Next.js",
     "Java",
     "Spring Boot",
     "MongoDB",
     "DynamoDB"
    ],
    "featured": false,
    "links": []
   },
   {
    "id": "skillroute-ai",
    "title": "Founder & AI Developer",
    "org": "SkillRoute AI",
    "date": "May 2025 – Present",
    "location": "Remote",
    "subtitle": "",
    "points": [
     "Built multi-agent conversational AI and RAG architectures using Amazon Bedrock, Python, and serverless AWS services.",
     "Optimized model prompting and inference pipelines, reducing query costs by 97%+ and increasing response topic diversity by 80%+.",
     "Deployed and evaluated platform with 200+ students; received AWS Activate Startup Credits ($1000)."
    ],
    "tags": [
     "Amazon Bedrock",
     "Agentic AI",
     "RAG",
     "React.js",
     "Lambda",
     "DynamoDB",
     "S3",
     "Python"
    ],
    "featured": false,
    "links": []
   }
  ]
 },
 "projects": {
  "title": "Projects",
  "items": [
   {
    "id": "get-and-grow",
    "title": "Get and Grow",
    "subtitle": "Bridging Dreams of Students with Generous Donors",
    "category": "Startup",
    "description": "A student support platform connecting financially struggling students with donors. Covers tuition, living costs, exam fees, and more. Verified profiles, direct transfers, and real-time impact tracking. Ensures fast, transparent, and meaningful educational aid across India.",
    "points": [
     "Verify & Match: Students submit needs and documents, team verifies and matches with donors.",
     "Direct Support: Donors choose what to fund and send money directly to student accounts.",
     "Track Impact: Donors receive updates, receipts, and photos to see their impact."
    ],
    "image": "images/site/getngrow-logo.webp",
    "images": [
     {
      "src": "images/site/getngrow-image.webp",
      "caption": ""
     }
    ],
    "tags": [],
    "featured": true,
    "links": [
     {
      "label": "Live demo",
      "url": "http://get-and-grow-startup-webapp-bucket.s3-website.ap-south-1.amazonaws.com/"
     },
     {
      "label": "Code",
      "url": "https://github.com/Balaji5359"
     },
     {
      "label": "LinkedIn",
      "url": "https://www.linkedin.com/posts/rrbalaji_sih-smartindiahackathon-teamleadership-activity-7377231820070961152-Nyiu?utm_source=share&utm_medium=member_desktop&rcm=ACoAADRS9aMBZdOI4Ihdb8hQpRiXOdWq9n_Z4DE"
     }
    ]
   },
   {
    "id": "ai-skill-dev",
    "title": "AI Skill Dev",
    "subtitle": "AI, VR & Game-based Learning Platform",
    "category": "Startup",
    "description": "An AI, VR, and game-based learning platform for CS students. Tracks student progress for institutes and placement trainers. Enables personalized, interactive, and engaging learning experiences.",
    "points": [
     "Sell products to institutions and university students.",
     "Incorporate AI-based adaptive learning modules.",
     "Enable easy tracking and analytics for institutions.",
     "Offer placement readiness and skill assessments."
    ],
    "image": "images/site/ai-skill-dev-logo.webp",
    "images": [
     {
      "src": "images/site/ai-skill-dev-image.webp",
      "caption": ""
     }
    ],
    "tags": [],
    "featured": true,
    "links": [
     {
      "label": "Live demo",
      "url": "http://genaiapp.netlify.app/"
     },
     {
      "label": "Code",
      "url": "https://github.com/Balaji5359/AI-Skill-Dev"
     },
     {
      "label": "LinkedIn",
      "url": "https://www.linkedin.com/posts/rrbalaji"
     }
    ]
   },
   {
    "id": "meetlite-meeting-platform",
    "title": "MeetLite – Meeting Platform",
    "category": "Cloud Computing",
    "description": "Cloud-native, real-time video conferencing platform built on AWS serverless architecture",
    "points": [
     "Supports secure authentication, WebRTC-based peer-to-peer communication, meeting lifecycle management",
     "AI-powered assistance with Amazon Bedrock (Nova Micro) and Bedrock Knowledge Base (RAG)"
    ],
    "tags": [
     "React.js",
     "AWS Lambda",
     "WebRTC",
     "Amazon Bedrock",
     "DynamoDB",
     "Cognito",
     "Amazon S3",
     "Git and GitHub",
     "API Gateway"
    ],
    "featured": true,
    "links": [
     {
      "label": "Live demo",
      "url": "https://meetlite.skillrouteai.com"
     },
     {
      "label": "Code",
      "url": "https://github.com/Balaji5359/cst-meet"
     },
     {
      "label": "Video",
      "url": "https://youtu.be/jWlfq1h04kc"
     }
    ]
   },
   {
    "id": "my-portfolio-website",
    "title": "My Portfolio Website",
    "category": "Web Development",
    "description": "Build a interactive portfolio website using React, Tailwind CSS, and Framer Motion. Implement smooth animations and a clean UI to showcase projects effectively.",
    "points": [],
    "tags": [
     "React.js",
     "Tailwind CSS",
     "Framer Motion",
     "AWS"
    ],
    "featured": true,
    "links": [
     {
      "label": "Code",
      "url": "https://github.com/Balaji5359/MyPortfolioWebsite"
     }
    ]
   },
   {
    "id": "museum-bot-an-online-tour-guide",
    "title": "Museum Bot an Online Tour Guide",
    "category": "Web Development",
    "description": "Built a dynamic museum website using HTML, CSS, JavaScript, and AWS Lambda (Python). Integrated an Amazon Lex chatbot via Kommunicate for ticket booking, event reservations, and visitor query automation. Leveraged ChatGPT and Gemini to enhance development and user experience.",
    "points": [],
    "tags": [
     "Web Development",
     "Bot Development",
     "AWS Lex",
     "Amazon S3"
    ],
    "featured": true,
    "links": [
     {
      "label": "Live demo",
      "url": "https://museumwebsite.s3.ap-northeast-1.amazonaws.com/Website/Museum_for_Tresures/index.html"
     },
     {
      "label": "Code",
      "url": "https://github.com/Balaji5359/Balaji/blob/main/Museum_for_Tresures.zip"
     }
    ]
   },
   {
    "id": "plant-disease-classification-using-environment-d",
    "title": "Plant Disease Classification using Environment Data",
    "category": "AI/ML",
    "description": "Plant Disease Classification using Environment Data Developed a crop health classifier using a Kaggle dataset of 10,000 farm samples with temperature, humidity, rainfall, and soil pH. Compared Logistic Regression and Decision Tree models—Decision Tree performed best. Final model was shared on GitHub and Kaggle for reproducibility",
    "points": [],
    "tags": [
     "Python",
     "Machine Learning",
     "Data Analysis"
    ],
    "featured": false,
    "links": [
     {
      "label": "Live demo",
      "url": "https://github.com/Balaji5359/Kaggle-DS-Projects/blob/main/Plant_Disease_Classification.ipynb"
     },
     {
      "label": "Code",
      "url": "https://github.com/Balaji5359/Kaggle-DS-Projects/blob/main/Plant_Disease_Classification.ipynb"
     }
    ]
   },
   {
    "id": "ai-assistant-usage-analysis-modeling",
    "title": "AI Assistant Usage Analysis Modeling",
    "category": "Data Science",
    "description": "Explored how students at different education levels use AI assistants. Performed EDA to understand usage patterns across user categories.",
    "points": [],
    "tags": [
     "Data Analytics",
     "EDA",
     "AI Usage"
    ],
    "featured": false,
    "links": [
     {
      "label": "Live demo",
      "url": "https://github.com/Balaji5359/Kaggle-DS-Projects/blob/main/AI_Assistant_Usage_Analysis_Modeling.ipynb"
     },
     {
      "label": "Code",
      "url": "https://github.com/Balaji5359/Kaggle-DS-Projects/blob/main/AI_Assistant_Usage_Analysis_Modeling.ipynb"
     }
    ]
   },
   {
    "id": "salary-analysis-prediction-for-data-science-and-",
    "title": "Salary Analysis & Prediction for Data Science and AI Roles (2025 Trends)",
    "category": "Data Science",
    "description": "Salary Prediction for Data Science Roles (2020–2025) Built a Decision Tree Regressor using a Kaggle dataset to predict salaries of data science professionals. Achieved an R² score of 0.9956 after thorough data cleaning and EDA. Found that remote/on-site roles and large companies offer higher compensation",
    "points": [],
    "tags": [
     "Python",
     "Machine Learning",
     "EDA"
    ],
    "featured": false,
    "links": [
     {
      "label": "Live demo",
      "url": "https://github.com/Balaji5359/Kaggle-DS-Projects/blob/main/Salaries_Analysis_Prediction.ipynb"
     },
     {
      "label": "Code",
      "url": "https://github.com/Balaji5359/Kaggle-DS-Projects/blob/main/Salaries_Analysis_Prediction.ipynb"
     }
    ]
   },
   {
    "id": "flight-data-analysis-project",
    "title": "Flight Data Analysis Project",
    "category": "Data Science",
    "description": "Designed a Power BI solution to analyze flight operations, delay patterns, and ticket bookings for improved decision-making.",
    "points": [],
    "tags": [
     "Power BI",
     "Data Analysis",
     "Visualization"
    ],
    "featured": false,
    "links": [
     {
      "label": "Live demo",
      "url": "https://github.com/Balaji5359"
     },
     {
      "label": "Code",
      "url": "https://github.com/Balaji5359"
     }
    ]
   },
   {
    "id": "student-placement-prediction-using-classificatio",
    "title": "Student Placement Prediction using Classification Models",
    "category": "Data Science",
    "description": "Developed a Decision Tree-based model to predict campus placements using a Kaggle dataset of 10,000 students. After preprocessing and feature selection, achieved perfect classification accuracy—outperforming Logistic Regression. Tested with sample data to assess placement likelihood.",
    "points": [],
    "tags": [
     "Python",
     "Data Analysis",
     "Machine Leaning  "
    ],
    "featured": false,
    "links": [
     {
      "label": "Live demo",
      "url": "https://github.com/Balaji5359"
     },
     {
      "label": "Code",
      "url": "https://github.com/Balaji5359"
     }
    ]
   }
  ]
 },
 "skills": {
  "title": "Skills",
  "items": [
   {
    "id": "geospatial-remote-sensing",
    "title": "Geospatial & Remote Sensing",
    "tags": [
     "QGIS",
     "Google Earth Engine (GEE)",
     "Remote Sensing data",
     "Landsat Processing"
    ]
   },
   {
    "id": "ai-machine-learning",
    "title": "AI & Machine Learning",
    "tags": [
     "Agentic AI Systems",
     "RAG Pipelines",
     "Multimodal Data Fusion",
     "Amazon Bedrock",
     "LLMs",
     "Prompt Engineering",
     "PyTorch",
     "Scikit-Learn",
     "Time-Series Analysis"
    ]
   },
   {
    "id": "languages",
    "title": "Languages",
    "tags": [
     "Python",
     "Java",
     "JavaScript",
     "TypeScript",
     "SQL",
     "C"
    ]
   },
   {
    "id": "frontend",
    "title": "Frontend",
    "tags": [
     "React.js",
     "Next.js",
     "HTML",
     "CSS",
     "Tailwind CSS",
     "Framer Motion"
    ]
   },
   {
    "id": "backend",
    "title": "Backend",
    "tags": [
     "Node.js",
     "Express",
     "Spring Boot",
     "REST APIs",
     "FastAPI",
     "Streamlit"
    ]
   },
   {
    "id": "cloud-aws",
    "title": "Cloud & AWS",
    "tags": [
     "AWS Lambda",
     "Amazon S3",
     "Amazon EC2",
     "API Gateway",
     "DynamoDB",
     "Amazon Bedrock",
     "CloudWatch",
     "Cognito",
     "AWS Amplify",
     "SageMaker",
     "IAM",
     "VPC",
     "Route 53"
    ]
   },
   {
    "id": "data-science",
    "title": "Data Science",
    "tags": [
     "Machine Learning",
     "Deep Learning",
     "Pandas",
     "NumPy",
     "Matplotlib",
     "Seaborn",
     "TensorFlow",
     "Power BI"
    ]
   },
   {
    "id": "tools-platforms",
    "title": "Tools & Platforms",
    "tags": [
     "Git",
     "GitHub",
     "VS Code",
     "Postman",
     "Jupyter",
     "Google Colab",
     "Kaggle",
     "Jira"
    ]
   },
   {
    "id": "soft-skills",
    "title": "Soft Skills",
    "tags": [
     "Technical Documentation",
     "Public Speaking",
     "Interdisciplinary Collaboration",
     "Teaching & Mentoring",
     "Problem Solving",
     "Team Lead"
    ]
   }
  ]
 },
 "education": {
  "title": "Education",
  "items": [
   {
    "id": "phd",
    "title": "PhD (starting 2027)",
    "org": "BITS Pilani, Hyderabad Campus",
    "date": "2027 –",
    "description": "Coursework from January 2027."
   },
   {
    "id": "btech",
    "title": "B.Tech, Computer Science & Technology",
    "org": "MITS, Madanapalle",
    "date": "2022 – 2026",
    "description": "CGPA 8.68 / 10"
   },
   {
    "id": "gate",
    "title": "GATE 2025 — Data Science & AI",
    "org": "Qualified",
    "date": "2025",
    "description": "All India Rank 7217",
    "images": [
     {
      "src": "images/achievements/gate-image-mits.webp",
      "caption": "GATE DA Appreciation"
     }
    ]
   }
  ]
 },
 "certifications": {
  "title": "Certifications",
  "items": [
   {
    "id": "aws-certified-ai-practitioner",
    "title": "AWS Certified AI Practitioner",
    "category": "Global certification",
    "description": "Successfully cleared AWS Certified AI Practitioner (AIF-C01) exam - second global certification in one month! Secured 100% exam voucher through AWS Skill Builder and AWS Educate programs. Exam Score: 766/1000.",
    "image": "images/aws-journey/aws-certified-ai-practitioner.webp",
    "featured": true,
    "links": [
     {
      "label": "Verify",
      "url": "https://cp.certmetrics.com/amazon/en/public/verify/credential/0abd09a0a37a4858a309e168011e4a24"
     },
     {
      "label": "Credly",
      "url": "https://www.credly.com/badges/d28a3b74-9951-4e4f-9665-07e36069a092/public_url"
     },
     {
      "label": "LinkedIn",
      "url": "https://www.linkedin.com/posts/rrbalaji_aws-certified-ai-practitioner-activity-7404866772106903552-MF54?utm_source=share&utm_medium=member_desktop&rcm=ACoAADRS9aMBZdOI4Ihdb8hQpRiXOdWq9n_Z4DE"
     }
    ]
   },
   {
    "id": "aws-certified-cloud-practitioner",
    "title": "AWS Certified Cloud Practitioner",
    "category": "Global certification",
    "description": "Successfully cleared AWS Global Certification (On 18th Nov 2025)- Cloud Practitioner in 4th year B.Tech. Achieved comprehensive understanding of AWS Cloud fundamentals, core services, security, architecture, pricing, and support models through extensive preparation and hands-on practice. Exam Score: 761/1000.",
    "image": "images/aws-journey/aws-certified-cloud-practitioner.webp",
    "featured": true,
    "links": [
     {
      "label": "Verify",
      "url": "https://cp.certmetrics.com/amazon/en/public/verify/credential/74f4d7e957af45c7b4032b8977311bb4"
     },
     {
      "label": "Credly",
      "url": "https://www.credly.com/badges/c81e98f2-fb5c-45fa-b549-f5801cadef75/public_url"
     },
     {
      "label": "LinkedIn",
      "url": "https://www.linkedin.com/posts/rrbalaji_aws-certified-cloud-practitioner-activity-7396550578954362880-83p8?utm_source=share&utm_medium=member_desktop&rcm=ACoAADRS9aMBZdOI4Ihdb8hQpRiXOdWq9n_Z4DE"
     }
    ]
   },
   {
    "id": "aws-educate-1",
    "title": "AWS Educate Introduction to Cloud 101",
    "category": "AWS Educate",
    "date": "Oct 1, 2024",
    "image": "images/badges/awseducatebagde1-cc101.webp",
    "tags": [
     "Amazon Web Services (AWS)",
     "AWS Cloud",
     "AWS Cloud Computing",
     "Cloud Foundations"
    ],
    "links": [
     {
      "label": "Credential",
      "url": "https://www.credly.com/badges/862e8e53-3047-4fe3-ab60-043dc1664c44/public_url"
     }
    ]
   },
   {
    "id": "aws-educate-2",
    "title": "AWS Educate Getting Started with Storage",
    "category": "AWS Educate",
    "date": "Oct 30, 2024",
    "image": "images/badges/awseducatebagde2-storage.webp",
    "tags": [
     "Amazon Web Services (AWS)",
     "AWS Cloud",
     "AWS Storage Services"
    ],
    "links": [
     {
      "label": "Credential",
      "url": "https://www.credly.com/badges/e7eada8f-88ae-46ba-a844-9e13fb38f299/public_url"
     }
    ]
   },
   {
    "id": "aws-educate-3",
    "title": "AWS Educate Getting Started with Compute",
    "category": "AWS Educate",
    "date": "Nov 7, 2024",
    "image": "images/badges/awseducatebagde3-compute.webp",
    "tags": [
     "Amazon Web Services (AWS)",
     "AWS Cloud",
     "AWS Compute"
    ],
    "links": [
     {
      "label": "Credential",
      "url": "https://www.credly.com/badges/10d19535-c901-44e9-96bb-503636a6332f/public_url"
     }
    ]
   },
   {
    "id": "aws-educate-4",
    "title": "AWS Educate Getting Started with Networking",
    "category": "AWS Educate",
    "date": "Feb 27, 2025",
    "image": "images/badges/awseducatebagde4-networking.webp",
    "tags": [
     "Amazon Web Services (AWS)",
     "AWS Cloud",
     "AWS Networking"
    ],
    "links": [
     {
      "label": "Credential",
      "url": "https://www.credly.com/badges/73460360-df1b-4616-bc1c-3ab1fbc3def0/public_url"
     }
    ]
   },
   {
    "id": "aws-educate-5",
    "title": "AWS Educate Getting Started with Databases",
    "category": "AWS Educate",
    "date": "March 6, 2025",
    "image": "images/badges/awseducatebagde5-databases.webp",
    "tags": [
     "Amazon Web Services (AWS)",
     "AWS Cloud",
     "AWS Databases"
    ],
    "links": [
     {
      "label": "Credential",
      "url": "https://www.credly.com/badges/47024d3e-3cfe-4fa0-b705-c3767cd60cce/public_url"
     }
    ]
   },
   {
    "id": "aws-educate-6",
    "title": "AWS Educate Getting Started with Serverless",
    "category": "AWS Educate",
    "date": "March 7, 2025",
    "image": "images/badges/awseducatebagde6-serverless.webp",
    "tags": [
     "Amazon Web Services (AWS)",
     "AWS Cloud",
     "Serverless",
     "Serverless Computing"
    ],
    "links": [
     {
      "label": "Credential",
      "url": "https://www.credly.com/badges/0961a6ac-5609-45e7-889e-05791bc35be3/public_url"
     }
    ]
   },
   {
    "id": "aws-educate-7",
    "title": "AWS Educate Getting Started with Cloud Ops",
    "category": "AWS Educate",
    "date": "March 10, 2025",
    "image": "images/badges/awseducatebagde7-cloudoperations.webp",
    "tags": [
     "Amazon Web Services (AWS)",
     "AWS Cloud",
     "AWS Cloud Ops",
     "Cloud Operations"
    ],
    "links": [
     {
      "label": "Credential",
      "url": "https://www.credly.com/badges/07013e2f-e054-4106-b5cc-5e3c7a429eaf/public_url"
     }
    ]
   },
   {
    "id": "aws-educate-8",
    "title": "AWS Educate Getting Started with Security",
    "category": "AWS Educate",
    "date": "March 11, 2025",
    "image": "images/badges/awseducatebagde8-security.webp",
    "tags": [
     "Amazon Web Services (AWS)",
     "Cloud Security",
     "AWS Cloud"
    ],
    "links": [
     {
      "label": "Credential",
      "url": "https://www.credly.com/badges/1b849edf-48fa-477f-aa4d-fe2c67fbedca/public_url"
     }
    ]
   },
   {
    "id": "aws-educate-9",
    "title": "AWS Educate Introduction to Generative AI",
    "category": "AWS Educate",
    "date": "Jul 21, 2025",
    "image": "images/badges/awseducatebagde-genai.webp",
    "tags": [
     "Amazon Web Services (AWS)",
     "AI",
     "AI and ML on AWS - Foundational",
     "AWS Cloud"
    ],
    "links": [
     {
      "label": "Credential",
      "url": "https://www.credly.com/badges/1ca11f15-c11b-41de-8950-5b61e1d23e19/public_url"
     }
    ]
   },
   {
    "id": "aws-educate-10",
    "title": "AWS Educate Machine Learning Foundations",
    "category": "AWS Educate",
    "date": "Jul 21, 2025",
    "image": "images/badges/awseducatebagdeml-foundations.webp",
    "tags": [
     "Amazon Web Services (AWS)",
     "AWS Cloud",
     "ML"
    ],
    "links": [
     {
      "label": "Credential",
      "url": "https://www.credly.com/badges/5e9112bd-b0c8-4de7-92c7-503c4c3d1cc3/public_url"
     }
    ]
   },
   {
    "id": "aws-educate-11",
    "title": "AWS Academy Graduate - Cloud Foundations",
    "category": "AWS Educate",
    "date": "Aug 9, 2025",
    "image": "images/badges/aws-academy-2025-aug.webp",
    "tags": [
     "AWS Architecture",
     "AWS Cloud",
     "AWS Core Services",
     "AWS Pricing",
     "AWS Support"
    ],
    "links": [
     {
      "label": "Credential",
      "url": "https://www.credly.com/badges/edb4e86e-9549-4876-a898-e052d06b9954/public_url"
     }
    ]
   },
   {
    "id": "aws-skill-builder-114",
    "title": "AWS Technical Essentials",
    "category": "AWS Skill Builder",
    "date": "2024",
    "image": "images/badges/aws-sb-b14-cl01-te-f51be61b-7336-4e0f-a32d-26d5da6946ca.webp",
    "tags": [
     "AWS Fundamentals",
     "Technical Skills",
     "Cloud Basics"
    ],
    "links": []
   },
   {
    "id": "aws-skill-builder-115",
    "title": "AWS Cloud Essentials",
    "category": "AWS Skill Builder",
    "date": "2024",
    "image": "images/badges/aws-sb-b15-cl01-ce-22de1550-0f7a-4a5f-9696-87e09f7fc918.webp",
    "tags": [
     "Cloud Essentials",
     "AWS Services",
     "Cloud Computing"
    ],
    "links": []
   },
   {
    "id": "aws-skill-builder-116",
    "title": "AWS Bedrock Foundations",
    "category": "AWS Skill Builder",
    "date": "2024",
    "image": "images/badges/aws-sb-b16-bedrock-54d2ed58-30cf-4f13-8384-5769ec378432.webp",
    "tags": [
     "Amazon Bedrock",
     "Generative AI",
     "Foundation Models"
    ],
    "links": []
   },
   {
    "id": "aws-skill-builder-117",
    "title": "AWS Lex Conversational AI",
    "category": "AWS Skill Builder",
    "date": "2024",
    "image": "images/badges/aws-sb-b17-lex-bc2e0ded-4e31-430e-9bc5-c5f6a9b78ad5.webp",
    "tags": [
     "Amazon Lex",
     "Conversational AI",
     "Chatbots"
    ],
    "links": []
   },
   {
    "id": "aws-skill-builder-118",
    "title": "AWS Transcribe Speech Recognition",
    "category": "AWS Skill Builder",
    "date": "2024",
    "image": "images/badges/aws-sb-b18-transcribe-54d2ed58-30cf-4f13-8384-5769ec378432.webp",
    "tags": [
     "Amazon Transcribe",
     "Speech Recognition",
     "Audio Processing"
    ],
    "links": []
   },
   {
    "id": "aws-skill-builder-119",
    "title": "AWS AI Assistant Building",
    "category": "AWS Skill Builder",
    "date": "2024",
    "image": "images/badges/aws-sb-b19-ai-assistbuilding-5b21bb76-23d8-43c7-88ce-9ee17ee.webp",
    "tags": [
     "AI Assistants",
     "AWS AI Services",
     "Intelligent Applications"
    ],
    "links": []
   },
   {
    "id": "aws-skill-builder-120",
    "title": "AWS Bedrock Advanced",
    "category": "AWS Skill Builder",
    "date": "2024",
    "image": "images/badges/aws-sb-b20-bedrock2-02b55b7f-4309-475e-b28a-e52efb7a6115.webp",
    "tags": [
     "Advanced Bedrock",
     "Custom Models",
     "AI Applications"
    ],
    "links": []
   },
   {
    "id": "aws-skill-builder-121",
    "title": "AWS SageMaker ML Models",
    "category": "AWS Skill Builder",
    "date": "2024",
    "image": "images/badges/aws-sb-b21-ml-model-sm-6b4371ad-b906-442f-b35c-8af22722f79a.webp",
    "tags": [
     "Amazon SageMaker",
     "ML Models",
     "Model Deployment"
    ],
    "links": []
   },
   {
    "id": "cloud-practitioner-prep-101",
    "title": "CP Exam Prep Badge 1 - Cloud Concepts Domain",
    "category": "Cloud Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b1-cl01-87d9f1ba-9b5a-4bcb-b0f2-3910de7d68e7.webp",
    "tags": [
     "AWS Practice",
     "AWS Preparation for Global Certification Exam",
     "Cloud Concepts"
    ],
    "links": []
   },
   {
    "id": "cloud-practitioner-prep-102",
    "title": "CP Exam Prep Badge 2 - Security & Compliance Domain",
    "category": "Cloud Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b2-cl01-56d0d0f8-56c7-49b1-ae44-0bba2ac31deb.webp",
    "tags": [
     "AWS Practice",
     "AWS Preparation for Global Certification Exam",
     "Security Domain"
    ],
    "links": []
   },
   {
    "id": "cloud-practitioner-prep-103",
    "title": "CP Exam Prep Badge 3 - Technology Domain",
    "category": "Cloud Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b3-cl01-70848990-7a8f-4b02-be84-b111e3aacd99.webp",
    "tags": [
     "AWS Practice",
     "AWS Preparation for Global Certification Exam",
     "Technology Domain"
    ],
    "links": []
   },
   {
    "id": "cloud-practitioner-prep-104",
    "title": "CP Exam Prep Badge 4 - Billing & Pricing Domain",
    "category": "Cloud Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b4-cl01-1dbd7196-f485-43a4-870b-077ac68fb291.webp",
    "tags": [
     "AWS Practice",
     "AWS Preparation for Global Certification Exam",
     "Billing & Pricing"
    ],
    "links": []
   },
   {
    "id": "cloud-practitioner-prep-105",
    "title": "CP Exam Prep Badge 5 - Practice Exam Preparation",
    "category": "Cloud Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b5-cl01-83fe4335-4b2a-4637-b8ee-45853ef53ca4.webp",
    "tags": [
     "AWS Practice",
     "AWS Preparation for Global Certification Exam",
     "Practice Exams"
    ],
    "links": []
   },
   {
    "id": "cloud-practitioner-prep-106",
    "title": "CP Exam Prep Badge 6 - Exam Tips & Strategies",
    "category": "Cloud Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b6-cl01-a0f8f908-d800-44ac-a3c0-4b11f0dba8b0.webp",
    "tags": [
     "AWS Practice",
     "AWS Preparation for Global Certification Exam",
     "Exam Strategies"
    ],
    "links": []
   },
   {
    "id": "cloud-practitioner-prep-107",
    "title": "CP Exam Prep Badge 7 - Core Services Deep Dive",
    "category": "Cloud Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b7-cl01-8e1407c1-a6a7-4862-b3bc-9c1f74c4f420.webp",
    "tags": [
     "AWS Practice",
     "AWS Preparation for Global Certification Exam",
     "Core Services"
    ],
    "links": []
   },
   {
    "id": "cloud-practitioner-prep-108",
    "title": "CP Exam Prep Badge 8 - Well-Architected Framework",
    "category": "Cloud Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b8-cl01-460504f2-d472-4574-b4bc-0f218ae80160.webp",
    "tags": [
     "AWS Practice",
     "AWS Preparation for Global Certification Exam",
     "Well-Architected"
    ],
    "links": []
   },
   {
    "id": "cloud-practitioner-prep-109",
    "title": "CP Exam Prep Badge 9 - Getting Started Guide",
    "category": "Cloud Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b9-cl01-c628e0e1-cba2-4b3b-b529-2e0838dfaa7c.webp",
    "tags": [
     "AWS Practice",
     "AWS Preparation for Global Certification Exam",
     "Getting Started"
    ],
    "links": []
   },
   {
    "id": "cloud-practitioner-prep-110",
    "title": "CP Exam Prep Badge 10 - Comprehensive Review",
    "category": "Cloud Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b10-cl01-c6da4509-3522-43bd-a30f-46197f583794.webp",
    "tags": [
     "AWS Practice",
     "AWS Preparation for Global Certification Exam",
     "Comprehensive Review"
    ],
    "links": []
   },
   {
    "id": "cloud-practitioner-prep-111",
    "title": "CP Exam Prep Badge 11 - Advanced Practice Tests",
    "category": "Cloud Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b11-cl01-925d90eb-fdbf-40fe-ae5d-9198a7920339.webp",
    "tags": [
     "AWS Practice",
     "AWS Preparation for Global Certification Exam",
     "Advanced Practice"
    ],
    "links": []
   },
   {
    "id": "cloud-practitioner-prep-112",
    "title": "CP Exam Prep Badge 12 - Final Exam Readiness",
    "category": "Cloud Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b12-cl01-fb6e61e3-1c0c-44cc-98b1-3710c8844a95.webp",
    "tags": [
     "AWS Practice",
     "AWS Preparation for Global Certification Exam",
     "Exam Readiness"
    ],
    "links": []
   },
   {
    "id": "cloud-practitioner-prep-113",
    "title": "CP Exam Prep Badge 13 - Certification Path Completion",
    "category": "Cloud Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b13-cl01-e16a9725-af16-48b7-91af-5ceb7e33a5b7.webp",
    "tags": [
     "AWS Practice",
     "AWS Preparation for Global Certification Exam",
     "Certification Path"
    ],
    "links": []
   },
   {
    "id": "ai-practitioner-prep-201",
    "title": "AI Exam Prep Badge 1 – AI & ML Foundations",
    "category": "AI Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b22-aip-badge.webp",
    "tags": [
     "AI & ML fundamentals",
     "Supervised vs Unsupervised learning",
     "AI use-case identification",
     "AWS AI/ML overview"
    ],
    "links": []
   },
   {
    "id": "ai-practitioner-prep-202",
    "title": "AI Exam Prep Badge 2 – Machine Learning Concepts",
    "category": "AI Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b23-aip-badge-55193053-8200-4373-892c-941524cc5b6e.webp",
    "tags": [
     "ML model basics",
     "Training & inference",
     "Model evaluation",
     "Data preparation concepts"
    ],
    "links": []
   },
   {
    "id": "ai-practitioner-prep-203",
    "title": "AI Exam Prep Badge 3 – Deep Learning & Neural Networks",
    "category": "AI Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b24-aip-badge-b18ee92c-b505-4a4d-b16e-0c36d0e1da23.webp",
    "tags": [
     "Neural network basics",
     "Deep learning concepts",
     "AI model architectures",
     "DL use cases"
    ],
    "links": []
   },
   {
    "id": "ai-practitioner-prep-204",
    "title": "AI Exam Prep Badge 4 – Natural Language Processing (NLP)",
    "category": "AI Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b25-aip-badge-357027af-48bf-4d8b-af9c-2e70ac054c14.webp",
    "tags": [
     "Text analysis concepts",
     "Sentiment analysis",
     "Language models",
     "NLP use cases"
    ],
    "links": []
   },
   {
    "id": "ai-practitioner-prep-205",
    "title": "AI Exam Prep Badge 5 – Computer Vision Basics",
    "category": "AI Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b26-aip-badge-4caacc7e-a608-4c01-82da-9e42c3b52199.webp",
    "tags": [
     "Image classification",
     "Object detection",
     "Facial recognition concepts",
     "Vision-based AI services"
    ],
    "links": []
   },
   {
    "id": "ai-practitioner-prep-206",
    "title": "AI Exam Prep Badge 6 – Generative AI Fundamentals",
    "category": "AI Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b27-aip-badge-c2bca3b7-5a18-4394-8421-3e872e9fadb5.webp",
    "tags": [
     "Generative AI basics",
     "Foundation models",
     "Prompt concepts",
     "GenAI use cases"
    ],
    "links": []
   },
   {
    "id": "ai-practitioner-prep-207",
    "title": "AI Exam Prep Badge 7 – Amazon Bedrock Overview",
    "category": "AI Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b28-aip-badge-659266fb-eae0-45ed-9c37-de52d5d85741.webp",
    "tags": [
     "Amazon Bedrock",
     "Foundation model usage",
     "Managed GenAI services",
     "Model selection"
    ],
    "links": []
   },
   {
    "id": "ai-practitioner-prep-208",
    "title": "AI Exam Prep Badge 8 – Prompt Engineering Basics",
    "category": "AI Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b29-aip-badge.webp",
    "tags": [
     "Prompt engineering",
     "Zero-shot & few-shot prompts",
     "Prompt optimization",
     "AI interaction design"
    ],
    "links": []
   },
   {
    "id": "ai-practitioner-prep-209",
    "title": "AI Exam Prep Badge 9 – Responsible AI",
    "category": "AI Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b30-aip-badge-10096bda-943e-4e42-9cd6-f3615ae390a0.webp",
    "tags": [
     "Responsible AI principles",
     "Bias mitigation",
     "Explainable AI",
     "Ethical AI practices"
    ],
    "links": []
   },
   {
    "id": "ai-practitioner-prep-210",
    "title": "AI Exam Prep Badge 10 – AI Security Concepts",
    "category": "AI Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b31-aip-badge-c5498b47-2e29-4016-bbdd-7266c2a6ff34.webp",
    "tags": [
     "AI security risks",
     "Data protection",
     "Secure AI deployment",
     "Threat awareness"
    ],
    "links": []
   },
   {
    "id": "ai-practitioner-prep-211",
    "title": "AI Exam Prep Badge 11 – Privacy & Compliance in AI",
    "category": "AI Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b32-aip-badge-c855a05d-b748-4189-ad74-d54a02e0fbb3.webp",
    "tags": [
     "Data privacy concepts",
     "Compliance awareness",
     "AI governance",
     "Regulatory understanding"
    ],
    "links": []
   },
   {
    "id": "ai-practitioner-prep-212",
    "title": "AI Exam Prep Badge 12 – AWS AI Services Overview",
    "category": "AI Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b33-aip-badge-367c962e-a136-4f1a-b091-b69b1bced677.webp",
    "tags": [
     "AWS AI services",
     "Service selection",
     "AI integration",
     "Managed AI solutions"
    ],
    "links": []
   },
   {
    "id": "ai-practitioner-prep-213",
    "title": "AI Exam Prep Badge 13 – AI Use Case Selection",
    "category": "AI Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b34-aip-badge-aef6e6db-b67a-401e-a70b-da965ec999a4.webp",
    "tags": [
     "AI use-case evaluation",
     "Business problem mapping",
     "AI feasibility analysis",
     "Solution design"
    ],
    "links": []
   },
   {
    "id": "ai-practitioner-prep-214",
    "title": "AI Exam Prep Badge 14 – AI Model Lifecycle",
    "category": "AI Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b35-aip-badge-e89ebf2d-e1ef-4105-b26b-800517a2ab33.webp",
    "tags": [
     "Model lifecycle",
     "Training & deployment flow",
     "Monitoring basics",
     "AI operations concepts"
    ],
    "links": []
   },
   {
    "id": "ai-practitioner-prep-215",
    "title": "AI Exam Prep Badge 15 – Data for AI",
    "category": "AI Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b36-aip-badge-931647e6-19ce-4678-b433-e6976a639119.webp",
    "tags": [
     "Data quality concepts",
     "Data labeling",
     "Feature understanding",
     "AI data pipelines"
    ],
    "links": []
   },
   {
    "id": "ai-practitioner-prep-216",
    "title": "AI Exam Prep Badge 16 – AI Cost & Performance Optimization",
    "category": "AI Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b37-aip-badge-f3b66a69-bef1-47d6-ad44-345048426ecb.webp",
    "tags": [
     "AI cost optimization",
     "Performance trade-offs",
     "Resource planning",
     "Cost-aware AI design"
    ],
    "links": []
   },
   {
    "id": "ai-practitioner-prep-217",
    "title": "AI Exam Prep Badge 17 – Human-AI Interaction",
    "category": "AI Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b38-aip-badge-ada15459-9aae-4a78-904e-63e62074040c.webp",
    "tags": [
     "Human-in-the-loop AI",
     "AI feedback systems",
     "UX for AI",
     "Decision support"
    ],
    "links": []
   },
   {
    "id": "ai-practitioner-prep-218",
    "title": "AI Exam Prep Badge 18 – AI Monitoring & Improvement",
    "category": "AI Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b39-aip-badge-46660159-bfc4-4e1d-9cc8-521629399441.webp",
    "tags": [
     "Model monitoring",
     "Drift detection",
     "Continuous improvement",
     "AI performance tracking"
    ],
    "links": []
   },
   {
    "id": "ai-practitioner-prep-219",
    "title": "AI Exam Prep Badge 19 – AI Practitioner Exam Readiness",
    "category": "AI Practitioner prep",
    "date": "2024",
    "image": "images/badges/aws-sb-b40-aip-badge-d6fb0417-3a96-4eef-9d35-b51dfcea0c3c.webp",
    "tags": [
     "Exam readiness",
     "Domain-wise revision",
     "AI concept integration",
     "Certification preparation"
    ],
    "links": []
   }
  ]
 },
 "talks": {
  "title": "Talks & Sessions",
  "items": [
   {
    "id": "ds-session",
    "title": "AWS Session for Data Science Students",
    "org": "Data Science Department",
    "date": "23-12-2025",
    "description": "Delivered an inspiring AWS session to 100+ Data Science students, sharing my cloud journey and motivating them to pursue AWS certifications.",
    "images": [
     {
      "src": "images/talks/ds-session-image1-23-12-25.webp",
      "caption": ""
     },
     {
      "src": "images/talks/ds-session-image2-23-12-25.webp",
      "caption": ""
     },
     {
      "src": "images/talks/ds-session-image3-23-12-25.webp",
      "caption": ""
     },
     {
      "src": "images/talks/ds-session-image4-23-12-25.webp",
      "caption": ""
     },
     {
      "src": "images/talks/ds-session-image5-23-12-25.webp",
      "caption": ""
     }
    ]
   },
   {
    "id": "skillbee-session",
    "title": "Skill Bee Club — AWS Workshop",
    "org": "Skill Bee Club",
    "date": "29-12-2025",
    "description": "Conducted a comprehensive AWS workshop for all interested students in the university, organized by Skill Bee Club, covering cloud fundamentals and practical applications.",
    "images": [
     {
      "src": "images/talks/skill-beeclub-session-image0-29-12-25.webp",
      "caption": ""
     },
     {
      "src": "images/talks/skill-beeclub-session-image1-29-12-25.webp",
      "caption": ""
     },
     {
      "src": "images/talks/skill-beeclub-session-image2-29-12-25.webp",
      "caption": ""
     },
     {
      "src": "images/talks/skill-beeclub-session-image3-29-12-25.webp",
      "caption": ""
     },
     {
      "src": "images/talks/skill-beeclub-session-image4-29-12-25.webp",
      "caption": ""
     },
     {
      "src": "images/talks/skill-beeclub-session-image5-29-12-25.webp",
      "caption": ""
     }
    ]
   },
   {
    "id": "cst-2nd-year-department-event",
    "title": "3rd Year CST Department — AWS, AI & DevOps Session",
    "org": "CST Department",
    "date": "03-01-2026",
    "description": "Delivered an in-depth session for 3rd-year CST students, highlighting AWS learning pathways, certifications, AI/DevOps project workflows, and practical cloud adoption steps.",
    "images": [
     {
      "src": "images/talks/dept-3rd-session-image1.webp",
      "caption": ""
     },
     {
      "src": "images/talks/dept-3rd-session-image2.webp",
      "caption": ""
     },
     {
      "src": "images/talks/dept-3rd-session-image3.webp",
      "caption": ""
     },
     {
      "src": "images/talks/dept-3rd-session-image4.webp",
      "caption": ""
     },
     {
      "src": "images/talks/dept-3rd-session-image5.webp",
      "caption": ""
     },
     {
      "src": "images/talks/dept-3rd-session-image6.webp",
      "caption": ""
     },
     {
      "src": "images/talks/dept-3rd-session-image7.webp",
      "caption": ""
     },
     {
      "src": "images/talks/dept-3rd-session-image8.webp",
      "caption": ""
     }
    ]
   },
   {
    "id": "cst-department-event",
    "title": "2nd Year CST Department — AWS & Cloud Career Guidance",
    "org": "CST Department",
    "date": "05-02-2026",
    "description": "Guided juniors through AWS foundations, cloud learning roadmaps, certifications, and live demos of EC2, S3, Bedrock, global certifications and projects.",
    "images": [
     {
      "src": "images/talks/dept-2nd-session-image0.webp",
      "caption": ""
     },
     {
      "src": "images/talks/dept-2nd-session-image1.webp",
      "caption": ""
     },
     {
      "src": "images/talks/dept-2nd-session-image2.webp",
      "caption": ""
     },
     {
      "src": "images/talks/dept-2nd-session-image3.webp",
      "caption": ""
     }
    ]
   }
  ]
 },
 "events": {
  "title": "Conferences & Events",
  "items": [
   {
    "id": "quicksuite-workshop",
    "title": "Unlock AI-Powered Productivity: Amazon QuickSuite Workshop",
    "date": "March 16, 2026",
    "location": "Amazon Development Center, Aquila, Bagmane Constellation Business Park, Bengaluru",
    "category": "Workshop",
    "description": "Deep dive into QuickSuite for intelligent productivity systems with custom agents, analytics, flows, and governance best practices.",
    "points": [
     "Built custom AI agents + connected data sources",
     "QuickSight analytics + Flows automation demos",
     "Responsible AI guardrails for enterprise rollouts",
     "Career & product discussions with AWS architects"
    ],
    "images": [
     {
      "src": "images/events/aws-quicksuit-ws-2026-03-25-at-bengluru-0.webp",
      "caption": ""
     },
     {
      "src": "images/events/aws-quicksuit-ws-2026-03-25-at-bengluru-1.webp",
      "caption": ""
     },
     {
      "src": "images/events/aws-quicksuit-ws-2026-03-25-at-bengluru-1-1.webp",
      "caption": ""
     },
     {
      "src": "images/events/aws-quicksuit-ws-2026-03-25-at-bengluru-2.webp",
      "caption": ""
     },
     {
      "src": "images/events/aws-quicksuit-ws-2026-03-25-at-bengluru-3.webp",
      "caption": ""
     },
     {
      "src": "images/events/aws-quicksuit-ws-2026-03-25-at-bengluru-4.webp",
      "caption": ""
     },
     {
      "src": "images/events/aws-quicksuit-ws-2026-03-25-at-bengluru-5.webp",
      "caption": ""
     },
     {
      "src": "images/events/aws-quicksuit-ws-2026-03-25-at-bengluru-6.webp",
      "caption": ""
     },
     {
      "src": "images/events/aws-quicksuit-ws-2026-03-25-at-bengluru-7.webp",
      "caption": ""
     },
     {
      "src": "images/events/aws-quicksuit-ws-2026-03-25-at-bengluru-8.webp",
      "caption": ""
     },
     {
      "src": "images/events/aws-quicksuit-ws-2026-03-25-at-bengluru-8-1.webp",
      "caption": ""
     },
     {
      "src": "images/events/aws-quicksuit-ws-2026-03-25-at-bengluru-9.webp",
      "caption": ""
     },
     {
      "src": "images/events/aws-quicksuit-ws-2026-03-25-at-bengluru-9-1.webp",
      "caption": ""
     },
     {
      "src": "images/events/aws-quicksuit-ws-2026-03-25-at-bengluru-9-2.webp",
      "caption": ""
     }
    ],
    "links": [
     {
      "label": "LinkedIn",
      "url": "https://www.linkedin.com/posts/rrbalaji_aws-amazon-artificialintelligence-activity-7439382542199365632-OoGA?utm_source=share&utm_medium=member_desktop&rcm=ACoAADRS9aMBZdOI4Ihdb8hQpRiXOdWq9n_Z4DE"
     }
    ]
   },
   {
    "id": "ai-sdlc-kiro-agentcore",
    "title": "AI-Led SDLC with Kiro & Amazon Bedrock AgentCore",
    "date": "March 25, 2026",
    "location": "Amazon Bagmane Orion, Ferns City Road, Bengaluru",
    "category": "Workshop",
    "description": "Hands-on AI-SDLC workshop with AWS architects covering Kiro, AgentCore, and Bedrock-powered agent workflows plus startup feedback.",
    "points": [
     "SDLC → AI-SDLC: designing intelligent delivery loops",
     "Kiro + AgentCore: orchestrating agents and workflows",
     "Live labs with Bedrock + feedback on my AI product roadmap",
     "Networking with AWS SA team and builders community"
    ],
    "images": [
     {
      "src": "images/events/aisdlc-ws-2026-03-25-at-bengluru-0.webp",
      "caption": ""
     },
     {
      "src": "images/events/aisdlc-ws-2026-03-25-at-bengluru-1.webp",
      "caption": ""
     },
     {
      "src": "images/events/aisdlc-ws-2026-03-25-at-bengluru-3.webp",
      "caption": ""
     },
     {
      "src": "images/events/aisdlc-ws-2026-03-25-at-bengluru-4.webp",
      "caption": ""
     },
     {
      "src": "images/events/aisdlc-ws-2026-03-25-at-bengluru-5.webp",
      "caption": ""
     },
     {
      "src": "images/events/aisdlc-ws-2026-03-25-at-bengluru-6.webp",
      "caption": ""
     },
     {
      "src": "images/events/aisdlc-ws-2026-03-25-at-bengluru-7.webp",
      "caption": ""
     }
    ],
    "links": [
     {
      "label": "LinkedIn",
      "url": "https://www.linkedin.com/posts/rrbalaji_aws-cloudcomputing-generativeai-activity-7442799629546680320-bIvL?utm_source=share&utm_medium=member_desktop&rcm=ACoAADRS9aMBZdOI4Ihdb8hQpRiXOdWq9n_Z4DE"
     }
    ]
   },
   {
    "id": "aws-re-invent-2025-las-vegas-online-live",
    "title": "AWS re:Invent 2025 – Las Vegas (Online Live)",
    "category": "Conference",
    "description": "My Learning Journey from AWS re:Invent (Dec 1–5) | 5 Days of Deep AI Agents & AWS Insights. After getting notification from AWS, I made a conscious decision to learn deeply, document everything, and reflect on every insight shared by industry leaders. The AWS re:Invent event was not just a conference for me — it was a mindset shift towards AWS and Agentic AI. Every session added clarity to how AI, Agents, and Cloud-native systems are shaping the future. Keynotes by AWS CEO and Dr Swami Shiva Subramanyam were the most impactful moments, emphasizing thinking beyond tools, building AI systems with responsibility, scalability, and trust, and why Agents are the future of enterprise automation.",
    "images": [
     {
      "src": "images/conferences/image0-1.webp",
      "caption": "AWS re:Invent Opening"
     },
     {
      "src": "images/conferences/image1.webp",
      "caption": "AI Agents Core Components"
     },
     {
      "src": "images/conferences/image2.webp",
      "caption": "Amazon Bedrock & Nova"
     },
     {
      "src": "images/conferences/image3.webp",
      "caption": "AWS Lambda & S3 Insights"
     },
     {
      "src": "images/conferences/image4.webp",
      "caption": "Database & Security Hub"
     },
     {
      "src": "images/conferences/image5.webp",
      "caption": "DevOps Agent Excellence"
     },
     {
      "src": "images/conferences/image6.webp",
      "caption": "AI Factory Concept"
     },
     {
      "src": "images/conferences/image7.webp",
      "caption": "Nova Lite & Pro Models"
     },
     {
      "src": "images/conferences/image8.webp",
      "caption": "Bring Your Own Data"
     },
     {
      "src": "images/conferences/image9.webp",
      "caption": "Agent Memory & Learning"
     },
     {
      "src": "images/conferences/image10.webp",
      "caption": "Agent Evaluation Methods"
     },
     {
      "src": "images/conferences/image11.webp",
      "caption": "Reinforcement Fine-tuning"
     },
     {
      "src": "images/conferences/image12.webp",
      "caption": "AWS Security Framework"
     },
     {
      "src": "images/conferences/image13.webp",
      "caption": "Event-driven Architecture"
     },
     {
      "src": "images/conferences/image14.webp",
      "caption": "Intelligent Tiering S3"
     },
     {
      "src": "images/conferences/image15.webp",
      "caption": "Multi-modal Reasoning"
     },
     {
      "src": "images/conferences/image16.webp",
      "caption": "Learning Documentation"
     },
     {
      "src": "images/conferences/image17.webp",
      "caption": "Deep Learning Notes"
     },
     {
      "src": "images/conferences/image18.webp",
      "caption": "Architecture Insights"
     },
     {
      "src": "images/conferences/image19.webp",
      "caption": "AI Innovation Roadmap"
     },
     {
      "src": "images/conferences/image20.webp",
      "caption": "Complete Learning Journey"
     }
    ],
    "links": [
     {
      "label": "LinkedIn",
      "url": "https://www.linkedin.com/posts/rrbalaji_my-learning-journey-from-aws-re-invent-activity-7406399733306527744-4v32?utm_source=share&utm_medium=member_desktop&rcm=ACoAADRS9aMBZdOI4Ihdb8hQpRiXOdWq9n_Z4DE"
     }
    ]
   },
   {
    "id": "singularity-summit-india-2025-bengaluru",
    "title": "Singularity Summit India 2025 – Bengaluru",
    "category": "Conference",
    "description": "A dream turned reality! I had the incredible opportunity to attend the Singularity Summit India offline at the Sheraton Grand, Bengaluru. The summit was a powerhouse of innovation, featuring global leaders in AI, robotics, blockchain, AR/VR, and humanoid tech. Grateful to Dr. Dinesh K and MITS University for this transformative experience in tech, entrepreneurship, and leadership. Energized by deep discussions, global networking, and immersive learning—this summit marked a milestone in my journey toward future tech impact.",
    "images": [
     {
      "src": "images/conferences/su-summit2025-offline1.webp",
      "caption": "At SU Summit"
     },
     {
      "src": "images/conferences/su-summit2025-offline2.webp",
      "caption": "SU Summit Bengaluru"
     },
     {
      "src": "images/conferences/su-summit2025-offline10.webp",
      "caption": "SU Summit Bengaluru Entrance"
     },
     {
      "src": "images/conferences/su-summit2025-offline4.webp",
      "caption": "SU Summit Inside"
     },
     {
      "src": "images/conferences/su-summit2025-offline6.webp",
      "caption": "SU Summit Inside"
     },
     {
      "src": "images/conferences/su-summit2025-offline17.webp",
      "caption": "Goodies at SU Summit"
     },
     {
      "src": "images/conferences/su-summit2025-offline8.webp",
      "caption": "Snacks Time"
     },
     {
      "src": "images/conferences/su-summit2025-offline15.webp",
      "caption": "Snacks Time"
     },
     {
      "src": "images/conferences/su-summit2025-offline16.webp",
      "caption": "Lunch at Bengaluru"
     },
     {
      "src": "images/conferences/su-summit2025-offline9.webp",
      "caption": "SU Summit Inside  "
     },
     {
      "src": "images/conferences/su-summit2025-offline11.webp",
      "caption": "Sharaton grand Hotel view"
     },
     {
      "src": "images/conferences/su-summit2025-offline12.webp",
      "caption": "Our HOD"
     },
     {
      "src": "images/conferences/su-summit2025-offline13.webp",
      "caption": "SU Summit Dept Team"
     },
     {
      "src": "images/conferences/su-summit2025-offline18.webp",
      "caption": "SU Summit MITS Team"
     }
    ],
    "links": [
     {
      "label": "LinkedIn",
      "url": "https://www.linkedin.com/posts/rrbalaji_singularitysummitindia-techinnovation-ai-activity-7367418280665370624-nmBV?utm_source=share&utm_medium=member_desktop&rcm=ACoAADRS9aMBZdOI4Ihdb8hQpRiXOdWq9n_Z4DE"
     }
    ]
   },
   {
    "id": "aws-builders-2025-conference",
    "title": "AWS Builders 2025 Conference",
    "category": "Conference",
    "description": "Attended the AWS Builders Online Series was a game-changer in my tech journey. The hands-on knowledge in agent building and scaling empowered me to transform my pre-final year AI agent project. Grateful to AWS Events and Training for the innovation, inspiration, and the $25 credit boost—fueling real-world impact through cloud-powered solutions",
    "images": [
     {
      "src": "images/conferences/aws-builders2025-conference1.webp",
      "caption": "AWS Builders Image 1"
     },
     {
      "src": "images/conferences/aws-builders2025-conference2.webp",
      "caption": "AWS Builders Image 2"
     },
     {
      "src": "images/conferences/aws-builders2025-conference3.webp",
      "caption": "AWS Builders Image 3"
     },
     {
      "src": "images/conferences/aws-builders2025-conference4.webp",
      "caption": "AWS Builders Image 4"
     },
     {
      "src": "images/conferences/aws-builders2025-conference5.webp",
      "caption": "AWS Builders Image 5"
     }
    ],
    "links": [
     {
      "label": "LinkedIn",
      "url": "https://www.linkedin.com/posts/rrbalaji_attendance-certificate-and-project-header-activity-7363996192046755843-jDWp?utm_source=share&utm_medium=member_desktop&rcm=ACoAADRS9aMBZdOI4Ihdb8hQpRiXOdWq9n_Z4DE"
     }
    ]
   },
   {
    "id": "aws-summit-new-york-2025",
    "title": "AWS Summit New York 2025",
    "category": "Conference",
    "description": "Explored cutting-edge AWS services and met industry leaders at the New York Summit, discussing the future of AI Agent, AWS new service launched to help AI Agent Developers, Agentic core sub-service, it is a great opportunity to be part got great insights from AI Agent Leaders, President at New York.",
    "images": [
     {
      "src": "images/conferences/aws-summit-newyork2025-1.webp",
      "caption": "AWS Summit NY Image 1"
     },
     {
      "src": "images/conferences/aws-summit-newyork2025-2.webp",
      "caption": "AWS Summit NY Image 2"
     },
     {
      "src": "images/conferences/aws-summit-newyork2025-3.webp",
      "caption": "AWS Summit NY Image 3"
     },
     {
      "src": "images/conferences/aws-summit-newyork2025-4.webp",
      "caption": "AWS Summit NY Image 4"
     },
     {
      "src": "images/conferences/aws-summit-newyork2025-5.webp",
      "caption": "AWS Summit NY Image 5"
     },
     {
      "src": "images/conferences/aws-summit-newyork2025-6.webp",
      "caption": "AWS Summit NY Image 6"
     },
     {
      "src": "images/conferences/aws-summit-newyork2025-7.webp",
      "caption": "AWS Summit NY Image 7"
     },
     {
      "src": "images/conferences/aws-summit-newyork2025-8.webp",
      "caption": "AWS Summit NY Image 8"
     },
     {
      "src": "images/conferences/aws-summit-newyork2025-9.webp",
      "caption": "AWS Summit NY Image 9"
     }
    ],
    "links": [
     {
      "label": "LinkedIn",
      "url": "https://www.linkedin.com/posts/rrbalaji"
     }
    ]
   },
   {
    "id": "aws-summit-2025-igniting-innovation-with-cloud-g",
    "title": "AWS Summit 2025 – Igniting Innovation with Cloud & Generative AI",
    "category": "Conference",
    "description": "The AWS Summit 2025 at Bengaluru and Mumbai was a transformative experience, offering deep dives into cloud-native architectures, Generative AI, and scalable infrastructure. From witnessing real-world impact through government initiatives like Poshan Tracker and Digilocker, to exploring cutting-edge hardware like AWS Graviton 4 and Trainium 2, the summit showcased the future of intelligent systems. I gained hands-on insights into foundational models, multi-agent systems, and RAG pipelines—knowledge that’s already fueling my startup journey.",
    "images": [
     {
      "src": "images/conferences/aws-summit-india2025-1-1.webp",
      "caption": "AWS Summit India Image 1.1"
     },
     {
      "src": "images/conferences/aws-summit-india2025-1-2.webp",
      "caption": "AWS Summit India Image 1.2"
     },
     {
      "src": "images/conferences/aws-summit-india2025-2.webp",
      "caption": "AWS Summit India Image 2"
     },
     {
      "src": "images/conferences/aws-summit-india2025-3.webp",
      "caption": "AWS Summit India Image 3"
     },
     {
      "src": "images/conferences/aws-summit-india2025-3-1.webp",
      "caption": "AWS Summit India Image 3.1"
     },
     {
      "src": "images/conferences/aws-summit-india2025-4.webp",
      "caption": "AWS Summit India Image 4"
     },
     {
      "src": "images/conferences/aws-summit-india2025-5.webp",
      "caption": "AWS Summit India Image 5"
     },
     {
      "src": "images/conferences/aws-summit-india2025-6.webp",
      "caption": "AWS Summit India Image 6"
     },
     {
      "src": "images/conferences/aws-summit-india2025-7.webp",
      "caption": "AWS Summit India Image 7"
     }
    ],
    "links": [
     {
      "label": "LinkedIn",
      "url": "https://www.linkedin.com/posts/rrbalaji_awssummit2025-generativeai-cloudcomputing-activity-7345041595219460096-tLjI?utm_source=share&utm_medium=member_desktop&rcm=ACoAADRS9aMBZdOI4Ihdb8hQpRiXOdWq9n_Z4DE"
     }
    ]
   },
   {
    "id": "awsome-day-conference-2024",
    "title": "AWSome Day Conference 2024",
    "category": "Conference",
    "description": "Attended the AWSome Day Online Conference and gained hands-on insights into cloud computing fundamentals, AWS services like EC2, Lambda, S3, and DynamoDB, and their role in building scalable, serverless applications. Explored how to deploy ML and Generative AI models on the cloud, and discovered innovative use cases across IoT, AI/ML, and web development. Grateful to AWS for the knowledge, inspiration, and the $25 credit to kickstart real-world projects.",
    "images": [
     {
      "src": "images/conferences/awsomeday-coference1.webp",
      "caption": "AWSome Day Image 1"
     },
     {
      "src": "images/conferences/awsomeday-coference2.webp",
      "caption": "AWSome Day Image 2"
     },
     {
      "src": "images/conferences/awsomeday-coference3.webp",
      "caption": "AWSome Day Image 3"
     },
     {
      "src": "images/conferences/awsomeday-coference4.webp",
      "caption": "AWSome Day Image 4"
     },
     {
      "src": "images/conferences/awsomeday-coference2.webp",
      "caption": "AWSome Day Image 5"
     }
    ],
    "links": [
     {
      "label": "LinkedIn",
      "url": "https://www.linkedin.com/posts/rrbalaji_awsomeconference-activity-7217086601628114946--y23?utm_source=share&utm_medium=member_desktop&rcm=ACoAADRS9aMBZdOI4Ihdb8hQpRiXOdWq9n_Z4DE"
     }
    ]
   }
  ]
 },
 "hackathons": {
  "title": "Hackathons & Awards",
  "items": [
   {
    "id": "sih-2025",
    "title": "Smart India Hackathon 2025 — 5 teams selected",
    "org": "MITS University (internal round)",
    "date": "2025",
    "category": "Hackathon",
    "description": "Mentored and led five teams selected at the college-level internal round of SIH 2025.",
    "images": [
     {
      "src": "images/achievements/sih-poster.webp",
      "caption": "SIH Poster"
     },
     {
      "src": "images/achievements/sih-department-level.webp",
      "caption": "Department Level"
     },
     {
      "src": "images/achievements/sihmeeting.webp",
      "caption": "SIH Meeting"
     },
     {
      "src": "images/achievements/team01-group-image1.webp",
      "caption": "Team 01"
     },
     {
      "src": "images/achievements/team02-group-image1.webp",
      "caption": "Team 02"
     },
     {
      "src": "images/achievements/team02-group-image2.webp",
      "caption": "Team 02"
     },
     {
      "src": "images/achievements/team03-ar.webp",
      "caption": "Team 03 AR"
     },
     {
      "src": "images/achievements/team03-group-image1.webp",
      "caption": "Team 03"
     },
     {
      "src": "images/achievements/team03-group-image2.webp",
      "caption": "Team 03"
     },
     {
      "src": "images/achievements/team04-group-image1.webp",
      "caption": "Team 04"
     },
     {
      "src": "images/achievements/team04-group-image2.webp",
      "caption": "Team 04"
     },
     {
      "src": "images/achievements/team05-aibot.webp",
      "caption": "Team 05 AI Bot"
     },
     {
      "src": "images/achievements/team05-group-image1.webp",
      "caption": "Team 05"
     },
     {
      "src": "images/achievements/team05-group-image2.webp",
      "caption": "Team 05"
     }
    ]
   },
   {
    "id": "startup-challenge",
    "title": "First prize — Startup Challenge",
    "org": "MITS University",
    "date": "2025",
    "category": "Award",
    "description": "Won first prize in the university startup challenge.",
    "images": [
     {
      "src": "images/achievements/startup-challenge-certificate-money.webp",
      "caption": "Certificate & Prize"
     },
     {
      "src": "images/achievements/startup-challenge1.webp",
      "caption": "Startup Challenge 1"
     },
     {
      "src": "images/achievements/startup-challenge2.webp",
      "caption": "Startup Challenge 2"
     },
     {
      "src": "images/achievements/startup-challenge-poster.webp",
      "caption": "Poster"
     },
     {
      "src": "images/achievements/startup-idea-slide1.webp",
      "caption": "Idea Slide 1"
     },
     {
      "src": "images/achievements/startup-idea-slide2.webp",
      "caption": "Idea Slide 2"
     },
     {
      "src": "images/achievements/startup-challenge-environment1.webp",
      "caption": "Environment 1"
     },
     {
      "src": "images/achievements/startup-challenge-environment2.webp",
      "caption": "Environment 2"
     },
     {
      "src": "images/achievements/startup-challenge-environment3.webp",
      "caption": "Environment 3"
     },
     {
      "src": "images/achievements/startup-challenge-environment4.webp",
      "caption": "Environment 4"
     },
     {
      "src": "images/achievements/startup-challenge-environment5.webp",
      "caption": "Environment 5"
     },
     {
      "src": "images/achievements/startup-challenge-environment3.webp",
      "caption": "Environment 6"
     },
     {
      "src": "images/achievements/startup-challenge-environment7.webp",
      "caption": "Environment 7"
     }
    ]
   },
   {
    "id": "sih-2024",
    "title": "Smart India Hackathon 2024 — college-level finalist",
    "org": "MITS University",
    "date": "2024",
    "category": "Hackathon",
    "description": "Selected at the college-level internal round and placed 1st at department level; led a team building a museum website with a booking chatbot.",
    "images": [
     {
      "src": "images/achievements/sih2024-01.webp",
      "caption": "SIH 2024 Team"
     },
     {
      "src": "images/achievements/sih2024-02.webp",
      "caption": "SIH 2024 Project"
     },
     {
      "src": "images/achievements/sih2024-03.webp",
      "caption": "SIH 2024 Demo"
     },
     {
      "src": "images/achievements/sih2024-04.webp",
      "caption": "SIH 2024 Presentation"
     }
    ]
   },
   {
    "id": "museum-bot-online-tour-guide-sih-2024-idea",
    "title": "Museum Bot - Online Tour Guide (SIH-2024 Idea)",
    "category": "Build",
    "description": "Built a dynamic museum website using HTML, CSS, JavaScript, and AWS Lambda (Python). Integrated an Amazon Lex chatbot via Kommunicate for ticket booking, event reservations, and visitor query automation. Leveraged ChatGPT and Gemini to enhance development and user experience.",
    "points": [
     "Prototype built with HTML, CSS, js and AWS Lex"
    ],
    "images": [],
    "links": [
     {
      "label": "Demo",
      "url": "https://museumwebsite.s3.ap-northeast-1.amazonaws.com/Website/Museum_for_Tresures/index.html"
     },
     {
      "label": "Code",
      "url": "https://github.com/Balaji5359/Balaji/blob/main/Museum_for_Tresures.zip"
     }
    ]
   },
   {
    "id": "ai-agent-3-days-hackathon-by-product-space",
    "title": "AI Agent - 3 days Hackathon (by Product Space)",
    "category": "Build",
    "description": "An Internal Docs Q&A Agent for Teams for an IT company",
    "points": [
     "Prototype built with React, AWS Bedrock Agent, Llama FM and Python"
    ],
    "images": [],
    "links": [
     {
      "label": "Demo",
      "url": "https://effortless-cassata-3c7aa7.netlify.app/login"
     },
     {
      "label": "LinkedIn (Day 1)",
      "url": "https://www.linkedin.com/posts/rrbalaji_day-1-highlights-and-plan-of-ai-agent-hackthon-activity-7365071215679438849-d-zJ?utm_source=share&utm_medium=member_desktop&rcm=ACoAADRS9aMBZdOI4Ihdb8hQpRiXOdWq9n_Z4DE"
     },
     {
      "label": "LinkedIn (Day 2)",
      "url": "https://www.linkedin.com/posts/rrbalaji_day-2-prototype-and-sample-demo-of-qa-agent-activity-7365426786635034624-bSk4?utm_source=share&utm_medium=member_desktop&rcm=ACoAADRS9aMBZdOI4Ihdb8hQpRiXOdWq9n_Z4DE"
     },
     {
      "label": "LinkedIn (Day 3)",
      "url": "https://www.linkedin.com/posts/rrbalaji_day-3-ai-agent-hackathon-sample-working-activity-7365793362534203392-yEkX?utm_source=share&utm_medium=member_desktop&rcm=ACoAADRS9aMBZdOI4Ihdb8hQpRiXOdWq9n_Z4DE"
     },
     {
      "label": "Video",
      "url": "https://youtu.be/f3UU1HiVXCE"
     }
    ]
   },
   {
    "id": "agentic-ai-pharmacy-ordering-system-hackfusion3-",
    "title": "Agentic AI Pharmacy Ordering System (HackFusion3 - SSGS College)",
    "category": "Build",
    "description": "Built a multi-agent AI system using LLMs to automate medicine ordering with intent extraction, safety validation, and order execution workflows. Implemented agent orchestration with Amazon Bedrock, AWS Lambda, and DynamoDB, ensuring safe transactions and explainable decision tracing.",
    "points": [
     "Tech Stack: Python, Amazon Bedrock, LLMs, AWS Services."
    ],
    "images": [],
    "links": [
     {
      "label": "Demo",
      "url": "https://hackfusion.skillrouteai.com"
     },
     {
      "label": "Code",
      "url": "https://github.com/Balaji5359/HackFusion_Project_BEnd"
     },
     {
      "label": "LinkedIn",
      "url": "https://www.linkedin.com/posts/rrbalaji_hackathon-hackfusion3-aws-activity-7434886433452142593-ADQa?utm_source=share&utm_medium=member_desktop&rcm=ACoAADRS9aMBZdOI4Ihdb8hQpRiXOdWq9n_Z4DE"
     }
    ]
   },
   {
    "id": "learning-pattern-analysis-classroom-strategy-ins",
    "title": "Learning Pattern Analysis & Classroom Strategy Insights (Praxis 2.0 - DSEU)",
    "category": "Build",
    "description": "ML & GenAI Learning Analytics Platform - Developed a machine learning system to identify student learning patterns and predict academic risk using clustering and classification models. Integrated Generative AI using Amazon Bedrock to generate teacher feedback based on ML insights.",
    "points": [
     "Deployed an interactive dashboard on AWS EC2 using Streamlit for real-time analytics. Tech Stack: Python, Machine Learning, Amazon Bedrock, Streamlit"
    ],
    "images": [
     {
      "src": "images/site/praxisprojectimage.webp",
      "caption": ""
     }
    ],
    "links": [
     {
      "label": "Demo",
      "url": "https://praxisproject.streamlit.app/"
     },
     {
      "label": "Code",
      "url": "https://github.com/Balaji5359/learning-patterns-classroom-strategy"
     },
     {
      "label": "LinkedIn",
      "url": "https://www.linkedin.com/posts/rrbalaji_praxis-2-0-hackathon-dseu-activity-7434886433452142593-ADQa?utm_source=share&utm_medium=member_desktop&rcm=ACoAADRS9aMBZdOI4Ihdb8hQpRiXOdWq9n_Z4DE"
     },
     {
      "label": "Video",
      "url": "https://youtu.be/J1qTRoSCbRY"
     }
    ]
   },
   {
    "id": "pm-internships-recommendation-system-sih2025-tea",
    "title": "PM Internships Recommendation System (SIH2025-Team1)",
    "category": "Build",
    "description": "Proposed solution is a lightweight AI tool integrated into the PM Internship portal to help students discover relevant internships. It collects user data—education, skills, interests, and location—and uses rule-based scoring with ML personalization to recommend 3–5 internships",
    "points": [
     "The mobile-first interface supports regional languages and voice assistance, making it accessible to digitally underserved youth. The backend uses Python (Boto3), with React.js for the frontend and DynamoDB for storage. The system is designed for low-resource environments and can scale to other government job and training platforms"
    ],
    "images": [
     {
      "src": "images/hackathons/team01/sihteam01.webp",
      "caption": ""
     }
    ],
    "links": [
     {
      "label": "Demo",
      "url": "https://sih-team01.netlify.app/"
     },
     {
      "label": "Code",
      "url": "https://github.com/Balaji5359/SIH_Team01"
     },
     {
      "label": "LinkedIn",
      "url": "https://www.linkedin.com/posts/rrbalaji_sih-smartindiahackathon-teamleadership-activity-7377231820070961152-Nyiu?utm_source=share&utm_medium=member_desktop&rcm=ACoAADRS9aMBZdOI4Ihdb8hQpRiXOdWq9n_Z4DE"
     },
     {
      "label": "Video",
      "url": "https://youtu.be/856gE6TGziM"
     }
    ]
   },
   {
    "id": "smart-attendance-system-for-institutions-sih2025",
    "title": "Smart Attendance System for Institutions (SIH2025-Team2)",
    "category": "Build",
    "description": "Automated Student Attendance & Analytics System for Colleges This project proposes a smart attendance system using facial recognition or biometric authentication to automate student check-ins. It generates real-time analytics to track attendance trends and provides a cloud-based dashboard for faculty and parents.",
    "points": [
     "Built with HTML, CSS, JavaScript, and hosted on AWS EC2, it integrates Amazon Rekognition, biometric SDKs, and geolocation APIs for secure, location-aware verification. The system ensures privacy through encrypted data and liveness detection, offering a seamless and transparent attendance experience for students, educators, and guardians."
    ],
    "images": [
     {
      "src": "images/hackathons/team02/sihteam02.webp",
      "caption": ""
     }
    ],
    "links": [
     {
      "label": "Demo",
      "url": "https://sih-team02.netlify.app/"
     },
     {
      "label": "LinkedIn",
      "url": "https://www.linkedin.com/posts/rrbalaji_sih-smartindiahackathon-teamleadership-activity-7377231820070961152-Nyiu?utm_source=share&utm_medium=member_desktop&rcm=ACoAADRS9aMBZdOI4Ihdb8hQpRiXOdWq9n_Z4DE"
     }
    ]
   },
   {
    "id": "ar-argumented-reality-for-heritage-of-india-sih2",
    "title": "AR-Argumented Reality for Heritage of India (SIH2025-Team3)",
    "category": "Build",
    "description": "HeritageAR is an immersive AR-based platform designed to digitally preserve and showcase India's rich cultural heritage. The idea centers on using augmented reality to recreate historical monuments, artifacts, and traditions in interactive 3D formats accessible via mobile devices.",
    "points": [
     "The prototype includes a Unity-powered AR app integrated with cloud-hosted assets and voice-guided storytelling. It aims to engage students, tourists, and researchers by offering virtual tours, educational overlays, and multilingual support—bridging the gap between history and technology"
    ],
    "images": [
     {
      "src": "images/hackathons/team03/sihteam03.webp",
      "caption": ""
     }
    ],
    "links": [
     {
      "label": "Demo",
      "url": "https://heritageapp1.netlify.app/"
     },
     {
      "label": "Code",
      "url": "https://github.com/Balaji5359/SIH_Team03"
     },
     {
      "label": "LinkedIn",
      "url": "https://www.linkedin.com/posts/rrbalaji_sih-smartindiahackathon-teamleadership-activity-7377231820070961152-Nyiu?utm_source=share&utm_medium=member_desktop&rcm=ACoAADRS9aMBZdOI4Ihdb8hQpRiXOdWq9n_Z4DE"
     },
     {
      "label": "Video",
      "url": "https://youtu.be/ReZgqLI3Hq0"
     }
    ]
   },
   {
    "id": "one-step-personalization-for-10-th-and-12-ths-st",
    "title": "One Step Personalization for 10 th and 12 ths students with AI (SIH2025-Team4)",
    "category": "Build",
    "description": "This project proposes a smart career recommendation system tailored for students in rural and semi-urban areas. It uses AI to analyze academic performance, interests, and skillsets to suggest suitable career paths and relevant government schemes.",
    "points": [
     "The prototype includes a mobile-friendly web app built with React.js and Python (Flask), integrated with a chatbot for personalized guidance. It supports multilingual access and is designed to work in low-bandwidth environments, ensuring inclusivity and scalability across educational institutions."
    ],
    "images": [
     {
      "src": "images/hackathons/team04/sihteam04.webp",
      "caption": ""
     }
    ],
    "links": [
     {
      "label": "Demo",
      "url": "https://sih-team04.netlify.app/"
     },
     {
      "label": "Code",
      "url": "https://github.com/Balaji5359/SIH_Team04"
     },
     {
      "label": "LinkedIn",
      "url": "https://www.linkedin.com/posts/rrbalaji_sih-smartindiahackathon-teamleadership-activity-7377231820070961152-Nyiu?utm_source=share&utm_medium=member_desktop&rcm=ACoAADRS9aMBZdOI4Ihdb8hQpRiXOdWq9n_Z4DE"
     },
     {
      "label": "Video",
      "url": "https://www.youtube.com/watch?v=wsZKIStVBUI"
     }
    ]
   },
   {
    "id": "multi-lingual-bot-for-college-and-institutions-q",
    "title": "Multi Lingual bot for College and Institutions Query Handling (SIH2025-Team5)",
    "category": "Build",
    "description": "Read it and give Idea and prototype in small paragraph description",
    "points": [
     "The prototype includes a mobile app built with React Native and a backend powered by Python and AWS services. It features AI-driven alerts, personalized health tips, and dashboards for students and counselors—promoting early intervention and holistic wellness in academic environments."
    ],
    "images": [
     {
      "src": "images/hackathons/team05/sihteam05.webp",
      "caption": ""
     }
    ],
    "links": [
     {
      "label": "Demo",
      "url": "https://sih-team05.netlify.app/"
     },
     {
      "label": "Code",
      "url": "https://github.com/Balaji5359"
     },
     {
      "label": "LinkedIn",
      "url": "https://www.linkedin.com/posts/rrbalaji_sih-smartindiahackathon-teamleadership-activity-7377231820070961152-Nyiu?utm_source=share&utm_medium=member_desktop&rcm=ACoAADRS9aMBZdOI4Ihdb8hQpRiXOdWq9n_Z4DE"
     },
     {
      "label": "Video",
      "url": "https://youtu.be/zuBHOgm_W2o?si=59WVjQuhGG5y-cmJ"
     }
    ]
   }
  ]
 },
 "activities": {
  "title": "Activities",
  "items": [
   {
    "id": "essay",
    "title": "Essay Writing — 1st Prize, Science Day",
    "category": "Award",
    "description": "First prize in the Science Day essay competition.",
    "images": [
     {
      "src": "images/achievements/scienceday-essay-certificate.webp",
      "caption": "Essay Certificate"
     },
     {
      "src": "images/achievements/scienceday-image.webp",
      "caption": "HOD's and Vice-Principal"
     },
     {
      "src": "images/achievements/scienceday-essay-photo.webp",
      "caption": "Prize Photo"
     }
    ]
   },
   {
    "id": "cyber",
    "title": "Cyber Security certification",
    "category": "Certification",
    "description": "",
    "images": [
     {
      "src": "images/achievements/cyber-pre-certificate-shield.webp",
      "caption": "Certificate Shield"
     },
     {
      "src": "images/achievements/cyber-pre-certificate.webp",
      "caption": "Certificate"
     },
     {
      "src": "images/achievements/cyber-pre-image-newpaper1.webp",
      "caption": "Newspaper Feature 1"
     },
     {
      "src": "images/achievements/cyber-pre-image-newpaper2.webp",
      "caption": "Newspaper Feature 2"
     },
     {
      "src": "images/achievements/cyber-pre-image-newpaper3.webp",
      "caption": "Newspaper Feature 3"
     },
     {
      "src": "images/achievements/cyber-pre-image-newpaper4.webp",
      "caption": "Newspaper Feature 4"
     },
     {
      "src": "images/achievements/cyber-pre-image-newpaper5.webp",
      "caption": "Newspaper Feature 5"
     }
    ]
   },
   {
    "id": "chess-competition",
    "title": "Chess Competition",
    "category": "Award",
    "description": "Secured 1st position in the college Chess competition",
    "images": [
     {
      "src": "images/achievements/chess-compettion2.webp",
      "caption": ""
     },
     {
      "src": "images/achievements/chess-competation3.webp",
      "caption": ""
     },
     {
      "src": "images/achievements/chess-compettion.webp",
      "caption": ""
     },
     {
      "src": "images/achievements/chess-spokeneng-prizes.webp",
      "caption": ""
     }
    ]
   },
   {
    "id": "speaking-competition",
    "title": "Speaking Competition",
    "category": "Award",
    "description": "Secured 2nd position in the college Speaking competitions",
    "images": [
     {
      "src": "images/achievements/spoken-eng-compettion.webp",
      "caption": ""
     },
     {
      "src": "images/achievements/spoken-eng-compettion2.webp",
      "caption": ""
     }
    ]
   },
   {
    "id": "activities-in-hackerrank",
    "title": "Activities in HackerRank",
    "subtitle": "Second Year",
    "category": "Activity",
    "description": "Apart from Academics, I actively participated in coding challenges on HackerRank, earning multiple certificates in Python, Problem Solving, and SQL to enhance my programming skills.",
    "images": [
     {
      "src": "images/activities/2ndyear-hackerrank1.webp",
      "caption": ""
     },
     {
      "src": "images/activities/2ndyear-hackerrank2.webp",
      "caption": ""
     },
     {
      "src": "images/activities/2ndyear-hackerrank3.webp",
      "caption": ""
     },
     {
      "src": "images/activities/2ndyear-hackerrank4.webp",
      "caption": ""
     },
     {
      "src": "images/activities/2ndyear-hackerrank5.webp",
      "caption": ""
     }
    ]
   },
   {
    "id": "seminar-on-aws-cloud-and-ec2-service",
    "title": "Seminar on AWS Cloud and EC2 Service",
    "subtitle": "Third Year",
    "category": "Activity",
    "description": "Presented a seminar on AWS Cloud, basics of Cloud Computing, detailed insights into EC2 services and practically demonstrating their usage, enhancing my understanding of cloud technologies.",
    "images": [
     {
      "src": "images/activities/3rdyear-ec2-seminar1.webp",
      "caption": ""
     },
     {
      "src": "images/activities/3rdyear-ec2-seminar2.webp",
      "caption": ""
     },
     {
      "src": "images/activities/3rdyear-ec2-seminar3.webp",
      "caption": ""
     },
     {
      "src": "images/activities/3rdyear-ec2-seminar4.webp",
      "caption": ""
     },
     {
      "src": "images/activities/3rdyear-ec2-seminar5.webp",
      "caption": ""
     }
    ]
   },
   {
    "id": "activities-in-gfg",
    "title": "Activities in GFG",
    "subtitle": "Third Year",
    "category": "Activity",
    "description": "To gain more knowledge on coding and problem solving, apart from labs programs solved some hundreds of problems on GeeksforGeeks and participated in various coding competitions hosted by GFG.",
    "images": [
     {
      "src": "images/activities/3rdyear-gfg1.webp",
      "caption": ""
     },
     {
      "src": "images/activities/3rdyear-gfg2.webp",
      "caption": ""
     },
     {
      "src": "images/activities/3rdyear-gfg3.webp",
      "caption": ""
     },
     {
      "src": "images/activities/3rdyear-gfg5.webp",
      "caption": ""
     },
     {
      "src": "images/activities/3rdyear-gfg14.webp",
      "caption": ""
     }
    ]
   },
   {
    "id": "school-events-volunteering",
    "title": "School Events Volunteering",
    "subtitle": "Third Year",
    "category": "Activity",
    "description": "Volunteered and organized various school-level events and activities.Guided students about carrer, college applications, and extracurricular involvement to help them make informed decisions about their futures.",
    "images": [
     {
      "src": "images/activities/3rdyear-schoolevent1.webp",
      "caption": ""
     },
     {
      "src": "images/activities/3rdyear-schoolevent2.webp",
      "caption": ""
     },
     {
      "src": "images/activities/3rdyear-schoolevent3.webp",
      "caption": ""
     },
     {
      "src": "images/activities/3rdyear-schoolevent3-1.webp",
      "caption": ""
     },
     {
      "src": "images/activities/3rdyear-schoolevent4.webp",
      "caption": ""
     },
     {
      "src": "images/activities/3rdyear-schoolevent5.webp",
      "caption": ""
     },
     {
      "src": "images/activities/3rdyear-schoolevent6.webp",
      "caption": ""
     }
    ]
   },
   {
    "id": "attended-soft-skills-workshop",
    "title": "Attended Soft Skills Workshop",
    "subtitle": "Third Year",
    "category": "Activity",
    "description": "Attended soft skills workshops to enhance communication, teamwork, and leadership abilities.Involved actively with Dr.M.Prathima Mam and learned many new things which helped me to improve my personality and communication skills, and build connection with them.",
    "images": [
     {
      "src": "images/activities/3rdyear-softskills1.webp",
      "caption": ""
     },
     {
      "src": "images/activities/3rdyear-softskills2.webp",
      "caption": ""
     },
     {
      "src": "images/activities/3rdyear-softskills3.webp",
      "caption": ""
     },
     {
      "src": "images/activities/3rdyear-softskills4.webp",
      "caption": ""
     },
     {
      "src": "images/activities/3rdyear-softskills5.webp",
      "caption": ""
     },
     {
      "src": "images/activities/3rdyear-softskills6.webp",
      "caption": ""
     }
    ]
   },
   {
    "id": "mysivi-english-communication-streak-platinum-bad",
    "title": "MySivi English Communication Streak – Platinum Badge",
    "subtitle": "Fourth Year",
    "category": "Activity",
    "description": "Beyond college training and soft skills classes, I took the initiative to improve my spoken English through daily practice on MySivi. With a 225-day streak, 350+ conversations, and consistent grammar lessons, I earned the Platinum badge - strengthening my communication for tech presentations, teamwork, and leadership.",
    "images": [
     {
      "src": "images/activities/4thyear-my-sivi1.webp",
      "caption": ""
     },
     {
      "src": "images/activities/4thyear-my-sivi2.webp",
      "caption": ""
     },
     {
      "src": "images/activities/4thyear-my-sivi3.webp",
      "caption": ""
     },
     {
      "src": "images/activities/4thyear-my-sivi4.webp",
      "caption": ""
     },
     {
      "src": "images/activities/4thyear-my-sivi5.webp",
      "caption": ""
     }
    ]
   },
   {
    "id": "spoken-english-video",
    "title": "Spoken English competition (video)",
    "category": "Award",
    "description": "",
    "video": "videos/achievements/spoken-english-competition.mp4"
   }
  ]
 },
 "awsjourney": {
  "title": "AWS Journey",
  "items": [
   {
    "id": "ai-led-sdlc-workshop-kiro-amazon-bedrock-agentco-0",
    "title": "AI-Led SDLC Workshop — Kiro & Amazon Bedrock AgentCore",
    "date": "March 25, 2026",
    "category": "Event",
    "description": "In-person AI-SDLC workshop at Amazon Bagmane Orion with AWS SAs; hands-on labs for Kiro + AgentCore + Bedrock agents, plus startup feedback.",
    "points": [
     "Translating SDLC into AI-SDLC using agentic workflows",
     "Built and tested Bedrock AgentCore flows with Kiro",
     "Networking with AWS Solution Architects and peers",
     "Got actionable feedback on scaling my AI product"
    ],
    "tags": [
     "AWS",
     "AgentCore",
     "Bedrock",
     "GenAI",
     "Workshop"
    ],
    "images": [
     {
      "src": "images/events/aisdlc-ws-2026-03-25-at-bengluru-0.webp",
      "caption": ""
     }
    ]
   },
   {
    "id": "amazon-quicksuite-hands-on-unlock-ai-powered-pro-1",
    "title": "Amazon QuickSuite Hands-on — Unlock AI-Powered Productivity",
    "date": "March 16, 2026",
    "category": "Event",
    "description": "Visited Amazon DC (Aquila) for QuickSuite workshop on building intelligent productivity systems with custom agents, analytics, flows, and governance.",
    "points": [
     "Prototyped custom AI agents with QuickSuite",
     "QuickSight + Flows automation for business processes",
     "Discussed Responsible AI guardrails with AWS architects",
     "Career and product roadmap chats with SA team"
    ],
    "tags": [
     "AWS",
     "QuickSuite",
     "AI Agents",
     "Analytics",
     "Automation"
    ],
    "images": [
     {
      "src": "images/events/aws-quicksuit-ws-2026-03-25-at-bengluru-0.webp",
      "caption": ""
     }
    ]
   },
   {
    "id": "2nd-year-cst-department-event-aws-ai-global-cert-2",
    "title": "2nd Year CST Department Event - AWS, AI & Global Certification road-map Session",
    "date": "February 05, 2026",
    "category": "Event",
    "description": "Delivered an in-depth AWS session for 2nd year CST students on cloud foundations, certifications, AI/DevOps workflows, and practical industry-ready learning pathways.",
    "points": [
     "Guided students on a practical AWS roadmap from beginner to project-ready",
     "Connected AI + DevOps concepts with real implementation examples",
     "Shared project workflow and how to build consistency in learning",
     "Strong engagement and student interest for advanced follow-up sessions"
    ],
    "tags": [
     "CST Department",
     "AWS Session",
     "AI",
     "DevOps",
     "Student Mentoring"
    ],
    "images": [
     {
      "src": "images/talks/dept-2nd-session-image0.webp",
      "caption": ""
     }
    ]
   },
   {
    "id": "aws-activate-approved-startup-funding-credits-10-3",
    "title": "AWS Activate Approved - Startup Funding Credits ($1000)",
    "date": "February 04, 2026",
    "category": "Startup",
    "description": "Recognized under AWS Startups and received AWS Activate credits worth $1000 as initial startup funding support after three rejections.",
    "points": [
     "Approved on 04-02-2026 after 3 previous rejections",
     "Received official confirmation email: Your AWS Activate Credits are approved - get started now",
     "Credits added to billing for eligible AWS services",
     "Funding supports development and launch acceleration for the startup"
    ],
    "tags": [
     "AWS Startups",
     "AWS Activate",
     "$1000 Credits",
     "Startup Funding",
     "Persistence"
    ],
    "images": [
     {
      "src": "images/aws-journey/aws-startup-credits.webp",
      "caption": ""
     }
    ]
   },
   {
    "id": "cst-department-event-guiding-juniors-on-aws-cert-4",
    "title": "CST Department Event - Guiding Juniors on AWS & Certifications",
    "date": "January 03, 2026",
    "category": "Event",
    "description": "Conducted two sessions (9 AM-11 AM and 3 PM-5 PM) on AWS, cloud journey, global certifications, and project demonstrations for 140+ students.",
    "points": [
     "Explained AWS fundamentals and a clear learning roadmap",
     "Showcased EC2, S3, Bedrock, Amplify, and Amazon Q demos",
     "Presented AI and DevOps use cases with end-to-end project demo",
     "Recognized by HOD Dr Dinesh K and department coordinator"
    ],
    "tags": [
     "CST Department",
     "AWS",
     "Cloud Computing",
     "Knowledge Sharing",
     "Career Guidance"
    ],
    "images": [
     {
      "src": "images/talks/dept-3rd-session-image1.webp",
      "caption": ""
     }
    ]
   },
   {
    "id": "skill-bee-club-aws-workshop-5",
    "title": "Skill Bee Club - AWS Workshop",
    "date": "December 29, 2025",
    "category": "Event",
    "description": "Conducted a university-wide AWS workshop through Skill Bee Club covering cloud fundamentals, services, and practical project pathways.",
    "points": [
     "Delivered AWS fundamentals for cross-department students",
     "Covered practical service usage and project orientation",
     "Guided participants on certification and learning direction",
     "Helped students understand real-world cloud adoption"
    ],
    "tags": [
     "Skill Bee Club",
     "AWS Workshop",
     "Cloud Fundamentals",
     "Student Community"
    ],
    "images": [
     {
      "src": "images/talks/skill-beeclub-session-image0-29-12-25.webp",
      "caption": ""
     }
    ]
   },
   {
    "id": "aws-session-for-data-science-students-6",
    "title": "AWS Session for Data Science Students",
    "date": "December 23, 2025",
    "category": "Event",
    "description": "Delivered an AWS-focused session to 100+ Data Science students, sharing cloud learning journey, certifications, and hands-on service understanding.",
    "points": [
     "Motivated students to pursue AWS and cloud skill building",
     "Explained practical roadmap from beginner to certified learner",
     "Shared project experiences and applied cloud insights",
     "Interactive Q&A with strong student participation"
    ],
    "tags": [
     "Data Science Department",
     "AWS Session",
     "Mentoring",
     "Cloud Journey"
    ],
    "images": [
     {
      "src": "images/talks/ds-session-image1-23-12-25.webp",
      "caption": ""
     }
    ]
   },
   {
    "id": "aws-re-invent-2025-las-vages-usa-7",
    "title": "AWS re:Invent 2025 (Las Vages, USA)",
    "date": "December 1-5, 2025",
    "category": "Conference",
    "description": "My Learning Journey from AWS re:Invent (Dec 1–5) | 5 Days of Deep AI Agents & AWS Insights on new services from Las Vegas (USA) online live. After getting notification mail from AWS about re:Invent, from Day One, I made a conscious decision to learn deeply, document everything, and reflect on every insight shared by industry leaders. The AWS re:Invent event was not just a conference for me — it was a mindset shift towards AWS and Agentic AI.",
    "points": [
     "Keynotes by AWS CEO and Dr Swami Shiva Subramanyam - most impactful moments",
     "AI Agents Core Components: Model, Code, Tools (APIs, workflows)",
     "Agent Memory: Enables learning from experience, history-aware agents",
     "Agent Evaluation: Measuring agent behavior, continuous improvement",
     "Amazon Nova: Nova Lite, Nova Pro, Nova Omni - Unified multimodal model",
     "Bring Your Own Data: Train custom models, Fine-tune or build from scratch",
     "Amazon Nova Forge: Access to open-training models (Cohere, Stability)",
     "AI Factory Concept: Domain-specific AI at scale with reliability + governance",
     "AWS Lambda: Durable functions, Event-driven architecture",
     "Amazon S3: Max object size 5TB, Intelligent Tiering & replication",
     "AWS Security Hub & FortiAgent for secure applications",
     "DevOps Agent: Operational excellence, Faster alerts, reduced ops load",
     "Reinforcement fine-tuning in Amazon Bedrock for improved accuracy"
    ],
    "tags": [
     "re:Invent",
     "AI Agents",
     "Amazon Bedrock",
     "Nova Models",
     "Agentic AI",
     "AWS CEO Keynote",
     "Agent Memory",
     "AI Factory",
     "Las Vegas Online"
    ],
    "images": []
   },
   {
    "id": "skillroute-ai-startup-launch-8",
    "title": "SkillRoute-AI Startup Launch",
    "date": "***** 2026",
    "category": "Startup",
    "description": "Founded SkillRoute-AI, an AI-powered skill development platform built entirely on AWS services. Transformed a pre-final year project into a production-ready startup after applying 2 years experience and learning of AWS.",
    "points": [
     "First product launch planned for October 2025",
     "Built using Amazon Bedrock, Lambda, S3, EC2, DynamoDB and many other AWS services",
     "Agentic AI application for personalized learning",
     "Operating as a registered company with structured processes"
    ],
    "tags": [
     "Startup",
     "GenAI",
     "Amazon Bedrock",
     "Full-Stack",
     "AI Agents",
     "..."
    ],
    "images": []
   },
   {
    "id": "aws-certified-ai-practitioner-9",
    "title": "AWS Certified AI Practitioner 🏆",
    "date": "December 11, 2025",
    "category": "Global Certification",
    "description": "Successfully cleared AWS Certified AI Practitioner (AIF-C01) exam - second global certification in one month! Secured 100% exam voucher through AWS Skill Builder and AWS Educate programs.",
    "points": [
     "Exam Score: 766/1000 - Strong Performance",
     "Double AWS Global Certification in one month",
     "20+ AWS AI services explored with hands-on experience",
     "Deep understanding of AIML, LLM, FM, RAG, Fine-Tuning",
     "AI Security and Compliance expertise",
     "100% exam voucher secured through consistent effort"
    ],
    "tags": [
     "Global Certification",
     "AI Practitioner",
     "GenAI",
     "AWS AI Services",
     "Double Achievement"
    ],
    "images": [
     {
      "src": "images/aws-journey/aws-certified-ai-practitioner.webp",
      "caption": ""
     }
    ]
   },
   {
    "id": "aws-certified-cloud-practitioner-10",
    "title": "AWS Certified Cloud Practitioner 🏆",
    "date": "November 18, 2025",
    "category": "Global Certification",
    "description": "Successfully cleared AWS Global Certification - Cloud Practitioner in 4th year B.Tech. Comprehensive understanding of AWS Cloud fundamentals, core services, security, architecture, pricing, and support models.",
    "points": [
     "Exam Score: 761/1000 - Strong Performance",
     "Mastered 100+ AWS services across all domains",
     "Deep understanding of cloud economics and billing",
     "Expertise in AWS security and compliance frameworks",
     "Hands-on experience with AWS Well-Architected Framework",
     "Completed extensive training through AWS Skill Builder"
    ],
    "tags": [
     "Global Certification",
     "AWS Services",
     "Cloud Fundamentals",
     "4th Year Achievement"
    ],
    "images": [
     {
      "src": "images/aws-journey/aws-certified-cloud-practitioner.webp",
      "caption": ""
     }
    ]
   },
   {
    "id": "aws-academy-graduate-cloud-foundations-11",
    "title": "AWS Academy Graduate - Cloud Foundations",
    "date": "August 2025",
    "category": "Certification",
    "description": "Completed a learning of all basics of AWS Cloud including core services, security, architecture, pricing, and support.Started journey in ETC for Global Certification voucher.",
    "points": [
     "Revision of core AWS services",
     "Hands-on labs and quizzes for practical understanding",
     "Became AWS Academy Graduate",
     "Suggested to 40+ juniors to join ETC, and 38 joined"
    ],
    "tags": [
     "Services Revision",
     "AWS Services",
     "Global Certification Voucher"
    ],
    "images": []
   },
   {
    "id": "aws-builders-online-conference-12",
    "title": "AWS Builders Online Conference",
    "date": "July 31, 2025",
    "category": "Conference",
    "description": "Attended AWS Builders Online Series focused on agent building, scaling, and application development. Applied learnings directly to startup foundation.",
    "points": [
     "Gained insights into agent building and scaling",
     "Applied knowledge to AI agent-based application",
     "Received $25 AWS credits for project building",
     "Transformed project into startup foundation"
    ],
    "tags": [
     "Agentic AI",
     "AWS Builders",
     "Scaling"
    ],
    "images": []
   },
   {
    "id": "aws-summit-new-york-13",
    "title": "AWS Summit New York",
    "date": "July 16, 2025",
    "category": "Conference",
    "description": "Explored cutting-edge AWS services at New York Summit, focusing on AI Agent development, new AWS services for agents, and Agentic core sub-services.",
    "points": [
     "Met industry leaders and AWS AI Agent developers",
     "Learned about new AWS services for AI Agent builders",
     "Discussed future of Agentic AI with experts",
     "Networking with global tech leaders"
    ],
    "tags": [
     "AI Agents",
     "AWS Services",
     "Global Summit"
    ],
    "images": []
   },
   {
    "id": "aws-summit-india-mumbai-bangalore-14",
    "title": "AWS Summit India (Mumbai & Bangalore)",
    "date": "June 26, 2025",
    "category": "Conference",
    "description": "Attended AWS Summit in both Mumbai and Bangalore, exploring real-world applications of AWS in government services, GenAI, and next-gen hardware.",
    "points": [
     "Poshan Tracker - impacting 100M+ lives",
     "Digilocker - 526M+ users, 9.4B+ documents",
     "AWS Graviton 4 - 45% faster for Java, 40% faster for databases",
     "AWS Trainium 2 - 4x faster, 3x more energy efficient",
     "Foundation Models, RAG, Knowledge Bases, Guardrails"
    ],
    "tags": [
     "GenAI",
     "Graviton",
     "Trainium",
     "RAG",
     "Foundation Models"
    ],
    "images": []
   },
   {
    "id": "amazon-bedrock-training-building-genai-applicati-15",
    "title": "Amazon Bedrock Training - Building GenAI Applications",
    "date": "July 2025",
    "category": "Certification",
    "description": "Completed comprehensive Amazon Bedrock training covering generative AI, foundation models, RAG, LangChain, and Bedrock integrations.",
    "points": [
     "Foundation Models: Amazon Titan, Claude 3, Stable Diffusion",
     "RAG (Retrieval Augmented Generation)",
     "LangChain framework for LLM-powered apps",
     "Bedrock integrations: models, prompts, agents",
     "Knowledge Bases and fine-tuning techniques"
    ],
    "tags": [
     "Amazon Bedrock",
     "GenAI",
     "RAG",
     "LangChain",
     "Foundation Models"
    ],
    "images": []
   },
   {
    "id": "aws-educate-emerging-talent-community-member-16",
    "title": "AWS Educate Emerging Talent Community Member",
    "date": "June 13, 2025",
    "category": "Membership",
    "description": "Joined AWS Educate Emerging Talent Community after completing 7-8 courses and exploring AWS blogs and company case studies.",
    "points": [
     "Completed 7-8 AWS courses on Compute, Storage, Networking",
     "Deep dive into AWS blogs and case studies",
     "Started research on Amazon Bedrock and GenAI",
     "Connected with global AWS community"
    ],
    "tags": [
     "AWS Educate",
     "Community",
     "Research"
    ],
    "images": []
   },
   {
    "id": "aws-educate-7-badges-earned-17",
    "title": "AWS Educate - 7 Badges Earned",
    "date": "April - May 2025",
    "category": "Training",
    "description": "Earned 7 badges across AWS core services through hands-on simulations and labs on AWS Educate platform.",
    "points": [
     "Storage: S3, EBS, EFS - hosted static website on S3",
     "Compute: EC2, EKS, ECS - launched and connected to instances",
     "Database: RDS, DynamoDB - created MySQL RDS instance",
     "Serverless: Lambda, Fargate - triggered Lambda from S3",
     "Networking: VPC, Subnets, Security Groups, Gateways",
     "Security: IAM users, groups, roles, access management"
    ],
    "tags": [
     "AWS Educate",
     "Hands-on",
     "Labs",
     "Simulations"
    ],
    "images": []
   },
   {
    "id": "aws-cloud-practitioner-essentials-18",
    "title": "AWS Cloud Practitioner Essentials",
    "date": "October 2024",
    "category": "Certification",
    "description": "Completed comprehensive 15-day training covering 50+ AWS services as preparation for AWS Cloud Practitioner certification.",
    "points": [
     "50+ AWS services covered",
     "Compute, Storage, Networking, Security",
     "Global Infrastructure and Reliability",
     "Monitoring, Analytics, Pricing, Support",
     "Migration and Innovation"
    ],
    "tags": [
     "AWS Skill Builder",
     "Cloud Practitioner",
     "Certification Prep"
    ],
    "images": []
   },
   {
    "id": "aws-lex-chatbot-development-training-19",
    "title": "AWS Lex - Chatbot Development Training",
    "date": "August 2024",
    "category": "Training",
    "description": "Successfully completed Amazon Lex training and built a museum ticket booking chatbot using Amazon Lex and Lambda.",
    "points": [
     "Built conversational interfaces",
     "Museum ticket booking chatbot project",
     "Lambda function integration",
     "Customer service applications"
    ],
    "tags": [
     "Amazon Lex",
     "Lambda",
     "Chatbot",
     "Conversational AI"
    ],
    "images": []
   },
   {
    "id": "awsome-day-conference-cloud-journey-begins-20",
    "title": "AWSome Day Conference - Cloud Journey Begins",
    "date": "July 11, 2024",
    "category": "Conference",
    "description": "My first AWS conference that sparked the cloud computing journey. Learned AWS basics and received $25 credits to explore services.",
    "points": [
     "How cloud differs from data centers",
     "AWS EC2, Lambda, DynamoDB, S3 fundamentals",
     "Building and deploying ML models on cloud",
     "Serverless application development",
     "Received $25 AWS credits"
    ],
    "tags": [
     "AWS Basics",
     "First Conference",
     "B.Tech 2nd Year"
    ],
    "images": []
   }
  ]
 },
 "contact": {
  "title": "Contact",
  "intro": "For research collaborations, questions about BREATHE, or anything else — send a message and I will reply by email.",
  "items": []
 }
};
