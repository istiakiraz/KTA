import React, { useState } from "react";
import Container from "../Common/Container";
import { useForm } from "react-hook-form";
import profile from "../../assets/Img/Courses03.png";
import cover from "../../assets/Img/groupImage.png";

export default function CommunityProfilePreference() {
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [coverPhoto, setCoverPhoto] = useState(null);

  const { register, handleSubmit, watch, setValue } = useForm({
    defaultValues: {
      allowConnectionRequests: false,
      allowDirectMessages: false,
      showProfileInSearch: false,
    },
  });

  // Only watch what's absolutely necessary for character count
  const shortBio = watch("shortBio");

  // Watch toggles for controlled switches
  const allowConnectionRequests = watch("allowConnectionRequests");
  const allowDirectMessages = watch("allowDirectMessages");
  const showProfileInSearch = watch("showProfileInSearch");

  const handleProfilePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePhoto(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCoverPhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCoverPhoto(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = (data) => {
    const formData = {
      ...data,
      profilePhoto,
      coverPhoto,
    };
    console.log(formData);
  };

  const handleDeleteAccount = () => {
    // Handle account deletion logic
    console.log("Delete account clicked");
  };

  return (
    <div className="bg-white w-full">
      <Container>
        <div className="bg-white w-full">
          <div className="space-y-6">
            {/* Community Profile & Preferences Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Profile Section */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-1">
                  Community Profile & Preferences
                </h2>
                <p className="text-base text-gray-600 mb-6">
                  Customize how you appear in the community and control
                  interaction settings.
                </p>

                {/* Profile Photo */}
                <div className="mb-6">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="w-18 h-18 rounded-full overflow-hidden bg-gray-200">
                        {profilePhoto ? (
                          <img
                            src={profilePhoto}
                            alt="Profile"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <img
                            src={profile}
                            alt="Profile placeholder"
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <input
                        type="file"
                        id="profilePhotoUpload"
                        accept="image/*"
                        onChange={handleProfilePhotoChange}
                        className="hidden"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        document.getElementById("profilePhotoUpload").click()
                      }
                      className="text-gray-500 border border-gray-500 py-2.5 px-5 rounded-xl hover:bg-gray-200 text-base font-medium duration-300 transition-all"
                    >
                      Change Photo
                    </button>
                  </div>
                </div>

                {/* Cover Photo */}
                <div className="mb-6">
                  <label className="block text-base font-medium text-gray-900 mb-2">
                    Cover Photo
                  </label>
                  <div className="relative w-full h-70 rounded-lg overflow-hidden bg-gray-200">
                    {coverPhoto ? (
                      <img
                        src={coverPhoto}
                        alt="Cover"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src={cover}
                        alt="Cover placeholder"
                        className="w-full h-full object-cover"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        document.getElementById("coverPhotoUpload").click()
                      }
                      className="absolute bottom-3 right-3 px-4 py-1.5 bg-blue-600 text-white text-base rounded-md hover:bg-blue-700 transition-colors"
                    >
                      Change Cover Photo
                    </button>
                    <input
                      type="file"
                      id="coverPhotoUpload"
                      accept="image/*"
                      onChange={handleCoverPhotoChange}
                      className="hidden"
                    />
                  </div>
                </div>

                {/* Short Bio */}
                <div className="mb-6">
                  <label className="block text-base font-medium text-gray-900 mb-2">
                    Short Bio
                  </label>
                  <input
                    {...register("shortBio", { maxLength: 120 })}
                    type="text"
                    placeholder="Passionate about education and lifelong learning"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-base"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    {shortBio?.length || 0}/120 characters
                  </p>
                </div>

                {/* About Me */}
                <div className="mb-6">
                  <label className="block text-base font-medium text-gray-900 mb-2">
                    About Me
                  </label>
                  <textarea
                    {...register("aboutMe")}
                    rows={4}
                    placeholder="Share more about yourself, your interests, your learning journey, etc."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-base resize-none"
                  />
                </div>

                {/* Community Interaction Settings */}
                <div className=" border-t border-t-gray-200 py-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-6">
                    Community Interaction Settings
                  </h2>

                  <div className="space-y-5">
                    {/* Allow connection requests */}
                    <div className="flex items-start justify-between p-4 bg-[#F9FAFB] border border-[#DFE3E8] rounded-xl">
                      <div className="flex-1">
                        <p className="text-base font-medium text-gray-900 mb-1">
                          Allow other parents to send me connection requests
                        </p>
                        <p className="text-base text-gray-600">
                          Other parents can request to connect with you in the
                          community.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setValue(
                            "allowConnectionRequests",
                            !allowConnectionRequests,
                          )
                        }
                        className={`ml-4 relative inline-flex h-6 w-11 items-center rounded-full transition-colors shrink-0 ${
                          allowConnectionRequests
                            ? "bg-blue-600"
                            : "bg-gray-300"
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            allowConnectionRequests
                              ? "translate-x-6"
                              : "translate-x-1"
                          }`}
                        />
                      </button>
                    </div>

                    {/* Allow direct messages */}
                    <div className="flex items-start justify-between p-4 bg-[#F9FAFB] border border-[#DFE3E8] rounded-xl">
                      <div className="flex-1">
                        <p className="text-base font-medium text-gray-900 mb-1">
                          Allow community members to send direct messages
                        </p>
                        <p className="text-base text-gray-600">
                          Community members can send you private messages.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setValue("allowDirectMessages", !allowDirectMessages)
                        }
                        className={`ml-4 relative inline-flex h-6 w-11 items-center rounded-full transition-colors shrink-0 ${
                          allowDirectMessages ? "bg-blue-600" : "bg-gray-300"
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            allowDirectMessages
                              ? "translate-x-6"
                              : "translate-x-1"
                          }`}
                        />
                      </button>
                    </div>

                    {/* Show profile in search */}
                    <div className="flex items-start justify-between p-4 bg-[#F9FAFB] border border-[#DFE3E8] rounded-xl">
                      <div className="flex-1">
                        <p className="text-base font-medium text-gray-900 mb-1">
                          Show my profile in community search
                        </p>
                        <p className="text-base text-gray-600">
                          Make your profile discoverable when others search the
                          community.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setValue("showProfileInSearch", !showProfileInSearch)
                        }
                        className={`ml-4 relative inline-flex h-6 w-11 items-center rounded-full transition-colors shrink-0 ${
                          showProfileInSearch ? "bg-blue-600" : "bg-gray-300"
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            showProfileInSearch
                              ? "translate-x-6"
                              : "translate-x-1"
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium text-base"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-medium text-base"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            </form>

            {/* Delete Parent Account - Outside Form */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                  <svg
                    className="w-5 h-5 text-red-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                  </svg>
                </div>
                <div className="flex-1">
                  <h2 className="text-lg font-semibold text-gray-900 mb-1">
                    Delete Parent Account
                  </h2>
                  <p className="text-base text-gray-600 mb-4">
                    Permanently remove your entire account and all associated
                    learners. Deleting your account will remove all learners,
                    settings, and data. This action cannot be undone.
                  </p>
                  <button
                    type="button"
                    onClick={handleDeleteAccount}
                    className="px-4 py-2 bg-red-600 text-white text-base rounded-lg hover:bg-red-700 transition-colors font-medium"
                  >
                    Delete My Account
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
