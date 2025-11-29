import Facebook from './socials/Facebook.png'
import Instagram from './socials/Instagram.png'
import WhatsApp from './socials/Whatsapp.png'

export const Socials = ()=> {
    return(
        <div className='flex justify-center'>
            <a href='#'>
                <img src={Facebook.src} alt="Facebook" className="w-6 h-"/>
            </a>
            <a href='#'>
                <img src={Instagram.src} alt="Instagram" className="w-6 h-6 "/>
            </a>
            <a href='#'>
                <img src={WhatsApp.src} alt="WhatsApp" className="w-6 h-6 "/>
            </a>
        </div>
    )
}