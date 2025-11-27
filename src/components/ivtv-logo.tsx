import Image from 'next/image';
import { cn } from '@/lib/utils';

export function IVTVLogo({ className }: { className?: string }) {
  return (
    <Image
      src="https://i.ibb.co/0RzJsCss/image.png"
      alt="IVtv Network Logo"
      width={24}
      height={24}
      className={cn('h-6 w-auto', className)}
    />
  );
}
