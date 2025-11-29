import LogoImage from '../../../public/logo-project.png'
import Image from 'next/image';
import Link from 'next/link';

export const Logo = ()=> {
    return (
      <Link href={"/"}>
        <Image 
            src={LogoImage}
            alt='Logo'
            width={120}
            height={120}
        />
      </Link>
    )
}