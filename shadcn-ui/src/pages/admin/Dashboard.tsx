import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LogOut, Briefcase, FileText, User } from 'lucide-react';
import PortfolioManager from '@/components/admin/PortfolioManager';
import BlogManager from '@/components/admin/BlogManager';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [userEmail, setUserEmail] = useState<string>('');

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      setUserEmail(user.email || '');
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">W</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Admin Dashboard</h1>
                <p className="text-xs text-slate-400">WebDesign Agency</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm text-slate-400">Logged in as</p>
                <p className="text-sm font-medium text-white">{userEmail}</p>
              </div>
              <Button
                variant="outline"
                onClick={handleLogout}
                className="border-slate-700 hover:bg-slate-800"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="portfolio" className="space-y-8">
          <TabsList className="bg-slate-900 border border-slate-800 p-1">
            <TabsTrigger 
              value="portfolio" 
              className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
            >
              <Briefcase className="mr-2 h-4 w-4" />
              Portfolio
            </TabsTrigger>
            <TabsTrigger 
              value="blog"
              className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
            >
              <FileText className="mr-2 h-4 w-4" />
              Blog
            </TabsTrigger>
          </TabsList>

          <TabsContent value="portfolio" className="space-y-6">
            <PortfolioManager />
          </TabsContent>

          <TabsContent value="blog" className="space-y-6">
            <BlogManager />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}