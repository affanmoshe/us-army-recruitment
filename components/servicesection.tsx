"use client";
import { Container, Row, Col } from 'react-bootstrap';

function ServiceSection() {
    return (
        <Container className='my-5'>
            <Row className="gy-4">
                <Col md={4} className="mb-3 text-center py-3 fade-in-up">
                    <div className="mb-4 float-animation">
                        <i className="bi bi-lightning-charge-fill text-success" style={{ fontSize: '4rem' }}></i>
                    </div>
                    <h3 className="text-uppercase fw-bold text-white">Elite Training</h3>
                    <p className="text-secondary px-3">
                        Undergo rigorous physical and mental conditioning. Master advanced weaponry and tactical strategy in world-class facilities.
                    </p>
                </Col>

                <Col md={4} className="mb-3 text-center py-3 fade-in-up" style={{ animationDelay: '0.2s' }}>
                    <div className="mb-4 float-animation" style={{ animationDelay: '0.5s' }}>
                        <i className="bi bi-mortarboard-fill text-success" style={{ fontSize: '4rem' }}></i>
                    </div>
                    <h3 className="text-uppercase fw-bold text-white">Education Support</h3>
                    <p className="text-secondary px-3">
                        Earn while you learn. We provide up to 100% tuition assistance for college degrees and technical certifications.
                    </p>
                </Col>

                <Col md={4} className="mb-3 text-center py-3 fade-in-up" style={{ animationDelay: '0.4s' }}>
                    <div className="mb-4 float-animation" style={{ animationDelay: '1s' }}>
                        <i className="bi bi-shield-fill text-success" style={{ fontSize: '4rem' }}></i>
                    </div>
                    <h3 className="text-uppercase fw-bold text-white">Full Benefits</h3>
                    <p className="text-secondary px-3">
                        Comprehensive medical and dental coverage for you and your family, plus housing allowances and retirement plans.
                    </p>
                </Col>
            </Row>
        </Container>
    )
}

export default ServiceSection;