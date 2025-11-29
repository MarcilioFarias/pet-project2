import { Socials } from "./socials"
import { Copyright } from "./copyright"

export const Bottom = ()=> {
    return(
        <div className="flex justify-around items-center gap h-30 bg-amber-600 border-gray-300">
            <Socials />
            <Copyright />
        </div>
    )
}