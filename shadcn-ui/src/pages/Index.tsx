import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Smartphone, 
  Zap, 
  Search, 
  Palette, 
  Shield, 
  MessageSquare,
  ArrowRight,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

export default function HomePage() {
  const features = [
    {
      icon: Smartphone,
      title: 'Mobile-Friendly',
      description: 'Perfect on all devices, from phones to desktops.',
    },
    {
      icon: Zap,
      title: 'Fast Loading',
      description: 'Optimized performance keeps visitors engaged.',
    },
    {
      icon: Search,
      title: 'SEO-Ready',
      description: 'Built to help you rank higher on search engines.',
    },
    {
      icon: Palette,
      title: 'Modern Design',
      description: 'Beautiful, intuitive designs that users love.',
    },
    {
      icon: Shield,
      title: 'Secure',
      description: 'Enterprise-grade security and reliability.',
    },
    {
      icon: MessageSquare,
      title: '24/7 Support',
      description: 'Always here to help when you need us.',
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Tell us your vision',
      description: 'Share your goals and requirements.',
    },
    {
      number: '02',
      title: 'We build your site',
      description: 'Expert design and development.',
    },
    {
      number: '03',
      title: 'Launch & grow',
      description: 'Go live and watch your business thrive.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section - Compact & Modern */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden pt-16">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-slate-950 to-slate-950">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-600/10 via-transparent to-transparent"></div>
        </div>
        
        {/* Floating elements */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl animate-pulse delay-1000"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-blue-300 font-medium">Professional Web Design Agency</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-5 leading-tight">
            Build Your Dream Website
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent">
              Fast & Modern
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            High-performance, mobile-friendly websites that help businesses grow and stand out online.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/contact">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-6 h-auto shadow-lg shadow-blue-500/30 transition-all duration-300 hover:scale-105">
                Get Started
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/portfolio">
              <Button size="lg" variant="outline" className="border-2 border-slate-700 bg-slate-900/50 backdrop-blur-sm text-white hover:bg-slate-800 hover:border-blue-500 px-8 py-6 h-auto transition-all duration-300 hover:scale-105">
                View Portfolio
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section - Compact */}
      <section className="py-16 md:py-20 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate-800/50 [mask-image:linear-gradient(0deg,transparent,black)]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <div className="inline-block px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full mb-3">
              <span className="text-sm text-blue-400 font-semibold">WHY CHOOSE US</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Features That Matter
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Everything you need for a successful online presence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700 hover:border-blue-500 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 group"
              >
                <CardContent className="p-5">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-400">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section - Compact */}
      <section className="py-16 md:py-20 bg-slate-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full mb-3">
              <span className="text-sm text-blue-400 font-semibold">OUR PROCESS</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Simple & Effective
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Getting your professional website is easy and stress-free.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connection lines for desktop */}
            <div className="hidden md:block absolute top-10 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-blue-500 via-blue-400 to-blue-500"></div>
            
            {steps.map((step, index) => (
              <div key={index} className="relative text-center">
                <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white text-2xl font-bold mb-4 shadow-lg shadow-blue-500/50">
                  <span className="relative z-10">{step.number}</span>
                  <div className="absolute inset-0 rounded-full bg-blue-400 animate-ping opacity-20"></div>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-slate-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Benefits checklist */}
          <div className="mt-12 max-w-3xl mx-auto">
            <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-white mb-4 text-center">What You Get</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    'Custom Design',
                    'Mobile Responsive',
                    'SEO Optimized',
                    'Fast Loading',
                    'Secure Hosting',
                    'Free Support',
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                      <span className="text-slate-300">{benefit}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA Section - Compact */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-blue-900/20 via-slate-900 to-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate-800/30 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-block px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full mb-4">
            <span className="text-sm text-blue-400 font-semibold">GET STARTED TODAY</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg text-slate-300 mb-8">
            Let's build a website that helps your business grow and stand out.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/contact">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-10 py-6 h-auto shadow-lg shadow-blue-500/30 transition-all duration-300 hover:scale-105">
                Get Your Website
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/portfolio">
              <Button size="lg" variant="outline" className="border-2 border-slate-700 bg-slate-900/50 backdrop-blur-sm text-white hover:bg-slate-800 hover:border-blue-500 px-10 py-6 h-auto transition-all duration-300 hover:scale-105">
                View Portfolio
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
