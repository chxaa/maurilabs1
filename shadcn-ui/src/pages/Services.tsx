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
  ArrowRight 
} from 'lucide-react';

export default function ServicesPage() {
  const services = [
    {
      icon: Globe,
      title: 'Website Design',
      description: 'Custom website design tailored to your brand identity and business goals. We create visually stunning, user-friendly websites that captivate your audience.',
      image: 'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-01/1847def8-a4c0-4171-a3d8-2e021947bfbf.png',
    },
    {
      icon: Briefcase,
      title: 'Business Websites',
      description: 'Professional corporate websites that establish credibility and showcase your services. Perfect for small businesses, startups, and established companies.',
      image: 'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-01/3f090619-c970-4396-9ade-7b72f8e2ade2.png',
    },
    {
      icon: Image,
      title: 'Portfolio Websites',
      description: 'Showcase your work beautifully with a custom portfolio website. Ideal for photographers, designers, artists, and creative professionals.',
      image: 'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-01/5cada0bc-8775-4a4f-8144-af9634d4ca2e.png',
    },
    {
      icon: Rocket,
      title: 'Landing Pages',
      description: 'High-converting landing pages designed to capture leads and drive sales. Optimized for marketing campaigns and product launches.',
      image: 'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-01/f9d33324-f9db-4789-9691-16b90387ab26.png',
    },
    {
      icon: ShoppingCart,
      title: 'E-commerce Websites',
      description: 'Full-featured online stores with secure payment processing, inventory management, and seamless shopping experiences for your customers.',
      image: 'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-01/154b514f-59a6-468a-8bdb-c5e832e16c61.png',
    },
    {
      icon: Wrench,
      title: 'Ongoing Maintenance & Support',
      description: 'Keep your website running smoothly with regular updates, security patches, and technical support. We ensure your site stays secure and up-to-date.',
      image: 'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-01/c604010a-7e09-42d4-ba8b-4b07456e2afd.png',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900/20 to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Our Services
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Comprehensive web design and development services to help your business succeed online.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="bg-slate-900 border-slate-800 hover:border-blue-500 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 hover:-translate-y-2 overflow-hidden group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
                </div>
                <CardContent className="p-6">
                  <service.icon className="w-12 h-12 text-blue-400 mb-4" />
                  <h3 className="text-2xl font-semibold text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-slate-400 mb-4">
                    {service.description}
                  </p>
                  <Link to="/contact">
                    <Button variant="ghost" className="text-blue-400 hover:text-blue-300 hover:bg-slate-800 p-0">
                      Get Started
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Let's discuss how we can help bring your vision to life with a professional website.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-10 py-6 h-auto">
              Contact Us Today
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}