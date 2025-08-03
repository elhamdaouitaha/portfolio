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
  username: "ELHAMDAOUI Mohamed Taha",
  title: "Hi all, I'm Elhamdaoui Mohamed Taha",
  subTitle: emoji(
    "A passionate Full Stack Software Developer 🚀 having an experience of building Web and Mobile applications with JavaScript / Reactjs / Nodejs / React Native and some other cool libraries and frameworks."
  ),
  resumeLink: "https://drive.google.com/file/d/1AzMkgfy68poSM9IQbStyYLUYq0SR6RHX/view?usp=sharing",
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/elhamdaouitaha",
  linkedin: "https://www.linkedin.com/in/mohamed-taha-elhamdaoui-832212266/",
  gmail: "medtahaelhamdaoui@gmailcom",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "CRAZY FULL STACK DEVELOPER WHO WANTS TO EXPLORE EVERY TECH STACK",
  skills: [
    emoji(
      "⚡ Develop highly interactive Front end / User Interfaces for your web and mobile applications"
    ),
    emoji("⚡ Progressive Web Applications ( PWA ) in normal and SPA Stacks"),
    emoji(
      "⚡ Integration of third party services such as Firebase/ AWS / Digital Ocean"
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
      skillName: "sass",
      fontAwesomeClassname: "fab fa-sass"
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
      skillName: "nodejs",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "swift",
      fontAwesomeClassname: "fab fa-swift"
    },
    {
      skillName: "npm",
      fontAwesomeClassname: "fab fa-npm"
    },
    {
      skillName: "sql-database",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "aws",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "firebase",
      fontAwesomeClassname: "fas fa-fire"
    },
    {
      skillName: "python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "docker",
      fontAwesomeClassname: "fab fa-docker"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "École Marocaine des Sciences de l'Ingénieur (EMSI), Casablanca",
      logo: require("./assets/images/emsiLogo.png"), // Make sure to add this image
      subHeader: "Ingénieur d'État en Informatique – Spécialité MIAGE",
      duration: "Septembre 2020 - Août 2025",
      desc: "Formation approfondie en développement logiciel, IA, systèmes d'information, et gestion de projet.",
      descBullets: [
        "Projet de fin d'études : plateforme de gestion de recrutement interne (ONEE)",
        "Spécialisation MIAGE : Méthodes Informatiques Appliquées à la Gestion des Entreprises"
      ]
    },
    {
      schoolName: "Les Ecoles RIAD",
      //logo: require("src/assets/images/riadLogo.PNG"), // Optional or use a default education icon
      subHeader: "Baccalauréat Sciences Physiques – Mention Très Bien",
      duration: "2019 - 2020",
      desc: "Baccalauréat scientifique avec spécialisation en physique-chimie.",
      descBullets: [
      ]
    }
  ]
};


// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Frontend/Design", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Backend",
      progressPercentage: "70%"
    },
    {
      Stack: "Programming",
      progressPercentage: "60%"
    },
    {
      Stack: "Machine Learning", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Deep Learning", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Full Stack Developer - Internship",
      company: "ONEE",
      //companylogo: require("./assets/images/oneeLogo.png"),
      date: "March 2025 – August 2025",
      desc: "Worked on devoloping a recruitment management platform for the internal use of ONEE.",
      descBullets: [
        "Developed a recruitment management platform using React, Node.js, and MongoDB.",
        "Implemented features for job posting, candidate tracking, and interview scheduling.",
        "Collaborated with cross-functional teams to gather requirements and deliver solutions."
      ]
    },
    {
      role: "Front-End Developer - Internship",
      company: "BITS",
      //companylogo: require("./assets/images/bitsLogo.png"),
      date: "june 2024 – september 2024",
      desc: "Worked on developing a web application for BITS using Angular and Node.js for a banking system.",
      descBullets: [
        "Developed a banking web application using Angular and Node.js.",
        "Implemented features for account management, transaction processing, and user authentication.",
        "Collaborated with the backend team to integrate APIs and ensure seamless functionality."
      ]
    },
    {
      role: "Windows administrator - Internship",
      company: "SOMAPORT",
      //companylogo: require("./assets/images/somaportLogo.png"),
      date: "June 2023 – Sep 2023",
      desc: "Assisted in managing and maintaining Windows servers and networks.",
      descBullets: [
        "Monitored system performance and resolved issues related to Windows servers.",
        "Performed routine maintenance tasks such as updates, backups, and security checks.",
        "Assisted in troubleshooting hardware and software issues for end-users."
      ]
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
  title: "Big Projects",
  subtitle: "SOME STARTUPS AND COMPANIES THAT I HELPED TO CREATE THEIR TECH",
  projects: [
    {
      //image: require("./assets/images/oneeLogo.webp"),
      projectName: "ONEE",
      projectDesc: "A platform for managing recruitment processes within ONEE.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://www.one.org.ma/"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      //image: require("./assets/images/bitsLogo.webp"),
      projectName: "BITS",
      projectDesc: "A banking web application for BITS, developed using Angular and Node.js.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://www.bits.ma/"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications, Award Letters and Some Cool Stuff that I have done !",

  achievementsCards: [
    {
      title: "Certifications",
      subtitle:
        "I have completed several certifications in various technologies.",
      footerLink: [
        {
          name: "Certification",
          url: "https://drive.google.com/file/d/1BuaUNWpOaeuMUZKCwRInFfB6rhzJ_jS6/view?usp=sharing"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://blog.usejournal.com/create-a-google-assistant-action-and-win-a-google-t-shirt-and-cloud-credits-4a8d86d76eae",
      title: "Win a Google Assistant Tshirt and $200 in Google Cloud Credits",
      description:
        "Do you want to win $200 and Google Assistant Tshirt by creating a Google Assistant Action in less then 30 min?"
    },
    {
      url: "https://medium.com/@saadpasta/why-react-is-the-best-5a97563f423e",
      title: "Why REACT is The Best?",
      description:
        "React is a JavaScript library for building User Interface. It is maintained by Facebook and a community of individual developers and companies."
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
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
  number: "+212 6 89 51 23 23",
  email_address: "medtahaelhamdaoui@gmailcom"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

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
