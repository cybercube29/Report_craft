"use client"
import Link from 'next/link'
import React, { Fragment } from 'react'

const Footer = () => {
  return (
    <Fragment>
      <footer className="footer mt-auto py-3 bg-white text-center">
        <div className="container">
          <span className="text-muted"> Copyright © <span id="year"> 2025 </span>
            <Link href="/" scroll={false} className="text-dark fw-medium">Reporting Engine</Link>. Developed by <Link href="https://www.cybercube.co/" scroll={false}>
              <span className="fw-medium text-primary">CyberCube Services Pvt. Ltd.</span>
            </Link> All rights reserved </span>
        </div>
      </footer>
    </Fragment>
  )
}

export default Footer