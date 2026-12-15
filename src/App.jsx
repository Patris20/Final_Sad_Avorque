
import { useState } from 'react'
import './App.css'


function App() {
  const [activePage, setActivePage] = useState('home')

  const pages = ['home', 'about', 'skills', 'contacts']

  return (
    <div className="portfolio">
      <header className="navbar">
        <a className="logo" href="#home" onClick={() => setActivePage('home')}>
          <span></span>
        </a>

        <nav>
          {pages.map((page) => (
            <a
              key={page}
              href={`#${page}`}
              className={activePage === page ? 'active' : ''}
              onClick={() => setActivePage(page)}
            >
              {page.charAt(0).toUpperCase() + page.slice(1)}
            </a>
          ))}
        </nav>
      </header>

      <main>
        {activePage === 'home' && (
          <section className="home section">
            <div className="home-content">
              <p className="eyebrow">WELCOME TO MY PORTFOLIO</p>
              <h1>Hi, I'm <span>Patris An<br />Avorque.</span></h1>
              <h2>Information Technology Student</h2>
              <p className="description">
                Passionate about technology, creativity, and continuous learning.
                Welcome to my personal space where I share my journey and skills
                in the world of Information Technology.
              </p>
              <div className="home-buttons">
                <button className="primary-button" onClick={() => setActivePage('about')}>
                  Discover More <span>↗</span>
                </button>
                <button className="outline-button" onClick={() => setActivePage('contacts')}>
                  Contact Me
                </button>
              </div>
            </div>

            <div className="hero-art">
              <div className="orbit orbit-one"></div>
              <div className="orbit orbit-two"></div>
              <div className="hero-circle">
                <img src="/female.jpg" alt="Profile" />
              </div>
              <div className="floating-tag tag-top">CREATIVE MIND </div>
              <div className="floating-tag tag-bottom">IT STUDENT</div>
            </div>
          </section>
        )}

        {activePage === 'about' && (
          <section className="section inner-page">
            <p className="eyebrow">A LITTLE INTRODUCTION</p>
            <h1>About <span>Me.</span></h1>
            <div className="about-layout">
              <div className="about-card">
                <span className="card-number">01 / ABOUT</span>
                <h2>Who am I?</h2>
                <p>
                  I am PatrisAn Avorque, an Information Technology student
                  interested in learning about technology and developing
                  my knowledge and skills in the IT field.
                </p>
              </div>
              <div className="about-card accent-card">
                <span className="card-number">02 / MY JOURNEY</span>
                <h2>Always Learning.</h2>
                <p>
                  I enjoy exploring new things, learning through experience,
                  and improving myself as I continue my journey as a student.
                  Every challenge is an opportunity to grow.
                </p>
              </div>
            </div>
          </section>
        )}

        {activePage === 'skills' && (
          <section className="section inner-page">
            <p className="eyebrow">MY KNOWLEDGE & GROWTH</p>
            <h1>My <span>Skills.</span></h1>
            <p className="page-intro">
              Technologies and tools I am currently learning and exploring.
            </p>
            <div className="skills-grid">
              {[
                ['01', 'HTML', 'Building the structure of web pages.'],
                ['02', 'CSS', 'Styling and designing web pages.'],
                ['03', 'JavaScript', 'Learning interactive web development.'],
                ['04', 'React', 'Learning to build user interfaces.']
              ].map(([number, name, description]) => (
                <div className="skill-card" key={name}>
                  <span className="skill-number">{number}</span>
                  <div className="skill-icon">✦</div>
                  <h2>{name}</h2>
                  <p>{description}</p>
                  <span className="card-line"></span>
                </div>
              ))}
            </div>
          </section>
        )}

        {activePage === 'contacts' && (
          <section className="section inner-page contact-page">
            <p className="eyebrow">LET'S CONNECT</p>
            <h1>Get in <span>Touch.</span></h1>
            <div className="contact-card">
              <div className="contact-symbol">✉</div>
              <h2>Have something to say?</h2>
              <p>
                Thank you for visiting my portfolio. Feel free to reach out
                and connect with me.
              </p>
              <a className="primary-button" href="mailto:your-email@example.com">
                Email Me ↗
              </a>
            </div>
          </section>
        )}
      </main>

      <footer>
        <div className="footer-logo"><span></span></div>
        <p>© 2026 PatrisAn Avorque. All rights reserved.</p>
        <span className="footer-note"></span>
      </footer>
    </div>
  )
}

export default App