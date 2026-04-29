import { useState, useEffect, useCallback } from "react"; // Added useCallback
import { Container, Row, Col } from "react-bootstrap";

export const Banner = () => {
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState("");
  const [delta, setDelta] = useState(150);
  
  // These variables are static, so they can stay inside or be moved outside
  const toRotate = ["Web Developer", "UI Designer", "React Developer"];
  const period = 1500;

  // 1. Wrap tick in useCallback so its identity doesn't change on every render
  const tick = useCallback(() => {
    let i = loopNum % toRotate.length;
    let fullText = toRotate[i];
    let updatedText = isDeleting
      ? fullText.substring(0, text.length - 1)
      : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (isDeleting) {
      setDelta(75);
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setDelta(period);
    } else if (isDeleting && updatedText === "") {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setDelta(150);
    }
  }, [isDeleting, loopNum, text.length, toRotate]); // Dependencies for tick

  // 2. Now 'tick' can be safely added to the dependency array
  useEffect(() => {
    let ticker = setInterval(() => {
      tick();
    }, delta);

    return () => clearInterval(ticker);
  }, [tick, delta]); // Added tick here

  return (
    <section className="banner" id="home">
      <div className="particles">
        {[...Array(12)].map((_, i) => (
          <span
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <Container>
        <Row className="align-items-center">
          <Col xs={12} md={6} xl={7}>
            <span className="tagline">Welcome to my Portfolio </span>
            <h1>
              {"Hi! I'm Manar Azzam  "}
              <span className="txt-rotate">
                <span className="wrap">{text}</span>
              </span>
            </h1>
            <p>
              Hi there! I’m Manar, a Computer Science student who loves
              exploring web development and data analysis. I enjoy learning by
              building projects — from small creative websites to fun coding
              experiments. My favorite tools right now are React, JavaScript,
              and Bootstrap, and I’m always curious to try new things. This
              portfolio is a space to share my journey as a student, my skills,
              and the projects I’m proud of. It’s all about growing,
              experimenting, let’s learn and build together!
            </p>

            <a href="/Manar-Azzam-CV.pdf" download className="banner-btn">
              Download My CV <span className="arrow">→</span>
            </a>

            <button
              onClick={() =>
                document
                  .getElementById("connect")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="banner-btn"
            >
              Let's Connect <span className="arrow">→</span>
            </button>
          </Col>
          <Col xs={12} md={6} xl={5} className="banner-img-col">
            <div className="banner-illustration">
              <div className="planet">
                <div className="planet-ring"></div>
              </div>
              <div className="astronaut">
                <div className="astronaut-body"></div>
                <div className="astronaut-head"></div>
                <div className="astronaut-arm left"></div>
                <div className="astronaut-arm right"></div>
              </div>
              <div className="orbit-dot d1"></div>
              <div className="orbit-dot d2"></div>
              <div className="orbit-dot d3"></div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Banner;