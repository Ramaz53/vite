import React from 'react';
import "./Info.css";

const Info = () => {
    return (
        <div className='container'>
            <h1> Zero Trust Tenants</h1>
            <p>
                Zero Trust assumes breach is inevitable, focuses on least-privileged access,
                granular risk-based access control, security automation, real-time monitoring
            </p>
    <div className="cards">
                
                <div className="card1">
                    <h3>
                        Assume a Hostile Environment
                    </h3>
                    <p>
                        There are malicious personas both inside and outside the environment. All users, devices,
                        applications, environments, and all other NPEs are treated as untrusted.
                    </p>
                </div>
              
                
                <div className="card2">
                    <h3>
                        Presume Breach
                    </h3>
                    <p>
                        There are hundreds of thousands of attempted cybersecurity attacks against critical systems every day. Consciously operate and defend resources with the assumption that an adversary has presence within your environment.
                        Enhanced scrutiny of access and authorization decisions to improve response outcomes.
                    </p>
                </div>
                 
          
            <div className="card3">
                <h3>
                    Never Trust, Always Verify
                </h3>
                <p>
                    Deny access by default. Every device, user, application/workload, and data flow are authenticated and explicitly authorized using least privilege,
                    multiple attributes, and dynamic cybersecurity policies.
                </p>
            </div>

                 
            <div className="card4">
                <h3>
                    Scrutinize Explicitly
                </h3>
                <p>
                    All resources are consistently accessed in a secure manner using multiple attributes (dynamic and static) to derive confidence levels for contextual access to resources. Access to resources is conditional and access can dynamically change based on action and confidence levels resulting from those actions.
                </p>
            </div>
            
            
            
            <div className="card5">
            
                <h3>
                    Apply Unified Analytics
                </h3>
                <p>
                    Apply unified analytics for Data, Applications, Assets, Services (DAAS) to include behavioristics, and log each transaction
                </p>
            </div>
        
            </div>
        </div>
    )
}

export default Info