import React, { useState } from "react";
import Container from "../Common/Container";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import LefSVG from "../Svg/LefSVG";
import { TriangleAlert } from "lucide-react";

export default function ParentEditLearners() {
  const [profilePhoto, setProfilePhoto] = useState(null);

  // Placeholder data - subjects now have selected property
  const placeholderData = {
    learnerName: "Sarah Jones",
    dobMonth: "07",
    dobDay: "December",
    dobYear: "2019",
    age: "5 years old",
    subjects: [
      { name: "Math", selected: true },
      { name: "History", selected: true },
      { name: "Science", selected: true },
      { name: "Physics", selected: true },
      { name: "Physical Education", selected: true },
      { name: "Art", selected: false },
      { name: "Music", selected: false },
      { name: "English", selected: false },
    ],
    learnerEmail: "sarah.jones@example.com",
    enableLogin: false,
  };

  const { register, handleSubmit, watch, setValue } = useForm({
    defaultValues: placeholderData,
  });

  const subjects = watch("subjects");
  const dobMonth = watch("dobMonth");
  const dobDay = watch("dobDay");
  const dobYear = watch("dobYear");
  const enableLogin = watch("enableLogin");

  // Dropdown options
  const months = [
    { value: "01", label: "01" },
    { value: "02", label: "02" },
    { value: "03", label: "03" },
    { value: "04", label: "04" },
    { value: "05", label: "05" },
    { value: "06", label: "06" },
    { value: "07", label: "07" },
    { value: "08", label: "08" },
    { value: "09", label: "09" },
    { value: "10", label: "10" },
    { value: "11", label: "11" },
    { value: "12", label: "12" },
  ];

  const days = [
    { value: "January", label: "January" },
    { value: "February", label: "February" },
    { value: "March", label: "March" },
    { value: "April", label: "April" },
    { value: "May", label: "May" },
    { value: "June", label: "June" },
    { value: "July", label: "July" },
    { value: "August", label: "August" },
    { value: "September", label: "September" },
    { value: "October", label: "October" },
    { value: "November", label: "November" },
    { value: "December", label: "December" },
  ];

  const years = [
    { value: "2024", label: "2024" },
    { value: "2023", label: "2023" },
    { value: "2022", label: "2022" },
    { value: "2021", label: "2021" },
    { value: "2020", label: "2020" },
    { value: "2019", label: "2019" },
    { value: "2018", label: "2018" },
    { value: "2017", label: "2017" },
    { value: "2016", label: "2016" },
    { value: "2015", label: "2015" },
  ];

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePhoto(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleSubject = (index) => {
    const updatedSubjects = [...subjects];
    updatedSubjects[index].selected = !updatedSubjects[index].selected;
    setValue("subjects", updatedSubjects);
  };

  const onSubmit = (data) => {
    const formData = {
      ...data,
      profilePhoto: profilePhoto,
    };
    console.log(formData);
  };

  return (
    <div className="bg-white w-full py-20">
      <Container>
        <div className="">
          <Link
            to={"/parent/settings"}
            className="text-gray-800 hover:text-blue-600 text-base mb-4 flex items-center gap-1 transition-colors"
          >
            ← Back to Settings
          </Link>

          <h1 className="text-3xl font-medium mb-2">Edit Learner</h1>
          <p className="text-gray-600 text-lg mb-8">
            Update learner details, login access, community preferences, and
            profile settings.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Learners Account Information */}
            <div className="bg-white rounded-2xl p-8 border border-[#C4CDD5] shadow-sm">
              <h2 className="text-xl font-semibold mb-1">
                Learners Account Information
              </h2>
              <p className="text-base text-gray-600 mb-6">
                Manage your children's profile, details and login information.
              </p>

              <div className="flex items-center gap-4 mb-6">
                <div className="relative">
                  <div className="w-16 h-16 bg-linear-to-br from-green-200 to-blue-200 rounded-full flex items-center justify-center overflow-hidden">
                    {profilePhoto ? (
                      <img
                        src={profilePhoto}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-18 h-218 bg-white rounded-full shadow-sm flex items-center justify-center p-3 text-green-500">
                        <LefSVG />
                      </div>
                    )}
                  </div>
                  <input
                    type="file"
                    id="photoUpload"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="hidden"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => document.getElementById("photoUpload").click()}
                  className="text-gray-500 text-base border border-gray-500 py-2.5 px-5 rounded-xl font-medium "
                >
                  Change Photo
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-base font-medium text-gray-700 mb-2">
                    Learner Name
                  </label>
                  <input
                    {...register("learnerName")}
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  />
                </div>

                <div>
                  <label className="block text-base font-medium text-gray-700 mb-2">
                    Date of Birth
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    <Select
                      value={dobMonth}
                      onValueChange={(value) => setValue("dobMonth", value)}
                    >
                      <SelectTrigger className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
                        <SelectValue placeholder="Month" />
                      </SelectTrigger>
                      <SelectContent>
                        {months.map((month) => (
                          <SelectItem key={month.value} value={month.value}>
                            {month.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <Select
                      value={dobDay}
                      onValueChange={(value) => setValue("dobDay", value)}
                    >
                      <SelectTrigger className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
                        <SelectValue placeholder="Day" />
                      </SelectTrigger>
                      <SelectContent>
                        {days.map((day) => (
                          <SelectItem key={day.value} value={day.value}>
                            {day.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <Select
                      value={dobYear}
                      onValueChange={(value) => setValue("dobYear", value)}
                    >
                      <SelectTrigger className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
                        <SelectValue placeholder="Year" />
                      </SelectTrigger>
                      <SelectContent>
                        {years.map((year) => (
                          <SelectItem key={year.value} value={year.value}>
                            {year.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="block text-base font-medium text-gray-700 mb-2">
                    Age
                  </label>
                  <input
                    {...register("age")}
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500"
                  />
                </div>

                <div>
                  <label className="block text-base font-medium text-gray-700 mb-2">
                    Subjects / Interests
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {subjects.map((subject, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => toggleSubject(index)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                          subject.selected
                            ? "bg-blue-100 text-blue-700 border border-blue-200"
                            : "bg-gray-100 text-gray-700 border border-gray-200"
                        }`}
                      >
                        {subject.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Learner Login Access */}
            <div className="bg-white rounded-2xl p-8 border border-[#C4CDD5] shadow-sm">
              <h2 className="text-xl font-semibold mb-1">
                Learner Login Access
              </h2>
              <p className="text-base text-gray-600 mb-6">
                Create an account login for your child to access their learner
                dashboard.
              </p>

              <div>
                <label className="block text-base font-medium text-gray-700 mb-2">
                  Learner Email (Optional)
                </label>
                <div className="flex gap-2">
                  <input
                    {...register("learnerEmail")}
                    type="email"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  />
                  <button
                    type="button"
                    className="px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors font-medium"
                  >
                    Verify Email
                  </button>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  If added, learning notifications and reminders will also be
                  sent to this email.
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-700">
                    Enable Learner Login
                  </p>
                  <p className="text-xs text-gray-500">
                    Give this learner their own login access
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setValue("enableLogin", !enableLogin)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    enableLogin ? "bg-blue-600" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      enableLogin ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Community Preferences */}
            <div className="bg-white rounded-2xl p-8 border border-[#C4CDD5] shadow-sm">
              <h2 className="text-xl font-semibold mb-1">
                Community Preferences
              </h2>
              <p className="text-base text-gray-600 mb-6">
                Manage how your learner appears and interacts inside the
                community.
              </p>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-start gap-3">
                  <div className="w-22 h-22 bg-white rounded-full shadow-sm flex items-center justify-center p-3 text-green-500">
                    <LefSVG />
                  </div>
                  <div>
                    <p className="text-lg font-medium text-gray-900">
                      Open Community Settings
                    </p>
                    <p className="text-base text-gray-500">
                      Adjust community visibility, connection, messaging
                      permissions, and profile preferences for this learner.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  className="w-10 h-10 flex items-center justify-center bg-blue-100 rounded-full shrink-0"
                >
                  <span className="text-blue-600">→</span>
                </button>
              </div>
            </div>

            {/* Delete Learner */}
            <div className="bg-white rounded-2xl p-8 border border-[#C4CDD5] shadow-sm">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-red-600">
                    <TriangleAlert className="size-5" />
                  </span>
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    Delete Learner
                  </h2>
                  <p className="text-base text-gray-600">
                    Remove this learner from your family account.
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
              >
                Delete Learner
              </button>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3">
              <button
                type="button"
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors font-medium"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </Container>
    </div>
  );
}
