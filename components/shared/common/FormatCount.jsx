import React from 'react'

const FormatCount = ({ value }) => {
  return (
    <>
      {typeof value === "number" ? value.toLocaleString() : (value ?? "-")}
    </>
  )
}

export default FormatCount
