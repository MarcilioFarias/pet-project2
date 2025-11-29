"use client"

import { PetList } from "@/src/data/petList"
import { PetCard } from "./PetCard"
import { useState } from "react";

export const Body = () => {

    const [showModal, setShowModal] = useState(false);
    const [petModal, setPetModal] = useState('');

    const openModal = (id:number) => {
        const petCard = PetList.find( pet => pet.id === id );
        if(petCard){
            setPetModal(petCard.photoUrl);
            setShowModal(true);
        }
    }

    return(
        <div className="m-2">
            <div className="container m-5 max-w-5xl mx-auto grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                {PetList.map( item => (
                    <div className="flex justify-center text-black" key={item.id}>
                        <PetCard 
                            key={item.id}
                            pet={item}
                            onClick={() => openModal(item.id)}
                        />
                    </div>
                    
                ))}
            </div>
            {}
        </div>
    )
}