import SectionWrapper from "./SectionWrapper";

const About = () => {
  return (
    <section id="about" className="py-5">
      <SectionWrapper>
        <div className="container">
          <h2 className="text-center mb-4">About Me</h2>
          <p className="text-center">
            I am a passionate web developer specializing in building responsive,
            user-friendly websites and web applications. 
            I enjoy turning ideas into functional digital experiences using modern technologies like 
            HTML, CSS, JavaScript, and React. With a strong focus on performance and clean design,
            I aim to create solutions that are both efficient and visually appealing.

          </p>
        </div>
      </SectionWrapper>
    </section>
  );
};

export default About;
