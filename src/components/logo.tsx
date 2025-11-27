import Image from 'next/image';

export function Logo() {
  return (
    <Image 
      src="https://i.ibb.co/fVjNMVpk/logo2.png" 
      alt="Audio Exchange logo" 
      width={120} 
      height={120} 
      className="object-contain h-full w-full" 
      priority
    />
  );
}
