"use client"
import React, { useEffect } from 'react';

const Seo = ({ title }) => {

  useEffect(() => {
    document.title = `ReportEngine - ${title}`
  }, [])

  return (
    <>
    </>
  )
}

export default Seo
