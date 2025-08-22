import React from 'react'
import heroImage from './assets/57675.jpg'
import QASection from './components/QASection'

const App: React.FC = () => {
  const styles = {
    app: {
      fontFamily: "'Inter', 'Segoe UI', 'Roboto', sans-serif",
      lineHeight: 1.6,
      color: '#1f2937',
    },
    header: {
      background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
      color: 'white',
      padding: '0.8rem 0',
      boxShadow: '0 4px 20px rgba(59, 130, 246, 0.15)',
      position: 'sticky' as const,
      top: 0,
      zIndex: 100,
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 2rem',
    },
    headerContent: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap' as const,
    },
    logo: {
      fontSize: '1.8rem',
      fontWeight: 700,
      textShadow: '2px 2px 4px rgba(0, 0, 0, 0.2)',
      margin: 0,
    },
    nav: {
      display: 'flex',
      gap: '2rem',
      alignItems: 'center',
    },
    navLink: {
      color: 'white',
      textDecoration: 'none',
      fontWeight: 500,
      fontSize: '1rem',
      transition: 'all 0.3s ease',
      padding: '0.4rem 0.8rem',
      borderRadius: '20px',
      cursor: 'pointer',
    },
    hero: {
      background: `linear-gradient(rgba(30, 64, 175, 0.6), rgba(59, 130, 246, 0.5)), url(${heroImage})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      padding: '8rem 0',
      textAlign: 'center' as const,
      color: 'white',
      minHeight: '700px',
    },
    heroTitle: {
      fontSize: '3.5rem',
      color: 'white',
      marginBottom: '1.5rem',
      fontWeight: 800,
      lineHeight: 1.1,
      textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5)',
    },
    heroSubtitle: {
      fontSize: '1.3rem',
      color: '#f1f5f9',
      marginBottom: '3rem',
      maxWidth: '700px',
      margin: '0 auto 3rem auto',
      lineHeight: 1.7,
      textShadow: '1px 1px 2px rgba(0, 0, 0, 0.4)',
    },
    ctaButton: {
      background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
      color: 'white',
      padding: '1.2rem 3rem',
      border: 'none',
      borderRadius: '50px',
      fontSize: '1.2rem',
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 8px 25px rgba(37, 99, 235, 0.3)',
      textTransform: 'uppercase' as const,
      letterSpacing: '0.5px',
    },
    services: {
      padding: '5rem 0',
      background: '#ffffff',
    },
    sectionTitle: {
      textAlign: 'center' as const,
      fontSize: '2.8rem',
      color: '#1e40af',
      marginBottom: '3.5rem',
      fontWeight: 700,
    },
    servicesGrid: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: '2rem',
      marginTop: '3rem',
    },
    serviceCard: {
      background: 'white',
      padding: '2.5rem',
      borderRadius: '20px',
      textAlign: 'center' as const,
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
      transition: 'all 0.3s ease',
      border: '1px solid #e5e7eb',
      cursor: 'pointer',
      flex: '1 1 calc(25% - 1.5rem)',
      minWidth: '250px',
      maxWidth: '300px',
    },
    serviceIcon: {
      fontSize: '4rem',
      marginBottom: '1.5rem',
      display: 'block',
    },
    serviceTitle: {
      color: '#1e40af',
      fontSize: '1.5rem',
      marginBottom: '1.2rem',
      fontWeight: 600,
    },
    serviceDescription: {
      color: '#6b7280',
      lineHeight: 1.7,
      fontSize: '1.05rem',
    },
    about: {
      padding: '5rem 0',
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
    },
    aboutContent: {
      maxWidth: '900px',
      margin: '0 auto',
      textAlign: 'center' as const,
    },
    featuresList: {
      listStyle: 'none',
      padding: 0,
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '1.5rem',
      marginTop: '2rem',
    },
    featureItem: {
      padding: '1.5rem',
      background: 'white',
      borderRadius: '15px',
      fontSize: '1.1rem',
      color: '#374151',
      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.05)',
      fontWeight: 500,
    },
    contact: {
      background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
      color: 'white',
      padding: '5rem 0 3rem',
    },
    contactTitle: {
      textAlign: 'center' as const,
      fontSize: '2.8rem',
      color: 'white',
      marginBottom: '3rem',
      fontWeight: 700,
    },
    contactInfo: {
      display: 'flex',
      justifyContent: 'center',
      marginBottom: '3rem',
    },
    contactCard: {
      background: 'rgba(255, 255, 255, 0.15)',
      padding: '3rem',
      borderRadius: '20px',
      textAlign: 'center' as const,
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      maxWidth: '500px',
    },
    contactCardTitle: {
      fontSize: '1.8rem',
      marginBottom: '2rem',
      color: '#dbeafe',
      fontWeight: 600,
    },
    contactDetails: {
      fontSize: '1.2rem',
      lineHeight: 1.8,
    },
    contactPhone: {
      color: '#dbeafe',
      textDecoration: 'none',
      fontWeight: 700,
      fontSize: '1.4rem',
      transition: 'color 0.3s ease',
    },
    footerBottom: {
      textAlign: 'center' as const,
      paddingTop: '2rem',
      borderTop: '1px solid rgba(255, 255, 255, 0.2)',
      marginTop: '2rem',
      color: '#bfdbfe',
      fontSize: '1rem',
    }
  }

  const handleNavClick = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleCtaClick = () => {
    handleNavClick('contact')
  }

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <div style={styles.container}>
          <div style={styles.headerContent}>
            <h1 style={styles.logo}>JetMate Service</h1>
            <nav style={styles.nav}>
              <a 
                style={styles.navLink} 
                onClick={() => handleNavClick('services')}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent'
                }}
              >
                Services
              </a>
              <a 
                style={styles.navLink} 
                onClick={() => handleNavClick('qa')}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent'
                }}
              >
                Ask Questions
              </a>
              <a 
                style={styles.navLink} 
                onClick={() => handleNavClick('about')}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent'
                }}
              >
                About
              </a>
              <a 
                style={styles.navLink} 
                onClick={() => handleNavClick('contact')}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent'
                }}
              >
                Contact
              </a>
            </nav>
          </div>
        </div>
      </header>

      <main>
        <section style={styles.hero}>
          <div style={styles.container}>
            <h2 style={styles.heroTitle}>Professional Pressure Cleaning Services</h2>
            <p style={styles.heroSubtitle}>
              Transform your property with our expert pressure cleaning services. 
              We bring back the shine to your driveways, patios, roofs, and windows with modern equipment and eco-friendly solutions.
            </p>
            <button 
              style={styles.ctaButton}
              onClick={handleCtaClick}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)'
                e.currentTarget.style.boxShadow = '0 12px 35px rgba(37, 99, 235, 0.4)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(37, 99, 235, 0.3)'
              }}
            >
              Get Free Quote
            </button>
          </div>
        </section>

        <section id="services" style={styles.services}>
          <div style={styles.container}>
            <h3 style={styles.sectionTitle}>Our Services</h3>
            <div style={styles.servicesGrid}>
              {[
                {
                  icon: "🚗",
                  title: "Driveway Cleaning",
                  description: "Remove oil stains, dirt, and grime from your driveway to restore its original appearance and boost curb appeal."
                },
                {
                  icon: "🏡",
                  title: "Patio Cleaning",
                  description: "Deep clean your patio surfaces, removing algae, moss, and built-up dirt for a fresh, inviting outdoor space."
                },
                {
                  icon: "🏠",
                  title: "Roof Cleaning",
                  description: "Safe and effective roof cleaning to remove moss, lichen, and debris while protecting your tiles and extending roof life."
                },
                {
                  icon: "🪟",
                  title: "Window Cleaning",
                  description: "Crystal clear windows inside and out, enhancing your property's appearance and maximizing natural light."
                }
              ].map((service, index) => (
                <div 
                  key={index}
                  style={styles.serviceCard}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)'
                    e.currentTarget.style.boxShadow = '0 20px 40px rgba(59, 130, 246, 0.15)'
                    e.currentTarget.style.borderColor = '#3b82f6'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.08)'
                    e.currentTarget.style.borderColor = '#e5e7eb'
                  }}
                >
                  <span style={styles.serviceIcon}>{service.icon}</span>
                  <h4 style={styles.serviceTitle}>{service.title}</h4>
                  <p style={styles.serviceDescription}>{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <QASection id="qa" />

        <section id="about" style={styles.about}>
          <div style={styles.container}>
            <h3 style={styles.sectionTitle}>Why Choose JetMate Service?</h3>
            <div style={styles.aboutContent}>
              <ul style={styles.featuresList}>
                {[
                  "✓ Professional equipment and eco-friendly cleaning solutions",
                  "✓ Fully insured and experienced technicians",
                  "✓ Competitive pricing with no hidden fees",
                  "✓ 100% satisfaction guarantee",
                  "✓ Fast, reliable service across the area",
                  "✓ Free quotes and flexible scheduling"
                ].map((feature, index) => (
                  <li key={index} style={styles.featureItem}>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" style={styles.contact}>
        <div style={styles.container}>
          <h3 style={styles.contactTitle}>Contact Us</h3>
          <div style={styles.contactInfo}>
            <div style={styles.contactCard}>
              <h4 style={styles.contactCardTitle}>Get Your Free Quote Today!</h4>
              <div style={styles.contactDetails}>
                <p><strong>Owner:</strong> Igor Alexandre</p>
                <p>
                  <strong>Phone:</strong>{' '}
                  <a 
                    href="tel:0451718003" 
                    style={styles.contactPhone}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = 'white'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#dbeafe'
                    }}
                  >
                    0451 718 003
                  </a>
                </p>
                <p>
                  <strong>Email:</strong>{' '}
                  <a 
                    href="mailto:gabrielgsilv1995@gmail.com?subject=JetMate Service Inquiry&body=Hi Igor,%0D%0A%0D%0AI would like to request a quote for pressure cleaning services.%0D%0A%0D%0AService needed:%0D%0AProperty address:%0D%0APreferred date:%0D%0A%0D%0AThank you!" 
                    style={styles.contactPhone}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = 'white'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#dbeafe'
                    }}
                  >
                    gabrielgsilv1995@gmail.com
                  </a>
                </p>
                <p style={{ marginTop: '1.5rem', fontSize: '1.1rem' }}>
                  Call or email us for professional pressure cleaning services
                </p>
              </div>
            </div>
          </div>
          <div style={styles.footerBottom}>
            <p>&copy; 2024 JetMate Service. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App