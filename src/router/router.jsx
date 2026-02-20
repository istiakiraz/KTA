import { createBrowserRouter, Link, Navigate } from "react-router-dom";
import ParentOnboarding from "../layout/ParentDashboardLayout/ParentOnboardingLayout";
import ParentDashboardLayout from "../layout/ParentDashboardLayout/ParentDashboardLayout";
import AuthLayout from "../layout/AuthLayout/AuthLayout";
import Register from "../pages/Authentication/Register/Register";
import Join from "../pages/Authentication/Onboard/Join";
import Success from "../pages/Authentication/Onboard/Success";
import OnBoardForm from "../pages/Authentication/Onboard/OnBoard/OnBoardForm";
import ParentLandingPage from "../pages/ParentDashBoard/ParentLandingPage/ParentLandingPage";
import HelpAndSupportPage from "../pages/ParentDashBoard//HelpAndSupportPage/HelpAndSupportPage";
import SupportMessageDetailsPage from "../pages/ParentDashBoard/HelpAndSupportPage/SupportMessageDetailsPage";
import PoliciesGuidelinesPage from "../pages/ParentDashBoard/PoliciesGuidelinesPage/PoliciesGuidelinesPage";
import ResourceLibraryPage from "../pages/ParentDashBoard/ResourceLibraryPage/ResourceLibraryPage";
import ResourceLibraryDetailsPage from "../pages/ParentDashBoard/ResourceLibraryPage/ResourceLibraryDetailsPage";
import SubscriptionPage from "../pages/ParentDashBoard/SubscriptionPage/SubscriptionPage";
import TokenWalletPage from "../pages/ParentDashBoard/TokenWalletPage/TokenWalletPage";
import ConsentPage from "../pages/ParentDashBoard/ConsentPage";
import AllPages from "../pages/AllPages/AllPages";
import Enrolled from "../pages/ParentDashBoard/EnrolledPages/Enrolled";
import LearningProgressSwitcher from "../pages/ParentDashBoard/EnrolledPages/LearningProgressSwitcher";
import ViewMyChildStudentLesson from "../pages/ParentDashBoard/EnrolledPages/ViewMyChildStudentLesson";
import LearningProgressBlocks from "../pages/ParentDashBoard/EnrolledPages/LearningProgressBlocks";
import ParentSettingPage from "../pages/ParentDashBoard/ParentSettingsPage/ParentSettingPage";
import ParentEditLearnersPage from "../pages/ParentDashBoard/ParentSettingsPage/ParentEditLearnersPage";
import KindomThinkersAcademyDetailsPage from "../pages/ParentDashBoard/KindomThinkersAcademyDetailsPage/KindomThinkersAcademyDetailsPage";
import IProjectProgramDetailsPage from "../pages/ParentDashBoard/IProjectProgramDetailsPage/IProjectProgramDetailsPage";
import BuildYourIProjectStepManage from "../components/IProjectProgramDetailsComponents/BuildYourIProjectComponents/BuildYourIProjectStepManage";

export const router = createBrowserRouter([
  {
    path: "*",
    element: (
      <div className="text-center flex-col bg-primary/10 flex items-center justify-center h-screen  ">
        <p className="text-8xl font-extrabold  mb-16 text-primary">404</p>
        <Link to="/" className="border-2 border-primary p-4 ">
          {" "}
          Go to home page
        </Link>
      </div>
    ),
  },

  {
    path: "/all-pages",
    element: <AllPages />,
  },

  //============ Auth Route =================

  {
    path: "/",
    element: <Navigate to="/auth/register" replace />,
  },

  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <Navigate replace to="/auth/register" />,
      },
      {
        path: "register",
        element: <Register />,
      },
    ],
  },

  //============ Parent Dashboard =================

  {
    path: "/parent",
    children: [
      {
        element: <ParentOnboarding />,
        children: [
          {
            index: true,
            element: <Navigate replace to="/parent/join-now" />,
          },
          {
            path: "join-now",
            element: <Join />,
          },

          {
            path: "success",
            element: <Success />,
          },
          {
            path: "on-board",
            element: <OnBoardForm />,
          },
        ],
      },
      {
        element: <ParentDashboardLayout />,
        children: [
          { index: true, element: <Navigate replace to="/parent/dashboard" /> },

          {
            path: "dashboard",
            element: <ParentLandingPage />,
          },
          {
            path: "help-and-support",
            element: <HelpAndSupportPage />,
          },
          {
            path: "support-message-details",
            element: <SupportMessageDetailsPage />,
          },
          {
            path: "policies",
            element: <PoliciesGuidelinesPage />,
          },
          {
            path: "resources",
            element: <ResourceLibraryPage />,
          },
          {
            path: "resources-details",
            element: <ResourceLibraryDetailsPage />,
          },
          {
            path: "subscription",
            element: <SubscriptionPage />,
          },
          {
            path: "token-wallet",
            element: <TokenWalletPage />,
          },
          {
            path: "consent",
            element: <ConsentPage />,
          },
          {
            path: "enrolled",
            element: <Enrolled />,
          },
          {
            path: "my-child-learning-progress",
            element: <LearningProgressSwitcher />,
          },
          {
            path: "view-my-child-student-lesson",
            element: <ViewMyChildStudentLesson />,
          },
          {
            path: "learning-progress-blocks",
            element: <LearningProgressBlocks />,
          },
          {
            path: "settings",
            element: <ParentSettingPage />,
          },
          {
            path: "edit-learner",
            element: <ParentEditLearnersPage />,
          },
          {
            path: "kingdom-thinkers-academy-details",
            element: <KindomThinkersAcademyDetailsPage />,
          },
          {
            path: "iproject-program-details",
            element: <IProjectProgramDetailsPage/>
          },
          {
            path: 'iproject-details-create-project',
            element: <BuildYourIProjectStepManage/>
          }
        ],
      },
    ],
  },
]);
