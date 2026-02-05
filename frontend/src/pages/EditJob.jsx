import { useForm } from "react-hook-form";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import JobForm from "../components/JobForm";
import { auth } from "../firebase/firebase.config";

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { register, handleSubmit, reset } = useForm();
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:3000/api/jobs/${id}`)
      .then(res => res.json())
      .then(data => {
        reset({
          ...data,
          postingDate: data.postingDate?.split("T")[0],
        });

        setSkills(data.skills.map(s => ({ label: s, value: s })));
      });
  }, [id, reset]);

  const onSubmit = async (data) => {
    const token = await auth.currentUser.getIdToken();
    data.skills = skills.map(s => s.value);

    const res = await fetch(`http://localhost:3000/api/jobs/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      alert("Job updated successfully");
      navigate("/my-job");
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-10">
      <JobForm
        register={register}
        handleSubmit={handleSubmit}
        onSubmit={onSubmit}
        skills={skills}
        setSkills={setSkills}
        submitText="Update Job"
      />
    </div>
  );
};

export default EditJob;
