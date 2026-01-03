import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { 
  Globe, 
  Briefcase, 
  Image, 
  Rocket, 
  ShoppingCart, 
  Wrench,
  ArrowRight,
  Plus,
  Minus
} from 'lucide-react';
import { useState } from 'react';

export default function ServicesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const services = [
    {
      icon: Globe,
      title: 'Website Design',
      description: 'Custom website design tailored to your brand identity and business goals.',
      image: 'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-01/1847def8-a4c0-4171-a3d8-2e021947bfbf.png',
    },
    {
      icon: Briefcase,
      title: 'Business Websites',
      description: 'Professional corporate websites that establish credibility and showcase your services.',
      image: 'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-01/3f090619-c970-4396-9ade-7b72f8e2ade2.png',
    },
    {
      icon: Image,
      title: 'Portfolio Websites',
      description: 'Showcase your work beautifully with a custom portfolio website.',
      image: 'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-01/5cada0bc-8775-4a4f-8144-af9634d4ca2e.png',
    },
    {
      icon: Rocket,
      title: 'Landing Pages',
      description: 'High-converting landing pages designed to capture leads and drive sales.',
      image: 'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-01/f9d33324-f9db-4789-9691-16b90387ab26.png',
    },
    {
      icon: ShoppingCart,
      title: 'E-commerce Websites',
      description: 'Full-featured online stores with secure payment processing and inventory management.',
      image: 'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-01/154b514f-59a6-468a-8bdb-c5e832e16c61.png',
    },
    {
      icon: Wrench,
      title: 'Maintenance & Support',
      description: 'Keep your website running smoothly with regular updates and technical support.',
      image: 'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-01/c604010a-7e09-42d4-ba8b-4b07456e2afd.png',
    },
  ];

  const faqs = [
    {
      question: 'How long does it take to build a website?',
      answer: 'A basic website typically takes 1-2 weeks, while more complex projects with custom features can take 3-6 weeks. The timeline depends on the scope of your project, content readiness, and feedback cycles.'
    },
    {
      question: 'What do I need to provide to get started?',
      answer: 'We need your business information, logo, brand colors, content (text and images), and any specific requirements or preferences. If you don\'t have everything ready, we can help guide you through the process.'
    },
    {
      question: 'Do you provide website hosting?',
      answer: 'Yes, we offer reliable hosting solutions as part of our service. We can also work with your existing hosting provider if you prefer.'
    },
    {
      question: 'Will my website be mobile-friendly?',
      answer: 'Absolutely! All our websites are fully responsive and optimized for mobile devices, tablets, and desktops. Mobile-first design is our standard approach.'
    },
    {
      question: 'Can I update the website content myself?',
      answer: 'Yes, we can build your website with a user-friendly content management system (CMS) that allows you to easily update text, images, and other content without technical knowledge.'
    },
    {
      question: 'Do you offer SEO services?',
      answer: 'Yes, all our websites are built with SEO best practices. We include basic on-page SEO optimization. For advanced SEO strategies and ongoing optimization, we offer additional SEO services.'
    },
    {
      question: 'What if I need changes after the website is launched?',
      answer: 'We offer ongoing support and maintenance packages. Minor updates are typically included in the first month, and we\'re always available for additional changes or improvements.'
    },
    {
      question: 'How much does a website cost?',
      answer: 'Pricing varies based on your specific needs and requirements. Basic websites start from Rs 5,000, while more complex projects are custom-quoted. Check our Pricing page for detailed information.'
    }
  ];

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-16">
      {/* Hero Section - Compact */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-blue-900/20 to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3 md:mb-4">
            Our Services
          </h1>
          <p className="text-base md:text-xl text-slate-300 max-w-3xl mx-auto">
            Comprehensive web design and development services to help your business succeed online.
          </p>
        </div>
      </section>

      {/* Services Grid - Compact Cards */}
      <section className="py-8 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {services.map((service, index) => (
              <Card
                key={index}
                className="bg-slate-900 border-slate-800 hover:border-blue-500 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 overflow-hidden group"
              >
                <div className="relative h-32 md:h-40 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
                </div>
                <CardContent className="p-4 md:p-5">
                  <service.icon className="w-8 h-8 md:w-10 md:h-10 text-blue-400 mb-2 md:mb-3" />
                  <h3 className="text-lg md:text-xl font-semibold text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm md:text-base text-slate-400 mb-3 line-clamp-2">
                    {service.description}
                  </p>
                  <Link to="/contact">
                    <Button variant="ghost" className="text-blue-400 hover:text-blue-300 hover:bg-slate-800 p-0 h-auto text-sm">
                      Get Started
                      <ArrowRight className="ml-1 w-3 h-3" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 md:py-16 bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-3 md:mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-base md:text-lg text-slate-400">
              Got questions? We've got answers. Find everything you need to know about our services.
            </p>
          </div>

          <div className="space-y-3 md:space-y-4">
            {faqs.map((faq, index) => (
              <Card
                key={index}
                className="bg-slate-800 border-slate-700 hover:border-blue-500 transition-all duration-300"
              >
                <CardContent className="p-0">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full text-left p-4 md:p-6 flex items-center justify-between gap-4"
                  >
                    <h3 className="text-base md:text-lg font-semibold text-white pr-4">
                      {faq.question}
                    </h3>
                    <div className="flex-shrink-0">
                      {openFaq === index ? (
                        <Minus className="w-5 h-5 text-blue-400" />
                      ) : (
                        <Plus className="w-5 h-5 text-blue-400" />
                      )}
                    </div>
                  </button>
                  {openFaq === index && (
                    <div className="px-4 md:px-6 pb-4 md:pb-6">
                      <p className="text-sm md:text-base text-slate-400 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-8 md:mt-12 text-center">
            <p className="text-slate-400 mb-4">
              Still have questions? We're here to help!
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                Contact Us
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section - Compact */}
      <section className="py-12 md:py-16 bg-slate-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 md:mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-base md:text-lg text-slate-300 mb-6 md:mb-8">
            Let's discuss how we can help bring your vision to life with a professional website.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-5 md:px-8 md:py-6 h-auto">
              Contact Us Today
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
