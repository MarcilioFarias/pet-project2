import { useState } from "react";

export const FavPet = ()=> {
    
    const [favPet, setFavPet] = useState(false);
    const handleFavPet = ()=> {
        setFavPet(!favPet);
    }

    return(
        <>
            <div className={`fav-icon ${favPet ? favPet : ''}`}>
                <button onClick={handleFavPet}>
                    {favPet ? '💖' : '🤍'}
                </button>
            </div>
        </>
    )
}