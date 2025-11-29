'use client';

import { Logo } from './logo';
import { Buttons } from './buttons';
import { Nav } from './nav';
import { usePathname } from 'next/navigation';
import { NavItems } from './navItens';

export const Header = ()=> {
    const pathName = usePathname();

    return(
        <header className="flex items-center justify-center bg-amber-600 h-30 p-10 border-b-2  border-gray-300">
            <div className='flex'>
                <Logo />
            </div>
            <div className='grow flex justify-center gap-10'>
                {NavItems.map ((item, index)=>(
                    <Nav
                        key={index}
                        url={item.url}
                        label={item.label}
                        isActive={pathName === item.url}
                    />
                ) )}                
            </div>
            <div className='flex'>
                <Buttons />
            </div>
        </header>
    )
}
