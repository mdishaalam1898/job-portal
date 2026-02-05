import CreatableSelect from "react-select/creatable";

const skillOptions = [
  { value: "HTML", label: "HTML" },
  { value: "CSS", label: "CSS" },
  { value: "JavaScript", label: "JavaScript" },
  { value: "Reactjs", label: "Reactjs" },
  { value: "Nodejs", label: "Nodejs" },
  { value: "Expressjs", label: "Expressjs" },
  { value: "Redux", label: "Redux" },
  { value: "Tailwind CSS", label: "Tailwind CSS" },
  { value: "MongoDB", label: "MongoDB" },
  { value: "SQL", label: "SQL" },
  { value: "Firebase ", label: "Firebase " },
  { value: "Azure", label: "Azure" },
  { value: "AWS", label: "AWS" },
  { value: "REST APIs ", label: "REST APIs " },
  { value: "Git ", label: "Git " },

];

const JobForm = ({
  register,
  handleSubmit,
  onSubmit,
  skills,
  setSkills,
  watch,
  submitText = "Submit",
  successMessage,
  disablePosterFields = false,
}) => {
  const logoUrl = watch?.("companyLogo");

  return (
    <>
      {successMessage && (
        <div className="mb-4 rounded bg-green-100 text-green-700 px-4 py-3">
          {successMessage}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
       

        {/* JOB + COMPANY */}
        <div className="grid md:grid-cols-2 gap-4">
          <input
            {...register("jobTitle")}
            placeholder="Job Title"
            className="border p-2 rounded"
          />
          <input
            {...register("companyName")}
            placeholder="Company Name"
            className="border p-2 rounded"
          />
        </div>

        {/*  COMPANY LOGO */}
        <div>
          <input
            {...register("companyLogo")}
            placeholder="Company Logo URL"
            className="border p-2 rounded w-full"
          />
          {logoUrl && (
            <img
              src={logoUrl}
              alt="logo"
              className="h-16 mt-2 object-contain border rounded p-2"
              onError={(e) => (e.target.style.display = "none")}
            />
          )}
        </div>

        {/*  SALARY */}
        <div className="grid md:grid-cols-2 gap-4">
          <input
            {...register("minPrice")}
            placeholder="Min Salary"
            className="border p-2 rounded"
          />
          <input
            {...register("maxPrice")}
            placeholder="Max Salary"
            className="border p-2 rounded"
          />
        </div>

        {/*  TYPE + LOCATION */}
        <div className="grid md:grid-cols-3 gap-4">
          <select
            {...register("employmentType")}
            className="border p-2 rounded"
          >
            <option value="">Employment Type</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
           
          </select>

          <select {...register("salaryType")} className="border p-2 rounded">
            <option value="">Salary Type</option>
            <option value="Hourly">Hourly</option>
            <option value="Monthly">Monthly</option>
            <option value="Yearly">Yearly</option>
          </select>

          <input
            {...register("jobLocation")}
            placeholder="Location"
            className="border p-2 rounded"
          />
        </div>

        {/*  EXPERIENCE */}
        <select
          {...register("experienceLevel")}
          className="border p-2 rounded w-full"
        >
          <option value="">Experience Level</option>
          <option value="Junior">Junior</option>
          <option value="Mid">Mid-Level</option>
          <option value="Senior">Senior</option>
          <option value="Senior">Entry-Level</option>
          <option value="Senior">Fresher</option>
        </select>

        {/*  POSTING DATE */}
        <div>
          <label className="block text-sm font-medium mb-1">Posting Date</label>
          <input
            type="date"
            {...register("postingDate")}
            className="border p-2 rounded w-full"
          />
        </div>

        {/*  SKILLS */}
        <CreatableSelect
          isMulti
          options={skillOptions}
          value={skills}
          onChange={setSkills}
        />

        {/*  DESCRIPTION */}
        <textarea
          {...register("description")}
          rows={4}
          placeholder="Job Description"
          className="border p-2 rounded w-full"
        />

        <button className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">
          {submitText}
        </button>
      </form>
    </>
  );
};

export default JobForm;
