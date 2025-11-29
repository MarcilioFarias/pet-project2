import { Header } from '../components/header/header';
import { Body } from '../components/body/body';
import { Bottom } from '../components/bottom/botton';

import { Home } from '../components/galery/home';

function Page({children}: {children: React.ReactNode}) {
  return (
    <div className="box-border">
      <div>
        <Header />
      </div>
      <div>
        <Body />
      </div> 
      <div>
        <Bottom />
      </div>
      {children}      
    </div>
  )
}

export default Page;