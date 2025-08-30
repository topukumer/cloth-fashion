import React from 'react'
import './DescriptionBox.css'

const DescriptionBox = () => {
  return (
    <div className='desc-box'>
      <div className="desc-box-navigator">
        <div className="desc-nav-box">
            Description
        </div>
        <div className="desc-nav-box fade">
            Reviews (122)
        </div>
      </div>
      <div className="desc-box-desc">
        <p>An e-commerce website is an online platform that facilitates buying and selling of products or services over the internet. It serves as a virtual marketplace where businesses and individuals showcase their products, interact with customers, and conduct transactions without the need for a physical presence. E-commerce websites have gained immense popularity due to their convenience, accessibility, and the global reach they offer.</p>
        <p>
            E-commerce websites come in various types, such as business-to-consumer (B2C), business-to-business (B2B), consumer-to-consumer (C2C), and consumer-to-business (C2B). They often include features like product catalogs, shopping carts, secure payment gateways, and customer support systems. By eliminating geographical barriers, e-commerce platforms enable businesses to reach a wider audience, operate 24/7, and provide personalized shopping experiences to their customers.
        </p>
      </div>
    </div>
  )
}

export default DescriptionBox
