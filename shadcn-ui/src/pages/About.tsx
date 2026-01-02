import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Target, Zap, Users, Award, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Client-Focused',
      description: 'Your success is our priority. We listen to your needs and deliver solutions that exceed expectations.',
    },
    {
      icon: Zap,
      title: 'Fast Delivery',
      description: 'We understand time is money. Our streamlined process ensures quick turnaround without compromising quality.',
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Our talented designers and developers bring years of experience and cutting-edge skills to every project.',
    },
    {
      icon: Award,
      title: 'Quality Guaranteed',
      description: 'We take pride in our work and stand behind every website we create with ongoing support and maintenance.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900/20 to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            About Us
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            We're passionate about helping businesses succeed online through modern, high-performance web design.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-slate-300 mb-6">
                At WebDesign Agency, we believe every business deserves a professional online presence. Our mission is to make high-quality web design accessible, affordable, and effective for businesses of all sizes.
              </p>
              <p className="text-lg text-slate-300 mb-6">
                We combine modern design principles with reliable technology to create websites that not only look stunning but also drive real business results. Speed, quality, and professionalism are at the core of everything we do.
              </p>
              <p className="text-lg text-slate-300">
                Whether you're a startup launching your first website or an established business looking to refresh your online presence, we're here to help you grow and succeed in the digital world.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-01/15bca819-4252-44ea-bdae-81b50320ad4a.png"
                alt="Team workspace"
                className="rounded-2xl shadow-2xl shadow-blue-500/20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Our Values
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              The principles that guide our work and define our commitment to excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="bg-slate-800 border-slate-700 hover:border-blue-500 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 hover:-translate-y-2"
              >
                <CardContent className="p-6 text-center">
                  <value.icon className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-slate-400">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900/30 to-slate-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Let's Work Together
          </h2>
          <p className="text-xl text-slate-300 mb-10">
            Ready to take your online presence to the next level? We'd love to hear from you.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-10 py-6 h-auto">
              Get in Touch
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}