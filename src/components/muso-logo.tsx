
import Image from 'next/image';
import { cn } from '@/lib/utils';

export function MusoLogo({ className }: { className?: string }) {
  return (
    <Image
      src="https://muso.ai/images/MainLogo_white.svg"
      alt="Muso.AI Logo"
      width={120}
      height={30}
      className={cn('h-auto w-auto', className)}
    />
  );
}
