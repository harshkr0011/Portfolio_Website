import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const Logo = ({ className }: { className?: string }) => (
  <Image
    src="/Favicon.jpg"
    alt="Harsh Kumar monogram"
    width={40}
    height={40}
    className={cn('rounded-lg object-cover', className)}
    priority
  />
);

export default Logo;
