import { cn } from '@/lib/cn'
import React from 'react'

interface InputProps {
    className?: string
    placeholder?: string
    type?: string
    name?: string
    size?:'sm' | 'md'|'lg'

}
const sizes={
  'sm':'h-8 px-2 text-xs',
  'md':'h-10 px-3 text-sm',
  'lg':'h-12 px-4 text-lg'
}

export default function Input({placeholder,name,className,type,size='md'}: InputProps) {
  return (
    <div>
        <input name={name} placeholder={placeholder} type={type} className={cn(sizes[size], className)}  />
    </div>
  )
}
