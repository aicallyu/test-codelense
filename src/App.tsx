import { useState } from 'react'
import { Code2, Search, Zap, FileText, ArrowRight, CheckCircle, Play, ChevronRight } from 'lucide-react'

function App() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert(`Thanks! We'll notify ${email} when CodeLens Pro launches.`)
    setEmail('')
  }

  return (
    <div className="min-h-screen bg-void">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-subtle bg-void/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-violet rounded-xl flex items-center justify-center font-mono font-bold text-white text-sm">
              CL
            </div>
            <span className="font-display font-bold text-xl text-white">CodeLens</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-white/60 hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="text-white/60 hover:text-white transition-colors">How it works</a>
            <a href="#pricing" className="text-white/60 hover:text-white transition-colors">Pricing</a>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="text-white/60 hover:text-white transition-colors">Sign In</button>
            <button className="px-5 py-2.5 bg-gradient-to-r from-primary to-violet rounded-lg font-semibold text-white hover:opacity-90 transition-opacity">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-radial from-primary/20 via-violet/10 to-transparent blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-surface-1 border border-subtle rounded-full mb-8">
            <span className="w-2 h-2 bg-emerald rounded-full animate-pulse" />
            <span className="text-sm text-white/60">Now in Public Beta</span>
          </div>
          
          {/* Headline */}
          <h1 className="font-display font-bold text-5xl md:text-7xl text-white mb-6 leading-tight">
            Understand any codebase.<br />
            <span className="text-gradient">Ship faster.</span>
          </h1>
          
          {/* Subheadline */}
          <p className="text-xl text-white/40 max-w-2xl mx-auto mb-10 leading-relaxed">
            Deep code intelligence for developers who inherit complexity. 
            Not just another AI tool — a battle-tested analysis engine.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button className="group px-8 py-4 bg-gradient-to-r from-primary to-violet rounded-xl font-semibold text-white glow-sm hover:scale-105 transition-transform flex items-center gap-2">
              Start Free Trial
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-surface-2 border border-subtle rounded-xl font-semibold text-white hover:bg-surface-3 transition-colors flex items-center gap-2">
              <Play className="w-5 h-5" />
              Watch Demo
            </button>
          </div>
          
          {/* Social Proof */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-white/40 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald" />
              <span>2M+ lines analyzed</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald" />
              <span>12k+ developers</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald" />
              <span>98% time saved</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 bg-surface-0">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl text-white mb-4">
              Everything you need to master any codebase
            </h2>
            <p className="text-white/40 text-lg max-w-2xl mx-auto">
              From understanding legacy systems to generating documentation, CodeLens has you covered.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature Cards */}
            {[
              {
                icon: Search,
                title: 'Deep Code Understanding',
                description: 'Navigate millions of lines in minutes. Our AI maps dependencies, identifies patterns, and explains complex logic.',
                color: 'from-primary to-violet'
              },
              {
                icon: Zap,
                title: 'Instant API Testing',
                description: 'Auto-discover endpoints, generate test suites, and validate APIs without writing a single line of code.',
                color: 'from-violet to-pink-500'
              },
              {
                icon: FileText,
                title: 'Auto Documentation',
                description: 'Generate OpenAPI specs, Markdown docs, and HTML pages that stay in sync with your actual code.',
                color: 'from-cyan to-emerald'
              },
              {
                icon: Code2,
                title: 'Architecture Mapping',
                description: 'Visualize your entire system architecture. See how services connect and where the complexity lives.',
                color: 'from-emerald to-cyan'
              },
              {
                icon: CheckCircle,
                title: 'Quality Analysis',
                description: 'Find code smells, security issues, and performance bottlenecks before they become problems.',
                color: 'from-orange-500 to-red-500'
              },
              {
                icon: Play,
                title: 'n8n Integration',
                description: 'Connect to your automation workflows. Trigger analysis on push, generate reports on schedule.',
                color: 'from-primary to-cyan'
              }
            ].map((feature, index) => (
              <div 
                key={index}
                className="group p-6 bg-surface-1 border border-subtle rounded-2xl hover:border-subtle-light transition-all hover:-translate-y-1"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-lg text-white mb-2">{feature.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl text-white mb-4">
              Up and running in minutes
            </h2>
            <p className="text-white/40 text-lg max-w-2xl mx-auto">
              No complex setup. No steep learning curve. Just results.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Connect your repo',
                description: 'Link your GitHub, GitLab, or Bitbucket repository. We support private repos with enterprise-grade security.'
              },
              {
                step: '02',
                title: 'AI analyzes everything',
                description: 'Our engine scans your codebase, maps architecture, discovers APIs, and builds a knowledge graph.'
              },
              {
                step: '03',
                title: 'Start shipping',
                description: 'Ask questions, test endpoints, generate docs. Onboard new devs 10x faster.'
              }
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="text-6xl font-display font-bold text-surface-2 mb-4">{item.step}</div>
                <h3 className="font-semibold text-xl text-white mb-2">{item.title}</h3>
                <p className="text-white/40 leading-relaxed">{item.description}</p>
                {index < 2 && (
                  <ChevronRight className="hidden md:block absolute top-8 -right-4 w-8 h-8 text-surface-3" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-surface-0">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display font-bold text-4xl text-white mb-4">
            Ready to understand your codebase?
          </h2>
          <p className="text-white/40 text-lg mb-8">
            Join 12,000+ developers who ship faster with CodeLens.
          </p>
          
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-5 py-4 bg-surface-1 border border-subtle rounded-xl text-white placeholder:text-white/20 focus:outline-none focus:border-primary transition-colors"
            />
            <button 
              type="submit"
              className="px-8 py-4 bg-gradient-to-r from-primary to-violet rounded-xl font-semibold text-white hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              Get Early Access
            </button>
          </form>
          
          <p className="text-white/20 text-sm mt-4">
            Free during beta. No credit card required.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-subtle">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-violet rounded-lg flex items-center justify-center font-mono font-bold text-white text-xs">
              CL
            </div>
            <span className="font-display font-bold text-white">CodeLens Pro</span>
          </div>
          
          <div className="flex items-center gap-8 text-sm text-white/40">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          
          <p className="text-sm text-white/20">
            © 2026 CodeLens Pro. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
