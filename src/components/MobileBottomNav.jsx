import React from 'react';

const HomeIcon = ({ active }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

const CatalogIcon = ({ active }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
  </svg>
);

const HeartIcon = ({ active }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const BagIcon = ({ active }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

export default function MobileBottomNav({
  t,
  page,
  navigate,
  openCart,
  cartOpen = false,
  favCount = 0,
  cartCount = 0,
}) {
  const navItems = [
    {
      id: 'home',
      label: t('nav_home'),
      icon: HomeIcon,
      isActive: !cartOpen && page === 'home',
      onClick: () => navigate('home'),
    },
    {
      id: 'catalog',
      label: t('nav_catalog'),
      icon: CatalogIcon,
      isActive: !cartOpen && page === 'catalog',
      onClick: () => navigate('catalog'),
    },
    {
      id: 'favorites',
      label: t('nav_favorites'),
      icon: HeartIcon,
      badge: favCount,
      isActive: !cartOpen && page === 'favorites',
      onClick: () => navigate('favorites'),
    },
    {
      id: 'cart',
      label: t('cart'),
      icon: BagIcon,
      badge: cartCount,
      isActive: cartOpen,
      onClick: () => openCart(),
    },
  ];

  return (
    <nav className="gm-mobile-nav" aria-label={t('menu')}>
      <div className="gm-mobile-nav__inner">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              className={'gm-mobile-nav__item' + (item.isActive ? ' is-active' : '')}
              aria-current={item.isActive ? 'page' : undefined}
            >
              <span className="gm-mobile-nav__glow" />
              <span className="gm-mobile-nav__icon">
                <IconComponent active={item.isActive} />
                {item.badge > 0 && (
                  <span className="gm-mobile-nav__badge">
                    {item.badge > 99 ? '99+' : item.badge}
                  </span>
                )}
              </span>
              <span className="gm-mobile-nav__label">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
