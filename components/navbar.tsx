'use client'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import 'bootstrap-icons/font/bootstrap-icons.css'; 

function navbar() {
    return (
        <Navbar expand="lg" className="bg-dark border-bottom border-secondary py-3" data-bs-theme="dark">
            <Container>
                <Navbar.Brand href="/" className="fw-bold text-uppercase d-flex align-items-center gap-2 text-white">
                    <i className="bi bi-star-fill text-success"></i>
                    U.S. ARMY RECRUITMENT
                </Navbar.Brand>
                
                <Navbar.Toggle aria-controls="navbarScroll" />
                
                <Navbar.Collapse id="navbarScroll">
                    <Nav
                        className="mx-auto my-2 my-lg-0 fw-bold text-uppercase small"
                        style={{ maxHeight: '100px' }}
                        navbarScroll
                    >
                        <Nav.Link href="/" className="text-white active px-3">Home</Nav.Link>
                        <Nav.Link href="/divisions" className="px-3">Divisions</Nav.Link>
                        <Nav.Link href="/special-forces" className="px-3">Special Forces</Nav.Link>
                        <Nav.Link href="#services" className="px-3">Benefits</Nav.Link>
                        
                        <NavDropdown title="Career Paths" id="navbarScrollingDropDown" className="px-2">
                            <NavDropdown.Item href="/divisions#infantry">Infantry</NavDropdown.Item>
                            <NavDropdown.Item href="/divisions#cyber">Cyber Command</NavDropdown.Item>
                            <NavDropdown.Item href="/divisions#aviation">Aviation</NavDropdown.Item>
                            <NavDropdown.Divider />
                            <NavDropdown.Item href="/special-forces">Special Forces</NavDropdown.Item>
                        </NavDropdown>
                        
                        <Nav.Link href="#contact" className="text-success px-3">
                            Enlist Now
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}

export default navbar;