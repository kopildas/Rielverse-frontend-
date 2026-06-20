'use client';

import * as React from 'react';
import * as SliderPrimitive from '@radix-ui/react-slider';

import { cn } from '@/lib/utils';


const indianFormatter = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0, 
  });
  

const Slider = React.forwardRef<
    React.ComponentRef<typeof SliderPrimitive.Root>,
    React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ className, ...props }, ref) => (
    <SliderPrimitive.Root
        ref={ref}
        className={cn(
            'relative flex w-full touch-none select-none items-center',
            className,
        )}
        {...props}>
        <SliderPrimitive.Track className='relative h-[3px] w-full grow overflow-hidden rounded-full bg-[#1E96FC40]'>
            <SliderPrimitive.Range className='absolute h-full bg-primary' />
        </SliderPrimitive.Track>
        <SliderPrimitive.Thumb className='block relative size-[15px] rounded-full border-[3px] border-primary bg-white ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50'>
        {typeof props.value?.[0] === 'number' && (
        <span className='absolute p-[2px_8px] text-primary bg-white font-medium text-sm shadow rounded-lg top-4 left-0'>
            ${indianFormatter.format(props.value[0])}
        </span>
        )}

        </SliderPrimitive.Thumb>
    </SliderPrimitive.Root>
));
Slider.displayName = SliderPrimitive.Root.displayName;

export { Slider };
