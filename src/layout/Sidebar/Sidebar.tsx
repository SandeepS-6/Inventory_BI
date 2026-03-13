import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Sidebar.module.css';

const navItems = [
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Products', to: '/dashboard/products' },
  { label: 'Categories', to: '/dashboard/categories' },
  { label: 'Warehouses', to: '/dashboard/warehouses' },
  { label: 'Stock', to: '/dashboard/stock' },
  { label: 'Suppliers', to: '/dashboard/suppliers' },
  { label: 'Reports', to: '/dashboard/reports' },
  { label: 'Settings', to: '/dashboard/settings' },
];

export const Sidebar: React.FC = () => {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>IMS</div>
      <div>
        <p className={styles.navSectionTitle}>Navigation</p>
        <ul className={styles.navList}>
          {navItems.map((item) => (
            <li key={item.to} className={styles.navItem}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  [
                    styles.navLink,
                    isActive ? styles.navLinkActive : undefined,
                  ]
                    .filter(Boolean)
                    .join(' ')
                }
              >
                <span
                  className={[
                    styles.navBullet,
                    window.location.pathname.startsWith(item.to)
                      ? styles.navBulletActive
                      : undefined,
                  ]
                    .filter(Boolean)
                    .join(' ')}
                />
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

