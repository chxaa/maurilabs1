import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';

interface Portfolio {
  id: string;
  title: string;
  description: string;
  image_url: string;
  live_url?: string;
  category: string;
  created_at: string;
}

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [projects, setProjects] = useState<Portfolio[]>([]);
  const [loading, setLoading] = useState(true);

  const categories = [
    { value: 'All', label: 'All' },
    { value: 'business', label: 'Business' },
    { value: 'ecommerce', label: 'E-commerce' },
    { value: 'landing page', label: 'Landing Page' },
    { value: 'portfolio', label: 'Portfolio' },
    { value: 'other', label: 'Other' },
  ];

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const { data, error } = await supabase
        .from('portfolio')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProjects(data || []);
    } catch (error) {
      toast.error('Failed to load portfolio projects');
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const getCategoryLabel = (value: string) => {
    const category = categories.find(cat => cat.value === value);
    return category ? category.label : value;
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-16">
      {/* Hero Section - Compact */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-blue-900/20 to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3 md:mb-4">
            Our Portfolio
          </h1>
          <p className="text-base md:text-xl text-slate-300 max-w-3xl mx-auto">
            Explore our latest projects and see how we've helped businesses succeed online.
          </p>
        </div>
      </section>

      {/* Filter Section - Compact */}
      <section className="py-4 md:py-6 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category.value}
                variant={selectedCategory === category.value ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category.value)}
                size="sm"
                className={
                  selectedCategory === category.value
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'border-slate-700 text-slate-300 hover:bg-slate-800'
                }
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid - Compact */}
      <section className="py-8 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="text-center text-slate-400">Loading projects...</div>
          ) : filteredProjects.length === 0 ? (
            <div className="text-center text-slate-400">
              <p className="text-lg md:text-xl mb-3">No projects found in this category.</p>
              <p className="text-sm">Add projects from the admin dashboard to see them here.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {filteredProjects.map((project) => (
                <Card
                  key={project.id}
                  className="bg-slate-900 border-slate-800 hover:border-blue-500 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 overflow-hidden group"
                >
                  <div className="relative h-40 md:h-48 overflow-hidden">
                    <img
                      src={project.image_url}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-60"></div>
                    <div className="absolute top-2 right-2">
                      <span className="bg-blue-600 text-white text-xs font-semibold px-2 py-1 rounded-full">
                        {getCategoryLabel(project.category)}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-4 md:p-5">
                    <h3 className="text-lg md:text-xl font-semibold text-white mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm md:text-base text-slate-400 mb-3 line-clamp-2">
                      {project.description}
                    </p>
                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300 transition-colors"
                      >
                        <ExternalLink className="h-3 w-3" />
                        View Live Project
                      </a>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
