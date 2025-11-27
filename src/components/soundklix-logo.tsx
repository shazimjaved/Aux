
import Image from 'next/image';
import { cn } from '@/lib/utils';

export function SoundklixLogo({ className }: { className?: string }) {
  return (
    <Image
      src="https://i.ibb.co/JWz3tqR8/Background-Eraser-20251016-103358034.png"
      alt="Soundklix Logo"
      width={24}
      height={24}
      className={cn('h-6 w-auto', className)}
    />
  );
}
