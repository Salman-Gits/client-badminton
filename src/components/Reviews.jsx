import React from 'react';
import { Star, MessageCircle, ExternalLink } from 'lucide-react';
import './Reviews.css';

const reviewsData = [
  { id: 1, name: 'Vinith Kumar G', text: 'Great place to play badminton. Excellent courts and lighting.' },
  { id: 2, name: 'Suriya', text: 'Coaching is really good. The trainers are highly professional and supportive.' },
  { id: 3, name: 'Kanni sha', text: 'Well-maintained courts and friendly atmosphere. Highly recommend!' },
  { id: 4, name: 'Bala murugan', text: 'Best shuttle court in Mangadu area. Flexible timings and clean environment.' },
  { id: 5, name: 'Gopika', text: 'Started my training here recently and seeing great improvement.' },
  { id: 6, name: 'Raja', text: 'Good ventilation and proper synthetic mats. Safe for knees.' },
  { id: 7, name: 'Krithika', text: 'Dedicated coaching for kids. My son loves going to the sessions.' },
  { id: 8, name: 'Sudha', text: 'Very convenient slots for women. A great place for fitness.' },
];

const Reviews = () => {
  return (
    <section id="reviews" className="section reviews-section">
      <div className="container">
        <h2 className="section-title">Client Reviews</h2>
        
        <div className="reviews-grid">
          {reviewsData.map((review) => (
            <div key={review.id} className="review-card glass-panel">
              <div className="quote-icon">
                <MessageCircle size={32} opacity={0.2} />
              </div>
              <div className="stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={16} fill="currentColor" className="star-icon" />
                ))}
              </div>
              <p className="review-text">"{review.text}"</p>
              <div className="reviewer-name">- {review.name}</div>
            </div>
          ))}
        </div>

        <div className="cta-container">
          <a 
            href="https://www.google.com/search?q=KG%20batminton%20court&ludocid=16668555629921522522" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-primary"
          >
            Leave a Google Review <ExternalLink size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
