import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Mail, Phone, MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    businessType: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Create form data for Web3Forms
      const form = new FormData();
      form.append('access_key', '6165f3b7-c27f-4106-a77f-9e296b2da3c9');
      form.append('name', formData.name);
      form.append('email', formData.email);
      form.append('businessType', formData.businessType);
      form.append('message', formData.message);

      // Submit to Web3Forms
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: form,
      });

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
        toast.success('Message sent successfully! We\'ll get back to you soon.');

        // Reset form after 3 seconds
        setTimeout(() => {
          setFormData({ name: '', email: '', businessType: '', message: '' });
          setSubmitted(false);
        }, 3000);
      } else {
        toast.error('Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      toast.error('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900/20 to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Get in Touch
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Ready to start your project? We'd love to hear from you. Contact us today for a free consultation.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-white mb-8">
                Contact Information
              </h2>

              <div className="space-y-6 mb-12">
                <Card className="bg-slate-900 border-slate-800">
                  <CardContent className="p-6 flex items-start space-x-4">
                    <Phone className="w-6 h-6 text-blue-400 mt-1" />
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">Phone / WhatsApp</h3>
                      <a
                        href="tel:+23059167630"
                        className="text-slate-300 hover:text-blue-400 transition-colors"
                      >
                        +230 59167630
                      </a>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-900 border-slate-800">
                  <CardContent className="p-6 flex items-start space-x-4">
                    <Mail className="w-6 h-6 text-blue-400 mt-1" />
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">Email</h3>
                      <a
                        href="mailto:chagen.moorghen01@gmail.com"
                        className="text-slate-300 hover:text-blue-400 transition-colors break-all"
                      >
                        chagen.moorghen01@gmail.com
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* WhatsApp Button */}
              <a
                href="https://wa.me/23059167630"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Button
                  size="lg"
                  className="w-full bg-green-600 hover:bg-green-700 text-white text-lg py-6 h-auto"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Chat on WhatsApp
                </Button>
              </a>

              {/* Image */}
              <div className="mt-12 rounded-2xl overflow-hidden">
                <img
                  src="https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-01/c604010a-7e09-42d4-ba8b-4b07456e2afd.png"
                  alt="Contact support"
                  className="w-full h-auto"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="bg-slate-900 border-slate-800">
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold text-white mb-6">
                    Send us a Message
                  </h2>

                  {submitted ? (
                    <div className="text-center py-12">
                      <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                      <h3 className="text-2xl font-semibold text-white mb-2">
                        Thank You!
                      </h3>
                      <p className="text-slate-400">
                        We've received your message and will get back to you soon.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <Label htmlFor="name" className="text-slate-300">
                          Name *
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={(e) => handleChange('name', e.target.value)}
                          className="mt-2 bg-slate-800 border-slate-700 text-white focus:border-blue-500"
                          placeholder="Your name"
                        />
                      </div>

                      <div>
                        <Label htmlFor="email" className="text-slate-300">
                          Email *
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          className="mt-2 bg-slate-800 border-slate-700 text-white focus:border-blue-500"
                          placeholder="your@email.com"
                        />
                      </div>

                      <div>
                        <Label htmlFor="businessType" className="text-slate-300">
                          Business Type *
                        </Label>
                        <Select
                          value={formData.businessType}
                          onValueChange={(value) => handleChange('businessType', value)}
                          required
                        >
                          <SelectTrigger className="mt-2 bg-slate-800 border-slate-700 text-white focus:border-blue-500">
                            <SelectValue placeholder="Select your business type" />
                          </SelectTrigger>
                          <SelectContent className="bg-slate-800 border-slate-700">
                            <SelectItem value="startup">Startup</SelectItem>
                            <SelectItem value="small-business">Small Business</SelectItem>
                            <SelectItem value="enterprise">Enterprise</SelectItem>
                            <SelectItem value="personal">Personal/Portfolio</SelectItem>
                            <SelectItem value="ecommerce">E-commerce</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="message" className="text-slate-300">
                          Message *
                        </Label>
                        <Textarea
                          id="message"
                          name="message"
                          required
                          value={formData.message}
                          onChange={(e) => handleChange('message', e.target.value)}
                          className="mt-2 bg-slate-800 border-slate-700 text-white focus:border-blue-500 min-h-[150px]"
                          placeholder="Tell us about your project..."
                        />
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white text-lg py-6 h-auto"
                      >
                        {loading ? (
                          'Sending...'
                        ) : (
                          <>
                            Send Message
                            <Send className="ml-2 w-5 h-5" />
                          </>
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}