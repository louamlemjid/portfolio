"use client";

import { useState } from "react";
import { ExperienceCard, type ExperienceItem } from "./experience-card";
import { FeaturedExperience, HEREON_DEMO } from "./featured-experience";
import { VideoModal } from "./video-modal";
import { SectionHeader } from "./section-header";
import { VideoThumb } from "./video-thumb";
import { TomatoPipeline } from "./tomato-pipeline";


const experiences: ExperienceItem[] = [
  {
    company: "GrowthTech",
    position: "Full Stack Developer · Part-Time",
    location: "Hybrid",
    period: "Sep 2025 – Nov 2025",
    projectTitle: "Desktop point-of-sale systems",
    bulletPoints: [
      "Made concurrent queries roughly 5x faster across 2 SaaS products refactored into desktop apps.",
    ],
    techStack: ["Electron", "React", "Node.js", "SQL"],
  },
  {
    company: "EagleProjects Tunisia",
    position: "Reinforcement Learning & Robotics Intern",
    location: "Remote",
    period: "Jun 2025 – Aug 2025",
    projectTitle: "Humanoid hand manipulation in physics simulation",
    bulletPoints: [
      "Taught a 6-DoF arm to grab objects in MuJoCo with Soft Actor-Critic in PyTorch, designing the reward function myself.",
    ],
    techStack: ["PyTorch", "SAC", "MuJoCo", "Python"],
    media: (
      <VideoThumb
        src="/hand_touching_cube.mp4"
        title="EagleProjects · SAC agent reaching the cube in MuJoCo"
        ratio={620 / 480}
        label="▶ trained policy in MuJoCo"
      />
    ),
  },
  {
    company: "RobotX Club",
    position: "Full Stack Developer Intern",
    location: "Remote",
    period: "May 2025 – Jun 2025",
    projectTitle: "E-commerce platform",
    bulletPoints: ["Launched the club's first e-commerce storefront in 4 weeks."],
    techStack: ["Next.js", "MongoDB", "Tailwind"],
  },
  {
    company: "Robocare",
    position: "Computer Vision Intern",
    location: "Remote",
    period: "Mar 2025 – May 2025",
    projectTitle: "Agricultural object detection",
    bulletPoints: [
      "Photographed and labelled an original 1,000+ image farm dataset.",
      "Fine-tuned YOLO by transfer learning to 0.80+ mAP@0.5 on a held-out split.",
    ],
    techStack: ["YOLO", "PyTorch", "Python", "Data labelling"],
    media: <TomatoPipeline />,
  },
  {
    company: "RobotX Club",
    position: "IoT Software Engineer · Part-Time",
    location: "Hybrid",
    period: "Jul 2024 – Jan 2025",
    projectTitle: "Remote household-equipment control (SmartX)",
    bulletPoints: [
      "Built a 3-tier platform with Wi-Fi ESP devices.",
      "Delivered the 1st customer installation, driving a water-well motor.",
    ],
    techStack: ["ESP8266/ESP32", "C++", "Node.js", "React Native", "Firebase"],
    github: "https://github.com/louamlemjid/smart-home.git",
    youtube: "https://youtube.com/shorts/ZAD5bm67ZEo?si=j6RNWVa9XUeck_o6",
    preview: "https://push-y2lq.onrender.com/",
  },
  {
    company: "HorizonLux",
    position: "Desktop & Frontend Developer Intern",
    location: "On-site",
    period: "Jun 2024 – Jul 2024",
    projectTitle: "Internal communications, then an LLM + RAG project",
    bulletPoints: [
      "Pushed notifications to 50+ employees.",
      "Built in 1 part-time month an offline LLM agent over company documents: RAG with Llama 3.1 on Ollama and ChromaDB, plus SQL and pandas.",
    ],
    techStack: ["Llama 3.1", "Ollama", "ChromaDB", "Electron", "React", "C#"],
    github: "https://github.com/louamlemjid/horizon-bolt-backend.git",
  },
];

export function Experience() {
  const [open, setOpen] = useState(false);

  return (
    <section id="experiences" className="relative py-24 border-t border-border">
      <div className="container mx-auto max-w-6xl px-4">
        <SectionHeader
          label="// experience"
          title="Where I've shipped"
          subtitle="Seven roles across ML, MLOps, robotics and full-stack engineering. Click the Hereon card to watch the tool in action."
        />

        <FeaturedExperience onPlay={() => setOpen(true)} />

        <ol className="relative mt-12 ml-2 border-l border-border md:ml-4">
          {experiences.map((exp, i) => (
            <ExperienceCard key={`${exp.company}-${i}`} {...exp} />
          ))}
        </ol>
      </div>

      <VideoModal open={open} onClose={() => setOpen(false)} src={HEREON_DEMO}
        title="Hereon · Digital twin for microstructure analysis" ratio={1912 / 950} />
    </section>
  );
}
