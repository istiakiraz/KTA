import React from "react";
import ParentSettingsTopBanner from "../../../components/ParentSettingsComponents/ParentSettingsTopBanner";
import ParentUpdatePassword from "../../../components/ParentSettingsComponents/ParentUpdatePassword";
import ParentManageLearners from "../../../components/ParentSettingsComponents/ParentManageLearners";
import CommunityProfilePreference from "../../../components/ParentSettingsComponents/CommunityProfilePreference";

export default function ParentSettingPage() {
  return (
    <div>
      <ParentSettingsTopBanner />
      <div className="py-20 space-y-8">
        <ParentUpdatePassword />
        <ParentManageLearners />
        <CommunityProfilePreference />
      </div>
    </div>
  );
}
