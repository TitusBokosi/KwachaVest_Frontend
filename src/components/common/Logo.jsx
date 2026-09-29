import { useTheme } from 'next-themes';
import logoDark from '@/assets/logo-dark.svg';
import logoLight from '@/assets/logo-light.svg';

export default function Logo({ className = 'h-8 w-auto' }) {
  const { theme } = useTheme();
  
  // Use logo-dark for light theme, logo-light for dark theme
  const logo = theme === 'dark' ? logoLight : logoDark;

  return (
    <img 
      src={logo} 
      alt="KwachaVest Logo" 
      className={className}
    />
  );
}
