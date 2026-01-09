import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const Skills = () => {
  return (
    <section id="skills" className="bg-light py-5">
      <SectionWrapper>
        <div className="container">
          <h2 className="text-center mb-4">Skills</h2>
          <div className="row text-center">
            {["React", "JavaScript", "Bootstrap", "CSS", "Node.js"].map(skill => (
              <div key={skill} className="col-md-2 col-6 mb-3">
                <motion.div
                  className="card p-3 shadow-sm"
                  whileHover={{ y: -10, scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {skill}
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </section>
  );
};

export default Skills;
