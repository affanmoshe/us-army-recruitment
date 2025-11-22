"use client";
import React from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import Navbar from "../../components/navbar";
import Footer from "../../components/footer";

export default function DivisionsPage() {
  const divisions = [
    {
      id: "infantry",
      name: "Infantry",
      icon: "⚔️",
      description: "The backbone of combat operations. Master tactical warfare.",
      roles: ["Rifleman", "Squad Leader", "Platoon Sergeant", "Team Leader"],
      color: "#dc3545"
    },
    {
      id: "cyber",
      name: "Cyber Command",
      icon: "💻",
      description: "Defend against digital threats in the modern battlefield.",
      roles: ["Network Specialist", "Cyber Operator", "Security Analyst", "IT Officer"],
      color: "#0dcaf0"
    },
    {
      id: "aviation",
      name: "Aviation",
      icon: "✈️",
      description: "Operate cutting-edge aircraft and support operations.",
      roles: ["Pilot", "Crew Chief", "Mechanic", "Air Traffic Controller"],
      color: "#ffc107"
    },
    {
      id: "medical",
      name: "Medical Corps",
      icon: "🏥",
      description: "Provide critical healthcare and save lives in the field.",
      roles: ["Combat Medic", "Nurse", "Dental Specialist", "Surgical Tech"],
      color: "#198754"
    },
    {
      id: "engineering",
      name: "Combat Engineering",
      icon: "🔨",
      description: "Build, destroy, and construct tactical infrastructure.",
      roles: ["Combat Engineer", "Surveyor", "Equipment Operator", "Demolition Specialist"],
      color: "#6c757d"
    },
    {
      id: "intelligence",
      name: "Intelligence",
      icon: "🔍",
      description: "Gather and analyze critical strategic intelligence.",
      roles: ["Intelligence Analyst", "HUMINT Collector", "Signals Specialist", "Officer"],
      color: "#6f42c1"
    }
  ];

  return (
    <div style={{ backgroundColor: '#121212', color: '#e0e0e0' }}>
      <Navbar />

      {/* Hero Section */}
      <section 
        className="py-5 text-white text-center position-relative"
        style={{
          background: "linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)",
          minHeight: "50vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <Container>
          <h1 className="display-2 fw-bolder text-uppercase mb-3 fade-in-up">Military Divisions</h1>
          <p className="lead fs-4 mb-4">Find Your Career Path</p>
          <div className="bg-success mx-auto" style={{ width: '80px', height: '3px' }}></div>
        </Container>
      </section>

      {/* Divisions Grid */}
      <section className="py-5 bg-black">
        <Container>
          <Row className="gy-4">
            {divisions.map((division, index) => (
              <Col md={6} lg={4} key={division.id} className="fade-in-up" style={{ animationDelay: `${(index % 3) * 0.2}s` }}>
                <Card className="h-100 bg-dark text-white border-secondary card-hover" style={{ borderTop: `3px solid ${division.color}` }}>
                  <Card.Body>
                    <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{division.icon}</div>
                    <Card.Title className="text-uppercase fw-bold" style={{ color: division.color }}>
                      {division.name}
                    </Card.Title>
                    <Card.Text className="text-secondary mb-4">
                      {division.description}
                    </Card.Text>
                    <h6 className="text-success fw-bold mb-2">Roles:</h6>
                    <ul className="text-secondary small mb-3">
                      {division.roles.map((role, i) => (
                        <li key={i}>{role}</li>
                      ))}
                    </ul>
                    <Button variant="outline-success" className="w-100 fw-bold rounded-0 btn-hover">
                      Explore
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <Footer />
    </div>
  );
}