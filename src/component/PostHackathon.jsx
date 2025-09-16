import { useState, useEffect } from "react";
import api from "../api/api";

function PostHackathon({ userInfo, onClose }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [teamSize, setTeamSize] = useState("");
    const [skills, setSkills] = useState("");
    const [location, setLocation] = useState("");
    const [image, setImage] = useState(null);

    // Prevent background scroll when modal is open
    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "auto";
        };
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title || !description || !startDate || !endDate || !teamSize) {
            alert("Please fill all required fields!");
            return;
        }

        const newPost = {
            id: Date.now(),
            title,
            description,
            startDate,
            endDate,
            teamSize: Number(teamSize),
            skills: skills ? skills.split(",").map((s) => s.trim()) : [],
            user: userInfo?.name || "Anonymous",
            location,
            image: image ? URL.createObjectURL(image) : "/images/default.jpg",
        };

        try {
            const res = await api.post("/posts/create", newPost);

            if (res.status === 201 || res.status === 200) {
                alert("Hackathon posted successfully!");
                onClose();
            } else {
                alert("Failed to post hackathon.");
            }
        } catch (error) {
            console.error("Error posting hackathon:", error);
            alert("Something went wrong. Please try again.");
        }
    };

    return (
        <div
            className="modal show d-block"
            tabIndex="-1"
            role="dialog"
            style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
        >
            <div
                className="modal-dialog modal-md"
                style={{ maxHeight: "85vh" }}
            >
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">Post Hackathon</h5>
                        <button type="button" className="btn-close" onClick={onClose}></button>
                    </div>
                    <form onSubmit={handleSubmit}>
                        <div className="modal-body" style={{ maxHeight: "70vh", overflowY: "auto" }}>
                            {/* Title */}
                            <div className="mb-3">
                                <label className="form-label">Title *</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Description */}
                            <div className="mb-3">
                                <label className="form-label">Description *</label>
                                <textarea
                                    className="form-control"
                                    rows="3"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    required
                                ></textarea>
                            </div>

                            {/* Dates */}
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Start Date *</label>
                                    <input
                                        type="date"
                                        className="form-control"
                                        value={startDate}
                                        onChange={(e) => setStartDate(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">End Date *</label>
                                    <input
                                        type="date"
                                        className="form-control"
                                        value={endDate}
                                        onChange={(e) => setEndDate(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Team Size */}
                            <div className="mb-3">
                                <label className="form-label">Team Size *</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    value={teamSize}
                                    onChange={(e) => setTeamSize(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Skills */}
                            <div className="mb-3">
                                <label className="form-label">Skills (comma separated)</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="React, Python, ML, UI/UX"
                                    value={skills}
                                    onChange={(e) => setSkills(e.target.value)}
                                />
                            </div>

                            {/* Location */}
                            <div className="mb-3">
                                <label className="form-label">Location</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                />
                            </div>

                            {/* Image */}
                            <div className="mb-3">
                                <label className="form-label">Upload Image</label>
                                <input
                                    type="file"
                                    className="form-control"
                                    accept="image/*"
                                    onChange={(e) => setImage(e.target.files[0])}
                                />
                            </div>
                        </div>

                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" onClick={onClose}>
                                Cancel
                            </button>
                            <button type="submit" className="btn btn-primary">
                                Post Hackathon
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default PostHackathon;
