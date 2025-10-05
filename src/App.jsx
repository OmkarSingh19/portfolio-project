import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ServicesSection from './components/ServicesSection'
import ProcessSection from './components/ProcessSection'
import TestimonialsSection from './components/TestimonialsSection'
import AboutSection from './components/AboutSection'
import ProjectsSection from './components/ProjectsSection'
import FAQSection from './components/FAQSection'
import Footer from './components/Footer'

const links = [
  {
    label: 'Email',
    href: 'mailto:omkab4716@gmail.com',
    display: 'omkab4716@gmail.com',
  },
  {
    label: 'Phone',
    href: 'tel:+918850003752',
    display: '+91 88500 03752',
  },
  { label: 'GitHub', href: 'https://github.com/your-username' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-username' },
]

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

const testimonials = [
  {
    quote:
      'Omkar delivers reliable features at pace. He understands product goals quickly and communicates clearly, which keeps projects moving smoothly.',
    name: 'Priya Desai',
    role: 'Product Manager, Nimbus Labs',
  },
  {
    quote:
      'From architecture to polish, he owns the full stack. The dashboards Omkar built for us improved customer onboarding and reduced support tickets by half.',
    name: 'Rahul Verma',
    role: 'Founder, ScaleOps',
  },
]

const projects = [
  {
    title: 'Nimbus Analytics Dashboard',
    description: 'Real-time metrics for SaaS teams with role-based access and custom reporting.',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=880&q=80',
  },
  {
    title: 'ScaleOps Starter Portal',
    description: 'Self-serve onboarding that automates provisioning and guides enterprise customers.',
    image:
      'https://images.unsplash.com/photo-1529101091764-c3526daf38fe?auto=format&fit=crop&w=880&q=80',
  },
  {
    title: 'Loopline Design System',
    description: 'Reusable component library powering marketing pages and internal tools.',
    image:
      'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=880&q=80',
  },
]

function App() {
  return (
    <div className="min-h-screen text-slate-100">
      <div className="relative mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <div className="pointer-events-none absolute left-1/2 top-[-160px] h-[360px] w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/30 via-purple-500/25 to-sky-500/30 blur-3xl opacity-80 -z-10" />
        <div className="pointer-events-none absolute right-[-160px] top-1/3 hidden h-72 w-72 rounded-full bg-gradient-to-br from-fuchsia-500/20 via-indigo-500/10 to-transparent blur-3xl opacity-70 -z-10 sm:block" />
        <Navbar navLinks={navLinks} />

        <main className="space-y-12 py-12 sm:space-y-16 sm:py-16">
          <HeroSection />
          <ServicesSection />
          <ProcessSection />
          <TestimonialsSection testimonials={testimonials} />
          <AboutSection />
          <ProjectsSection projects={projects} />
          <FAQSection />
          <Footer links={links} />
        </main>
      </div>
    </div>
  )
}

export default App
