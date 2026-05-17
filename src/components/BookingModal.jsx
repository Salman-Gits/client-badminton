import React, { useState } from 'react';
import { X, CheckCircle } from 'lucide-react';
import './BookingModal.css';

const BookingModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Get today's date in YYYY-MM-DD format to prevent past date selection
  const today = new Date().toISOString().split('T')[0];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call and show success message
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // WhatsApp redirection
      const ownerNumber = '918939431036'; // Using the owner number provided earlier (added India country code prefix if needed, standard practice)
      const message = `Hi, I would like to book a court.%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Date:* ${formData.date}%0A*Time Slot:* ${formData.time}`;
      const whatsappUrl = `https://wa.me/${ownerNumber}?text=${message}`;
      
      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
        onClose();
        // Reset state after closing
        setTimeout(() => {
          setIsSuccess(false);
          setFormData({ name: '', phone: '', date: '', time: '' });
        }, 500);
      }, 3500); // Wait 3.5 seconds to show the success message before redirecting

    }, 1000);
  };

  if (!isOpen && !isSuccess) return null;

  return (
    <div className={`modal-overlay ${isOpen ? 'open' : ''}`}>
      <div className="modal-content">
        <button className="close-btn" onClick={onClose}>
          <X size={24} />
        </button>

        {!isSuccess ? (
          <>
            <div className="modal-header">
              <h3>Schedule a Court</h3>
              <p>Fill out the details to book your slot.</p>
            </div>

            <form className="booking-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  required 
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input 
                  type="tel" 
                  id="phone" 
                  name="phone" 
                  required 
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="date">Date</label>
                <input 
                  type="date" 
                  id="date" 
                  name="date" 
                  required 
                  min={today}
                  value={formData.date}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="time">Time Slot</label>
                <select 
                  id="time" 
                  name="time" 
                  required
                  value={formData.time}
                  onChange={handleChange}
                >
                  <option value="" disabled>Select a time slot</option>
                  <option value="Morning: 5:00 AM - 6:00 AM">Morning: 5:00 AM - 6:00 AM</option>
                  <option value="Morning: 6:00 AM - 7:00 AM">Morning: 6:00 AM - 7:00 AM</option>
                  <option value="Morning: 7:00 AM - 8:00 AM">Morning: 7:00 AM - 8:00 AM</option>
                  <option value="Morning: 8:00 AM - 9:00 AM">Morning: 8:00 AM - 9:00 AM</option>
                  <option value="Morning: 9:00 AM - 10:00 AM">Morning: 9:00 AM - 10:00 AM</option>
                  <option value="Morning: 10:00 AM - 11:00 AM">Morning: 10:00 AM - 11:00 AM</option>
                  <option value="Evening: 4:30 PM - 5:30 PM">Evening: 4:30 PM - 5:30 PM</option>
                  <option value="Evening: 5:30 PM - 6:30 PM">Evening: 5:30 PM - 6:30 PM</option>
                  <option value="Evening: 6:30 PM - 7:30 PM">Evening: 6:30 PM - 7:30 PM</option>
                  <option value="Evening: 7:30 PM - 8:30 PM">Evening: 7:30 PM - 8:30 PM</option>
                  <option value="Evening: 8:30 PM - 9:30 PM">Evening: 8:30 PM - 9:30 PM</option>
                </select>
              </div>

              <button 
                type="submit" 
                className="btn-primary submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Processing...' : 'Confirm Booking'}
              </button>
            </form>
          </>
        ) : (
          <div className="success-message">
            <CheckCircle size={64} className="icon success" color="var(--color-secondary)" />
            <h4>Almost Done!</h4>
            <p>Redirecting you to WhatsApp. <br/><br/><strong>Please press 'Send' in your WhatsApp</strong> to confirm your booking with the owner!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingModal;
