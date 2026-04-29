import { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import "./Newsletter.css";

export const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({});
  const [buttonText, setButtonText] = useState("Subscribe");

  const handleSubmit = (e) => {
    e.preventDefault();
    setButtonText("Subscribing...");

  
    setTimeout(() => {
      if (email) {
        setStatus({ success: true, message: "Subscribed successfully!" });
        setEmail("");
      } else {
        setStatus({ success: false, message: "Please enter a valid email." });
      }
      setButtonText("Subscribe");
    }, 1500);
  };

  return (
    <section className="newsletter" id="newsletter">
      <Container>
        <Row className="align-items-center">
          <Col size={12} md={6}>
            <h2>Subscribe to My Newsletter</h2>
            <form onSubmit={handleSubmit}>
              <Row>
                <Col size={12} sm={8} className="px-1">
                  <input
                    type="email"
                    value={email}
                    placeholder="Enter your email"
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </Col>
                <Col size={12} sm={4} className="px-1">
                  <button type="submit">
                    <span>{buttonText}</span>
                  </button>
                </Col>
                {status.message && (
                  <Col>
                    <p className={status.success === false ? "danger" : "success"}>
                      {status.message}
                    </p>
                  </Col>
                )}
              </Row>
            </form>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Newsletter;
