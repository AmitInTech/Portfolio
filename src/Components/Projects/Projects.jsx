import React from 'react'
import './Projects.css'
import portfolioImg from '../../assets/Portfolio.png'
import { FaArrowRight } from "react-icons/fa";
import calculator from '../../assets/Calculator.png'
import todo from '../../assets/Todo-App.png'



const Projects = () => {

    const renderProjectsData= projectsData.map(project => {
        return(
            <div className="card flex gap-5 project" key= {project.id}>
                <div className="project-image">
                      <img src={project.image}  />
                </div>
                <div className="project-content">
                    <ul className='flex gap-1'>
                        {project.tech.map(technology => {
                            return(
                                <li key={technology.id} className='list'>{technology.list}</li>
                            )
                        } )}
                    </ul>
                      <h3 className='mt-2'>{project.title}</h3>
                      <p className="para">{project.description}</p>
                       <a href="#" className='icon-container border-inverse rotating'><FaArrowRight /></a>
                </div>
            </div>
        )
        
    })

  return (
    <section>
        <div className="wrapper p-block-9">
            <div className='flex between gap-5'>
        <div>
            <span className='sub-text overlay-text' datatype='My Portfolio'> My Portfolio </span>
            <h2>
              Let's Have A look <br/>at <span className='green-text'> My Portfolio</span>
            </h2>
        </div>
        <a href="#" className='btn self-end'> View All Services </a>
      </div>
      <div className="flex column gap-2 mt-5">
        {renderProjectsData}
      </div>
        </div>

    </section>
  )
}

export default Projects

const projectsData=[
    {
        id: 1,
        title:'Personal Portfolio Website', 
        description:' A modern and responsive personal portfolio website to showcase my projects, skills and contact information. Built with a clean UI, smooth navigation and dark/light theme functionality.',
        image: portfolioImg,
        tech: [
            {
                id: 1,
                list: "React.js"
            },
            {
                id: 2,
                list: "JavaScript(ES6)"
            },
            {
                id: 3,
                list: "HTML"
            },
            
        ]
    },
    {
        id: 2,
        title:'TODO APP ', 
        description: "Todo App built using React with features like add, delete and mark tasks complete. Clean and responsive UI.",
        image: todo,
        tech: [
            {
                id: 1,
                list: "HTML"
            },
            {
                id: 2,
                list: "CSS"
            },
            {
                id: 3,
                list: "React.js"
            },
        ]
    },
    {
        id: 3,
        title:'Calculator', 
        description: "A simple and responsive calculator application built using React. It performs basic arithmetic operations like addition, subtraction, multiplication, and division with a clean user interface.",
        image: calculator,
        tech: [
            {
                id: 1,
                list: "HTML"
            },
            {
                id: 2,
                list: "CSS"
            },
            {
                id: 3,
                list: "React.js"
            },
        ]
    },
]