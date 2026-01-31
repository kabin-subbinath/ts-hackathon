import React, { useState, useEffect } from 'react';
import axios from 'axios';

const PrintModule = () => {
  const [printers, setPrinters] = useState([]);
  const [bookingData, setBookingData] = useState({
    student_id: '',
    file_name: '',
    pages: 1,
    preferred_time: 'Now'
  });
  const [bookingResult, setBookingResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPrinterStatus();
    // Poll every 30 seconds for real-time updates
    const interval = setInterval(fetchPrinterStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchPrinterStatus = async () => {
    try {
      const response = await axios.get('http://localhost:8000/print/status');
      setPrinters(response.data);
    } catch (error) {
      console.error("Error fetching printer status:", error);
    }
  };

  const handleChange = (e) => {
    setBookingData({ ...bookingData, [e.target.name]: e.target.value });
  };

  const handleBook = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        student_id: bookingData.student_id,
        file_name: bookingData.file_name,
        pages: parseInt(bookingData.pages),
        preferred_time: bookingData.preferred_time
      };
      
      const response = await axios.post('http://localhost:8000/print/book', payload);
      setBookingResult(response.data);
      fetchPrinterStatus(); // Refresh queue data
    } catch (error) {
      console.error("Error booking print slot:", error);
      alert("Failed to book slot. No printers available?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="module-container print-container">
      <h2>Smart Print Management</h2>
      <p>Check live printer status and book your slot to avoid queues.</p>

      <div className="status-board">
        <h3>Live Printer Status</h3>
        <div className="printer-grid">
          {printers.map(printer => (
            <div key={printer.id} className={`printer-card ${printer.status.toLowerCase()}`}>
              <div className="printer-icon">🖨️</div>
              <div className="printer-info">
                <h4>{printer.name}</h4>
                <span className={`status-badge ${printer.status.toLowerCase()}`}>{printer.status}</span>
                <p>Queue: <strong>{printer.queue_length}</strong> jobs</p>
                <p>Est. Wait: {printer.predicted_wait_time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="booking-section">
        <h3>Book a Print Slot</h3>
        <form onSubmit={handleBook} className="print-form">
          <div className="form-group">
            <label>Student ID:</label>
            <input 
              type="text" 
              name="student_id" 
              value={bookingData.student_id} 
              onChange={handleChange} 
              required 
            />
          </div>
          
          <div className="form-group">
            <label>File Name:</label>
            <input 
              type="text" 
              name="file_name" 
              value={bookingData.file_name} 
              onChange={handleChange} 
              placeholder="assignment.pdf"
              required 
            />
          </div>

          <div className="form-row">
            <div className="form-group half">
              <label>Pages:</label>
              <input 
                type="number" 
                name="pages" 
                value={bookingData.pages} 
                onChange={handleChange} 
                min="1"
                required 
              />
            </div>
            
            <div className="form-group half">
              <label>Time:</label>
              <select name="preferred_time" value={bookingData.preferred_time} onChange={handleChange}>
                <option value="Now">Now (ASAP)</option>
                <option value="10:00">10:00 AM</option>
                <option value="11:00">11:00 AM</option>
                <option value="12:00">12:00 PM</option>
                <option value="14:00">02:00 PM</option>
              </select>
            </div>
          </div>
          
          <button type="submit" disabled={loading}>
            {loading ? 'Booking...' : 'Book Slot'}
          </button>
        </form>
      </div>

      {bookingResult && (
        <div className="booking-confirmation">
          <h3>✅ Booking Confirmed</h3>
          <p><strong>Booking ID:</strong> #{bookingResult.booking_id}</p>
          <p><strong>Assigned Printer:</strong> {bookingResult.printer_name}</p>
          <p><strong>Your Slot:</strong> {bookingResult.slot_time}</p>
          <p className="note">{bookingResult.message}</p>
        </div>
      )}
    </div>
  );
};

export default PrintModule;
