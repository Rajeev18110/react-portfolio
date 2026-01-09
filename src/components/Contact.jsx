import { FaFacebookF, FaLinkedinIn, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { motion } from "framer-motion";

const Contact = () => {
  const socials = [
    { id: 1, icon: <FaFacebookF />, link: "https://www.facebook.com/share/182t1MsDE6/", color: "#3b5998" },
    { id: 2, icon: <FaLinkedinIn />, link: "https://linkedin.com/in/yourprofile", color: "#0A66C2" },
    { id: 3, icon: <FaInstagram />, link: "https://www.linkedin.com/in/rajib-gujarati-499b473a3?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", color: "#E1306C" },
    { id: 5, icon: <HiOutlineMail />, link: "rajibgujarati681@gmail.com", color: "#D44638" }
  ];

  return (
    <section id="contact" className="bg-dark text-white py-5">
      <div className="container text-center">
        <motion.h2
          className="mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Contact Me
        </motion.h2>

        <motion.p
          className="mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Feel free to reach out through any platform!
        </motion.p>

        <div className="d-flex justify-content-center flex-wrap gap-3">
          {socials.map((social, index) => (
            <motion.a
              key={social.id}
              href={social.link}
              target="_blank"
              style={{ color: social.color, fontSize: "1.8rem" }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + index * 0.2, duration: 0.5 }}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.9 }}
              className="social-icon"
            >
              {social.icon}
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Contact;
