import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Award, Zap, TrendingUp, Star, FileText } from 'lucide-react';

export default function EnhancedPortfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = (scrollTop / docHeight) * 100;
      setScrollProgress(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <div className="bg-black text-white min-h-screen overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-black"></div>
        <div className="absolute top-0 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute -bottom-40 left-1/2 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Scroll progress bar */}
      <div className="fixed top-0 left-0 h-1 bg-gradient-to-r from-purple-500 via-cyan-500 to-purple-500 z-50" style={{ width: `${scrollProgress}%` }}></div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full backdrop-blur-md bg-black/30 z-40 border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-black bg-gradient-to-r from-purple-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
              AJITHKUMAR
            </div>
            
            <div className="hidden md:flex gap-8">
              {['Home', 'About', 'Experience', 'Skills', 'Projects', 'Blog', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-sm font-semibold text-gray-300 hover:text-cyan-400 transition-all duration-300"
                >
                  {item}
                </button>
              ))}
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-cyan-400"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              {['Home', 'About', 'Experience', 'Skills', 'Projects', 'Blog', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-4 py-2 text-gray-300 hover:text-cyan-400 hover:bg-purple-500/10 rounded transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-4 relative">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="mb-8 inline-block px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/50">
            <span className="text-sm font-semibold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Welcome to My Digital Space</span>
          </div>
          
          <h1 className="text-7xl md:text-8xl font-black mb-6 bg-gradient-to-r from-purple-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent leading-tight">
            AJITHKUMAR
          </h1>
          
          <h2 className="text-4xl md:text-5xl font-bold text-cyan-300 mb-6">
            Senior Data Engineer
          </h2>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Building enterprise-scale data platforms with Snowflake | Snowflake Developer | Snowflake Data Engineer | AI Enthusiast
          </p>

          <div className="flex gap-4 justify-center flex-wrap mb-12">
            <button
              onClick={() => scrollToSection('about')}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 rounded-lg font-bold text-lg transition-all transform hover:scale-110"
            >
              Explore Work
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 border-2 border-cyan-400 hover:bg-cyan-400/20 rounded-lg font-bold text-lg transition-all transform hover:scale-110"
            >
              Get In Touch
            </button>
          </div>

          <div className="flex gap-8 justify-center text-gray-400 mb-12">
            <a href="mailto:ajithkumar.ankam25@gmail.com" className="hover:text-cyan-400 transition-all transform hover:scale-125">
              <Mail size={32} />
            </a>
            <a href="tel:+918074759834" className="hover:text-cyan-400 transition-all transform hover:scale-125">
              <Phone size={32} />
            </a>
            <a href="https://linkedin.com/in/ajithkumar-ankam" className="hover:text-cyan-400 transition-all transform hover:scale-125">
              <Linkedin size={32} />
            </a>
            <a href="https://github.com" className="hover:text-cyan-400 transition-all transform hover:scale-125">
              <Github size={32} />
            </a>
          </div>

          <div className="grid grid-cols-3 gap-4 max-w-xl mx-auto">
            <div className="bg-gradient-to-br from-purple-500/20 to-cyan-500/20 p-4 rounded-lg border border-purple-500/50">
              <p className="text-3xl font-bold text-cyan-400">300+</p>
              <p className="text-sm text-gray-400">Pipelines</p>
            </div>
            <div className="bg-gradient-to-br from-purple-500/20 to-cyan-500/20 p-4 rounded-lg border border-purple-500/50">
              <p className="text-3xl font-bold text-cyan-400">99.9%</p>
              <p className="text-sm text-gray-400">Uptime</p>
            </div>
            <div className="bg-gradient-to-br from-purple-500/20 to-cyan-500/20 p-4 rounded-lg border border-purple-500/50">
              <p className="text-3xl font-bold text-cyan-400">2TB+</p>
              <p className="text-sm text-gray-400">Migrated</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black mb-16 text-center bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">About Me</h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                Data Engineer with 3.9 years of experience specializing in Snowflake-based data platforms, ETL pipeline development, and database optimization. Skilled in migrating, designing, and maintaining large-scale data warehouses with focus on performance and automation.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Passionate about delivering end-to-end data solutions that ensure scalability, cost-efficiency, and high availability. AI Enthusiast exploring machine learning applications in data engineering.
              </p>
              <div className="space-y-4 pt-6">
                <div className="flex items-center gap-4 p-4 rounded-lg bg-purple-500/10 border border-purple-500/30">
                  <MapPin className="text-cyan-400" size={24} />
                  <span className="text-gray-300 font-semibold">Hyderabad, Telangana, India</span>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg bg-purple-500/10 border border-purple-500/30">
                  <Mail className="text-cyan-400" size={24} />
                  <span className="text-gray-300 font-semibold">ajithkumar.ankam25@gmail.com</span>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg bg-purple-500/10 border border-purple-500/30">
                  <Phone className="text-cyan-400" size={24} />
                  <span className="text-gray-300 font-semibold">+91 80747 59834</span>
                </div>
              </div>

              <div className="pt-6">
                <h4 className="text-lg font-bold text-cyan-400 mb-3">Interests</h4>
                <div className="flex flex-wrap gap-2">
                  {['AI Enthusiast', 'Machine Learning', 'Data Science', 'Cloud Computing', 'Tech Blogging', 'Problem Solving'].map((hobby) => (
                    <span key={hobby} className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/30 to-cyan-500/30 text-purple-300 text-sm font-semibold border border-purple-500/50">
                      {hobby}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-500/30 to-cyan-500/20 p-8 rounded-2xl border border-purple-500/50">
              <h3 className="text-3xl font-bold text-cyan-400 mb-8">Key Achievements</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <Star className="text-purple-400 flex-shrink-0" size={28} />
                  <div>
                    <p className="text-2xl font-bold text-cyan-300">300+</p>
                    <p className="text-gray-400">Data Ingestion Pipelines</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <TrendingUp className="text-purple-400 flex-shrink-0" size={28} />
                  <div>
                    <p className="text-2xl font-bold text-cyan-300">30%</p>
                    <p className="text-gray-400">Query Performance Gain</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Zap className="text-purple-400 flex-shrink-0" size={28} />
                  <div>
                    <p className="text-2xl font-bold text-cyan-300">60%</p>
                    <p className="text-gray-400">Issue Resolution Faster</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Award className="text-purple-400 flex-shrink-0" size={28} />
                  <div>
                    <p className="text-2xl font-bold text-cyan-300">99.9%</p>
                    <p className="text-gray-400">SLA Compliance</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-32 px-4 bg-gradient-to-b from-purple-900/20 to-transparent">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black mb-16 text-center bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Professional Journey</h2>
          
          <div className="bg-black p-8 rounded-xl border border-purple-500/50">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
              <div>
                <h3 className="text-3xl font-bold text-cyan-400 mb-2">Senior Data Engineer</h3>
                <p className="text-lg text-purple-300 font-semibold">LTIMindtree | Cisco Systems Inc.</p>
              </div>
              <span className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/50 to-cyan-500/50 text-cyan-300 font-bold">Dec 2021 - Present</span>
            </div>
            
            <ul className="space-y-3 text-gray-300 mb-6">
              <li className="flex gap-3"><span className="text-cyan-400 font-bold">•</span><span>Designed and implemented 300+ data ingestion pipelines from diverse sources including Teradata, Oracle, HANA, MongoDB, MySQL into Snowflake</span></li>
              <li className="flex gap-3"><span className="text-cyan-400 font-bold">•</span><span>Built full and incremental load ETL pipelines with optimized SQL queries improving performance by 30%</span></li>
              <li className="flex gap-3"><span className="text-cyan-400 font-bold">•</span><span>Developed Python scripts for schema validation and automated structure comparison reducing issue resolution by 60%</span></li>
              <li className="flex gap-3"><span className="text-cyan-400 font-bold">•</span><span>Implemented Zero-Copy Clone, Time Travel, and Data Sharing in Snowflake for improved accessibility</span></li>
              <li className="flex gap-3"><span className="text-cyan-400 font-bold">•</span><span>Managed 100+ users with RBAC policies ensuring data security and compliance</span></li>
              <li className="flex gap-3"><span className="text-cyan-400 font-bold">•</span><span>Scheduled data pipelines using Control-M with full and incremental load strategies</span></li>
              <li className="flex gap-3"><span className="text-cyan-400 font-bold">•</span><span>Achieved 99.9% uptime with zero critical outages and consistent SLA compliance</span></li>
              <li className="flex gap-3"><span className="text-cyan-400 font-bold">•</span><span>Migrated 2TB Teradata data warehouse to Snowflake reducing infrastructure costs by 30%</span></li>
            </ul>
            
            <div className="flex flex-wrap gap-2">
              {['Snowflake', 'Teradata', 'Python', 'SQL', 'AWS', 'Control-M', 'Spark', 'Tableau', 'ThoughtSpot'].map((tech) => (
                <span key={tech} className="px-3 py-1 rounded-full bg-purple-500/30 text-purple-300 text-sm font-semibold border border-purple-500/50">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black mb-16 text-center bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Technical Expertise</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '☁️', category: 'Data Platforms', skills: ['Snowflake', 'Teradata', 'AWS S3', 'Azure'] },
              { icon: '💻', category: 'Languages', skills: ['Python', 'SQL', 'Shell', 'PL/SQL', 'MySQL'] },
              { icon: '⚙️', category: 'ETL Tools', skills: ['Control-M', 'Databricks', 'BMC Control-M'] },
              { icon: '🛠️', category: 'Tools', skills: ['Git', 'JIRA', 'ServiceNow', 'CI/CD'] },
              { icon: '📊', category: 'BI & Analytics', skills: ['Tableau', 'ThoughtSpot'] },
              { icon: '📈', category: 'Database Admin', skills: ['TOAD', 'Teradata SQL', 'Data Quality', 'Performance Tuning'] },
            ].map((skillGroup) => (
              <div key={skillGroup.category} className="bg-black p-6 rounded-xl border border-purple-500/50 hover:border-cyan-500/50 transition-all">
                <p className="text-3xl mb-3">{skillGroup.icon}</p>
                <h3 className="text-xl font-bold text-cyan-400 mb-4">{skillGroup.category}</h3>
                <div className="space-y-2">
                  {skillGroup.skills.map((skill) => (
                    <div key={skill} className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-purple-400"></span>
                      <span className="text-gray-300">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-4 bg-gradient-to-b from-purple-900/20 to-transparent">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black mb-16 text-center bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Featured Projects</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'Teradata to Snowflake Migration',
                description: 'Migrated 2TB+ enterprise data warehouse with zero downtime and complete data integrity',
                impact: '30% cost reduction | Zero downtime',
                icon: '📦'
              },
              {
                title: '300+ Data Ingestion Pipelines',
                description: 'Engineered production-grade pipelines from 7+ diverse sources (Teradata, Oracle, HANA, MongoDB, MySQL)',
                impact: '50% manual effort reduction',
                icon: '🔄'
              },
              {
                title: 'Enterprise Governance System',
                description: 'Implemented RBAC policies and data governance across 100+ concurrent users with full compliance',
                impact: 'Zero security incidents',
                icon: '🔐'
              },
            ].map((project) => (
              <div key={project.title} className="bg-gradient-to-br from-purple-500/20 to-cyan-500/20 p-8 rounded-xl border border-purple-500/50 hover:border-cyan-500/50 transition-all transform hover:scale-105">
                <p className="text-5xl mb-4">{project.icon}</p>
                <h3 className="text-2xl font-bold text-cyan-400 mb-3">{project.title}</h3>
                <p className="text-gray-300 mb-4">{project.description}</p>
                <div className="pt-4 border-t border-purple-500/30">
                  <p className="text-sm font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">{project.impact}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-32 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black mb-16 text-center bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Latest Articles</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Optimizing Snowflake Query Performance', date: 'March 2025', readTime: '8 min', excerpt: 'Advanced techniques for reducing query execution time and improving ETL efficiency' },
              { title: 'Teradata to Snowflake Migration Guide', date: 'February 2025', readTime: '12 min', excerpt: 'Complete step-by-step approach to seamless data warehouse migration with zero downtime' },
              { title: 'Building Scalable ETL Pipelines', date: 'January 2025', readTime: '10 min', excerpt: 'Design patterns for enterprise-grade automation and data integration frameworks' },
            ].map((post) => (
              <div key={post.title} className="bg-black p-6 rounded-xl border border-purple-500/50 hover:border-cyan-500/50 transition-all">
                <div className="flex items-center gap-2 mb-4">
                  <FileText className="text-purple-400" size={20} />
                  <span className="text-sm text-gray-400">{post.readTime} read</span>
                </div>
                <h3 className="text-xl font-bold text-cyan-400 mb-3">{post.title}</h3>
                <p className="text-gray-300 mb-4">{post.excerpt}</p>
                <div className="flex justify-between items-center pt-4 border-t border-purple-500/30">
                  <span className="text-sm text-gray-500">{post.date}</span>
                  <ExternalLink className="text-cyan-400" size={20} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-4 bg-gradient-to-b from-purple-900/20 to-transparent">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-black mb-8 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Let's Collaborate</h2>
          <p className="text-xl text-gray-300 mb-4 leading-relaxed">
            Actively seeking opportunities in data engineering, cloud platforms, and enterprise analytics.
          </p>
          <p className="text-lg text-purple-400 mb-12">Open to full-time roles, consulting projects, and strategic partnerships</p>
          
          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href="mailto:ajithkumar.ankam25@gmail.com"
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 rounded-lg font-bold text-lg transition-all transform hover:scale-110 flex items-center gap-2"
            >
              <Mail size={24} /> Email Me
            </a>
            <a
              href="https://linkedin.com/in/ajithkumar-ankam"
              className="px-8 py-4 border-2 border-cyan-400 hover:bg-cyan-400/20 rounded-lg font-bold text-lg transition-all transform hover:scale-110 flex items-center gap-2"
            >
              <Linkedin size={24} /> LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-purple-500/20">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p className="font-semibold text-lg">© 2025 Ajithkumar Ankam. All rights reserved.</p>
          <p className="mt-2">Senior Data Engineer | Snowflake Specialist | Cloud Data Architect | AI Enthusiast</p>
        </div>
      </footer>
    </div>
  );
}