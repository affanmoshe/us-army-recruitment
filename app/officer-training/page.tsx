"use client";
import React from "react";
import { Container, Row, Col, Button, Card, ProgressBar } from "react-bootstrap";
import Navbar from "../../components/navbar";
import Footer from "../../components/footer";

export default function OfficerTrainingPage() {
  const courses = [
    {
      phase: "Phase 1",
      title: "Basic Officer Leader Course (BOLC)",
      duration: "12 weeks",
      description: "Foundation in military leadership, tactical operations, and officer responsibilities.",
      skills: ["Leadership Fundamentals", "Tactical Decision Making", "Communications", "Army Values"],
      difficulty: 40
    },
    {
      phase: "Phase 2",
      title: "Advanced Officer Course (AOC)",
      duration: "8 weeks",
      description: "Advanced tactical training, squad leadership, and combat operations.",
      skills: ["Squad Tactics", "Battle Management", "Advanced Marksmanship", "Platoon Operations"],
      difficulty: 65
    },
    {
      phase: "Phase 3",
      title: "Command & Staff College",
      duration: "4 weeks",
      description: "Strategic planning, unit command, and military decision-making processes.",
      skills: ["Strategic Planning", "Unit Command", "Resource Management", "Military Strategy"],
      difficulty: 85
    }
  ];

  const requirements = [
    { icon: "🎓", text: "Bachelor's Degree from accredited university" },
    { icon: "💪", text: "Pass Army Physical Fitness Test (APFT)" },
    { icon: "📋", text: "Top Secret security clearance eligible" },
    { icon: "🏥", text: "Medical exam and psychological evaluation" },
    { icon: "👥", text: "Leadership experience or demonstrated potential" },
    { icon: "✅", text: "U.S. Citizenship for 5+ years" }
  ];

  return (
    <div style={{ backgroundColor: '#121212', color: '#e0e0e0' }}>
      <Navbar />

      {/* Hero Section */}
      <section 
        className="py-5 text-white text-center position-relative"
        style={{
          backgroundImage: "linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.75)), url('/images/banner_03.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "60vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <Container>
          <h1 className="display-2 fw-bolder text-uppercase mb-3 fade-in-up">Officer Training Program</h1>
          <p className="lead fs-4 mb-4">Lead with Honor. Command with Excellence.</p>
          <div className="bg-success mx-auto mb-4" style={{ width: '80px', height: '3px' }}></div>
        </Container>
      </section>

      {/* Introduction Section */}
      <section className="py-5" style={{ backgroundColor: '#1a1a1a' }}>
        <Container>
          <Row className="gy-4">
            <Col md={6} className="fade-in-up">
              <h2 className="text-white text-uppercase fw-bold mb-3">Become an Officer</h2>
              <p className="text-secondary mb-3">
                The Officer Training Program transforms qualified individuals into tactical leaders capable of commanding and inspiring soldiers. Our comprehensive curriculum combines theoretical knowledge with practical field experience.
              </p>
              <p className="text-secondary mb-4">
                Officers lead from the front, make critical decisions under pressure, and set the standard for their units. This is the highest level of responsibility and honor in the Army.
              </p>
              <div className="d-flex gap-2">
                <Button variant="success" size="lg" className="rounded-0 fw-bold px-4">
                  Apply Now
                </Button>
                <Button variant="outline-success" size="lg" className="rounded-0 fw-bold px-4">
                  View Requirements
                </Button>
              </div>
            </Col>
            <Col md={6} className="text-center slide-in-left">
              <i className="bi bi-person-fill-check text-success float-animation" style={{ fontSize: '150px' }}></i>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Training Phases */}
      <section className="py-5 bg-black">
        <Container>
          <h2 className="text-white text-uppercase fw-bold text-center mb-5">Training Progression</h2>
          <Row className="gy-4">
            {courses.map((course, index) => (
              <Col md={4} key={index} className="fade-in-up" style={{ animationDelay: `${index * 0.2}s` }}>
                <Card className="h-100 bg-dark text-white border-success card-hover">
                  <Card.Body>
                    <div className="mb-3">
                      <span className="badge bg-success text-uppercase fw-bold">{course.phase}</span>
                      <span className="badge bg-secondary ms-2 text-uppercase">{course.duration}</span>
                    </div>
                    <Card.Title className="text-success text-uppercase fw-bold mb-3">
                      {course.title}
                    </Card.Title>
                    <Card.Text className="text-secondary mb-4">
                      {course.description}
                    </Card.Text>
                    
                    <div className="mb-3">
                      <small className="text-success fw-bold">Difficulty Level</small>
                      <ProgressBar 
                        now={course.difficulty} 
                        variant="success" 
                        className="bg-dark border border-success"
                        style={{ height: '5px' }}
                      />
                    </div>

                    <div>
                      <small className="text-success fw-bold d-block mb-2">Key Skills:</small>
                      <div className="d-flex flex-wrap gap-1">
                        {course.skills.map((skill, i) => (
                          <span key={i} className="badge bg-dark border border-success text-success text-uppercase small">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Requirements Section */}
      <section className="py-5" style={{ backgroundColor: '#1a1a1a' }}>
        <Container>
          <h2 className="text-white text-uppercase fw-bold text-center mb-5">Officer Requirements</h2>
          <Row className="gy-4">
            {requirements.map((req, index) => (
              <Col md={6} lg={4} key={index} className="fade-in-up" style={{ animationDelay: `${(index % 3) * 0.15}s` }}>
                <Card className="bg-dark text-white border-secondary card-hover">
                  <Card.Body className="text-center">
                    <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{req.icon}</div>
                    <p className="text-secondary mb-0">{req.text}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Benefits Section */}
      <section className="py-5 bg-black">
        <Container>
          <h2 className="text-white text-uppercase fw-bold text-center mb-5">Officer Benefits</h2>
          <Row className="gy-4">
            <Col md={6} className="fade-in-up">
              <div className="d-flex gap-3 mb-4">
                <div className="text-success fw-bold" style={{ fontSize: '1.5rem' }}>✓</div>
                <div>
                  <h5 className="text-white mb-2">Leadership Opportunities</h5>
                  <p className="text-secondary">Command platoons, companies, and battalions with decision-making authority.</p>
                </div>
              </div>
              <div className="d-flex gap-3 mb-4">
                <div className="text-success fw-bold" style={{ fontSize: '1.5rem' }}>✓</div>
                <div>
                  <h5 className="text-white mb-2">Competitive Salary</h5>
                  <p className="text-secondary">Starting salary $38,000+ with housing, food, and healthcare included.</p>
                </div>
              </div>
              <div className="d-flex gap-3 mb-4">
                <div className="text-success fw-bold" style={{ fontSize: '1.5rem' }}>✓</div>
                <div>
                  <h5 className="text-white mb-2">Professional Development</h5>
                  <p className="text-secondary">Access to advanced military education and civilian certifications.</p>
                </div>
              </div>
            </Col>
            <Col md={6} className="fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="d-flex gap-3 mb-4">
                <div className="text-success fw-bold" style={{ fontSize: '1.5rem' }}>✓</div>
                <div>
                  <h5 className="text-white mb-2">Retirement Benefits</h5>
                  <p className="text-secondary">Pension after 20 years of service with lifetime benefits.</p>
                </div>
              </div>
              <div className="d-flex gap-3 mb-4">
                <div className="text-success fw-bold" style={{ fontSize: '1.5rem' }}>✓</div>
                <div>
                  <h5 className="text-white mb-2">Family Support</h5>
                  <p className="text-secondary">Comprehensive family health insurance and relocation assistance.</p>
                </div>
              </div>
              <div className="d-flex gap-3 mb-4">
                <div className="text-success fw-bold" style={{ fontSize: '1.5rem' }}>✓</div>
                <div>
                  <h5 className="text-white mb-2">Global Impact</h5>
                  <p className="text-secondary">Serve your nation and make a difference on the world stage.</p>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-5" style={{ backgroundColor: '#1a1a1a' }}>
        <Container className="text-center">
          <h2 className="text-white text-uppercase fw-bold mb-4">Ready to Lead?</h2>
          <p className="lead text-secondary mb-5">
            Begin your officer training journey today and become the leader our nation needs.
          </p>
          <Button variant="success" size="lg" className="rounded-0 fw-bold px-5 py-3">
            Start Application Process
          </Button>
        </Container>
      </section>

      <Footer />
    </div>
  );
}