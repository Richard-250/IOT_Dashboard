import React, { useState } from 'react';
import { Overview } from './pages/Overview';
import { Operations } from './pages/Operations';
import { Maintenance } from './pages/Maintenance';
import { Utilization } from './pages/Utilization';
import { Energy } from './pages/Energy';
import { Quality } from './pages/Quality';
import Presentation from './pages/Presentation';
import { TopNav } from './components/TopNav';
import { FilterBar } from './components/FilterBar';
import { HeaderKPIs } from './components/HeaderKPIs';
import { QuickActions } from './components/QuickActions';
import { KeyboardShortcuts } from './components/KeyboardShortcuts';
import { Toaster } from './components/ui/sonner';
import { Button } from './components/ui/button';
import { Book } from 'lucide-react';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [currentPage, setCurrentPage] = useState('overview');
  const [showPresentation, setShowPresentation] = useState(false);
  const [filters, setFilters] = useState({
    dateRange: 'Last 7 days',
    site: 'All Sites',
    vendor: 'All Vendors',
    assetClass: 'All Classes',
    status: 'All Status',
    shift: 'All Shifts'
  });

  // Show presentations if requested
  if (showPresentation) {
    return <Presentation onClose={() => setShowPresentation(false)} />;
  }
  
  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors">
        <TopNav 
          darkMode={darkMode} 
          setDarkMode={setDarkMode}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
        
        <div className="pt-16">
          <FilterBar filters={filters} setFilters={setFilters} />
          {currentPage === 'overview' && <HeaderKPIs />}
          
          <main className="p-6">
            {currentPage === 'overview' && <Overview />}
            {currentPage === 'operations' && <Operations />}
            {currentPage === 'maintenance' && <Maintenance />}
            {currentPage === 'utilization' && <Utilization />}
            {currentPage === 'energy' && <Energy />}
            {currentPage === 'quality' && <Quality />}
          </main>
        </div>
        
        <QuickActions />
        <KeyboardShortcuts setCurrentPage={setCurrentPage} setDarkMode={setDarkMode} />
        
        {/* Presentation Buttons */}
        <div className="fixed bottom-6 right-6 flex flex-col gap-3">
          <Button
            onClick={() => setShowPresentation(true)}
            className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 shadow-lg"
            size="lg"
          >
            <Book className="w-5 h-5 mr-2" />
            User Guide
          </Button>
        </div>
        
        <Toaster />
      </div>
    </div>
  );
}
