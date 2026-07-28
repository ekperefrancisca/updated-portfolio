import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation";

const splashScreen = {
  enabled: true,
  animation: splashAnimation,
  duration: 2000
};

const illustration = {
  animated: true
};

const greeting = {
  username: "Francisca",
  title: "Hi, I'm Ifionu Francisca ",
  subTitle: emoji(
    "A passionate Frontend Software Developer 🚀 having 5+ years of experience in building Web and Mobile applications using JavaScript / TypeScript / Reactjs / Nodejs and some other cool libraries and frameworks."
  ),
  resumeLink:
    "https://drive.google.com/file/d/1z70Pd0mIjEpZq_FyEFY1C1DIA_ATVPxT/view?usp=drivesdk",
  displayGreeting: true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/ekperefrancisca",
  linkedin: "https://www.linkedin.com/in/francisca-ifionu-72245635b/",
  gmail: "ekperefrancisca250@gmail.com",
  // gitlab: "https://gitlab.com/saadpasta",
  facebook: "https://www.facebook.com/ekperefrancisca",
  medium: "https://medium.com/@ekperefrancisca",
  stackoverflow: "https://stackoverflow.com/users/25435419/emmanuel-igwenagu",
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
      skillName: "TypsScript",
      fontAwesomeClassname: "fab fa-ts"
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
      skillName: "npm",
      fontAwesomeClassname: "fab fa-npm"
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
      skillName: "docker",
      fontAwesomeClassname: "fab fa-docker"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
      {
      schoolName: "Kodex Africa information Technology company",
      logo: require("./assets/images/bafuto.jpeg"), // Update to correct image path if necessary
      subHeader: "Associate Degree in Web Design and Development",
      duration: "March 2025 - December 2025",
      desc: "Ranked in the top 5% of the program. Completed courses in Software Engineering, Web Security, Operating Systems, and more.",
      descBullets: [
        "Learned fundamentals of web development and UX design",
        "Gained hands-on experience in HTML, CSS, JavaScript, and database management",
        "Focused on real-world application through projects and team collaboration"
      ]
    },
    {
      schoolName: "Bafuto Institute of Management and Information Technology",
      logo: require("./assets/images/bafuto.jpeg"), // Update to correct image path if necessary
      subHeader: "Associate Degree in Web Design and Development",
      duration: "March 2019 - December 2019",
      desc: "Ranked in the top 5% of the program. Completed courses in Software Engineering, Web Security, Operating Systems, and more.",
      descBullets: [
        "Learned fundamentals of web development and UX design",
        "Gained hands-on experience in HTML, CSS, JavaScript, and database management",
        "Focused on real-world application through projects and team collaboration"
      ]
    },
    {
      schoolName: "Delta State University",
      logo: require("./assets/images/unilagLogo.jpeg"), // Update to correct image path if necessary
      subHeader: "Bachelor's Degree in Geography and Regional Planning",
      duration: "2017 - 2021",
      desc: "focused on the study of human and physical geography, spatial analysis, and regional development. Engaged in research projects that explored urban planning and environmental sustainability.",
      descBullets: [
        "developed strong analytical and research skills through coursework and field studies",
        "interpreted geographic data and created maps using GIS software",
        "collaborated on projects that addressed regional planning challenges and proposed sustainable solutions"
      ]
    },
    {
      schoolName: "Ownland High School",
      logo: require("./assets/images/owland.png"), // Add a logo if available
      subHeader: "High School Diploma",
      duration: "2019",
      desc: "Completed general secondary education with a focus on science and technology.",
      descBullets: [
        "Active member of the technology and science clubs",
        "Participated in regional academic competitions"
      ]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Frontend", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "ReactJs",
      progressPercentage: "95%"
    },
    {
      Stack: "NextJs",
      progressPercentage: "95%"
    },
    {
      Stack: "Typescript",
      progressPercentage: "90%"
    },
    {
      Stack: "GitHub",
      progressPercentage: "90%"
    },
    {
      Stack: "Tailwind Css",
      progressPercentage: "90%"
    },
    {
      Stack: "Backend",
      progressPercentage: "50%"
    }
  ],
  displayCodersrank: false
};

// Work experience section

const workExperiences = {
  display: true,
  experience: [
    {
      role: "Senior Frontend Engineer",
      company: "Vegeel Technologies",
      companylogo: require("./assets/images/vegeel-blue.png"),
      date: "June 2024 – Present",
      desc: "Lead frontend development efforts, implementing robust, scalable architectures and managing a dynamic team of engineers.",
      descBullets: [
        "Spearheaded the development of a compliance application using React.js and Java Spring Boot, initially deployed on AWS and later moved to DigitalOcean",
        "Introduced process improvements, reducing build times by 30% and improving code maintainability",
        "Acted as a mentor to junior developers, fostering a culture of collaboration and continuous learning"
      ]
    },
    {
      role: "Frontend Engineer",
      company: "TheBulb Africa",
      companylogo: require("./assets/images/theBulb.jpeg"),
      date: "October 2022 – May 2024",
      desc: "Contributed to the loan and product modules for Sterling Bank’s large-scale application, using a micro frontend (MFE) architecture to enhance module scalability and performance.",
      descBullets: [
        "Focused on the loan and product sections within the bank’s ecosystem, collaborating with backend teams to streamline integrations",
        "Played a key role in building user-centric, performant features, which enhanced customer experience and engagement",
        "Ensured compliance with industry standards, working with financial data securely and efficiently"
      ]
    },
    {
      role: "Lead Frontend Engineer",
      company: "Extended Networks",
      companylogo: require("./assets/images/ensom.png"),
      date: "March 2021 – October 2022",
      desc: "Led the frontend team to develop an in-house satellite monitoring application for real-time tracking of network coverage and field engineer efficiency across Nigeria and parts of Africa.",
      descBullets: [
        "Architected and developed a responsive user interface to monitor satellite performance and visualize data in real-time",
        "Implemented live location tracking for field engineers, optimizing route efficiency and job progress monitoring",
        "Integrated data analytics for performance insights, allowing stakeholders to make data-driven decisions on network management"
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: false // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Big Projects",
  subtitle: "SOME STARTUPS AND COMPANIES THAT I HELPED TO CREATE THEIR TECH",
  projects: [
    {
      image: require("./assets/images/vegeel-favicon.png"),
      projectName: "Vegeel Compliance Application",
      projectDesc:
        "The Vegeel project is a compliance application developed by a team led by the me at Vegeel Technologies. Built with React.js on the frontend and Java Spring Boot on the backend, the application facilitates regulatory and compliance management for organizations. Initially deployed on AWS and later migrated to DigitalOcean, it provides a structured platform for tracking and managing compliance with industry standards and frameworks, enhancing regulatory oversight and operational efficiency.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://vegeel.com/"
        }
      ]
    },
    {
      image: require("./assets/images/theBulb.jpeg"),
      projectName: "Sterling bank",
      projectDesc:
        "At The Bulb Africa, I was part of a team contracted to build a loan application for Sterling Bank. Focusing on the loan and product modules, you contributed to a large-scale micro frontend (MFE) architecture using React, which streamlined the development of specific sections within the broader application. Your work provided Sterling Bank’s customers with an accessible, efficient interface for loan management and product exploration, helping enhance the bank’s digital offerings. This project was completed before your tenure at Vegeel Technologies.",
      footerLink: [
        {
          name: "Visit Website",
          url: "#"
        }
      ]
    },
    {
      image: require("./assets/images/ensom.png"),
      projectName: "Ensom",
      projectDesc:
        "The Ensom project, developed at Extended Networks with the user leading the frontend team, is an in-house application designed to monitor and manage satellite network operations across Nigeria and parts of Africa. This platform enables real-time tracking of site engineers' locations, progress, and performance, ensuring efficient network maintenance and operational visibility. Ensom enhances coordination and decision-making for the network management team by providing up-to-date data on field activities and engineer efficiency.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://ensom.app/"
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
      title: "Google Code-In Finalist",
      subtitle:
        "First Pakistani to be selected as Google Code-in Finalist from 4000 students from 77 different countries.",
      image: require("./assets/images/codeInLogo.webp"),
      imageAlt: "Google Code-In Logo",
      footerLink: [
        {
          name: "Certification",
          url: "https://drive.google.com/file/d/0B7kazrtMwm5dYkVvNjdNWjNybWJrbndFSHpNY2NFV1p4YmU0/view?usp=sharing"
        },
        {
          name: "Award Letter",
          url: "https://drive.google.com/file/d/0B7kazrtMwm5dekxBTW5hQkg2WXUyR3QzQmR0VERiLXlGRVdF/view?usp=sharing"
        },
        {
          name: "Google Code-in Blog",
          url: "https://opensource.googleblog.com/2019/01/google-code-in-2018-winners.html"
        }
      ]
    },
    {
      title: "Google Assistant Action",
      subtitle:
        "Developed a Google Assistant Action JavaScript Guru that is available on 2 Billion devices world wide.",
      image: require("./assets/images/googleAssistantLogo.webp"),
      imageAlt: "Google Assistant Action Logo",
      footerLink: [
        {
          name: "View Google Assistant Action",
          url: "https://assistant.google.com/services/a/uid/000000100ee688ee?hl=en"
        }
      ]
    },

    {
      title: "PWA Web App Developer",
      subtitle: "Completed Certifcation from SMIT for PWA Web App Development",
      image: require("./assets/images/pwaLogo.webp"),
      imageAlt: "PWA Logo",
      footerLink: [
        {name: "Certification", url: ""},
        {
          name: "Final Project",
          url: "https://pakistan-olx-1.firebaseapp.com/"
        }
      ]
    }
  ],
  display: false // Set false to hide this section, defaults to true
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
  number: "+2348130927634",
  email_address: "echinedu007@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "nuelSBN", //Replace "twitter" with your twitter username without @
  display: true // Set true to display this section, defaults to false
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
