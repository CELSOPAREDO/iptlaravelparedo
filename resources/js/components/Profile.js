import React, { useEffect, useState } from "react";

export default function Profile() {
    const [profile, setProfile] = useState({
        fname: "",
        lname: "",
        email: "",
        phone: "",
        address: "",
        age: "",
        country: ""
    });
    const [profiles, setProfiles] = useState([]);
    const [isCreating, setIsCreating] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(false);

    // Fetch all profiles
    const fetchProfiles = async () => {
        setLoading(true);
        try {
            const response = await axios.get('/api/profiles');
            setProfiles(response.data);
        } catch (error) {
            console.error("Error fetching profiles:", error);
        } finally {
            setLoading(false);
        }
    };

    // Handle form input changes
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        
        // For phone field, only allow numbers
        if (name === 'phone') {
            const numbersOnly = value.replace(/[^0-9]/g, '');
            setProfile(prev => ({
                ...prev,
                [name]: numbersOnly
            }));
        } else {
            setProfile(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };


    // Create new profile
    const handleCreateProfile = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await axios.post("/api/profile", profile, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            setProfiles([...profiles, response.data]);
            setProfile({
                fname: "",
                lname: "",
                email: "",
                phone: "",
                address: "",
                age: "",
                country: ""
            });
            setIsCreating(false);
            alert("Profile created successfully!");
        } catch (error) {
            console.error("Error creating profile:", error);
            alert("Error creating profile. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // Update profile
    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await axios.put(`/api/profile/${editingId}`, profile, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            setProfiles(profiles.map(p => p.id === editingId ? response.data : p));
            setProfile({
                fname: "",
                lname: "",
                email: "",
                phone: "",
                address: "",
                age: "",
                country: ""
            });
            setEditingId(null);
            alert("Profile updated successfully!");
        } catch (error) {
            console.error("Error updating profile:", error);
            alert("Error updating profile. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // Delete profile
    const handleDeleteProfile = async (id) => {
        if (!confirm("Are you sure you want to delete this profile?")) return;
        
        setLoading(true);
        try {
            await axios.delete(`/api/profile/${id}`);
            setProfiles(profiles.filter(p => p.id !== id));
            alert("Profile deleted successfully!");
        } catch (error) {
            console.error("Error deleting profile:", error);
            alert("Error deleting profile. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // Start editing profile
    const startEdit = (profileData) => {
        setProfile(profileData);
        setEditingId(profileData.id);
        setIsCreating(false);
    };

    // Cancel editing/creating
    const cancelForm = () => {
        setProfile({
            fname: "",
            lname: "",
            email: "",
            phone: "",
            address: "",
            age: "",
            country: ""
        });
        setIsCreating(false);
        setEditingId(null);
    };

    // Load profiles on component mount
    useEffect(() => {
        fetchProfiles();
    }, []);

    return (
        <div className="profile-container">
            <div className="profile-header">
                <h2>Profile Management</h2>
                <button 
                    className="btn btn-success"
                    onClick={() => setIsCreating(true)}
                    disabled={loading || isCreating || editingId}
                >
                    Create New Profile
                </button>
            </div>

            {/* Create/Edit Form */}
            {(isCreating || editingId) && (
                <div className="profile-form-section">
                    <h3>{editingId ? 'Edit Profile' : 'Create New Profile'}</h3>
                    <form onSubmit={editingId ? handleUpdateProfile : handleCreateProfile} className="profile-form">
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="fname">First Name</label>
                                <input
                                    type="text"
                                    id="fname"
                                    name="fname"
                                    value={profile.fname}
                                    onChange={handleInputChange}
                                    className="form-control"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="lname">Last Name</label>
                                <input
                                    type="text"
                                    id="lname"
                                    name="lname"
                                    value={profile.lname}
                                    onChange={handleInputChange}
                                    className="form-control"
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={profile.email}
                                onChange={handleInputChange}
                                className="form-control"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="phone">Phone Number</label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={profile.phone}
                                onChange={handleInputChange}
                                className="form-control"
                                placeholder="Enter numbers only"
                                pattern="[0-9]*"
                                inputMode="numeric"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="address">Address</label>
                            <textarea
                                id="address"
                                name="address"
                                value={profile.address}
                                onChange={handleInputChange}
                                className="form-control"
                                rows="3"
                                placeholder="Enter your full address..."
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="age">Age</label>
                                <input
                                    type="number"
                                    id="age"
                                    name="age"
                                    value={profile.age}
                                    onChange={handleInputChange}
                                    className="form-control"
                                    min="1"
                                    max="120"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="country">Country</label>
                                <select
                                    id="country"
                                    name="country"
                                    value={profile.country}
                                    onChange={handleInputChange}
                                    className="form-control"
                                >
                                    <option value="">Select Country</option>
                                    <option value="Philippines">Philippines</option>
                                    <option value="United States">United States</option>
                                    <option value="Canada">Canada</option>
                                    <option value="United Kingdom">United Kingdom</option>
                                    <option value="Australia">Australia</option>
                                    <option value="Germany">Germany</option>
                                    <option value="France">France</option>
                                    <option value="Japan">Japan</option>
                                    <option value="South Korea">South Korea</option>
                                    <option value="Singapore">Singapore</option>
                                    <option value="Malaysia">Malaysia</option>
                                    <option value="Thailand">Thailand</option>
                                    <option value="Indonesia">Indonesia</option>
                                    <option value="Vietnam">Vietnam</option>
                                    <option value="India">India</option>
                                    <option value="China">China</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-actions">
                            <button 
                                type="submit" 
                                className="btn btn-success"
                                disabled={loading}
                            >
                                {loading ? (editingId ? 'Updating...' : 'Creating...') : (editingId ? 'Update Profile' : 'Create Profile')}
                            </button>
                            <button 
                                type="button" 
                                className="btn btn-secondary"
                                onClick={cancelForm}
                                disabled={loading}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Profiles List */}
            <div className="profiles-list">
                <h3>All Profiles ({profiles.length})</h3>
                {loading && profiles.length === 0 ? (
                    <div className="loading">Loading profiles...</div>
                ) : profiles.length === 0 ? (
                    <div className="no-profiles">No profiles found. Create your first profile!</div>
                ) : (
                    <div className="profiles-grid">
                        {profiles.map((profileItem) => (
                            <div key={profileItem.id} className="profile-card">
                                <div className="profile-card-header">
                                    <h4>{profileItem.fname} {profileItem.lname}</h4>
                                    <div className="profile-actions">
                                        <button 
                                            className="btn btn-sm btn-primary"
                                            onClick={() => startEdit(profileItem)}
                                            disabled={loading || isCreating || editingId}
                                        >
                                            Edit
                                        </button>
                                        <button 
                                            className="btn btn-sm btn-danger"
                                            onClick={() => handleDeleteProfile(profileItem.id)}
                                            disabled={loading}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                                <div className="profile-card-body">
                                    <p><strong>Email:</strong> {profileItem.email || 'Not provided'}</p>
                                    <p><strong>Phone:</strong> {profileItem.phone || 'Not provided'}</p>
                                    <p><strong>Address:</strong> {profileItem.address || 'Not provided'}</p>
                                    <p><strong>Age:</strong> {profileItem.age || 'Not provided'}</p>
                                    <p><strong>Country:</strong> {profileItem.country || 'Not provided'}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
