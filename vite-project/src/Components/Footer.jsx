import React, { useState } from 'react';
import '../Css/footer.css';
import { useSelector } from 'react-redux';

export default function Footer() {

   
    const [formData, setFormData] = useState({ name: '', phone: '', email: '', branch: '', message: '' });
    
        const handleChange = (e) => {
            setFormData({ ...formData, [e.target.name]: e.target.value });
        };
    
        const handleSubmit = (e) => {
            e.preventDefault();
            alert('Form submitted!');
        };
        const isAdmin = useSelector((state) => state.user.isAdmin);

        return (
            (!isAdmin&&
            <footer className="footer">
                <div className="footer-section contact-info">
                    <h4>Contact Us About World Cuisine</h4>
                    <p>Looking for catering for your office or unique gifts for employees? 
                    Want to consult about quantities or ask us something? 
                    We’re here for every question and every wish.</p>
                    <p>Email us at: <a href="mailto:info@ethnicfoods.com">info@ethnicfoods.com</a></p>
                </div>
    
                <div className="footer-section contact-form">
                    <h2>Leave a Message</h2>
                    <form onSubmit={handleSubmit}>
                        <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
                        <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
                        <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
                        <input type="text" name="branch" placeholder="Branch Visited" value={formData.branch} onChange={handleChange} required />
                        <textarea name="message" placeholder="Your Message" value={formData.message} onChange={handleChange} required />
                        <button type="submit">Send Message</button>
                    </form>
                </div>
            </footer>)
        );
    
    
    
    
    
};