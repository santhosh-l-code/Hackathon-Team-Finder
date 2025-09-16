import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import PostHackathon from "./PostHackathon";

function Navbar() {
    const navigate = useNavigate();
    const [userInfo, setUserInfo] = useState(null);
    const [showModal, setShowModal] = useState(false);

    // Load userInfo from localStorage
    useEffect(() => {
        const storedUser = localStorage.getItem("userInfo");
        if (storedUser) {
            setUserInfo(JSON.parse(storedUser));
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("userInfo");
        setUserInfo(null);
        navigate("/login");
    };

    const handlePostClick = () => {
        if (userInfo) {
            setShowModal(true); // show modal
        } else {
            navigate("/login"); // redirect if not logged in
        }
    };

    return (
        <>
            <nav className="d-flex justify-content-between align-items-center px-4 py-2 shadow-sm bg-white">
                {/* Left: Brand + Search */}
                <div className="d-flex align-items-center gap-3">
                    <Link to="/" className="fw-bold fs-4 text-dark text-decoration-none">
                        HackTeams
                    </Link>
                    <input
                        type="text"
                        placeholder="Search hackathons, skills..."
                        className="form-control"
                        style={{ width: "280px" }}
                    />
                </div>

                {/* Right: Buttons */}
                <div className="d-flex align-items-center gap-3">
                    <button
                        className="btn btn-primary fw-semibold"
                        onClick={handlePostClick}
                    >
                        + Post Hackathon
                    </button>

                    {!userInfo ? (
                        <>
                            <Link to="/signup" className="btn btn-outline-primary">
                                Signup
                            </Link>
                            <Link to="/login" className="btn btn-outline-secondary">
                                Login
                            </Link>
                        </>
                    ) : (
                        <>
                            <i className="bi bi-bell fs-5"></i>
                            <i className="bi bi-moon fs-5"></i>
                            <div className="dropdown">
                                <img
                                    src={userInfo.avatar || "https://via.placeholder.com/40"}
                                    alt="profile"
                                    className="rounded-circle"
                                    width="40"
                                    height="40"
                                    role="button"
                                    data-bs-toggle="dropdown"
                                />
                                <ul className="dropdown-menu dropdown-menu-end">
                                    <li>
                                        <Link className="dropdown-item" to="/my-posts">
                                            My Posts
                                        </Link>
                                    </li>
                                    <li>
                                        <button className="dropdown-item" onClick={handleLogout}>
                                            Logout
                                        </button>
                                    </li>
                                </ul>
                            </div>
                        </>
                    )}
                </div>
            </nav>

            {/* Modal for posting hackathon */}
            {showModal && (
                <PostHackathon
                    userInfo={userInfo}
                    onClose={() => setShowModal(false)}
                />
            )}
        </>
    );
}

export default Navbar;
