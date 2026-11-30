import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useLanguage } from '@/lib/i18n.jsx';
import { useAuth } from '@/lib/AuthContext';
import { useUnreadMessages } from '@/lib/useUnreadMessages';
import { useNavigate, Link } from 'react-router-dom';
import {
  Package, FolderOpen, Inbox, ShoppingCart, ShieldAlert, Settings,
  BarChart3, Users, MessageSquare, Factory, Sparkles, Plus, ArrowLeft, Menu, X,
} from 'lucide-react';
import CategoryManager from '@/components/admin/CategoryManager';
import InquiryManager from '@/components/admin/InquiryManager';
import OrderManager from '@/components/admin/OrderManager';
import SiteSettingsManager from '@/components/admin/SiteSettingsManager';
import MyListingsDashboard from '@/components/admin/MyListingsDashboard';
import ClientManager from '@/components/admin/ClientManager';
import MessageCenter from '@/components/admin/MessageCenter';
import FactoryManager from '@/components/admin/FactoryManager';
import ProductManager from '@/components/admin/ProductManager';
import AiGenerator from '@/components/admin/AiGenerator';

const HERO_IMAGE = 'https://media.base44.com/images/public/6a3a2398a475362c0d768df6/55e87d9ba7d82e1e1813a310573d4863_generated_f47f8a05.jpg';

const BTN = 'inline-flex items-center gap-1.5 text-[11.5px] px-3 py-[7px] rounded-[2px] border border-[#C5A059] bg-[#C5A059] text-[#0B0C0E] font-semibold cursor-pointer transition-[background,box-shadow] duration-200 hover:bg-[#d6b26b] hover:shadow-[0_0_0_3px_rgba(197,160,89,0.18)] active:bg-[#b08c4a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8E6E1]';

const tabs = [
  { key: 'listings', icon: BarChart3, label: { ru: 'Мои объявления', tj: 'Эълонҳои ман' } },
  { key: 'clients', icon: Users, label: { ru: 'Клиенты', tj: 'Муштариён' } },
  { key: 'messages', icon: MessageSquare, label: { ru: 'Сообщения', tj: 'Паёмҳо' } },
  { key: 'products', icon: Package, label: { ru: 'Товары', tj: 'Молҳо' } },
  { key: 'factories', icon: Factory, label: { ru: 'Заводы', tj: 'Заводҳо' } },
  { key: 'categories', icon: FolderOpen, label: { ru: 'Категории', tj: 'Категорияҳо' } },
  { key: 'orders', icon: ShoppingCart, label: { ru: 'Заказы', tj: 'Фармоишҳо' } },
  { key: 'ai', icon: Sparkles, label: { ru: 'AI генератор', tj: 'Генератори ИИ' } },
  { key: 'inquiries', icon: Inbox, label: { ru: 'Заявки', tj: 'Дархостҳо' } },
  { key: 'settings', icon: Settings, label: { ru: 'Настройки', tj: 'Танзимотҳо' } },
];

export default function Admin() {
  const { lang } = useLanguage();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const unreadCount = useUnreadMessages();
  const [activeTab, setActiveTab] = useState('listings');
  const [menuOpen, setMenuOpen] = useState(() => (typeof window !== 'undefined' ? window.innerWidth >= 1024 : true));
  const [products, setProducts] = useState([]);
  const [factories, setFactories] = useState([]);
  const [categories, setCategories] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const pendingOrders = orders.filter((o) => o.status === 'pending').length;

  const loadData = async () => {
    setLoading(true);
    const [prods, facs, cats, inqs, ords] = await Promise.all([
      base44.entities.Product.list('-created_date'),
      base44.entities.Factory.list('-created_date'),
      base44.entities.Category.list('order'),
      base44.entities.Inquiry.list('-created_date'),
      base44.entities.Order.list('-created_date'),
    ]);
    setProducts(prods);
    setFactories(facs);
    setCategories(cats);
    setInquiries(inqs);
    setOrders(ords);
    setLoading(false);
  };

  useEffect(() => { loadData(); }, []);

  if (!isAuthenticated || user?.role !== 'admin') {
    return (
      <div className="flex-1 pt-16 lg:pt-[68px] pb-16 bg-[#F7F7F5] dark:bg-[#0B0C0E] flex items-center">
        <div className="max-w-md mx-auto px-4 text-center w-full">
          <ShieldAlert className="w-14 h-14 mx-auto text-[#C5A059]/50 mb-4" strokeWidth={1.6} />
          <h1 className="text-xl font-bold text-[#0A0A0A] dark:text-[#E8E6E1] mb-2">
            {lang === 'ru' ? 'Доступ запрещён' : 'Дастрасӣ манъ аст'}
          </h1>
          <p className="text-sm text-[#6f6d67]">
            {lang === 'ru' ? 'Эта страница доступна только администраторам.' : 'Ин саҳифа танҳо барои администраторҳо дастрас аст.'}
          </p>
        </div>
      </div>
    );
  }

  const activeLabel = tabs.find((tab) => tab.key === activeTab)?.label[lang] || tabs[0].label.ru;

  const chips = [
    { label: lang === 'ru' ? 'Товары' : 'Молҳо', value: products.length },
    { label: lang === 'ru' ? 'Заводы' : 'Заводҳо', value: factories.length },
    { label: lang === 'ru' ? 'Заказы' : 'Фармоишҳо', value: orders.length },
    { label: lang === 'ru' ? 'Заявки' : 'Дархостҳо', value: inquiries.length },
  ];

  return (
    <div className="flex-1 bg-[#F7F7F5] dark:bg-[#0B0C0E] text-[#0A0A0A] dark:text-[#E8E6E1] pt-16 lg:pt-[68px]">
      <div className="mx-auto max-w-[1440px] min-h-[calc(100vh-68px)] flex flex-col lg:flex-row border border-[#E4E1DA] dark:border-[#23262b] shadow-[0_2px_10px_rgba(0,0,0,0.06)] dark:shadow-[0_2px_14px_rgba(0,0,0,0.25)]">

        {/* Rail */}
        <aside
          className={`admin-slide-in flex-none bg-[#F3F2EF] dark:bg-[#0F1012] border-b lg:border-b-0 lg:border-r border-[#E4E1DA] dark:border-[#1c1f23] ${
            menuOpen ? 'w-full lg:w-[96px]' : 'w-full lg:w-[44px]'
          }`}
        >
          {/* Mobile: hamburger bar */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={lang === 'ru' ? 'Меню разделов' : 'Менюи бахшҳо'}
            className="lg:hidden flex items-center gap-2.5 w-full px-4 py-3 text-[#0A0A0A] dark:text-[#E8E6E1] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#C5A059]"
          >
            {menuOpen
              ? <X className="w-[18px] h-[18px] flex-none" strokeWidth={1.8} />
              : <Menu className="w-[18px] h-[18px] flex-none" strokeWidth={1.8} />}
            <span className="text-[12.5px] font-semibold truncate">
              {menuOpen ? (lang === 'ru' ? 'Разделы' : 'Бахшҳо') : activeLabel}
            </span>
            <span className="ml-auto text-[8.5px] tracking-[.18em] uppercase font-bold text-[#C5A059] flex-none">
              {lang === 'ru' ? 'Админ' : 'Админ'}
            </span>
          </button>

          {/* Desktop: rail toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={lang === 'ru' ? 'Меню разделов' : 'Менюи бахшҳо'}
            title={lang === 'ru' ? 'Меню разделов' : 'Менюи бахшҳо'}
            className={`hidden lg:flex items-center justify-center w-full text-[#6f6d67] dark:text-[#8a8780] hover:text-[#C5A059] transition-colors duration-200 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#C5A059] ${
              menuOpen ? 'py-[9px] px-1' : 'py-2'
            }`}
          >
            {menuOpen
              ? <X className="w-[17px] h-[17px]" strokeWidth={1.6} />
              : <Menu className="w-[17px] h-[17px]" strokeWidth={1.6} />}
          </button>

          {menuOpen && (
            <div className="flex flex-col gap-0.5 pb-2 lg:pb-0">
              <div className="hidden lg:block text-[8.5px] tracking-[.18em] uppercase font-bold leading-[1.4] text-[#C5A059] px-2.5 pb-2.5 text-center">
                {lang === 'ru' ? 'Панель администратора' : 'Панели идоракунӣ'}
              </div>

              {tabs.map((tab) => {
                const Icon = tab.icon;
                const on = activeTab === tab.key;
                const badge = tab.key === 'messages' ? unreadCount : tab.key === 'orders' ? pendingOrders : 0;
                return (
                  <button
                    key={tab.key}
                    onClick={() => {
                      setActiveTab(tab.key);
                      if (typeof window !== 'undefined' && window.innerWidth < 1024) setMenuOpen(false);
                    }}
                    className={`relative flex items-center gap-2.5 lg:flex-col lg:gap-1 w-full px-3 lg:px-1 py-2.5 lg:py-[9px] text-[12.5px] lg:text-[9.5px] leading-[1.2] lg:text-center whitespace-nowrap cursor-pointer transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#C5A059] active:bg-[#DFDCD4] dark:active:bg-[#1b1e22] ${
                      on
                        ? 'bg-white dark:bg-[#16181b] text-[#0A0A0A] dark:text-[#E8E6E1] font-semibold'
                        : 'text-[#6f6d67] dark:text-[#8a8780] hover:bg-[#E9E7E2] dark:hover:bg-[#16181b] hover:text-[#0A0A0A] dark:hover:text-[#E8E6E1]'
                    }`}
                  >
                    {on && <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] bg-[#C5A059]" />}
                    <Icon className={`w-[17px] h-[17px] flex-none ${on ? 'text-[#C5A059]' : ''}`} strokeWidth={1.6} />
                    <span className="flex-1 min-w-0 text-left lg:flex-none lg:text-center truncate">
                      {tab.label[lang] || tab.label.ru}
                    </span>
                    {badge > 0 && (
                      <span className="ml-auto lg:ml-0 lg:absolute lg:top-[5px] lg:right-4 min-w-[18px] h-[18px] lg:min-w-[16px] lg:h-4 px-1 rounded-[2px] bg-[#C5A059] text-[#0B0C0E] text-[10px] lg:text-[9px] font-bold font-mono flex items-center justify-center flex-none">
                        {badge > 9 ? '9+' : badge}
                      </span>
                    )}
                  </button>
                );
              })}

              <Link
                to="/"
                className="lg:hidden flex items-center gap-2.5 mx-3 mt-1.5 px-3 py-2.5 rounded-[2px] border border-[#D8D4CB] dark:border-[#3a3e44] text-[12.5px] text-[#6f6d67] dark:text-[#8a8780] transition-colors duration-200 hover:text-[#C5A059] hover:border-[#C5A059]"
              >
                <ArrowLeft className="w-[17px] h-[17px] flex-none" strokeWidth={1.6} />
                {lang === 'ru' ? 'На сайт' : 'Ба сайт'}
              </Link>
              <Link
                to="/"
                className="hidden lg:flex flex-col items-center gap-1 mt-auto py-2.5 px-1 text-[9.5px] text-[#6f6d67] dark:text-[#8a8780] transition-colors duration-200 hover:text-[#C5A059]"
              >
                <ArrowLeft className="w-[17px] h-[17px]" strokeWidth={1.6} />
                {lang === 'ru' ? 'На сайт' : 'Ба сайт'}
              </Link>
            </div>
          )}
        </aside>

        {/* Main */}
        <main className="flex-1 min-w-0 px-5 pt-4 pb-6 flex flex-col gap-3">

          {/* Hero */}
          <section className="admin-rise relative overflow-hidden border border-[#E4E1DA] dark:border-[#23262b] rounded-[2px] px-[22px] py-[18px] min-h-[84px] flex items-center">
            <img src={HERO_IMAGE} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 dark:hidden bg-[linear-gradient(90deg,#F7F7F5_28%,rgba(247,247,245,0.85)_60%,rgba(247,247,245,0.35))]" />
            <div className="absolute inset-0 hidden dark:block bg-[linear-gradient(90deg,#0B0C0E_28%,rgba(11,12,14,0.82)_60%,rgba(11,12,14,0.35))]" />
            <h1 className="relative text-[24px] leading-[1.1] font-bold tracking-[-0.01em] text-[#0A0A0A] dark:text-[#E8E6E1]">
              {lang === 'ru' ? 'Панель администратора' : 'Панели идоракунӣ'}
            </h1>
          </section>

          {/* Chips */}
          <section className="admin-rise grid grid-cols-2 md:grid-cols-4 gap-2" style={{ animationDelay: '.1s' }}>
            {chips.map((chip) => (
              <div
                key={chip.label}
                className="bg-white dark:bg-[#131518] border border-[#E4E1DA] dark:border-[#23262b] rounded-[2px] px-3 py-[9px] flex items-baseline justify-between gap-2 transition-[background,box-shadow] duration-200 hover:bg-[#FBFAF8] dark:hover:bg-[#181b1f] hover:shadow-[inset_2px_0_0_#C5A059]"
              >
                <span className="text-[9.5px] tracking-[.22em] uppercase font-semibold leading-[1.4] text-[#6f6d67] dark:text-[#8a8780]">
                  {chip.label}
                </span>
                <b className="admin-flick font-mono tabular-nums text-[20px] text-[#C5A059] font-semibold leading-[1.1]">
                  {chip.value}
                </b>
              </div>
            ))}
          </section>

          {/* Bar */}
          <section className="admin-rise flex items-center justify-between gap-3" style={{ animationDelay: '.18s' }}>
            <h2 className="text-[16px] font-bold leading-[1.2] text-[#0A0A0A] dark:text-[#E8E6E1]">{activeLabel}</h2>
            <div className="flex gap-1.5">
              <button onClick={() => setActiveTab('products')} className={BTN}>
                <Plus className="w-[13px] h-[13px]" strokeWidth={2} />
                {lang === 'ru' ? 'Добавить товар' : 'Мол илова кардан'}
              </button>
              <button onClick={() => navigate('/admin/factory/new')} className={BTN}>
                <Plus className="w-[13px] h-[13px]" strokeWidth={2} />
                {lang === 'ru' ? 'Добавить завод' : 'Завод илова кардан'}
              </button>
            </div>
          </section>

          {/* Tab content */}
          {loading ? (
            <div className="flex justify-center py-16">
              <div className="w-8 h-8 border-4 border-[#C5A059]/20 border-t-[#C5A059] rounded-full animate-spin" />
            </div>
          ) : (
            <div className="admin-rise" style={{ animationDelay: '.18s' }}>
              {activeTab === 'listings' && (
                <MyListingsDashboard
                  products={products}
                  factories={factories}
                  orders={orders}
                  inquiries={inquiries}
                  categories={categories}
                  onOpenProducts={() => setActiveTab('products')}
                />
              )}
              {activeTab === 'clients' && <ClientManager />}
              {activeTab === 'messages' && <MessageCenter />}
              {activeTab === 'products' && <ProductManager products={products} categories={categories} onUpdate={loadData} />}
              {activeTab === 'factories' && <FactoryManager />}
              {activeTab === 'categories' && <CategoryManager categories={categories} onUpdate={loadData} />}
              {activeTab === 'orders' && <OrderManager orders={orders} onUpdate={loadData} />}
              {activeTab === 'ai' && <AiGenerator onGenerated={loadData} />}
              {activeTab === 'inquiries' && <InquiryManager inquiries={inquiries} onUpdate={loadData} />}
              {activeTab === 'settings' && <SiteSettingsManager />}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}