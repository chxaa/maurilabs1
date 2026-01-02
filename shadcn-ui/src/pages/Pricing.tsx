import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const Pricing = () => {
  const plans = [
    {
      name: 'Startup & Basic Website',
      price: 'Starting from Rs 5,000',
      icon: '🌱',
      description: 'Designed for startups and individuals who need a clean, professional online presence without spending too much.',
      features: [
        'Custom website design (not templates)',
        'Multiple pages based on your needs',
        'Mobile-first & fully responsive design',
        'Fast loading speed & optimized performance',
        'Contact form with direct email delivery',
        'WhatsApp direct contact integration',
        'SEO-friendly structure (Google-ready)',
        'Secure & reliable setup',
        'Clean UI/UX for better conversions',
        'Quick turnaround time'
      ],
      idealFor: [
        'Startups',
        'Small & local businesses',
        'Personal brands',
        'Freelancers',
        'New online projects'
      ],
      cta: 'Get Started Today',
      ctaLink: '/contact'
    },
    {
      name: 'Business & Growth Website',
      price: 'Custom Pricing',
      icon: '🚀',
      description: 'Built for businesses that want more features, flexibility, and room to grow.',
      features: [
        'Fully custom website layout',
        '5+ pages (Home, Services, About, Contact, etc.)',
        'Advanced responsive design (mobile, tablet, desktop)',
        'Performance & speed optimization',
        'Structured SEO setup',
        'Portfolio or services showcase',
        'Admin-managed content sections',
        'WhatsApp & contact form integration',
        'Free revisions included',
        'Scalable structure for future upgrades'
      ],
      idealFor: [
        'Growing businesses',
        'Service companies',
        'Online brands',
        'Startups ready to scale'
      ],
      cta: 'Request a Quote',
      ctaLink: '/contact',
      featured: true
    },
    {
      name: 'Advanced & Custom Projects',
      price: 'Price Based on Requirements',
      icon: '⚙️',
      description: 'For projects that need advanced functionality and custom systems.',
      features: [
        'E-commerce websites',
        'Online booking systems',
        'Admin panel (manage content, portfolio, blog)',
        'Portfolio showcase system',
        'Blog system',
        'Secure login & authentication',
        'Real-time data saving & updates',
        'Custom integrations',
        'Priority delivery',
        'Ongoing support options'
      ],
      idealFor: [
        'Online stores',
        'Agencies',
        'Creators & platforms',
        'Custom business solutions'
      ],
      cta: 'Discuss Your Project',
      ctaLink: '/contact'
    }
  ];

  const benefits = [
    'Startup-friendly pricing',
    'Modern & professional design',
    'Fast delivery',
    'Clean, scalable structure',
    'Mobile-first approach',
    'Secure & reliable setup',
    'Long-term support available',
    'No hidden fees'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Plans & Pricing
          </h1>
          <p className="text-xl md:text-2xl font-semibold text-white mb-4">
            Transparent, Startup-Friendly & Flexible Pricing
          </p>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-4">
            I build professional websites for startups, small businesses, entrepreneurs, and growing brands.
          </p>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Pricing is flexible and based on your real needs — no overcharging, no unnecessary features.
            Whether you need a simple website or a full business platform, I've got you covered.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {plans.map((plan, index) => (
              <Card 
                key={index} 
                className={`relative bg-slate-800/50 backdrop-blur border-slate-700 ${plan.featured ? 'border-blue-500 border-2 shadow-xl shadow-blue-500/20 scale-105' : ''}`}
              >
                {plan.featured && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                <CardHeader className="text-center pb-8">
                  <div className="text-5xl mb-4">{plan.icon}</div>
                  <CardTitle className="text-2xl mb-2 text-white">{plan.name}</CardTitle>
                  <div className="text-3xl font-bold text-blue-400 mb-4">{plan.price}</div>
                  <CardDescription className="text-base text-gray-300">{plan.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3 text-white">What's included:</h4>
                    <ul className="space-y-2">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3 text-white">Ideal for:</h4>
                    <ul className="space-y-1">
                      {plan.idealFor.map((item, idx) => (
                        <li key={idx} className="text-sm text-gray-300 ml-4">• {item}</li>
                      ))}
                    </ul>
                  </div>

                  <Link to={plan.ctaLink}>
                    <Button 
                      className={`w-full ${plan.featured ? 'bg-blue-500 hover:bg-blue-600' : 'bg-slate-700 hover:bg-slate-600'} text-white`}
                      size="lg"
                    >
                      {plan.cta}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Work With Me Section */}
      <section className="py-16 px-4 bg-slate-800/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-white">💡 Why Work With Me?</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3 bg-slate-800/50 backdrop-blur p-4 rounded-lg border border-slate-700">
                <Check className="h-6 w-6 text-green-400 flex-shrink-0" />
                <span className="text-gray-200 font-medium">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center max-w-2xl">
          <h2 className="text-3xl font-bold mb-6 text-white">Ready to Get Started?</h2>
          <p className="text-lg text-gray-300 mb-8">
            Let's discuss your project and find the perfect solution for your needs.
          </p>
          <Link to="/contact">
            <Button size="lg" className="text-lg px-8 bg-blue-500 hover:bg-blue-600 text-white">
              Contact Me Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
