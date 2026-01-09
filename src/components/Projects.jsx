import { motion } from "framer-motion";

// Projects data
const projects = [
  {
    id: 1,
    title: "React Portfolio",
    description: "A personal portfolio built with React, Bootstrap, and Framer Motion for smooth animations.",
    tech: ["React", "Bootstrap", "CSS"],
    github: "https://github.com/yourusername/react-portfolio",
    demo: "https://yourusername.github.io/react-portfolio/"
  },
  {
    id: 2,
    title: "Task Manager",
    description: "",
    tech: ["React", "Node.js", "MongoDB", "Bootstrap"],
    github: "https://github.com/Rajeev18110/java-assignments",
    demo: "https://rajeev18110.github.io/java-assignments/"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-5">
      <div className="container">

        {/* Section Title */}
        <motion.h2
          className="text-center mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Projects
        </motion.h2>

        <div className="row">
          {projects.map((project, index) => (
            <div key={project.id} className="col-md-6 mb-4">

              <motion.div
                className="card h-100 shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                whileHover={{ y: -10, scale: 1.03 }}
              >
                <div className="card-body d-flex flex-column">

                  <h5 className="card-title">{project.title}</h5>
                  <p className="card-text">{project.description}</p>

                  <div className="mb-3">
                    {project.tech.map((t, i) => (
                      <span key={i} className="badge bg-secondary me-1">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-dark btn-sm me-2"
                    >
                      GitHub
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-dark btn-sm"
                    >
                      Live Demo
                    </a>
                  </div>

                </div>
              </motion.div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
