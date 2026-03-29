// Contains constant data for using in website
// ! Don't remove anything from here if not sure

import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  python,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  threejs,
  project1,
  project2,
  project3,
  project4,
  project5,
  project6,
  user1,
  user2,
  user3,
  youtube,
  linkedin,
  twitter,
  github,
  OIP,
  logo,
  kiitlogo,
  KIIT_logo,
} from "../assets";

// Navbar Links
export const NAV_LINKS = [
  {
    id: "about",
    title: "About",
    link: null,
  },
  {
    id: "work",
    title: "Work",
    link: null,
  },
  {
    id: "education",
    title: "Education",
    link: null,
  },
  {
    id: "contact",
    title: "Contact",
    link: null,
  },
] as const;

// Services
export const SERVICES = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "MERN Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Designer",
    icon: creator,
  },
] as const;

// Technologies
export const TECHNOLOGIES = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "python",
    icon: python,
  },
  {
    name: "docker",
    icon: docker,
  },
] as const;

//My Education
export const EXPERIENCES1 = [
  {
    title: "Btech-Computer Science Engineering",
    company_name: "Kalinga Institute of Industrial Technology",
    icon: kiitlogo,
    iconBg: "#383E56",
    date: "July 2023 - May 202",
    points: [
      "Studied core computer science subjects including Data Structures, Algorithms, Operating Systems, and Database Management Systems.",
      "Developed hands-on projects in web development, machine learning, and software engineering.",
      "Applied problem-solving skills to design efficient and scalable solutions.",
      "Collaborated on academic and team projects, improving teamwork and communication skills.",
      "Gained practical experience with modern programming languages and development tools."
    ],
  },
  {
    title: "Secondary High School",
    company_name: "Daspur Vivakananda High School",
    icon: OIP,
    iconBg: "#383E56",
    date: "January 2015 - April 2023",
    points: [
      "Completed secondary education with a strong foundation in mathematics, science, and analytical thinking.",
      "Developed problem-solving and logical reasoning skills through academic coursework.",
      "Participated in school activities and group projects, enhancing teamwork and communication abilities.",
      "Built discipline and time management skills while balancing academics and extracurricular activities.",
      "Gained basic exposure to computer fundamentals and digital tools."
    ],
  }
] as const;
// Experiences
export const EXPERIENCES = [
  {
    title: "Developer",
    company_name: "Pinnacle Lab",
    icon: OIP,
    iconBg: "#383E56",
    date: "February 2026 - April 2026",
    points: [
      "Developing and maintaining web applications.",
      "Collaborating with cross-functional teams to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
    ],
  },

] as const;

// Testimonials

// Projects
export const PROJECTS = [
  {
    name: "Smart Green Cart",
    description:
      "Built a Smart Green Cart system focused on sustainable shopping, enabling smart product selection and eco-friendly practices.",
    tags: [
      {
        name: "node.js",
        color: "blue-text-gradient",
      },
      {
        name: "express.js",
        color: "green-text-gradient",
      },
      {
        name: "mongoDB",
        color: "pink-text-gradient",
      },
    ],
    image: project1,
    source_code_link: "https://github.com/tinnipubal1003/smart-green-cart",
  },
  {
    name: "Movie Recomander",
    description:
      "Designed a content-based movie recommendation system leveraging cosine similarity to deliver personalized movie suggestions.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "scikit-learn",
        color: "green-text-gradient",
      },
      {
        name: "html",
        color: "pink-text-gradient",
      },
    ],
    image: project2,
    source_code_link: "https://github.com/pubal23405s-sudo/movie-recommender",
  },
  {
    name: "Adible Oil Website",
    description:
      "Designed and developed a full-stack edible oil website featuring product catalog, user-friendly interface, and seamless browsing experience.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "threeJS",
        color: "green-text-gradient",
      },
      {
        name: "python",
        color: "pink-text-gradient",
      },
    ],
    image: project3,
    source_code_link: "https://github.com/arka2024/Echolon",
  }
] as const;

export const SOCIALS = [
  {
    name: "YouTube",
    icon: youtube,
    link: "https://www.youtube.com/@OPGAMER.",
  },
  {
    name: "Linkedin",
    icon: linkedin,
    link: "https://www.linkedin.com/in/sanidhyy",
  },
  {
    name: "Twitter",
    icon: twitter,
    link: "https://twitter.com/TechnicalShubam",
  },
  {
    name: "GitHub",
    icon: github,
    link: "https://github.com/sanidhyy",
  },
] as const;
