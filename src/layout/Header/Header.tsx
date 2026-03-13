import React from 'react';
import { Input } from '../../design-system/components/Input/Input';
import styles from './Header.module.css';

export const Header: React.FC = () => {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <div className={styles.brand}>
          <h1 className={styles.appName}>BestInfra Inventory</h1>
          <p className={styles.appSubtitle}>Monitor stock, orders, and warehouses</p>
        </div>
        <div className={styles.search}>
          <Input placeholder="Search products, warehouses, suppliers..." />
        </div>
      </div>

      <div className={styles.right}>
        <button type="button" className={styles.iconButton} aria-label="Notifications">
          <span className={styles.iconDot} />
        </button>
        <div className={styles.profile}>
          <div className={styles.avatar}>SB</div>
          <div className={styles.profileInfo}>
            <span className={styles.profileName}>Sandeep</span>
            <span className={styles.profileRole}>Inventory Manager</span>
          </div>
        </div>
      </div>
    </header>
  );
};

