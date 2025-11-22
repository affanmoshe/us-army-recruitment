"use client";
import React from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export default function SpecialForcesPage() {
  const units = [
    {
      name: "Green Berets",
      badge: "🎖️",
      description: "Elite unconventional warfare specialists trained for complex missions.",
      skills: ["Linguistic Proficiency", "Advanced Tactics", "Leadership", "Survival"]
    },
    {
      name: "Army Rangers",
      badge: "⚡",
      description: "Rapid-response infantry elite trained for airborne operations.",
      skills: ["Speed & Precision", "Airborne Operations", "Combat Skills", "Teamwork"]
    },
    {
      name: "Airborne Division",
      badge: "✈️",
      description: "Deployed via aircraft for rapid strategic insertion.",
      skills: ["Parachute Operations", "Tactical Awareness", "Combat Readiness", "Coordination"]
    }
  ];

  return (
    <div style={{ backgroundColor: '#121212', color: '#e0e0e0' }}>
      <Navbar />

      {/* Hero Section */}
      <section 
        className="py-5 text-white text-center position-relative"
        style={{
          backgroundImage: "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('/images/banner_01.JPG')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "60vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <Container>
          <h1 className="display-2 fw-bolder text-uppercase mb-3 fade-in-up">SPECIAL FORCES</h1>
          <p className="lead fs-4 mb-4">Beyond Elite. Beyond Limits.</p>
          <div className="bg-success mx-auto mb-4" style={{ width: '80px', height: '3px' }}></div>
        </Container>
      </section>

      {/* Introduction */}
      <section className="py-5" style={{ backgroundColor: '#1a1a1a' }}>
        <Container>
          <Row className="gy-4">
            <Col md={6} className="fade-in-up">
              <h2 className="text-white text-uppercase fw-bold mb-3">What Makes Us Different</h2>
              <p className="text-secondary mb-3">
                Special Forces operators represent the pinnacle of military excellence. These warriors undergo the most demanding training programs in the world, combining physical prowess, mental fortitude, and tactical expertise.
              </p>
              <p className="text-secondary">
                Selected from the best soldiers in the Army, Special Forces personnel are deployed on the most critical and complex missions globally.
              </p>
              <Button variant="success" size="lg" className="mt-3 rounded-0 fw-bold px-5">
                APPLY NOW
              </Button>
            </Col>
            <Col md={6} className="text-center slide-in-left">
              <i className="bi bi-shield-exclamation text-success float-animation" style={{ fontSize: '150px' }}></i>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Units Section */}
      <section className="py-5 bg-black">
        <Container>
          <h2 className="text-white text-uppercase fw-bold text-center mb-5">Elite Units</h2>
          <Row className="gy-4">
            {units.map((unit, index) => (
              <Col md={4} key={index} className="fade-in-up" style={{ animationDelay: `${index * 0.2}s` }}>
                <Card className="h-100 bg-dark text-white border-success card-hover pulse-glow">
                  <Card.Body className="text-center">
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{unit.badge}</div>
                    <Card.Title className="text-success text-uppercase fw-bold">
                      {unit.name}
                    </Card.Title>
                    <Card.Text className="text-secondary mb-4">
                      {unit.description}
                    </Card.Text>
                    <div className="mb-3">
                      {unit.skills.map((skill, i) => (
                        <span key={i} className="badge bg-success me-2 mb-2 text-uppercase small">
                          {skill}
                        </span>
                      ))}
                    </div>
                    <Button variant="outline-success" className="fw-bold rounded-0 btn-hover">
                      Learn More
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Requirements */}
      <section className="py-5" style={{ backgroundColor: '#1a1a1a' }}>
        <Container>
          <h2 className="text-white text-uppercase fw-bold mb-5 text-center">Selection Criteria</h2>
          <Row className="gy-4">
            <Col md={6} className="fade-in-up">
              <h5 className="text-success fw-bold mb-3">Physical Requirements</h5>
              <ul className="text-secondary">
                <li>5-mile run: Under 40 minutes</li>
                <li>Push-ups: 50+ in 2 minutes</li>
                <li>Sit-ups: 60+ in 2 minutes</li>
                <li>Perfect pull-ups: 6+</li>
                <li>Swims: 15 meters underwater</li>
              </ul>
            </Col>
            <Col md={6} className="fade-in-up" style={{ animationDelay: '0.2s' }}>
              <h5 className="text-success fw-bold mb-3">Mental Requirements</h5>
              <ul className="text-secondary">
                <li>Top Secret security clearance eligible</li>
                <li>Psychological evaluation approval</li>
                <li>Language aptitude</li>
                <li>Strategic thinking ability</li>
                <li>Leadership potential</li>
              </ul>
            </Col>
          </Row>
        </Container>
      </section>

      <Footer />
    </div>
  );
}