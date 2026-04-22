import React from 'react';

const Button = ({ children, variant = 'primary', hoverEffect = 'default', className = '', href, ...props }) => {
  const baseStyles = "relative overflow-hidden inline-flex items-center justify-center font-semibold rounded-full transition-all duration-300 cursor-pointer group";

  const variants = {
    primary: "bg-gradient-to-r from-brand-primary to-brand-secondary text-brand-dark hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] px-8 py-4 text-lg",
    secondary: "bg-white/5 border border-white/10 text-white hover:bg-white/10 px-8 py-4 text-lg",
    outline: "border-2 border-brand-primary text-brand-primary hover:bg-brand-primary/10 px-6 py-2 text-sm",
  };

  const Component = href ? 'a' : 'button';

  return (
    <Component
      href={href}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {hoverEffect === 'accent' && (
        <span className="absolute inset-0 bg-brand-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />
      )}
      <span className="relative z-10 flex items-center justify-center">
        {children}
      </span>
    </Component>
  );
};

export default Button;
