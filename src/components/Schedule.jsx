import React from 'react';
import { Clock, Calendar, Users, Star } from 'lucide-react';
import './Schedule.css';

const Schedule = () => {
  return (
    <section id="training" className="section schedule-section">
      <div className="container">
        <h2 className="section-title">Training & Schedule</h2>
        
        <div className="schedule-grid">
          
          {/* Coaching Card */}
          <div className="schedule-card glass-panel">
            <div className="card-header">
              <Star className="icon primary" size={32} />
              <h3>Coaching Timings</h3>
            </div>
            <div className="card-body">
              <div className="schedule-item">
                <div className="item-title">
                  <Users size={20} className="icon-muted" /> Children Coaching
                </div>
                <div className="item-time">Monday - Friday</div>
                <div className="item-slot">4:30 PM - 8:00 PM</div>
              </div>
              <div className="schedule-divider"></div>
              <div className="schedule-item">
                <div className="item-title">
                  <Users size={20} className="icon-muted" /> Women's Coaching
                </div>
                <div className="item-time">Monday - Friday</div>
                <div className="item-slot">10:30 AM - 12:30 PM</div>
              </div>
            </div>
          </div>

          {/* Membership Card */}
          <div className="schedule-card glass-panel">
            <div className="card-header">
              <Calendar className="icon success" size={32} />
              <h3>Membership Timings</h3>
              <p className="subtitle">Monday - Saturday (1 Hour Slots)</p>
            </div>
            <div className="card-body two-col">
              <div className="time-block">
                <h4>Morning Slots</h4>
                <ul>
                  <li><Clock size={16} /> 5:00 AM - 6:00 AM</li>
                  <li><Clock size={16} /> 6:00 AM - 7:00 AM</li>
                  <li><Clock size={16} /> 7:00 AM - 8:00 AM</li>
                  <li><Clock size={16} /> 8:00 AM - 9:00 AM</li>
                  <li><Clock size={16} /> 9:00 AM - 10:00 AM</li>
                  <li><Clock size={16} /> 10:00 AM - 11:00 AM</li>
                </ul>
              </div>
              <div className="time-block">
                <h4>Evening Slots</h4>
                <ul>
                  <li><Clock size={16} /> 7:00 PM - 8:00 PM</li>
                  <li><Clock size={16} /> 8:00 PM - 9:00 PM</li>
                  <li><Clock size={16} /> 9:00 PM - 10:00 PM</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Schedule;
