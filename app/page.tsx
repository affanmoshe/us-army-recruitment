"use client";
import React from "react";
import Image from "next/image";

import Navbar from "../components/navbar";
import HeroSection from "../components/herosection";
import WorkSection from "../components/worksection";
import ServiceSection from "../components/servicesection";
import ContactSection from "../components/contactsection";
import Footer from "../components/footer";

import { Container } from "react-bootstrap";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

export default function Home() {
  return (
    <div style={{ backgroundColor: '#121212', color: '#e0e0e0' }}>
      <Navbar />
      
      <main>
        <HeroSection />
        
        <section className="py-5" style={{ backgroundColor: '#1a1a1a' }}>
          <Container className="my-5">
            <Row className="align-items-center gy-5">
              {/* Text Content */}
              <Col md={6} className="align-self-center">
                <h6 className="text-success fw-bold text-uppercase letter-spacing-2 mb-3">
                  /// Mission Brief
                </h6>
                <h2 className="display-4 fw-bolder text-white text-uppercase mb-4">
                  Forged in Fire.<br />
                  Defined by Valor.
                </h2>
                <p className="lead text-secondary mb-4">
                  We don't just build soldiers; we build leaders. Join an elite brotherhood dedicated to protecting our nation's freedom against all odds.
                </p>
                <p className="mb-4" style={{ borderLeft: '3px solid #198754', paddingLeft: '1rem' }}>
                  <em>"The strength of the nation is the Army. The strength of the Army is the Soldier."</em>
                </p>
                <div className="d-flex gap-3">
                  <Button variant="success" size="lg" className="rounded-0 fw-bold px-4">
                    ENLIST NOW
                  </Button>
                  <Button variant="outline-light" size="lg" className="rounded-0 fw-bold px-4">
                    VIEW REQUIREMENTS
                  </Button>
                </div>
              </Col>

              <Col md={6}>
                <div className="position-relative p-2 border border-secondary">
                  <Image 
                    src="/images/army-recruit.jpg" 
                    alt="Tactical Training" 
                    width={600}
                    height={500}
                    className="img-fluid w-100"
                    style={{ filter: 'grayscale(30%) contrast(110%)' }}
                  />
                  <div 
                    className="bg-success position-absolute top-0 start-0" 
                    style={{ width: '60px', height: '5px' }}
                  ></div>
                </div>
              </Col>
            </Row>
          </Container>
        </section>

        <section className="bg-black py-5 border-top border-dark">
          <Container>
            <div className="text-center mb-5">
              <h3 className="text-uppercase fw-bold text-white">Active Operations</h3>
              <div className="bg-success mx-auto" style={{ width: '80px', height: '3px' }}></div>
            </div>
            <WorkSection />
          </Container>
        </section>

        <section className="py-5" style={{ backgroundColor: '#212529' }}>
          <Container>
            <div className="mb-5">
               <h3 className="text-uppercase fw-bold text-white">Tactical Capabilities</h3>
            </div>
            <ServiceSection />
          </Container>
        </section>

        <section id="contact" className="bg-dark text-white border-top border-secondary">
          <Container className="py-5">
             <h3 className="text-center text-uppercase fw-bold mb-4">Report for Duty</h3>
             <ContactSection />
          </Container>
        </section>

        <Footer />
      </main>
    </div>
  );
}