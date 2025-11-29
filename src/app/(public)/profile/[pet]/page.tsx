import { Header } from "@/src/components/header/header"
import { Bottom } from "@/src/components/bottom/botton"

type Props = {
    params: { pet: string }
}

const ProfilePet = ({params}: Props)=> {
    return (
        <div className="box-border">
              <div>
                <Header />
              </div>
              <div>
                Profile Pet Page {params.pet}
              </div> 
              <div>
                <Bottom />
              </div>      
            </div>
    )
}
export default ProfilePet;