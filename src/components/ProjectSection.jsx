"use client"
import React, { useRef } from 'react'
import ProjectCard from './ProjectCard'
import { motion, useInView } from 'framer-motion'


//data for the project cards
const projectsData = [
 
  
  {
    id: 1,
    title: "Car Rental Web Application",
    description:
      "Built a full-stack car rental web application with end-to-end booking flow, car listing management, and secure authentication. Implemented JWT-based auth, image uploads via ImageKit, and smooth UI animations using Framer Motion.",
    image: "/Car.jpg",
    url: "https://github.com/bharadwaj1209/BrotherCarRental-fullstack",
  },
  {
    id: 2,
    title: "AirPath",
    description:
      "A full-stack flight booking platform built with the MERN stack, enabling users to search flights, book tickets, manage reservations, and securely authenticate using JWT.",
    image: "/AirPath.jpg",
    url: "https://github.com/bharadwaj1209/AirPath",
  },
  {
    id: 3,
    title: "ai-job-recommender",
    description:
      "AI-powered job recommender that analyzes your resume (PDF) using Groq/OpenAI and suggests relevant job listings from LinkedIn & Naukri. Built with Streamlit.",
    image: "/Resume.jpg",
    url: "https://github.com/bharadwaj1209/ai-job-recommender",
  },
  {
    id: 4,
    title: "Flipkart-Clone",
    description:
      "A basic Flipkart clone application developed with core e-commerce functionalities such as user authentication, product listing, search, cart management, and order placement Built with a simple and clean interface.",
    image: "/Flipkat.jpg",
    url: "https://github.com/bharadwaj1209/Flipkart-Clone",
  },
  
  
  
];

const ProjectSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref}>
        <motion.div 
          className="text-center text-4xl font-bold mt-4 mb-8 md:mb-12 bg-linear-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          My Projects
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 gap-8 md:gap-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
            {projectsData.map((project, index)=> (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
              >
                <ProjectCard title={project.title} description={project.description} imgUrl={project.image} url={project.url} />
              </motion.div>
            ))}
        </motion.div>
      
    </div>
  )
}

export default ProjectSection
