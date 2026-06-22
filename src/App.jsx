import React, { PureComponent } from 'react'
import Header from './components/Header'
import Numbers from './components/Numbers'
import TeamMembers from './components/TeamMembers'

function App(){
    return (
     <section>
       <Header/>
       <main>
        <section id='numbers'>
          <div className="containers">
            <div className="row">
              <div className="col">
                <Numbers iconName="test" title="40" team="development"/>
              </div>
               <div className="col">
                <Numbers iconName="test 2" title="50" team="development 2"/>
              </div>
               <div className="col">
                <Numbers iconName="test 3" title="60" team="development 3"/>
              </div>
               <div className="col">
                <Numbers iconName="test 4" title="70" team="developmen 4"/>
              </div>
            </div>
          </div>
        </section>
       </main>
         <section>
      <h2>Meet Our Team</h2>
      <p>The amazing people behind our succsess</p>
      <div className="row">
        <div className="col">
          <TeamMembers picture="female" title="Alice Johnson" direction="Frontend Developer" description="loves creating UIs with react"/>
        </div>
          <div className="col">
          <TeamMembers picture="female" title="Alice Johnson" direction="Frontend Developer" description="loves creating UIs with react"/>
        </div>
          <div className="col">
          <TeamMembers picture="female" title="Alice Johnson" direction="Frontend Developer" description="loves creating UIs with react"/>
        </div>
          <div className="col">
          <TeamMembers picture="female" title="Alice Johnson" direction="Frontend Developer" description="loves creating UIs with react"/>
        </div>
      </div>
    </section>
     </section>
    )
  }


export default App