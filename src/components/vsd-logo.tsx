import Image from 'next/image';
import { cn } from '@/lib/utils';

export function VSDLogo({ className }: { className?: string }) {
  return (
    <Image 
        src="https://i.ibb.co/Kpg55CcY/Adobe-Express-20250422-1254090-1.png" 
        alt="VSD Network Logo" 
        width={24} 
        height={24} 
        className={cn(className)} 
    />
  );
}
