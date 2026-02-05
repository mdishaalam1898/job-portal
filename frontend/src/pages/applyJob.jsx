import { useState } from "react";
import { auth } from "../firebase/firebase.config";

const ApplyJob = ({ jobId }) => {
  const [resume, setResume] = useState(null);

  const applyJob = async () => {
    if (!auth.currentUser) {
      alert("Login first");
      return;
    }

    if (!resume) {
      alert("Upload resume");
      return;
    }

    const token = await auth.currentUser.getIdToken();
    const formData = new FormData();
    formData.append("resume", resume);

    const res = await fetch(
      `http://localhost:3000/api/applications/${jobId}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      }
    );

    const data = await res.json();
    alert(data.message);
  };

  return (
    <>
      <input type="file" onChange={(e) => setResume(e.target.files[0])} />
      <button onClick={applyJob}>Apply</button>
    </>
  );
};

export default ApplyJob;
