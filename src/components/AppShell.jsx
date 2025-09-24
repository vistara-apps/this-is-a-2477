import React from 'react';

const AppShell = ({ children }) => {
  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-4xl mx-auto px-6 py-4">
        {children}
      </div>
    </div>
  );
};

export default AppShell;