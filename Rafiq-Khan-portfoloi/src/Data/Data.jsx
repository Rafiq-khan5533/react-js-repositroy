import React from "react";
// import { FaHtml5, FaCss3Alt, FaJs, BsTypescript, FaReact, FaBootstrap, RiTailwindCssFill, FaPhp, DiMysql, FaLaravel, TbBrandCpp, FaJava, PiFileCSharp, FaGitAl, FaGithub, VscVscode, IoLogoVercel} from "react-icons/fa";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaPhp,
  FaJava,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import { BsType } from "react-icons/bs"; // Bootstrap Icons
import { RiTailwindCssFill } from "react-icons/ri"; // Remix Icons
import { DiMysql } from "react-icons/di"; // Devicons
import { SiLaravel } from "react-icons/si"; // Simple Icons
import { TbBrandCpp } from "react-icons/tb"; // Tabler Icons
import { PiFileCSharp } from "react-icons/pi"; // Phosphor Icons
import { VscVscode } from "react-icons/vsc"; // VS Code Icons
import { IoLogoVercel } from "react-icons/io5"; // Ionicons 5
import { SiTypescript } from "react-icons/si";
export const skillsData = [
    {

        title: "Frontend",
        skills: [
            {name: "HTML", icon: <FaHtml5 className = "text-orange-500"/>},
            {name: "CSS", icon: <FaCss3Alt className = "text-blue-500"/>},
            {name: "JavaScript", icon: <FaJs className = "text-yellow-500"/>},
            {name: "TypeScript", icon: <SiTypescript className = "text-pink-400" />},
            {name: "React Js", icon: <FaReact className = "text-cyan-400" />},
            {name: "Bootstrap", icon: <FaBootstrap className = "text-purple-600" />},
            {name: "Tailwind css", icon: <RiTailwindCssFill className = "text-teal-400" />},

        ],
    },
    {
        title : "Beckend",
        skills: [
            {name: "PHP", icon: <FaPhp className = "text-yellow-300" /> },
            {name: "MySql", icon : <DiMysql className = "" />},
            {name: "Laravel", icon : <SiLaravel className = "" />}
        ]
    },
    {
       title : "Languages",
       skills : [
        {name: "C++", icon :<TbBrandCpp className = "text-blue-500" />},
        {name: "Java", icon :<FaJava className = "text-red-600" />},
        {name: "JavaScript", icon: <FaJs className = "text-yellow-500"/>},
        {name: "PHP", icon : <FaPhp className = "text-yellow-300" />},
        {name: "TypeScript", icon :<SiTypescript className = "text-pink-400" />},
        {name: "C#", icon : <PiFileCSharp className = "text-pink-300" />},
       ]
    },
    {
        title : "Tools",
       skills : [
        {name: "Git", icon :<FaGitAlt  className = "text-orange-500" />},
        {name: "Git Hub", icon :<FaGithub className = "text-white" />},
        {name: "vs Code", icon: <VscVscode className = "text-blue-500"/>},
        {name: "vercel", icon : <IoLogoVercel className = "text-white" />},
       ]
    }

];

export const navItmes = [
    {id: "home", label: "Home"},
    {id: "about", label: "About"},
    {id: "skills", label: "Skills"},
    {id: "portfolio", label: "Portfolio"},
    {id: "testimonial", label: "testimonial"},
    {id: "contact", label: "Contact"}
];

export const testimonial = [
  {
    name: "Sarah Johnson",
    position: "UI/UX Designer",
    content:
      "The service was excellent. The team understood my requirements and delivered a high-quality solution on time.",
    image: "https://i.pravatar.cc/150?img=1",
  },
  {
    name: "Michael Smith",
    position: "Software Engineer",
    content:
      "Amazing experience working with this team. Their professionalism and attention to detail were outstanding.",
    image: "https://i.pravatar.cc/150?img=12",
  },
  {
    name: "Emily Davis",
    position: "Product Manager",
    content:
      "A reliable partner with great communication and excellent results. I highly recommend their services.",
    image: "https://i.pravatar.cc/150?img=5",
  },
];

export const portfolioItems = [
  {
    title: "E-Commerce Website",
    category: "Frontend Development",
    description:
      "A responsive online store built with React, Tailwind CSS, and API integration.",
    image: "/images/ecommerce.png",
    technologies: ["React", "Tailwind CSS", "API"],
    link: "https://example.com",
  },
  {
    title: "Business Analytics Dashboard",
    category: "Web Application",
    description:
      "A dashboard for visualizing business data with charts, statistics, and user management.",
    image: "/images/dashboard.png",
    technologies: ["React", "JavaScript", "Chart.js"],
    link: "https://example.com",
  },
  {
    title: "Weather Application",
    category: "API Project",
    description:
      "A weather app that displays real-time weather information using an external API.",
    image: "/images/weather.png",
    technologies: ["JavaScript", "API", "CSS"],
    link: "https://example.com",
  },
  {
    title: "Personal Portfolio",
    category: "Frontend Development",
    description:
      "A modern portfolio website to showcase skills, projects, and professional experience.",
    image: "/images/portfolio.png",
    technologies: ["React", "Tailwind CSS"],
    link: "https://example.com",
  },
];

export const experiences = [
  {
    role: "Frontend Developer Intern",
    company: "Syntecxhub",
    duration: "2026 - Present",
    location: "Remote",
    description:
      "Developed responsive web interfaces using React, JavaScript, and Tailwind CSS. Worked on reusable components, API integration, and improving user experience.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "Git"],
  },
  {
    role: "Frontend Developer Intern",
    company: "CodeAlpah",
    duration: "2026 - Present",
    location: "Remote",
    description:
      "Built modern websites and web applications for clients using frontend technologies. Created responsive layouts and integrated APIs.",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    role: "Computer Science Student",
    company: "Kunar University",
    duration: "2023 - Present",
    location: "Afghanistan",
    description:
      "Studying computer science with a focus on software development, web technologies, data structures, and algorithms.",
    technologies: ["Programming", "Data Structures", "Software Engineering"],
  },
];