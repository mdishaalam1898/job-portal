import React, { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader";
import { auth } from "../firebase/firebase.config";

const Profile = () => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!auth.currentUser) return;

      const token = await auth.currentUser.getIdToken();

      const res = await fetch("http://localhost:3000/api/users/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setProfile(data);
    };

    fetchProfile();
  }, []);

  if (!profile) {
    return <p className="text-center mt-10">Loading profile...</p>;
  }

  const joinedDate = auth.currentUser?.metadata?.creationTime
  ? new Date(auth.currentUser.metadata.creationTime).toDateString()
  : "N/A";


  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <PageHeader
        title="My Profile"
        subtitle="Manage your personal information"
        path="profile"
      />

      <div className="bg-white rounded-xl shadow p-8 space-y-4">
        <p><strong>Email:</strong> {profile.email}</p>
        <p><strong>User ID:</strong> {profile.uid}</p>
        <p><strong>Joined:</strong> {joinedDate}</p>
      </div>
    </div>
  );
};

export default Profile;
