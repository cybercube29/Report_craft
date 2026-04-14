import SpkListgroup from '@/shared/@spk-reusable-components/reusable-uielements/spk-listgroup'
import React from 'react'
import { ListGroup } from 'react-bootstrap'

const AuditLogsTabpanel = ({height = "300px"}) => {

const data = [
  { owner: "James Berw", description: "Policy approved", date: "Feb 20, 09:35 AM" },
  { owner: "Mary Johnson", description: "Policy drafted and sent for review", date: "Feb 20, 10:12 AM" },
  { owner: "Robert Davis", description: "Evidence uploaded for compliance check", date: "Feb 20, 11:47 AM" },
  { owner: "Emily Wilson", description: "Audit log updated with new entry", date: "Feb 20, 12:05 PM" },
  { owner: "John Smith", description: "Access control policy modified", date: "Feb 20, 01:20 PM" },
  { owner: "Sarah Thompson", description: "Incident response plan tested", date: "Feb 20, 02:15 PM" },
  { owner: "Michael Brown", description: "User access recertification completed", date: "Feb 20, 03:30 PM" },
  { owner: "Emma Renny", description: "Encryption standards verified", date: "Feb 20, 04:05 PM" },
  { owner: "Frank Martin", description: "Third-party vendor assessment logged", date: "Feb 20, 05:25 PM" },
  { owner: "Linda Carter", description: "Backup and recovery test approved", date: "Feb 20, 06:45 PM" },
  { owner: "David White", description: "Data retention policy published", date: "Feb 21, 09:15 AM" },
  { owner: "Sophia Green", description: "Cloud security audit completed", date: "Feb 21, 10:50 AM" },
  { owner: "Daniel Harris", description: "Physical security policy acknowledged", date: "Feb 21, 11:40 AM" },
  { owner: "Olivia Clark", description: "Change management request approved", date: "Feb 21, 12:25 PM" },
  { owner: "William Scott", description: "Mobile device policy reviewed", date: "Feb 21, 01:10 PM" },
  { owner: "Isabella Lewis", description: "Password policy enforcement checked", date: "Feb 21, 02:55 PM" },
  { owner: "Henry Adams", description: "GDPR compliance validation done", date: "Feb 21, 03:40 PM" },
  { owner: "Mia Robinson", description: "Monitoring report for privileged accounts uploaded", date: "Feb 21, 04:15 PM" },
  { owner: "Alexander Walker", description: "Policy mapping aligned with ISO 27001", date: "Feb 21, 05:00 PM" },
  { owner: "Charlotte Hall", description: "Audit evidence collected and verified", date: "Feb 21, 05:45 PM" }
];

  return (
    <>
      <SpkListgroup as="ul" style={{ height: height, overflowY: "scroll" }}>
        {data.map((item, index) => (
          <ListGroup.Item as="li" key={index}>
            <div className="d-flex justify-content-between align-items-center">
              <div className="d-flex">
                <span className="avatar avatar-sm">
                  <img src={"../../../assets/dummy-images/userdummy.jpg"} alt="img" />
                </span>
                <div className="ms-2 fw-semibold">
                  {item.owner}
                  <p className="lead fs-12 mb-0">{item.description}</p>
                </div>
              </div>
              <div className="text-muted">{item.date}</div>
            </div>
          </ListGroup.Item>
        ))}
      </SpkListgroup>
    </>
  )
}

export default AuditLogsTabpanel
