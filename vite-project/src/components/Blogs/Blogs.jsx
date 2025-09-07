import React from 'react';
import "./Blogs.css";

const Blogs = () => {
  return (
    <div className='cont'>
      <div className="left">
        <h1> Benefits of Zero Trust</h1>
        <h3> Strengthen Security with Zero Trust Architecture</h3>
        <p> Empower your organization to protect critical data, reduce risk, and enable agile, cloud-ready operations through continuous monitoring and strict access control.</p>
      </div>
      <div className="right">
        <ul>
          <li>
            The ability of a user to access required data from anywhere, 
            from any authorized and authenticated user and device, fully secured
          </li>
          <li>
            Secured and protected information systems 
            facilitating the evolution into a more agile, more mobile, cloud-supported workforce.
          </li>
          <li>
            Reduced attack surface risk profiles through protective actions enabled by microsegmentation of the network
          </li>
          <li>
            Threats to Cloud, Artificial Intelligence (AI),and Command, Control, Communications, Computers, and Intelligence 
            (C4I) remediated through risk-based cybersecurity protocols and policies.
          </li>
          <li>
            Effective damage containment, mitigation, 
            and remediation when a device, network, user, or credential is compromised.
          </li>
          <li>
            Consistent, aligned, and effectively resourced ZT capabilities for advanced cybersecurity operations.
          </li>
          <li>
            A resilient network architecture that recovers rapidly from attacks and minimizes damage through enablement of Zero Trust.
          </li>
        </ul>
      </div>
      </div>
  )
}

export default Blogs