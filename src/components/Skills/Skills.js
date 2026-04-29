  import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';

 
const SkillMeter = ({ percent, color = "#AA367C" }) => (
  <svg width="120" height="120" viewBox="0 0 120 120">
    <circle cx="60" cy="60" r="50" fill="none" stroke="#2a2a2a" strokeWidth="10" />
    <circle
      cx="60" cy="60" r="50"
      fill="none"
      stroke={color}
      strokeWidth="10"
      strokeDasharray={`${(percent / 100) * 314} 314`}
      strokeLinecap="round"
      transform="rotate(-90 60 60)"
      style={{ transition: 'stroke-dasharray 1s ease' }}
    />
    <text x="60" y="65" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">
      {percent}%
    </text>
  </svg>
);

export const Skills = () => {
  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 5,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 3,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  const skills = [
    { name: "Web Development", percent: 95, color: "#517cd8" },
    { name: "Brand Identity", percent: 80, color: "#4A2FBD" },
    { name: "Logo Design", percent: 90, color: "#5b6094" },
    { name: "UI/UX Design", percent: 85, color: "#4A2FBD" },
    { name: "React", percent: 88, color: "#6380d4" },
  ];

  return (
    <section className="skill" id="skills">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="skill-bx wow zoomIn">
              <h2>Skills</h2>
              <p>
               Hi, I’m Manar!  
               A Computer Science student who loves learning and building projects.  
               I enjoy web development with React and JavaScript, and I’m excited to share my journey here.  

                <br />
                 A Computer Science student who loves learning and building projects.
              </p>
              <Carousel
                responsive={responsive}
                infinite={true}
                className="owl-carousel owl-theme skill-slider"
              >
                {skills.map((skill, i) => (
                  <div className="item" key={i}>
                    <SkillMeter percent={skill.percent} color={skill.color} />
                    <h5>{skill.name}</h5>
                  </div>
                ))}
              </Carousel>
            </div>
          </div>
        </div>
      </div>
      {}
      <div className="background-image-left" />
    </section>
  );
};

export default Skills;