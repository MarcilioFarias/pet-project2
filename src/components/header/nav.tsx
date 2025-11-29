'use client';

import { useState } from "react";
import { GrMenu } from "react-icons/gr";
import  Link from "next/link";
import { NavItem } from "@/src/types/Nav.types";

export const Nav = (props: NavItem)=> {
    const [isOpen, setIsOpen] = useState(false);
    const toggleMobileMenu = () => {
        let showMenu = document.querySelector('menu-mobile')
        showMenu?.classList.toggle('hidden');
        setIsOpen(!isOpen);
    }

    return (
        <div>
            <nav className="flex gap-8 absolute flex-col md:relative md:flex-row ">                
                <Link href={props.url} className={`text-xl transition-color transition-transform hover:scale-105`}>
                    {props.label}                    
                </Link>
                            
        </nav>
        {/* Mobile menu button --> */}
        <div id="menu-mobile" className="flex top-4 right-4 grow text-5xl absolute  md:hidden">
            <i className="cursor-pointer" onClick={toggleMobileMenu}>
                <GrMenu />
            </i>
        </div>
        
        </div>
        
    )
}