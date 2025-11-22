"use client"
import { Container, Row, Col, Form, Button, InputGroup } from "react-bootstrap";
import 'bootstrap-icons/font/bootstrap-icons.css';

export default function Footer() {
    const FooterLink = ({ href, text }: { href: string, text: string }) => (
        <li className="mb-2">
            <a 
                href={href} 
                className="text-secondary text-decoration-none hover-text-success transition-effect text-uppercase small"
                style={{ letterSpacing: '1px' }}
            >
                {text}
            </a>
        </li>
    );

    return (
        <footer className="py-5 text-white border-top border-secondary" style={{ backgroundColor: '#0a0a0a' }}>
            <Container>
                <Row className="gy-5"> 
                    
                    <Col md={3} sm={6}>
                        <h5 className="text-uppercase fw-bold text-white mb-4">
                            <span className="border-bottom border-success border-3 pb-1">Divisions</span>
                        </h5>
                        <ul className="list-unstyled">
                            <FooterLink href="#" text="Infantry" />
                            <FooterLink href="#" text="Special Forces" />
                            <FooterLink href="#" text="Cyber Command" />
                            <FooterLink href="#" text="Aviation" />
                            <FooterLink href="#" text="Medical Corps" />
                        </ul>
                    </Col>

                    <Col md={3} sm={6}>
                        <h5 className="text-uppercase fw-bold text-white mb-4">
                            <span className="border-bottom border-success border-3 pb-1">Command</span>
                        </h5>
                        <ul className="list-unstyled">
                            <FooterLink href="#" text="Home Base" />
                            <FooterLink href="#" text="Active Operations" />
                            <FooterLink href="#" text="Soldier Benefits" />
                            <FooterLink href="#" text="Enlistment" />
                            <FooterLink href="#" text="Locations" />
                        </ul>
                    </Col>

                    <Col md={3} sm={6}>
                        <h5 className="text-uppercase fw-bold text-white mb-4">
                            <span className="border-bottom border-success border-3 pb-1">Protocol</span>
                        </h5>
                        <ul className="list-unstyled">
                            <FooterLink href="#" text="Privacy Policy" />
                            <FooterLink href="#" text="Security Clearance" />
                            <FooterLink href="#" text="FOIA" />
                            <FooterLink href="#" text="Accessibility" />
                        </ul>
                    </Col>

                    <Col md={3} sm={6}>
                        <h5 className="text-uppercase fw-bold text-white mb-3">Intel Updates</h5>
                        <p className="text-secondary small">Subscribe for mission updates and recruitment news.</p>
                        
                        <Form className="mb-4">
                            <InputGroup>
                                <Form.Control 
                                    type="email" 
                                    placeholder="Enter Email Address" 
                                    className="bg-black text-white border-secondary rounded-0"
                                    style={{ borderColor: '#333' }}
                                />
                                <Button variant="success" className="rounded-0">
                                    <i className="bi bi-send-fill"></i>
                                </Button>
                            </InputGroup>
                        </Form>

                        <h5 className="text-uppercase fw-bold text-white mb-3 small">Secure Channels</h5>
                        <div className="d-flex gap-3">
                            <a href="#" className="text-secondary hover-text-white transition-effect"><i className="bi bi-facebook fs-4"></i></a>
                            <a href="#" className="text-secondary hover-text-white transition-effect"><i className="bi bi-twitter-x fs-4"></i></a>
                            <a href="#" className="text-secondary hover-text-white transition-effect"><i className="bi bi-instagram fs-4"></i></a>
                            <a href="#" className="text-secondary hover-text-white transition-effect"><i className="bi bi-youtube fs-4"></i></a>
                        </div>
                    </Col>
                </Row>

                {/* Copyright */}
                <Row className="mt-5 pt-4 border-top border-dark">
                    <Col md={12} className="text-center text-secondary small">
                        <p className="mb-0 text-uppercase letter-spacing-1">
                            &copy; {new Date().getFullYear()} U.S. Army Recruitment. All rights reserved.
                        </p>
                        <p className="mb-0 opacity-50" style={{ fontSize: '0.7rem' }}>
                            OFFICIAL U.S. GOVERNMENT WEBSITE // UNCLASSIFIED
                        </p>
                    </Col>
                </Row>
            </Container>

            <style jsx>{`
                .hover-text-success:hover { color: #198754 !important; padding-left: 5px; } /* Adds a small movement effect */
                .hover-text-white:hover { color: #fff !important; }
                .transition-effect { transition: all 0.3s ease; }
                
                /* Input Overrides */
                .form-control::placeholder { color: #6c757d; text-transform: uppercase; font-size: 0.8rem; }
                .form-control:focus { background-color: #000; color: #fff; border-color: #198754; box-shadow: none; }
                
                .letter-spacing-1 { letter-spacing: 1px; }
            `}</style>
        </footer>
    );
}