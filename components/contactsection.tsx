"use client"
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';

function ContactSection() {
    return (
        <Container className='my-5 pb-5'>
            <Row className='justify-content-center'>
                <Col md={8} lg={6}>
                    <Card className="bg-dark text-white border-secondary shadow-lg rounded-0">
                        <Card.Header className="bg-success text-white text-center py-3 rounded-0">
                            <h3 className="mb-0 text-uppercase fw-bold">Official Enlistment</h3>
                            <small className="text-light opacity-75" style={{ letterSpacing: '2px' }}>
                                FORM ID: RECRUIT-774 // UNCLASSIFIED
                            </small>
                        </Card.Header>

                        <Card.Body className="p-4">
                            <p className="text-secondary text-center mb-4">
                                Complete this dossier to begin your evaluation process. 
                                <br />False information will result in immediate disqualification.
                            </p>

                            <Form className="text-start">
                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-3" controlId="formName">
                                            <Form.Label className="text-success fw-bold text-uppercase small">Full Legal Name</Form.Label>
                                            <Form.Control 
                                                type="text" 
                                                placeholder="DOE, JOHN" 
                                                className="bg-black text-white border-secondary rounded-0"
                                                required
                                            />
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-3" controlId="formDOB">
                                            <Form.Label className="text-success fw-bold text-uppercase small">Date of Birth</Form.Label>
                                            <Form.Control 
                                                type="date" 
                                                className="bg-black text-white border-secondary rounded-0"
                                                required
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <Form.Group className="mb-3" controlId="formEmail">
                                    <Form.Label className="text-success fw-bold text-uppercase small">Contact Email</Form.Label>
                                    <Form.Control 
                                        type="email" 
                                        placeholder="recruit@example.com" 
                                        className="bg-black text-white border-secondary rounded-0"
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="formBranch">
                                    <Form.Label className="text-success fw-bold text-uppercase small">Preferred Division</Form.Label>
                                    <Form.Select className="bg-black text-white border-secondary rounded-0">
                                        <option>Infantry / Combat Arms</option>
                                        <option>Cyber Security / Intelligence</option>
                                        <option>Medical Corps</option>
                                        <option>Combat Engineering</option>
                                        <option>Aviation / Logistics</option>
                                    </Form.Select>
                                </Form.Group>
                                
                                <Form.Group className="mb-4" controlId="formMessage">
                                    <Form.Label className="text-success fw-bold text-uppercase small">Statement of Intent</Form.Label>
                                    <Form.Control 
                                        as="textarea" 
                                        rows={4} 
                                        placeholder="State your reason for volunteering..." 
                                        className="bg-black text-white border-secondary rounded-0"
                                        required
                                    />
                                </Form.Group>

                                <div className="d-grid">
                                    <Button variant="success" size="lg" type="submit" className="rounded-0 fw-bold text-uppercase">
                                        Submit Application
                                    </Button>
                                </div>
                                
                                <p className="text-muted text-center mt-3 small">
                                    By clicking submit, you agree to background screening and physical evaluation protocols.
                                </p>
                            </Form> 
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    )
}

export default ContactSection;