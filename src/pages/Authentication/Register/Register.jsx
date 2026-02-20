import { Button } from "@/components/ui/button";
import ProfileSvg from "../../../components/Svg/ProfileSvg";
import RightArrowSvg from "../../../components/Svg/RightArrowSvg";
import GroupSvg from "../../../components/Svg/GroupSvg";
import SchoolSvg from "../../../components/Svg/SchoolSvg";
import TeacherSvg from "../../../components/Svg/TeacherSvg";
import { Link } from "react-router-dom";

export default function Register() {
  return (
    <section className="w-11/12 mx-auto py-16 lg:pb-32 max-w-3xl">
      {/* Main Heading */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Welcome to KTA+</h1>
        <p className="text-xl text-gray-600">
          Faith-centred learning for families, educators, and learning
          communities. Access your learning space, manage enrollments, or build
          your community.
        </p>
      </div>

      {/* Parent Registration Section */}
      <div className=" border border-gray-200 rounded-2xl p-8 ">
        {/* Section Title */}
        <div className="mb-8 flex gap-5 items-center">
          <div className=" p-4 rounded-2xl w-fit bg-[#DBEAFE]">
            <ProfileSvg />
          </div>
          <div>
            <h2 className="text-2xl font-medium mb-2">Parents & Families</h2>
            <p className="text-gray-600">
              For families enrolled in KTA+ programs.
            </p>
          </div>
        </div>

        {/* Capabilities List */}
        <div className="mb-8">
          <h3 className="text-lg  text-gray-600 mb-4">Capabilities</h3>
          <ul className="space-y-3  *:text-gray-600">
            <li className="flex gap-1 w-full -ml-2 items-center">
              <RightArrowSvg />
              <span>Manage children & enrolments</span>
            </li>
            <li className="flex gap-1 w-full -ml-2 items-center">
              <RightArrowSvg className="text-blue-500" />
              <span>Access programs & learning resources</span>
            </li>
            <li className="flex gap-1 w-full -ml-2 items-center">
              <RightArrowSvg className="text-blue-500" />
              <span>View schedules and announcements</span>
            </li>
            <li className="flex gap-1 w-full -ml-2 items-center">
              <RightArrowSvg className="text-blue-500" />
              <span>Connect with your learning community</span>
            </li>
          </ul>
        </div>

        {/* Register Button */}
       <Link to="/parent/join-now" >
        <Button className="w-full bg-gray-200 hover:bg-gray-300 cursor-pointer text-gary-700 py-6 text-lg rounded-lg">
          Create a Parent Account
        </Button>
       </Link>

        <p className="text-sm text-center text-gray-500 mt-4">
          Accounts for parents are created through a guided onboarding process
        </p>
      </div>

      {/* Teacher section  */}
      <div className=" border border-gray-200 my-8 rounded-2xl p-8 ">
        {/* Section Title */}
        <div className="mb-8 flex gap-5 items-center">
          <div className=" p-4 rounded-2xl w-fit bg-[#E0E7FF]">
            <TeacherSvg />
          </div>
          <div>
            <h2 className="text-2xl font-medium mb-2">Teachers</h2>
            <p className="text-gray-600">
              For educators delivering learning through KTA+.
            </p>
          </div>
        </div>

        {/* Premium Program Teachers Section */}

        <p className="text-gray-600 mb-4">
          This platform supports two distinct teacher roles:
        </p>
        <div className="border border-gray-200 bg-gray-50 rounded-2xl p-8 mb-8">
          {/* Section Title */}
          <div className="mb-8 flex gap-5 items-center">
            <div>
              <h2 className="text-xl font-medium mb-2">
                1. Premium Program Teachers
              </h2>
              <p className="text-gray-600">
                Premium teachers are invited by KTA+ administrators and complete
                onboarding through a private invite link.
              </p>
            </div>
          </div>

          {/* Teacher Login Button */}
          <Button className="w-full bg-white hover:bg-gray-100 cursor-pointer text-gray-700 py-6 text-lg rounded-lg">
            Teacher Login
          </Button>
        </div>

        {/* Independent Marketplace Teachers Section */}
        <div className="border border-gray-200 bg-gray-50 rounded-2xl p-8 mb-8">
          {/* Section Title */}
          <div className="mb-8 flex gap-5 items-center">
            <div>
              <h2 className="text-xl font-medium mb-2">
                2. Independent Marketplace Teachers
              </h2>
              <p className="text-gray-600">
                Teach independently by creating and selling courses on the KTA+
                marketplace.
              </p>
            </div>
          </div>

          {/* Apply Button */}
          <Button className="w-full bg-white hover:bg-gray-100 cursor-pointer text-gray-700 py-6 text-lg rounded-lg">
            Apply as a Marketplace Teacher
          </Button>
        </div>
      </div>

      {/* Co-ops Section */}
      <div className="border border-gray-200 rounded-2xl p-8 mb-8">
        {/* Section Title */}
        <div className="mb-8 flex gap-5 items-center">
          <div className="p-4 rounded-2xl w-fit bg-[#D0FAE5]">
            <GroupSvg /> 
          </div>
          <div>
            <h2 className="text-2xl font-medium mb-2">Co-ops</h2>
            <p className="text-gray-600">
              For parent-led learning communities and co-operating groups
            </p>
          </div>
        </div>

        {/* Capabilities List */}
        <div className="mb-8">
          <h3 className="text-lg text-gray-600 mb-4">Capabilities</h3>
          <ul className="space-y-3 *:text-gray-600">
            <li className="flex gap-1 w-full -ml-2 items-center">
              <RightArrowSvg className="text-green-500" />
              <span>Manage families & enrolled students</span>
            </li>
            <li className="flex gap-1 w-full -ml-2 items-center">
              <RightArrowSvg className="text-green-500"   />
              <span>Coordinate classes and schedules</span>
            </li>
            <li className="flex gap-1 w-full -ml-2 items-center">
              <RightArrowSvg className="text-green-500"  />
              <span>Assign teachers</span>
            </li>
            <li className="flex gap-1 w-full -ml-2 items-center">
              <RightArrowSvg className="text-green-500"  />
              <span>Access approved programs</span>
            </li>
          </ul>
        </div>

        {/* Apply Button */}
        <Button className="w-full bg-gray-200 hover:bg-gray-300 cursor-pointer text-gray-700 py-6 text-lg rounded-lg">
          Apply / Request Co-op Account
        </Button>

        <p className="text-sm text-center text-gray-500 mt-4">
          Account for co-op are created through a guided onboarding process.
        </p>
      </div>

      {/* Micro-Schools Section */}
      <div className="border border-gray-200 rounded-2xl p-8">
        {/* Section Title */}
        <div className="mb-8 flex gap-5 items-center">
          <div className="p-4 rounded-2xl w-fit bg-[#FEF3C6]">
            <SchoolSvg /> 
          </div>
          <div>
            <h2 className="text-2xl font-medium mb-2">Micro-Schools</h2>
            <p className="text-gray-600">
              For registered micro-schools and learning centers
            </p>
          </div>
        </div>

        {/* Capabilities List */}
        <div className="mb-8">
          <h3 className="text-lg text-gray-600 mb-4">Capabilities</h3>
          <ul className="space-y-3 *:text-gray-600">
            <li className="flex gap-1 w-full -ml-2 items-center">
              <RightArrowSvg className="text-orange-500"  />
              <span>Administrative dashboard</span>
            </li>
            <li className="flex gap-1 w-full -ml-2 items-center">
              <RightArrowSvg className="text-orange-500"  />
              <span>Compliance & tuition management</span>
            </li>
            <li className="flex gap-1 w-full -ml-2 items-center">
              <RightArrowSvg className="text-orange-500"  />
              <span>Teacher and student management</span>
            </li>
            <li className="flex gap-1 w-full -ml-2 items-center">
              <RightArrowSvg className="text-orange-500" />
              <span>Program oversight</span>
            </li>
          </ul>
        </div>

        {/* Apply Button */}
        <Button className="w-full bg-gray-200 hover:bg-gray-300 cursor-pointer text-gray-700 py-6 text-lg rounded-lg">
          Apply / Request Micro-School Account
        </Button>

        <p className="text-sm text-center text-gray-500 mt-4">
          Account for micro-schools are created through a guided onboarding
          process.
        </p>
      </div>

      {/* Simple Footer Note */}
      <div className="text-center mt-8 pt-6 w-11/12 mx-auto">
        <p className="text-gray-500 text-sm">
          KTA+ is built to support safe, faith-centred learning communities. All
          access is role-based and securely managed.
        </p>
      </div>
    </section>
  );
}
