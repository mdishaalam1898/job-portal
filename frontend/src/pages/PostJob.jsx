import { useForm } from "react-hook-form";
import { useState } from "react";
import JobForm from "../components/JobForm";
import { auth } from "../firebase/firebase.config";

const PostJob = () => {
  const { register, handleSubmit, reset, watch } = useForm();
  const [skills, setSkills] = useState([]);
  const [successMessage, setSuccessMessage] = useState("");

  const onSubmit = async (data) => {
    try {
      if (!auth.currentUser) {
        alert("Please login first");
        return;
      }

      // GET FIREBASE TOKEN
      const token = await auth.currentUser.getIdToken(true);

      data.skills = skills.map((s) => s.value);
      if (!data.companyLogo) data.companyLogo = "";

      const res = await fetch("http://localhost:3000/api/jobs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // ✅ REQUIRED
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        alert(result.message || "Failed to post job");
        return;
      }

      setSuccessMessage("✅ Job posted successfully!");
      reset();
      setSkills([]);
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  return (
   
      <JobForm
        register={register}
        handleSubmit={handleSubmit}
        onSubmit={onSubmit}
        skills={skills}
        setSkills={setSkills}
        watch={watch}
        submitText="Post Job"
        successMessage={successMessage}
      />
  
  );
};

export default PostJob;
