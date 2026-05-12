const Button = ({ children, variant = 'primary', className = '', onClick, type = 'button', ...props }) => {
  const base = variant === 'primary' ? 'btn-primary' : 'btn-outline';
  return (
    <button type={type} className={`${base} ${className}`} onClick={onClick} {...props}>
      {children}
    </button>
  );
};

export default Button;
