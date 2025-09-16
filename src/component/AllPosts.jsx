import { useEffect, useState } from "react";

function AllPosts() {
    const [posts, setPosts] = useState([
        {
            id: 1,
            title: "Java Hackathon",
            description: "Build Java applications using Spring Boot and REST APIs.",
            startDate: "16-9-2025",
            endDate: "18-9-2025",
            teamSize: 3,
            skills: ["Node.js", "React", "MongoDB"],
            user: "Santhosh",
            location: "Vellore, India",
            image: "/images/hackathon.jpg",
        },
        {
            id: 2,
            title: "AI Healthcare Innovation Challenge",
            description: "Build AI solutions to improve healthcare accessibility and patient outcomes.",
            startDate: "15-1-2025",
            endDate: "17-1-2025",
            teamSize: 5,
            skills: ["React", "Python", "Machine Learning", "UI/UX"],
            user: "Sarah Kim",
            location: "San Francisco, CA",
            image: "/images/ai-healthcare.jpg",
        },
    ]);

    useEffect(() => {
        // write api
    }, []);

    return (
        <div className="container d-flex justify-content-center mt-2">
            <div className="row justify-content-center w-100 g-2">
                {posts.map((post) => (
                    <div className="col-md-8 d-flex justify-content-center" key={post.id}>
                        <div className="card shadow-sm"
                            style={{ width: "500px", marginBottom: "15px" }}> {/* Increased width */}
                            {/* Post Image */}
                            <img
                                src={post.image}
                                className="card-img-top"
                                alt={post.title}
                                style={{ height: "250px", objectFit: "cover" }} // Increased height
                            />

                            {/* Card Body */}
                            <div className="card-body py-3">
                                <h5 className="card-title mb-2">{post.title}</h5>
                                <p className="card-text text-muted small">{post.description}</p>

                                {/* Post Details */}
                                <div className="small mb-1">
                                    <i className="bi bi-calendar-event"></i> {post.startDate} - {post.endDate}
                                </div>
                                <div className="small mb-1">
                                    <i className="bi bi-people"></i> Team Size: {post.teamSize}
                                </div>
                                <div className="small mb-1">
                                    <i className="bi bi-geo-alt"></i> {post.location}
                                </div>

                                {/* Skills */}
                                <div className="mb-1">
                                    <strong className="small">Skills: </strong>
                                    {post.skills.map((skill, index) => (
                                        <span
                                            key={index}
                                            className="badge bg-light text-dark me-1 mb-1"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>

                                <div className="text-muted small">
                                    Created by: <strong>{post.user}</strong>
                                </div>
                            </div>

                            {/* Footer Button */}
                            <div className="card-footer text-center bg-white p-2">
                                <button className="btn btn-primary btn-sm w-100">Request to Join</button>
                            </div>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    );
}

export default AllPosts;
