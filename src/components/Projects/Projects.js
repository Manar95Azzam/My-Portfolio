import { useState } from "react";
import { Container, Row, Col, Tab, Nav } from "react-bootstrap";

export const Projects = () => {
 
  const projects = [
    {
      title: "Travel Landing Page",
      description: "A travel themed landing page with bold typography.",
      imgUrl: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80",
    },
    {
      title: "Let's Do It Together",
      description: "A collaborative workspace platform design.",
      imgUrl: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=80",
    },
    {
      title: "Boost Your Startup",
      description: "A vibrant startup landing page concept.",
      imgUrl: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&q=80",
    },
    {
      title: "Portfolio Website",
      description: "A personal portfolio built with React.",
      imgUrl: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=600&q=80",
    },
    {
      title: "E-Commerce Store",
      description: "A full-featured online shop UI design.",
      imgUrl: "https://images.unsplash.com/photo-1661956602944-249bcd04b63f?w=600&q=80",
    },
    {
      title: "Mobile App UI",
      description: "A modern mobile app interface concept.",
      imgUrl: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80",
    },
  ];

  // Tab 1 shows first 3 projects, Tab 2 next 3, Tab 3 all
  const tabs = [
    { key: "first",  label: "Tab 1", items: projects.slice(0, 3) },
    { key: "second", label: "Tab 2", items: projects.slice(3, 6) },
    { key: "third",  label: "Tab 3", items: projects },
  ];

  return (
    <section className="project" id="projects">
      <Container>
        <Row>
          <Col size={12}>

            { }
            <div className="project-header">
              <h2>Projects</h2>                       { }
              <p>                                      {}
               this my projects an I will add more nearly 
              </p>
            </div>

            { }
            <Tab.Container defaultActiveKey="first">
              <Nav variant="pills" className="project-tabs justify-content-center mb-5">
                {tabs.map((tab) => (
                  <Nav.Item key={tab.key}>
                    <Nav.Link eventKey={tab.key}>{tab.label}</Nav.Link>
                                                      {}
                  </Nav.Item>
                ))}
              </Nav>

              <Tab.Content>
                {tabs.map((tab) => (
                  <Tab.Pane eventKey={tab.key} key={tab.key}>
                    <Row>
                      {tab.items.map((project, i) => (
                        <Col xs={12} sm={6} md={4} key={i} className="mb-4">
                          <ProjectCard {...project} />
                        </Col>
                      ))}
                    </Row>
                  </Tab.Pane>
                ))}
              </Tab.Content>
            </Tab.Container>

          </Col>
        </Row>
      </Container>

      {}
      <div className="background-image-right" />
    </section>
  );
};
 
const ProjectCard = ({ imgUrl, title, description }) => {
  return (
    <div className="proj-card">
      {}
      <div
        className="proj-imgbx"
        style={{ backgroundImage: `url(${imgUrl})` }}  /*change image here */
      >
        {}
        <div className="proj-txtx">
          <h4>{title}</h4>               {}
          <span>{description}</span>     {}
        </div>
      </div>
    </div>
  );
};

export default Projects;