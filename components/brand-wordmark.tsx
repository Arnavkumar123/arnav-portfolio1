import clsx from 'clsx';

interface BrandWordmarkProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
  sm: 'text-[24px] sm:text-[28px] md:text-[30px]',
  md: 'text-[42px] sm:text-[58px] md:text-[66px]',
  lg: 'text-[58px] sm:text-[84px] md:text-[92px]'
} as const;

export function BrandWordmark({ className, size = 'md' }: BrandWordmarkProps) {
  return (
    <div className={clsx('flex items-end select-none', className)}>
      <span className={clsx('leading-none font-semibold tracking-[-0.085em] text-[#2b2b2b]', sizeClasses[size])}>screener</span>
      <span className="ml-[1px] flex items-end gap-[3px] pb-[2px] sm:pb-[3px]">
        <span className="w-[8px] rounded-full bg-[#7ED321] sm:w-[9px] md:w-[10px]" style={{ height: '0.58em' }} />
        <span className="w-[8px] rounded-full bg-[#7ED321] sm:w-[9px] md:w-[10px]" style={{ height: '0.9em' }} />
        <span className="w-[8px] rounded-full bg-[#7ED321] sm:w-[9px] md:w-[10px]" style={{ height: '1.16em' }} />
      </span>
    </div>
  );
}
