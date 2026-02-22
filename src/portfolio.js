/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "shalvindidwaniya",
  title: "Hi all, I'm Shalvin",
  subTitle: emoji(
    "A passionate AI & Data Engineering student 🚀 at MNIT Jaipur with a strong interest in Software Development, AI, and Data Science. I love building projects — from GPU-accelerated image pipelines to browser games!"
  ),
  resumeLink: "", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/shalvindidwaniya",
  linkedin: "https://www.linkedin.com/in/shalvindidwaniya/",
  gmail: "shalvindidwaniya@gmail.com",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "AI & DATA ENGINEERING STUDENT WHO LOVES BUILDING THINGS FROM GPU PIPELINES TO BROWSER GAMES",
  skills: [
    emoji(
      "⚡ Build GPU-accelerated compute pipelines using OpenCL and expose them via REST APIs"
    ),
    emoji(
      "⚡ Develop interactive web applications with React, JavaScript, HTML & CSS"
    ),
    emoji(
      "⚡ Explore AI, Data Science, and Machine Learning with Python, NumPy, Pandas & Matplotlib"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "html-5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "css3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "reactjs",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "C/C++",
      fontAwesomeClassname: "fas fa-code"
    },
    {
      skillName: "sql-database",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "git",
      fontAwesomeClassname: "fab fa-git-alt"
    },
    {
      skillName: "github",
      fontAwesomeClassname: "fab fa-github"
    },
    {
      skillName: "npm",
      fontAwesomeClassname: "fab fa-npm"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Malaviya National Institute of Technology, Jaipur",
      logo: require("./assets/images/harvardLogo.png"), // Replace with MNIT logo
      subHeader: "B.Tech in Artificial Intelligence and Data Engineering",
      duration: "August 2023 – May 2027",
      desc: "CGPA: 9.06/10. Coursework includes Data Structures, Algorithms, DBMS, Machine Learning, Image Processing, Computer Networks, and more.",
      descBullets: [
        "Design Lead and Mentor at MNIT C2C (Code to Career) Club",
        "Joint Secretary at DIL (Dramatics Society of MNIT)"
      ]
    },
    {
      schoolName: "Kendriya Vidyalaya, Bhilwara",
      logo: require("./assets/images/stanfordLogo.png"), // Replace with KV logo
      subHeader: "Higher Secondary – PCM (Class XII)",
      duration: "August 2021 – June 2022",
      desc: "Percentage: 98.8%",
      descBullets: []
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Programming (C, C++, Python, JS)",
      progressPercentage: "80%"
    },
    {
      Stack: "Web Development (React, HTML, CSS)",
      progressPercentage: "72%"
    },
    {
      Stack: "AI / Data Science",
      progressPercentage: "65%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Design Lead & Mentor",
      company: "MNIT C2C Club",
      companylogo: require("./assets/images/facebookLogo.png"), // Replace with C2C logo
      date: "2025 – Present",
      desc: "Leading design initiatives and mentoring students at the Code to Career Club, Malaviya National Institute of Technology, Jaipur.",
      descBullets: [
        "Creating design assets and visual content for club events",
        "Mentoring juniors on technical and career development"
      ]
    },
    {
      role: "Joint Secretary",
      company: "DIL – Dramatics Society of MNIT",
      companylogo: require("./assets/images/quoraLogo.png"), // Replace with DIL logo
      date: "2025 – Present",
      desc: "Serving as Joint Secretary of the Dramatics Society of MNIT Jaipur, coordinating performances and events."
    },
    {
      role: "Anchor",
      company: "Blitzschlag & Republic Day",
      companylogo: require("./assets/images/airbnbLogo.png"), // Replace with MNIT logo
      date: "2025",
      desc: "Anchored major college events including Blitzschlag 2025 (MNIT's annual techno-cultural fest) and Republic Day 2025 celebrations."
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Projects",
  subtitle: "SOME PROJECTS I HAVE BUILT DURING MY JOURNEY",
  projects: [
    {
      image: require("./assets/images/saayaHealthLogo.webp"), // Replace with project image
      projectName: "OpenCL Based GPU Image Processing Pipeline",
      projectDesc:
        "A GPU-accelerated Sobel edge detection pipeline using OpenCL with a React frontend and Flask REST API for real-time image processing.",
      footerLink: [
        {
          name: "GitHub",
          url: "https://github.com/shalvindidwaniya" // Replace with actual repo link
        }
      ]
    },
    {
      image: require("./assets/images/nextuLogo.webp"), // Replace with project image
      projectName: "Vertical Platform Runner Game",
      projectDesc:
        "A web-based platformer game with realistic gravity simulation, smooth camera following, and responsive gameplay with latency under 50ms.",
      footerLink: [
        {
          name: "GitHub",
          url: "https://github.com/shalvindidwaniya" // Replace with actual repo link
        }
      ]
    },
    {
      image: require("./assets/images/pwaLogo.webp"), // Replace with project image
      projectName: "Snake Mania",
      projectDesc:
        "A browser-based Snake game with real-time movement, collision detection, keyboard controls, and score tracking built with vanilla JavaScript.",
      footerLink: [
        {
          name: "GitHub",
          url: "https://github.com/shalvindidwaniya" // Replace with actual repo link
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements 🏆 "),
  subtitle: "Competitive programming, creative competitions, and cool stuff I have accomplished!",

  achievementsCards: [
    {
      title: "600+ DSA Problems Solved",
      subtitle:
        "Solved 600+ Data Structures & Algorithms problems across LeetCode, GeeksForGeeks, and Codeforces.",
      image: require("./assets/images/codeInLogo.webp"),
      imageAlt: "Competitive Programming",
      footerLink: [
        {
          name: "LeetCode Profile",
          url: "https://leetcode.com/"
        }
      ]
    },
    {
      title: "First Prize – Digital Art Competition",
      subtitle:
        "Won First Prize at DesignX, Sphinx MNIT 2025 – the annual technical fest of MNIT Jaipur.",
      image: require("./assets/images/googleAssistantLogo.webp"),
      imageAlt: "Digital Art Award",
      footerLink: []
    },
    {
      title: "First Prize – Stage & Street Play",
      subtitle:
        "Won First Prize in RangBhoomi & Tamasha (Stage and Street Play) at Blitzschlag 2024 and 2025, MNIT's techno-cultural fest.",
      image: require("./assets/images/pwaLogo.webp"),
      imageAlt: "Drama Award",
      footerLink: []
    },
    {
      title: "Second Prize – Filmmaking Contest",
      subtitle:
        "Won Second Prize in the Filmmaking Contest at Blitzschlag, MNIT Jaipur 2024.",
      image: require("./assets/images/codeInLogo.webp"),
      imageAlt: "Filmmaking Award",
      footerLink: []
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "false",
  blogs: [],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+91-7976251869",
  email_address: "shalvindidwaniya@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Open for internships and opportunities // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
