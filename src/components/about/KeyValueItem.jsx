import React from 'react'

const KeyValueItem = ({ iconClass, title, description }) => {
  return (
    <div className="col-sm-4 py-3 "  data-aos="fade-up">
      <div className="border border-dark rounded text-center p-4">
        <i className={iconClass}></i>
        <h2 className="mb-1">{title}</h2>
        <p className="mb-0">{description}</p>
      </div>
    </div>
  )
}

export default KeyValueItem
