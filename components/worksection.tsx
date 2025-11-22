'use client'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Container, Row, Col } from 'react-bootstrap';

function WorkSection() {
    const missions = [
        {
            title: "Combat Operations",
            description: "Deploying advanced tactical units to secure borders and neutralize hostile threats in high-risk zones.",
            image: "/images/mission-combat.jpg"
        },
        {
            title: "Disaster Relief",
            description: "Providing rapid humanitarian aid, medical support, and engineering solutions during global crises.",
            image: "/images/mission-relief.png"
        },
        {
            title: "Cyber Defense",
            description: "Protecting national intelligence and critical infrastructure from digital espionage and cyber warfare.",
            image: "/images/mission-cyber.jpg"
        }
    ];

    return (
        <Container className="py-4">
            <Row>
                {missions.map((mission, index) => (
                    <Col md={4} className="mb-4 fade-in-up" key={index} style={{ animationDelay: `${index * 0.2}s` }}>
                        <Card className="h-100 bg-dark text-white border-secondary shadow-sm card-hover">
                            <div style={{ height: "200px", overflow: "hidden" }}>
                                <Card.Img 
                                    variant="top" 
                                    src={mission.image} 
                                    style={{ objectFit: "cover", height: "100%", width: "100%", transition: 'transform 0.3s ease' }}
                                    className="hover-zoom"
                                />
                            </div>
                            <Card.Body className="d-flex flex-column">
                                <Card.Title className="text-uppercase fw-bold text-success">
                                    {mission.title}
                                </Card.Title>
                                <Card.Text className="text-secondary flex-grow-1">
                                    {mission.description}
                                </Card.Text>
                                <Button variant="outline-success" className="mt-3 fw-bold rounded-0 btn-hover">
                                    MISSION DETAILS
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>

            <style jsx>{`
                .hover-zoom:hover {
                    transform: scale(1.1);
                }
            `}</style>
        </Container>
    )
}

export default WorkSection;