import type {AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode} from 'react';
import {useRef, useState} from 'react';

interface BaseProps {
  children: ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary';
}

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: 'button';
    href?: never;
  };

type AnchorProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: 'a';
    href: string;
  };

export type MagneticButtonProps = ButtonProps | AnchorProps;

export function MagneticButton({
  children,
  className = '',
  variant = 'primary',
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [offset, setOffset] = useState({x: 0, y: 0});

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({x: relX * 0.18, y: relY * 0.22});
  };

  const handleMouseLeave = () => {
    setOffset({x: 0, y: 0});
  };

  const baseStyles =
    variant === 'primary'
      ? 'bg-[#DC143C] text-white border border-[#FF1E38]/70 shadow-[0_0_24px_rgba(255,30,56,0.32)] hover:bg-[#FF1E38] hover:shadow-[0_0_36px_rgba(255,30,56,0.58)]'
      : 'bg-[#0b0b0e]/85 text-zinc-100 border border-zinc-800 hover:border-[#FF1E38]/65 hover:text-white hover:shadow-[0_0_24px_rgba(255,30,56,0.2)]';

  const sharedClassName = `inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1E38] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] ${baseStyles} ${className}`;

  const style = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
  };

  if (rest.as === 'a') {
    const {as: _as, ...anchorProps} = rest;
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        className={sharedClassName}
        {...anchorProps}
      >
        {children}
      </a>
    );
  }

  const {as: _as, ...buttonProps} = rest as ButtonProps;
  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={sharedClassName}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
