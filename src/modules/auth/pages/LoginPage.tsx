import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../../design-system/components/Card/Card';
import { Input } from '../../../design-system/components/Input/Input';
import { Button } from '../../../design-system/components/Button/Button';
import styles from './LoginPage.module.css';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);

    // Placeholder: later connect to backend auth
    setTimeout(() => {
      setIsSubmitting(false);
      navigate('/dashboard');
    }, 500);
  };

  return (
    <div className={styles.page}>
      <section className={styles.left}>
        <div className={styles.logo}>BestInfra</div>
        <h1 className={styles.title}>Inventory Management System</h1>
        <p className={styles.description}>
          Gain real-time visibility into products, warehouses, and stock levels across your entire
          operation.
        </p>
      </section>

      <section className={styles.right}>
        <Card
          className={styles.card}
          title="Sign in"
          subtitle="Access your inventory dashboard"
        >
          <form className={styles.form} onSubmit={handleSubmit}>
            <Input
              label="Email"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <Input
              label="Password"
              type="password"
              name="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />

            <div className={styles.actions}>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Signing in…' : 'Login'}
              </Button>
              <p className={styles.forgot}>
                <a href="#" className={styles.forgotLink}>
                  Forgot password?
                </a>
              </p>
            </div>
          </form>
        </Card>
      </section>
    </div>
  );
};

