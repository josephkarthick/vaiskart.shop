export default function Contact() {
return (
  <>

  {/* rts contact main wrapper */}
<div className="rts-contact-main-wrapper-banner bg_image">
  <div className="container">
    <div className="row">
      <div className="col-lg-12">
        <div className="contact-banner-content">
          <h1 className="title">Contact VaisKart</h1>
          <p className="disc">
            Have questions about our garbage bags or packaging products?
            We're here to help. Contact us for product enquiries, wholesale
            orders, business partnerships, or customer support.
          </p>
        </div>
      </div>
    </div>
  </div>
</div>
  {/* rts contact main wrapper end */}
  <div className="rts-map-contact-area rts-section-gap2">
    <div className="container">
      <div className="row">
        <div className="col-lg-4">
			<div className="contact-left-area-main-wrapper">
			
			
			<div className="location-single-card">
				<div className="icon">
				<i className="fa-light fa-location-dot" />
				</div>
			
				<div className="information">
				<h3 className="title">VaisKart</h3>
			
				<p>
					24/16, Kamber Street,<br />
					Padikuppam Main Road,<br />
					Ambedkar Nagar, West Anna Nagar,<br />
					Chennai, Tamil Nadu - 600040
				</p>
			
				<a href="tel:+919999999999" className="number">
					+91 94980 43243
				</a>
			
				<a href="mailto:sales@vaiskart.shop" className="email">
					sales@vaiskart.shop
				</a>
				</div>
			</div>
			
			<div className="location-single-card">
				<div className="icon">
				<i className="fa-light fa-clock" />
				</div>
			
				<div className="information">
				<h3 className="title">Business Hours</h3>
			
				<p>
					Monday - Saturday<br />
					9:00 AM - 7:00 PM
				</p>
				</div>
			</div>
			</div>
        </div>
        <div className="col-lg-8 pl--50 pl_sm--5 pl_md--5">
<iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.295739238043!2d80.1895701!3d13.0804341!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265e65c5c481b%3A0xab3de128028c5970!2sVaisKart!5e0!3m2!1sen!2sin!4v1779555464437!5m2!1sen!2sin"
  width="100%"
  height="540"
  style={{
    border: 0,
    borderRadius: "20px",
  }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
/>
        </div>
      </div>
    </div>
  </div>
 
  </>
);
}