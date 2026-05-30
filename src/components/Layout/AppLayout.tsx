import React from 'react';
import ThemeToggle from '../UI/ThemeToggle';

interface AppLayoutProps {
  children: React.ReactNode;
}

/**
 * AppLayout component wrapping the application.
 */
export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="app-layout">
      <header className="app-header">
        <div className="app-logo">
          <div className="app-logo-icon">⏱️</div>
          <div>
            <h1 className="app-title">Arbeitszeit Rechner Pro</h1>
            <p className="app-subtitle">Професионален калкулатор за работно време</p>
          </div>
        </div>
        <ThemeToggle />
      </header>
      <main>{children}</main>
    </div>
  );
}
