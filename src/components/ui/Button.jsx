import { Link } from 'react-router-dom';

const variantClasses = {
  primary: 'button button-primary',
  ghost: 'button button-ghost',
  outline: 'button button-outline',
  link: 'button button-link',
};

export default function Button({
  to,
  href,
  variant = 'primary',
  icon: Icon,
  iconPosition = 'left',
  size,
  className = '',
  children,
  ...props
}) {
  const classes = `${variantClasses[variant] || variantClasses.primary}${size === 'lg' ? ' button-lg' : size === 'sm' ? ' button-sm' : ''}${className ? ` ${className}` : ''}`;
  const content = (
    <>
      {iconPosition === 'left' && Icon && <Icon size={17} strokeWidth={2} aria-hidden="true" />}
      <span>{children}</span>
      {iconPosition === 'right' && Icon && <Icon size={17} strokeWidth={2} aria-hidden="true" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} type="button" {...props}>
      {content}
    </button>
  );
}
