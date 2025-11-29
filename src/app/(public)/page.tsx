function About({children}: {children: React.ReactNode}) {
    return (
        <div className="box-border">
              <div>
                <Header />
              </div>
              <div>
                
              </div> 
              <div>
                <Bottom />
              </div>
              {children}      
            </div>
    )
}

export default About;