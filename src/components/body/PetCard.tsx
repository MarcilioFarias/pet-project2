'use client';
import { Pet } from "@/src/types/Pet.types";
import { FavPet } from "./favPet";

type Props = {
    pet: Pet;
    onClick: () => void;
}

export const PetCard = ({pet, onClick }: Props) => {    

    return (
        <div className="hover:scale-105 transition-transform duration-300 mt-5">
            <div className="h-110 w-60 flex flex-col bg-white rounded-2xl shadow-md shadow-amber-500/30 overflow-hidden">                    
                    <div className="flex justify-end p-2 cursor-pointer">
                        <FavPet/>
                    </div>
                    
                    < img src={pet.photoUrl} alt={pet.name} 
                    className="cursor-pointer h-60 w-60 rounded-xl object-cover" onClick={onClick}/>
                    
                    <div className="p-4">
                        <h2 className="text-xl font-semibold mb-2">{pet.name}</h2>
                        <p className="text-gray-600 mb-1"><span className="font-semibold">Age:</span> {pet.age} years</p>
                        <p className="text-gray-600 mb-1"><span className="font-semibold">Breed:</span> {pet.breed}</p>
                        {pet.description.length > 26 
                            ? pet.description.slice(0, 26) + '...'
                            : <p className="text-gray-700">{pet.description}</p>
                        }
                        
                        <button className=" bg-amber-500 rounded-2xl p-2 text-white cursor-pointer mt-4 hover:bg-amber-600 transition-colors duration-300">
                            Know More
                        </button>
                    </div>
            </div>            
        </div>
    )
}