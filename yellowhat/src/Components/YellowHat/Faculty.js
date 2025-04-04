import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Faculty.css';
import cha from './assets/ins1.avif'


const Faculty = () => {
    const facultyMembers = [
        {
            name: 'John Doe',
            title: 'HTML Instructor',
            image:  'https://img.freepik.com/premium-photo/studio-shot-surprised-teacher-reading-book-photo-teacher-reading-book-teacher-reading-book_474717-102391.jpg?w=740' ,
            bio: 'John has over 10 years of experience teaching HTML.'
        },
        {
            name: 'Jane Smith',
            title: 'CSS Instructor',
            image: 'https://img.freepik.com/premium-photo/businessman-is-amazed-see-inside-book-about-success-handsome-man-reading-book-business-development-literature-reading-law-book-happy-man-found-what-he-was-looking_474717-67656.jpg?w=740',
            bio: 'Jane is an expert in CSS and has been teaching for 5 years.'
        },
        {
            name: 'Mike Johnson',
            title: 'Bootstrap Instructor',
            image: 'https://img.freepik.com/free-photo/businessman-black-suit-holding-his-tasklist-makes-thumb-up_114579-15902.jpg?t=st=1717767435~exp=1717771035~hmac=5896afa560974a8a2eddce3120e119852f38f166d9efe9e93c2c7ee94ce9d987&w=740',
            bio: 'Mike specializes in Bootstrap and responsive design.'
        }
    ];

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-5">Our Faculty</h2>
            <div className="row">
                {facultyMembers.map((member, index) => (
                    <div className="col-md-4" key={index}>
                        <div className="card mb-4">
                            <img src={member.image} className="card-img-top" alt={member.name} />
                            <div className="card-body">
                                <h5 className="card-title">{member.name}</h5>
                                <p className="card-text">{member.title}</p>
                                <p className="card-text">{member.bio}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};


export default  Faculty;
