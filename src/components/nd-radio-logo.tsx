
import Image from 'next/image';
import { cn } from '@/lib/utils';

export function NDRadioLogo({ className }: { className?: string }) {
  return (
    <Image
      src="https://i.ibb.co/4wvZ1Mzq/ND-Radio-transparent.png"
      alt="ND Radio Logo"
      width={100}
      height={34}
      className={cn('h-6 w-auto', className)}
    />
  );
}
