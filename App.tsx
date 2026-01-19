import React, { useState, useEffect } from 'react';
import { View } from './types';
import { Sidebar } from './components/Sidebar';
import { BottomNav } from './components/BottomNav';
import { Login } from './pages/Login';
import { Home } from './pages/Home';
import { ProductionBoard } from './pages/ProductionBoard';
import { Design } from './pages/Design';
import { TechSheet } from './pages/TechSheet';
import { Costing } from './pages/Costing';
import { ExportManager } from './pages/ExportManager';
import { Collections } from './pages/Collections';
import { Products } from './pages/Products';
import { Inventory } from './pages/Inventory';
import { Customers } from './pages/Customers';
import { Sales } from './pages/Sales';
import { Reports } from './pages/Reports';
import { PatternMaker } from './pages/PatternMaker';
import { AIStudio } from './pages/AIStudio';
import { Studio3D } from './pages/Studio3D';
import { TechDrawing } from './pages/TechDrawing';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.HOME);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<any>(null);

  // Verificar autenticação ao iniciar
  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    const savedUser = localStorage.getItem('user');
    if (token && savedUser) {
      setIsAuthenticated(true);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Handler de login
  const handleLogin = (loggedUser: any) => {
    setIsAuthenticated(true);
    setUser(loggedUser);
  };

  // Handler de logout
  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
    setUser(null);
  };

  // Se não autenticado, mostrar login
  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  // Determinar se a view atual deve usar modo escuro
  const isDarkModeView = [View.PRODUCTION, View.DESIGN, View.COSTING, View.TECH_SHEET, View.STUDIO_3D, View.TECH_DRAWING, View.AI_STUDIO].includes(currentView);

  const renderView = () => {
    switch (currentView) {
      case View.HOME:
        return <Home />;
      case View.PRODUCTION:
        return <ProductionBoard />;
      case View.DESIGN:
        return <Design />;
      case View.TECH_SHEET:
        return <TechSheet />;
      case View.COSTING:
        return <Costing />;
      case View.EXPORTS:
        return <ExportManager />;
      case View.COLLECTIONS:
        return <Collections onNavigate={setCurrentView} />;
      case View.PRODUCTS:
        return <Products onNavigate={setCurrentView} />;
      case View.INVENTORY:
        return <Inventory />;
      case View.CUSTOMERS:
        return <Customers />;
      case View.SALES:
      case View.ORDERS:
        return <Sales />;
      case View.REPORTS:
        return <Reports />;
      case View.PATTERNS:
        return <PatternMaker />;
      case View.AI_STUDIO:
        return <AIStudio />;
      case View.STUDIO_3D:
        return <Studio3D />;
      case View.TECH_DRAWING:
        return <TechDrawing />;
      default:
        return <Home />;
    }
  };

  return (
    <div className={`min-h-screen w-full flex ${isDarkModeView ? 'dark bg-[#111317]' : 'bg-[#fafaf9]'}`}>
      {/* Sidebar */}
      <Sidebar
        currentView={currentView}
        onChange={setCurrentView}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Header Mobile */}
        <header className={`lg:hidden sticky top-0 z-30 flex items-center justify-between p-4 border-b ${isDarkModeView
          ? 'bg-[#111317] border-white/10'
          : 'bg-[#fafaf9] border-gray-200'
          }`}>
          <button
            onClick={() => setSidebarOpen(true)}
            className={`p-2 rounded-lg transition-colors ${isDarkModeView
              ? 'hover:bg-white/10 text-white'
              : 'hover:bg-gray-100 text-gray-800'
              }`}
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
          <h1 className={`font-bold text-lg ${isDarkModeView ? 'text-white' : 'text-gray-800'}`}>Fashion360</h1>
          <div className="flex items-center gap-2">
            <button className={`p-2 rounded-lg transition-colors relative ${isDarkModeView
              ? 'hover:bg-white/10 text-white'
              : 'hover:bg-gray-100 text-gray-800'
              }`}>
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-2 right-2 size-2 bg-[#1fad96] rounded-full"></span>
            </button>
            <button
              onClick={handleLogout}
              className={`p-2 rounded-lg transition-colors ${isDarkModeView
                ? 'hover:bg-white/10 text-white'
                : 'hover:bg-gray-100 text-gray-800'
                }`}
              title="Sair"
            >
              <span className="material-symbols-outlined">logout</span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1">
          {renderView()}
        </div>

        {/* Bottom Nav - apenas mobile */}
        <div className="lg:hidden">
          <BottomNav
            currentView={currentView}
            onChange={setCurrentView}
            isDark={isDarkModeView}
          />
        </div>
      </main>
    </div>
  );
};

export default App;