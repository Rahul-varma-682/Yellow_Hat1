import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Enroll.css';

const Enroll = () => {
    const [formData, setFormData] = useState({
            name: '',
            email: '',
            course: 'HTML',
        });
    
        const [submitted, setSubmitted] = useState(false);
    
        const handleChange = (e) => {
            setFormData({
                ...formData,
                [e.target.name]: e.target.value,
            });
        };
    
        const handleSubmit = (e) => {
            e.preventDefault();
            // Here, you would usually handle the form submission (e.g., send data to a server)
            console.log('Form submitted:', formData);
            setSubmitted(true);
        };
    
        if (submitted) {
            return (
                <div className="container mt-5">
                    <h2 className="text-center mb-5">Thank You!</h2>
                    <p className="text-center">Congratulations! You have successfully enrolled in the course.</p>
                </div>
            );
        }
    
        return (
            <div className="container mt-5">
                <h2 className="text-center mb-5">Enroll Now</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="name" className="form-label">Name</label>
                        <input
                            type="text"
                            className="form-control"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">Email</label>
                        <input
                            type="email"
                            className="form-control"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="course" className="form-label">Course</label>
                        <select
                            className="form-select"
                            id="course"
                            name="course"
                            value={formData.course}
                            onChange={handleChange}
                        >
                            <option value="HTML">HTML</option>
                            <option value="CSS">CSS</option>
                            <option value="Bootstrap">Bootstrap</option>
                            <option value="JavaScript">JavaScript</option>
                            <option value="Backend Cources">Backend</option>
                        </select>
                    </div>
                    <button type="submit" className="btn btn-primary">Submit</button>
                </form>
            </div>
        );
    };
    

                
           
export default Enroll;
