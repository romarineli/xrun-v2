import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  User, 
  CreditCard, 
  Trophy, 
  BookOpen, 
  LogOut,
  Timer,
  Gift,
  ShoppingBag,
  Menu,
  X,
  Footprints,
  Crown,
  Star
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import Cart from './Cart';

import logo from '../assets/images/logo.svg';

const Layout: React.FC = () => {
  const { user, logout, cart, setIsCartOpen } = useApp();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const menuItems = [
    { path: '/dashboard', icon: Footprints, label: 'Treinos' },
    // { path: '/store', icon: Gift, label: 'Loja' },
    { path: '/fidelity', icon: Star, label: 'Fidelidade' },
    { path: '/ranking', icon: Crown, label: 'Ranking' },
    { path: '/prizes', icon: Gift, label: 'Prêmios' },
    { path: '/education', icon: BookOpen, label: 'Conteúdos' },
    { path: '/subscription', icon: CreditCard, label: 'Assinatura' },
    { path: '/profile', icon: User, label: 'Perfil' },
  ];

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
  };

  const handleMenuItemClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
              <img src={logo} alt="XRun" className="h-[40px]"/>
            </div>
            <div className="flex items-center space-x-4">
              <div className="sm:flex hidden items-center space-x-2">
                <Trophy className="h-5 w-5 text-orange-500" />
                <span className="text-sm font-medium text-gray-700">
                  {user?.xrunPoints || 0} pontos
                </span>
              </div>
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <ShoppingBag className="h-5 w-5" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-purple-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cart.length}
                  </span>
                )}
              </button>
              <div className="text-sm text-gray-500 hidden sm:block">Olá, {user?.name}</div>
              <button
                onClick={handleLogout}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex relative">
        {/* Sidebar */}
        <nav className={`
          fixed md:static inset-y-0 left-0 z-50 w-64 bg-white shadow-sm transform transition-transform duration-300 ease-in-out
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          md:min-h-screen
        `}>
          <div className="p-4">
            {/* Mobile header */}
            <div className="md:hidden flex items-center justify-between mb-4 pb-4 border-b border-gray-200">
              <div className="text-xl font-bold text-blue-600">Menu</div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <ul className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                
                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      onClick={handleMenuItemClick}
                      className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                        isActive
                          ? 'bg-blue-50 text-blue-600 border border-blue-200'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>

        {/* Mobile overlay */}
        {isMobileMenuOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 w-full md:w-auto">
          <Outlet />
        </main>
      </div>
      
      {/* Cart Sidebar */}
      <Cart />
    </div>
  );
};

export default Layout;