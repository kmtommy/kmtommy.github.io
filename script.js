"use strict";

// Korean copy lives in index.html so the full CV remains readable without JS.
const english = {
  "skip": "Skip to content",
  "name": "Gyeongmin Jung",
  "name.secondary": "정경민",
  "hero.description": "I am a third-year undergraduate in Mechanical System Design Engineering at Hongik University and an undergraduate researcher at HSIR Lab. My interests are legged robotics, reinforcement learning, and learning-based robot control.",
  "cv.download": "Download CV (PDF)",
  "focus.title": "Research interests",
  "focus.legged": "Legged robotics",
  "focus.learning": "Reinforcement & imitation learning",
  "focus.control": "Robot control & interaction",
  "focus.note": "Broader interests include physical intelligence systems, robotic manipulators, quadruped robots, and wearable robots.",
  "nav.research": "Research",
  "nav.publications": "Publications",
  "nav.projects": "Projects",
  "nav.awards": "Awards",
  "nav.education": "Education",
  "nav.activities": "Leadership & Activities",
  "nav.skills": "Technical Skills",
  "university": "Hongik University",
  "research.role": "Undergraduate Researcher · Hongik University",
  "research.date": "Jul. 2026–Present",
  "research.advisor": "Advisor: Prof. Jaeyoung Park",
  "research.link": "Lab website",
  "research.haptic": "XY display stage for a haptic system",
  "research.haptic.status": "Mechanical design complete",
  "research.haptic.design": "Designed the complete two-axis mechanism, including a custom mount for the LUCKFOX display.",
  "research.haptic.control": "Used a stepper motor and timing belt drive based on 3D printer motion systems, and wrote the X- and Y-axis motion control code.",
  "research.haptic.assembly": "Stage assembly, CAD view",
  "research.haptic.topView": "Display mount and axis layout, top view",
  "research.haptic.demo": "XY stage motion demo (MP4)",
  "publication.author.yim": "JuneHyuk Yim",
  "publication.author.jung": "Gyeongmin Jung",
  "publication.author.park": "Jaeyoung Park",
  "publication.venue": "2026 Summer Conference of the Korea Institute of Information & Telecommunication Facilities Engineering · Domestic conference paper",
  "publication.pages": "Proceedings, pp. 254–255",
  "publication.role": "Co-author · Second author",
  "publication.award": "Awarded the Outstanding Paper Award",
  "publication.source": "Paper details",
  "publication.hardware.title": "Neck-worn haptic device design",
  "publication.hardware.description": "I designed the frame and motor housings for the neck-worn haptic device used in this study. Each housing contains an eccentric rotating mass (ERM) vibration motor and fits into a mounting opening in the frame.",
  "publication.hardware.frame": "Neck-worn frame with mounting openings",
  "publication.hardware.housing": "Housing for the vibration motor",
  "publication.hardware.assembly": "Device assembly with housings installed",
  "publication.record": "Award record",
  "award.paper.title": "Outstanding Paper Award",
  "project.stier.title": "Autonomous driving systems",
  "project.stier.date": "Dec. 2025–Present",
  "project.stier.subtitle": "Autonomous Driving Club, Hongik University · Competition projects",
  "project.stier.lead": "Hardware & Controls Team Lead · Nov. 2026–Present",
  "project.stier.1": "Designed and implemented State Managers for driving states and behavior transitions.",
  "project.stier.2": "Developed a Hybrid A* path generation algorithm.",
  "project.stier.3": "Developed ROS1-based LiDAR perception and control code and an RRT path generation module, publishing planned paths and driving states to a downstream Stanley controller.",
  "project.stier.4": "Developed ROS2-based software for the 2026 9th Kookmin University Autonomous Driving Competition and validated it in simulation. Implemented an object-oriented State Manager and an RRT path generation algorithm.",
  "project.stier.repositories": "Team Stier repositories",
  "project.reducer.label": "MACHINE ELEMENT DESIGN · TEAM PROJECT",
  "project.reducer.title": "Two-stage helical speed reducer design",
  "project.reducer.date": "Oct–Dec 2026",
  "project.reducer.layout": "Arranged the shafts in a triangle with a 70° angle at the intermediate shaft.",
  "project.reducer.drive": "Targeted 7 kW in both directions, with a calculated 679 rpm output at 2,000 rpm input (0.33944 ratio).",
  "project.reducer.validation": "Modeled the assembly in SOLIDWORKS, evaluated shafts and housing in ANSYS, and built a 3D-printed prototype.",
  "project.reducer.repository": "Speed reducer design project (GitHub)",
  "project.reducer.printing": "3D printing",
  "project.reducer.assembly": "Final assembly, isometric view",
  "project.reducer.motion": "CAD exploded assembly animation (MP4)",
  "project.reducer.rotation": "CAD gear rotation (1× speed)",
  "project.gimbal.label": "COURSE PROJECT · VIBRATION AND ISOLATION SYSTEMS",
  "project.gimbal.title": "Design and analysis of a two-DOF vibration isolation system",
  "project.gimbal.date": "May–Jun 2026",
  "project.gimbal.1": "Identified the natural frequency and damping ratio from simulated shock-response data (R² = 0.993), then optimized stiffness and damping to cut transmissibility at 100 Hz by 43.9% relative to the identified baseline.",
  "project.gimbal.2": "Extended the model to two degrees of freedom (airframe and camera gimbal) and performed modal analysis. In simulation, gimbal displacement is 2.4% of airframe displacement at 100 Hz (6,000 rpm).",
  "project.gimbal.3": "Simulated time-domain and nonlinear transient responses in Python, using an existing DJI Phantom 4 camera gimbal as the application case.",
  "project.gimbal.response": "Frequency response of the airframe and gimbal",
  "project.gimbal.identification": "Simulated shock response and identified model",
  "project.hack.label": "2026 PHYSICAL AI HACKATHON",
  "project.hack.title": "Robotic arm dataset collection and imitation learning",
  "project.hack.date": "Feb 7–8, 2026",
  "project.hack.1": "Collected a dataset for robotic arm learning.",
  "project.hack.2": "Conducted imitation learning using the collected dataset.",
  "award.sim.title": "Encouragement Award",
  "award.sim.division": "Simulation Division",
  "award.hl.name": "HL FMA 2026 Autonomous Driving Competition",
  "award.sim.team": "Team Odyssey (오뒷세이) · Hongik University",
  "award.certificate": "Certificate",
  "award.finish.title": "Completion Award",
  "award.scale": "1/5-Scale Division",
  "award.finish.team": "STIER Team 2 · Hongik University",
  "award.jeju.title": "Innovation Award",
  "award.jeju.name": "5th International Collegiate EV Autonomous Driving Competition",
  "award.jeju.note": "Led RRT-based path generation for the autonomous driving system",
  "award.hack.title": "Encouragement Award",
  "award.hack.issuer": "Director of Entrepreneurship Innovation Award, National Changwon University",
  "award.hack.name": "2026 Physical AI Hackathon",
  "award.hack.host": "All Of AI / National Changwon University",
  "education.degree": "B.S. in Mechanical System Design Engineering (in progress)",
  "education.year": "Currently a third-year undergraduate",
  "education.date": "Mar. 2023–Feb. 2028 (Expected)",
  "leadership.title": "Mechanical System Design Engineering Student Council",
  "leadership.university": "Hongik University",
  "leadership.role": "Director of Administration",
  "leadership.1": "Primarily responsible for the student council's budget and accounting.",
  "leadership.2": "Supported departmental event operations and student council administration.",
  "skills.robotics": "Robotics",
  "skills.programming": "Programming & Tools",
  "skills.design": "Design & Simulation",
  "skills.os": "Operating Systems",
  "contact.title": "Contact",
  "footer": "Legged robotics · Reinforcement learning · Robot control",
  "back.top": "Back to top"
};

const storageKey = "gyeongmin-cv-language";
const translatableNodes = [...document.querySelectorAll("[data-i18n]")];
const korean = new Map(translatableNodes.map((node) => [node.dataset.i18n, node.textContent]));
const languageButtons = [...document.querySelectorAll("[data-lang]")];
const cvDownloadLink = document.getElementById("download-cv");
const descriptionNode = document.querySelector('meta[name="description"]');
const ogTitleNode = document.querySelector('meta[property="og:title"]');
const ogDescriptionNode = document.querySelector('meta[property="og:description"]');
const originalDescription = descriptionNode.content;
const originalOgDescription = ogDescriptionNode.content;

function setLanguage(language, { updateUrl = true, save = true } = {}) {
  const lang = language === "en" ? "en" : "ko";
  document.documentElement.lang = lang;
  for (const node of translatableNodes) {
    const key = node.dataset.i18n;
    node.textContent = lang === "en" ? (english[key] ?? korean.get(key)) : korean.get(key);
  }
  document.querySelector(".name-secondary").lang = lang === "en" ? "ko" : "en";
  if (cvDownloadLink) {
    const filename = `Gyeongmin_Jung_CV_${lang.toUpperCase()}.pdf`;
    cvDownloadLink.setAttribute("href", `./assets/cv/${filename}`);
    cvDownloadLink.setAttribute("download", filename);
    cvDownloadLink.setAttribute("hreflang", lang);
  }
  for (const button of languageButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  }
  const title = lang === "en" ? "Gyeongmin Jung | Robotics & Control" : "정경민 | Robotics & Control";
  document.title = title;
  ogTitleNode.content = title;
  descriptionNode.content = lang === "en" ? english["hero.description"] : originalDescription;
  ogDescriptionNode.content = lang === "en"
    ? "Hongik University · HSIR Lab. — Research, projects, and awards."
    : originalOgDescription;
  if (save) {
    try { localStorage.setItem(storageKey, lang); } catch { /* Continue when storage is blocked. */ }
  }
  if (updateUrl) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete("lang");
      window.history.replaceState(null, "", url);
    } catch { /* Switching also works from a downloaded local file. */ }
  }
}

function getInitialLanguage() {
  const requested = new URLSearchParams(window.location.search).get("lang");
  if (requested === "ko" || requested === "en") return requested;
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === "ko" || saved === "en") return saved;
  } catch { /* Default to English if storage is unavailable. */ }
  return "en";
}

for (const button of languageButtons) {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
}
setLanguage(getInitialLanguage());
window.addEventListener("popstate", () => setLanguage(getInitialLanguage(), { updateUrl: false }));

// Mark the last section whose heading has passed the reading line.
const sections = [...document.querySelectorAll(".cv-section")];
const sectionLinks = [...document.querySelectorAll(".section-nav a")];
let scrollScheduled = false;
function updateSectionNavigation() {
  const readingLine = window.innerWidth <= 760 ? 160 : 150;
  let active = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= readingLine) active = section;
  }
  for (const link of sectionLinks) {
    if (link.hash === `#${active.id}`) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
  scrollScheduled = false;
}
window.addEventListener("scroll", () => {
  if (!scrollScheduled) {
    window.requestAnimationFrame(updateSectionNavigation);
    scrollScheduled = true;
  }
}, { passive: true });
window.addEventListener("resize", updateSectionNavigation);
updateSectionNavigation();
