import "./Skills.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const skillData = [
    {
        title: "Programming Languages",
        skills: [
            { name: "Python", level: 90 },
            { name: "C / C++", level: 85 },
            { name: "Java", level: 80 },
        ],
    },
    {
        title: "Web Development",
        skills: [
            { name: "HTML & CSS", level: 95 },
            { name: "JavaScript", level: 90 },
            { name: "React", level: 85 },
            { name: "Tailwind CSS", level: 85 },
        ],
    },
    {
        title: "Tools & OS",
        skills: [
            { name: "Linux", level: 85 },
            { name: "Git & GitHub", level: 85 },
        ],
    },
];


const Skills = () => {

    const sectionRef = useRef(null);


    useEffect(() => {

        const ctx = gsap.context(() => {


            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                }
            });



            tl.from(".skill-tag", {
                y: -50,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out"
            })


            .from(".skills-title", {
                y: 50,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out"
            }, "-=0.4")


            .from(".skills-subtitle", {
                y: 30,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out"
            }, "-=0.4")


            .from(".skill-card", {
                y: 80,
                opacity: 0,
                stagger: 0.15,
                duration: 0.8,
                ease: "power3.out"
            }, "-=0.3")


            .from(".progress-bar", {
                width: 0,
                duration: 1,
                stagger: 0.08,
                ease: "power2.out"
            }, "-=0.4");


            ScrollTrigger.refresh();


        }, sectionRef);



        return () => ctx.revert();


    }, []);



    return (

        <section 
            className="skills" 
            id="skills" 
            ref={sectionRef}
        >


            <span className="skill-tag">
                Technical Skills
            </span>



            <h2 className="skills-title">
                MY SKILLSET
            </h2>



            <p className="skills-subtitle">
                A comprehensive overview of my programming languages,
                frameworks, databases and engineering concepts.
            </p>




            <div className="skills-container">


                {
                    skillData.map((category,index)=>(

                        <div 
                            className="skill-card" 
                            key={index}
                        >


                            <h3>
                                {category.title}
                            </h3>



                            {
                                category.skills.map((skill,i)=>(

                                    <div 
                                        className="skill" 
                                        key={i}
                                    >


                                        <div className="skill-info">

                                            <span>
                                                {skill.name}
                                            </span>

                                            <span>
                                                {skill.level}%
                                            </span>

                                        </div>




                                        <div className="progress">

                                            <div
                                                className="progress-bar"
                                                style={{
                                                    width:`${skill.level}%`
                                                }}
                                            >

                                            </div>

                                        </div>



                                    </div>

                                ))
                            }



                        </div>

                    ))
                }


            </div>


        </section>

    );

};


export default Skills;