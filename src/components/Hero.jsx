import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="hero d-flex align-items-center text-white">
      <div className="container text-center">
        
        <motion.img
          src="/profile.jpg"
          className="profile-img mb-3"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
        />

        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Hi, I'm <span className="text-warning">Rajeev</span>
        </motion.h1>

        <motion.p
          className="lead"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          React Developer | Frontend Engineer
        </motion.p>

        <motion.a
          href="#projects"
          className="btn btn-warning mt-3"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        >
          View Projects
        </motion.a>

      </div>
    </section>
  );
};

export default Hero;
