'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  ExternalLink, 
  Download, 
  Calendar,
  User,
  Code,
  Briefcase,
  Send,
  Menu,
  X
} from 'lucide-react'

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  // Skills data with progress
  const skills = [
    { name: 'HTML/CSS', level: 85, color: 'bg-orange-500' },
    { name: 'Bootstrap', level: 80, color: 'bg-purple-500' },
    { name: 'JavaScript', level: 65, color: 'bg-yellow-500' },
    { name: 'React JS', level: 70, color: 'bg-blue-500' },
    { name: 'Laravel', level: 60, color: 'bg-red-500' },
  ]

  // Experience data
  const experience = [
    {
      title: 'Jr. Frontend Developer',
      company: 'Webspires Pvt Ltd',
      duration: 'May 2024 - Oct 2024',
      description: 'Junior Frontend Developer at Webspires, creating responsive web interfaces with HTML, CSS, Bootstrap, and JavaScript, and collaborating with teams to enhance user experience.'
    },
    {
      title: 'Frontend Developer Intern',
      company: 'Eziline Software House Pvt Ltd', 
      duration: 'Aug 2023 - Oct 2023',
      description: 'Frontend Developer Intern at Ezeline, focused on building and styling responsive user interfaces with HTML, CSS, Bootstrap, JavaScript & React JS. Collaborated with the development team to enhance functionality and user engagement.'
    }
  ]

  // Projects data
  const projects = [
    {
      title: 'Unifinity',
      description: 'Modern business website built with HTML, CSS, Bootstrap & JavaScript',
      tech: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
      github: 'https://github.com/akifullah/unifinity.github.io.git',
      live: 'https://akifullah.github.io/unifinity.github.io/',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop'
    },
    {
      title: 'Hostudent',
      description: 'Pixel-perfect conversion from Figma to HTML',
      tech: ['Figma', 'HTML', 'CSS'],
      github: 'https://github.com/akifullah/hostudent.githube.io.git',
      live: 'https://akifullah.github.io/hostudent.githube.io/',
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=500&h=300&fit=crop'
    },
    {
      title: 'Definance',
      description: 'Financial services website with modern design',
      tech: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
      github: 'https://github.com/akifullah/Definance.github.io.git',
      live: 'https://akifullah.github.io/Definance.github.io/',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=500&h=300&fit=crop'
    },
    {
      title: 'Prolifics',
      description: 'Corporate business solution website',
      tech: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
      github: 'https://github.com/akifullah/prolifics.github.io',
      live: 'https://prolifics.netlify.app/',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&h=300&fit=crop'
    },
    {
      title: 'Shathee',
      description: 'Multi-page business website from Figma design',
      tech: ['Figma', 'HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/akifullah/shathee.github.io',
      live: 'https://shathee.netlify.app/',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=300&fit=crop'
    },
    {
      title: 'Fleamint NFT',
      description: 'NFT marketplace interface with modern design',
      tech: ['Figma', 'HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/akifullah/Fleamint.github.io.git',
      live: 'https://akifullah.github.io/Fleamint.github.io/',
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=500&h=300&fit=crop'
    },
    {
      title: 'Crypto Currency',
      description: 'Cryptocurrency tracking and information platform',
      tech: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
      github: 'https://github.com/akifullah/crypto-curency.github.io.git',
      live: 'https://akifullah.github.io/crypto-curency.github.io/',
      image: 'https://images.unsplash.com/photo-1605792657660-596af9009e82?w=500&h=300&fit=crop'
    },
    {
      title: 'English Dictionary',
      description: 'Interactive dictionary application with API integration',
      tech: ['HTML', 'CSS', 'JavaScript', 'API'],
      github: 'https://github.com/akifullah/EnglishDistionary.github.io',
      live: 'https://akifullah.github.io/EnglishDistionary.github.io/',
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500&h=300&fit=crop'
    }
  ]

  const handleFormSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (response.ok) {
        alert('Message sent successfully!')
        setFormData({ name: '', email: '', message: '' })
      } else {
        alert('Failed to send message. Please try again.')
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Failed to send message. Please try again.')
    }
  }

  const handleDownloadCV = () => {
    const link = document.createElement('a')
    link.href = 'https://akif-server.vercel.app/Akif%20Ullah%20-%20Resume.pdf'
    link.download = 'Akif_Ullah_Resume.pdf'
    link.target = '_blank'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  // Scroll spy effect
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'contact']
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element && scrollPosition >= element.offsetTop && scrollPosition < element.offsetTop + element.offsetHeight) {
          setActiveSection(section)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-primary">Akif Ullah</h1>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-6">
              {['Home', 'About', 'Skills', 'Experience', 'Projects', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    activeSection === item.toLowerCase() ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 py-4 border-t border-border">
              {['Home', 'About', 'Skills', 'Experience', 'Projects', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`block w-full text-left py-2 text-sm font-medium transition-colors hover:text-primary ${
                    activeSection === item.toLowerCase() ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-20 pb-16 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-block mb-4 px-4 py-2 bg-primary/10 rounded-full">
                <span className="text-sm font-medium text-primary">👋 Hello, I'm</span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Akif Ullah
              </h1>
              <h2 className="text-xl lg:text-2xl text-muted-foreground mb-6">
                Junior Full-Stack Developer
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Motivated and skilled Junior Full-Stack Developer eager to contribute to innovative web development projects, 
                leveraging my knowledge of front-end and back-end technologies to create user-friendly applications and management systems.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button onClick={() => scrollToSection('contact')} size="lg" className="gap-2">
                  <Mail className="h-4 w-4" />
                  Get In Touch
                </Button>
                <Button onClick={handleDownloadCV} variant="outline" size="lg" className="gap-2">
                  <Download className="h-4 w-4" />
                  Download CV
                </Button>
              </div>
            </div>
            <div className="order-1 lg:order-2 flex justify-center">
              <div className="relative">
                <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1576272531110-2a342fe22342?w=400&h=400&fit=crop&crop=center" 
                    alt="Professional workspace"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary rounded-full flex items-center justify-center shadow-lg">
                  <Code className="h-12 w-12 text-primary-foreground" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">About Me</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Let me introduce myself</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Passionate about creating digital solutions that make a difference
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-muted-foreground">
                I am a motivated and skilled Junior Full-Stack Developer with a passion for creating innovative web applications. 
                My journey in web development started with a curiosity about how websites work, and it has evolved into a 
                comprehensive skill set spanning both front-end and back-end technologies.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <User className="h-4 w-4 text-primary" />
                    Personal Details
                  </h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p><span className="font-medium">Birth Date:</span> September 01, 2002</p>
                    <p><span className="font-medium">Location:</span> Charsadda, KP, Pakistan</p>
                    <p><span className="font-medium">Email:</span> Akifullah0317@gmail.com</p>
                    <p><span className="font-medium">Phone:</span> +923176186273</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-primary" />
                    Current Focus
                  </h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>Frontend Development with React</p>
                    <p>Backend Development with Laravel</p>
                    <p>Responsive Web Design</p>
                    <p>User Experience Optimization</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=500&h=400&fit=crop" 
                  alt="Coding workspace"
                  className="rounded-lg shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Skills</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">My Technical Skills</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Here are the technologies and tools I work with to bring ideas to life
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="grid gap-6">
              {skills.map((skill, index) => (
                <Card key={index} className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold">{skill.name}</h4>
                    <span className="text-sm text-muted-foreground">{skill.level}%</span>
                  </div>
                  <Progress value={skill.level} className="h-2" />
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Experience</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Professional Journey</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              My career progression and key achievements in web development
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {experience.map((exp, index) => (
                <Card key={index} className="p-8">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold mb-1">{exp.title}</h3>
                      <p className="text-lg text-primary font-semibold">{exp.company}</p>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground mt-2 md:mt-0">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm">{exp.duration}</span>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Portfolio</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Featured Projects</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A showcase of my recent web development projects and applications
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="group overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <Button size="sm" variant="secondary" asChild>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4 mr-2" />
                        Code
                      </a>
                    </Button>
                    <Button size="sm" asChild>
                      <a href={project.live} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Live
                      </a>
                    </Button>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Contact</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Let's Work Together</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              I'd love to hear about your project. Send me a message and let's discuss how we can bring your ideas to life.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>
                <p className="text-muted-foreground mb-8">
                  Feel free to reach out for collaborations, opportunities, or just to say hello!
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Location</h4>
                    <p className="text-muted-foreground">Charsadda 24420, KP, Pakistan</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Email</h4>
                    <p className="text-muted-foreground">Akifullah0317@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Phone</h4>
                    <p className="text-muted-foreground">+923176186273</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <Card className="p-6">
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                  <Textarea
                    id="message"
                    placeholder="Tell me about your project..."
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                  />
                </div>

                <Button type="submit" className="w-full gap-2">
                  <Send className="h-4 w-4" />
                  Send Message
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center text-muted-foreground">
            <p>&copy; 2024 Akif Ullah. All rights reserved.</p>
            <p className="mt-2">Built with Next.js, Tailwind CSS, and ❤️</p>
          </div>
        </div>
      </footer>
    </div>
  )
}