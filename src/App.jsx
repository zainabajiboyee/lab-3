import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Content from './components/content';
import Header from './components/Header';
import Footer from './components/footer';
import 'bootstrap/dist/css/bootstrap.min.css';
import Read from './components/read';
import Create from './components/create';

// Import Bootstrap components for building the navbar
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

// Import React Router components for client-side routing
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  // State variable (currently unused in this component)
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
    <Navbar collapseOnSelect expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="#home">My App</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="/read">Read</Nav.Link>
            <Nav.Link href="/create">Create</Nav.Link>
            <NavDropdown title="Dropdown" id="collapsible-nav-dropdown">
              <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2">
                Another action
              </NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action/3.4">
                Separated link
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
          <Nav>
            <Nav.Link href="#deets">More deets</Nav.Link>
            <Nav.Link eventKey={2} href="#memes">
              More
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    <Routes>
      <Route path='/' element={<Content />} />
      <Route path='/read' element={ <Read />} />
      <Route path='/create' element={<Create />} />
    </Routes>
  </BrowserRouter>



    
      {/* <h1>Hello World</h1>
      <h2>It is {new Date().toLocaleTimeString()}.</h2>

      <Header></Header>
      <Content></Content>
      <Footer></Footer> */}
    </>
  )
}

export default App
