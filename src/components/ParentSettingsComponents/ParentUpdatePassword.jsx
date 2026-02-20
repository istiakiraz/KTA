import React from "react";
import Container from "../Common/Container";
import { useForm } from "react-hook-form";
import { Camera } from "lucide-react";
import PasswordModalManager from "./PasswordModalManager";

const accountInfo = {
  name: "Savannah Nguyen",
  email: "jessica.hanson@example.com",
  phone: "+1 (555) 123-4567",
};

export default function ParentUpdatePassword() {
  // const [isModalOpen, setIsModalOpen] = useState(false);
  const {
    register,
    // handleSubmit,
    formState: { errors },
  } = useForm();

  // const onSubmit = (data) => {
  //   console.log(data);
  // };

  return (
    <div className="w-full bg-white">
      <Container>
        <div className="p-8 rounded-3xl border border-[#C4CDD5]">
          <div className="">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-2xl font-semibold text-gray-900 mb-1">
                Parent Account Information
              </h1>
              <p className="text-lg text-[#4A5565]">
                Manage your personal details and login information.
              </p>
            </div>

            {/* Profile Photo */}
            <div className="mb-8 flex items-center gap-6">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop"
                  alt="Profile"
                  className="w-24 h-24 rounded-full object-cover"
                />
                <button className="absolute hidden bottom-0 right-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-700 transition-colors">
                  <Camera />
                </button>
              </div>
              <button className="text-sm hidden text-gray-700 hover:text-gray-900 transition-colors">
                Change Photo
              </button>
            </div>

            {/* Form */}
            <form className="space-y-6">
              {/* Name Field */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-base font-medium text-Primary mb-2"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  {...register("name", { required: "Name is required" })}
                  placeholder={accountInfo?.name}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Email Field (Read-only) */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-base font-medium text-Primary mb-2"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  {...register("email")}
                  placeholder={accountInfo?.email}
                  readOnly
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-600 cursor-not-allowed"
                />
                <p className="mt-2 text-xs text-gray-500">
                  Your email cannot be changed for security reasons.
                </p>
              </div>

              {/* Phone Number Field */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-base font-medium text-Primary mb-2"
                >
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  {...register("phone", {
                    required: "Phone number is required",
                  })}
                  placeholder={accountInfo?.phone}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                />
                {errors.phone && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors?.phone?.message}
                  </p>
                )}
              </div>

              {/* Password Section */}
              {/* <div>
                <label className="block text-base font-medium text-Primary mb-2">
                  Password
                </label> */}
              {/* <button
                  type="button"
                  onClick={handlePasswordUpdate}
                  className="px-6 py-3 bg-gray-900 text-white text-sm font-medium rounded-lg cursor-pointer hover:bg-gray-700 transition-colors"
                >
                  Update Password
                </button> */}
              {/* <PasswordModalManager />
              </div> */}
            </form>

            <div className="mt-6">
              <label className="block text-base font-medium text-Primary mb-2">
                Password
              </label>
              <PasswordModalManager />
            </div>
          </div>
        </div>
      </Container>

    </div>
  );
}
