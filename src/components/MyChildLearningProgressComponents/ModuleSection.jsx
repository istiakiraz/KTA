import { Lock, Check, Video, PlayCircle, CalendarCheck, UserCheck, Bell, Info, Clock, Download } from "lucide-react";
import Container from "../Common/Container";
import { SlArrowRight } from "react-icons/sl";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

const weeks = [
    {
        week: 1,
        title: "Introduction to Kingdom Thinking",
        description: "Explore the foundational principles of project-based learning with a Kingdom perspective.",
        status: "finished"
    },
    {
        week: 2,
        title: "The Heart of Stewardship",
        description: "Understanding our role as caretakers of God's creation and our unique talents.",
        status: "in-progress"
    },
    {
        week: 3,
        title: "Identifying Your Passion",
        description: "Discover what makes you come alive and how to align it with God's purposes.",
        status: "locked"
    },
    {
        week: 4,
        title: "Inquiry & Research Basics",
        description: "Learn how to ask deep questions and find reliable information for your project.",
        status: "locked"
    },
    {
        week: 5,
        title: "Designing for Impact",
        description: "Brainstorming and outlining the scope of your final product for maximum benefit.",
        status: "locked"
    },
    {
        week: 6,
        title: "Creative Development Phase I",
        description: "Starting the practical work on your project and troubleshooting early challenges.",
        status: "locked"
    },
    {
        week: 7,
        title: "Creative Development Phase II",
        description: "Refining your work and incorporating feedback from peers and mentors.",
        status: "locked"
    },
    {
        week: 8,
        title: "Reflection & Adjustment",
        description: "Taking a step back to see how your project reflects God's truth and beauty.",
        status: "locked"
    },
    {
        week: 9,
        title: "Finalizing Your Product",
        description: "Polishing your presentation, performance, or digital project for showcase.",
        status: "locked"
    },
    {
        week: 10,
        title: "Kingdom Showcase",
        description: "Sharing your journey and final results with the community and celebrating growth.",
        status: "locked"
    },
];

export default function ModuleSection() {
    const [activeTab, setActiveTab] = useState("Weeks Module");
    const navigate = useNavigate();

    const tabs = ["Weeks Module", "Live Class & Recordings", "Attendance", "Announcements"];

    return (
        <div className="pb-[60px] ">
            <Container>
                <div className="border p-4 rounded-2xl">
                    {/* Tabs */}
                    <div className="flex gap-3 mb-6 overflow-x-auto whitespace-nowrap pb-2">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`rounded-lg px-7 py-3 text-base font-medium border cursor-pointer transition-all duration-300 ${activeTab === tab
                                    ? "bg-[#A8DADC] text-Primary border-transparent"
                                    : "bg-white text-gray-600 border-gray-200 hover:border-[#A8DADC]"
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    {activeTab === "Weeks Module" && (
                        <>
                            {/* title */}
                            <h2 className="text-black font-[Public_Sans] text-2xl font-semibold leading-[34px] mb-4">
                                10-Week Journey Overview
                            </h2>

                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 ">
                                {/* Left: Weeks */}
                                <div className="lg:col-span-2">

                                    <div className="space-y-4 border p-4 rounded-2xl">
                                        {weeks.map(({ week, title, description, status }) => (
                                            <div
                                                onClick={() => navigate('/parent/view-my-child-student-lesson')}
                                                key={week}
                                                className="flex items-center justify-between rounded-xl border bg-white p-4 hover:shadow-lg duration-300 cursor-pointer"
                                            >
                                                <div className="flex gap-4">
                                                    <div
                                                        className={`flex h-14 w-14 items-center justify-center rounded-full text-base font-semibold ${status === "locked"
                                                            ? "bg-gray-100 text-gray-400"
                                                            : "bg-[#CDF6ED] text-[#01C3D0]"
                                                            }`}
                                                    >
                                                        {status === "locked" ? <Lock size={20} /> : `W${week}`}
                                                    </div>

                                                    <div>
                                                        <div className="flex items-center gap-2">
                                                            <h3 className="text-[#252B2B] font-[Public_Sans] text-lg font-medium leading-7">
                                                                Week {week}: {title}
                                                            </h3>

                                                            {status === "finished" && (
                                                                <span className="rounded-full bg-gray-100 px-2 py-0.5 text-sm text-gray-600">
                                                                    Finished
                                                                </span>
                                                            )}

                                                            {status === "in-progress" && (
                                                                <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-700">
                                                                    In Progress
                                                                </span>
                                                            )}

                                                            {status === "locked" && (
                                                                <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500">
                                                                    Locked
                                                                </span>
                                                            )}
                                                        </div>

                                                        <p className="text-[#637381] font-[Public_Sans] text-base font-normal leading-[30px]">
                                                            {description}
                                                        </p>

                                                        <p className="text-[#637381] font-[Public_Sans] text-base font-normal leading-[30px]">
                                                            1 Dec – 7 Dec · 9 lessons
                                                        </p>
                                                    </div>
                                                </div>

                                                <span className="text-gray-400 text-xl cursor-pointer"><SlArrowRight /></span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Right Sidebar ------------------------------------------------------------------------*/}
                                <div className="space-y-6">
                                    {/* Today's Goals */}
                                    <div className="rounded-xl border bg-white p-4">
                                        <h3 className="text-[#252B2B] font-[Public_Sans] text-2xl font-medium leading-[34px] mb-2">Today’s Goals</h3>
                                        <ul className="text-[#212B36] font-[Public_Sans] text-base font-normal leading-[30px] space-y-1">
                                            {[
                                                "Finish 1 task from this week",
                                                "Read the lesson summary",
                                                "Write or update my reflection",
                                                "Watch the intro video again",
                                            ].map((item) => (
                                                <li key={item} className="flex items-center">
                                                    <label className="flex gap-3 items-center cursor-pointer w-full">
                                                        <input type="checkbox" className="hidden peer" />
                                                        <span className="w-5 h-5 border border-slate-300 rounded relative flex items-center justify-center peer-checked:border-[#01C3D0] peer-checked:bg-[#01C3D0]">
                                                            <Check size={14} className="text-white dark:text-black" />
                                                        </span>
                                                        <span className="text-[#637381] font-[Public_Sans] text-base font-normal leading-[30px] select-none">{item}</span>
                                                    </label>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Teacher Notes Accordion */}
                                    <Accordion type="single" collapsible defaultValue="teacher-notes" className="w-full">
                                        <AccordionItem value="teacher-notes" className="rounded-xl border bg-white px-4 ">
                                            <AccordionTrigger className="text-[#252B2B] font-[Public_Sans] text-lg font-medium leading-7 hover:no-underline cursor-pointer!">
                                                Teacher Notes
                                            </AccordionTrigger>
                                            <AccordionContent className="pb-4">
                                                <div className="space-y-3">
                                                    <div className="rounded-lg bg-gray-50 p-3">
                                                        <p className="text-[#637381] font-[Public_Sans] text-base font-normal leading-[30px]">
                                                            Hi there! Remember to complete this week’s tasks step by step.
                                                            Take your time, think deeply, and ask a question if you need help.
                                                        </p>
                                                        <p className="text-[#637381] font-[Public_Sans] text-xs font-normal mt-2">2 days ago</p>
                                                    </div>

                                                    <div className="rounded-lg bg-gray-50 p-3">
                                                        <p className="text-[#637381] font-[Public_Sans] text-base font-normal leading-[30px]">
                                                            You’re doing amazing! Keep learning with curiosity and courage.
                                                            Don’t forget to reflect at the end of the week.
                                                        </p>
                                                        <p className="text-[#637381] font-[Public_Sans] text-xs font-normal mt-2">3 days ago</p>
                                                    </div>
                                                </div>
                                            </AccordionContent>
                                        </AccordionItem>
                                    </Accordion>

                                    {/* Quick Links Accordion */}
                                    <Accordion type="single" collapsible defaultValue="quick-links" className="w-full">
                                        <AccordionItem value="quick-links" className="rounded-xl border bg-white px-4">
                                            <AccordionTrigger className="text-[#252B2B] font-[Public_Sans] text-lg font-medium leading-7 hover:no-underline cursor-pointer">
                                                Quick Links
                                            </AccordionTrigger>
                                            <AccordionContent className="pb-4">
                                                <div className="space-y-2">
                                                    {["Assignments & Uploads", "Lesson Videos", "Course Overview"].map(
                                                        (link) => (
                                                            <button
                                                                key={link}
                                                                className="flex w-full items-center gap-2 rounded-lg border px-3 py-2 text-left hover:bg-gray-50 text-[#637381] font-[Public_Sans] text-base font-normal leading-[30px] cursor-pointer"
                                                            >
                                                                🔗 {link}
                                                            </button>
                                                        )
                                                    )}
                                                </div>
                                            </AccordionContent>
                                        </AccordionItem>
                                    </Accordion>

                                    {/* Five Theme Model Accordion */}
                                    <Accordion type="single" collapsible defaultValue="five-theme-model" className="w-full">
                                        <AccordionItem value="five-theme-model" className="rounded-xl border bg-white px-4">
                                            <AccordionTrigger className="text-[#252B2B] font-[Public_Sans] text-lg font-medium leading-7 hover:no-underline cursor-pointer">
                                                Five-Theme Model
                                            </AccordionTrigger>
                                            <AccordionContent className="pb-4">
                                                <ul className="list-disc list-inside text-[#637381] font-[Public_Sans] text-base font-normal leading-[30px] space-y-1">
                                                    <li>Made in His image – Identity, dignity, vocation</li>
                                                    <li>Creation – Wonder, science, stewardship</li>
                                                    <li>In His Hands – Providence, trust, resilience</li>
                                                    <li>Alpha & Omega – God’s story across time</li>
                                                    <li>In the world, Not of It – Discernment & engagement</li>
                                                </ul>

                                                <div className="mt-4 flex flex-wrap gap-2">
                                                    <span className="rounded-full border px-3 py-1 text-[#212B36] font-[Public_Sans] text-sm font-normal">
                                                        Creation
                                                    </span>
                                                    <span className="rounded-full border px-3 py-1 text-[#212B36] font-[Public_Sans] text-sm font-normal">
                                                        Made In His Image
                                                    </span>
                                                </div>
                                            </AccordionContent>
                                        </AccordionItem>
                                    </Accordion>
                                </div>
                            </div>
                        </>
                    )}

                    {activeTab === "Live Class & Recordings" && (
                        <div className="space-y-6">
                            <h2 className="text-black font-[Public_Sans] text-2xl font-semibold leading-[34px]">
                                Live Class & Recordings
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Upcoming Live Class */}
                                <div className="border rounded-2xl p-6 bg-white shadow-sm">
                                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                                        <Video className="text-[#01C3D0]" /> Upcoming Live Classes
                                    </h3>
                                    <div className="space-y-4">
                                        {[1, 2].map((item) => (
                                            <div key={item} className="flex items-center justify-between p-4 border rounded-xl hover:bg-gray-50 transition-colors">
                                                <div>
                                                    <h4 className="font-medium text-lg text-gray-800">Introduction to Kingdom Thinking</h4>
                                                    <p className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                                                        <Clock size={14} /> 12 Feb, 2026 • 10:00 AM
                                                    </p>
                                                </div>
                                                <button className="bg-[#01C3D0] text-white px-4 py-2 rounded-lg text-sm hover:bg-[#00AAB5] transition-colors">
                                                    Join Class
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Class Recordings */}
                                <div className="border rounded-2xl p-6 bg-white shadow-sm">
                                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                                        <PlayCircle className="text-[#01C3D0]" /> Recent Recordings
                                    </h3>
                                    <div className="space-y-4">
                                        {[1, 2, 3].map((item) => (
                                            <div key={item} className="flex items-center justify-between p-4 border rounded-xl hover:bg-gray-50 transition-colors">
                                                <div className="flex items-center gap-4">
                                                    <div className="bg-gray-100 rounded-lg p-3">
                                                        <Video size={20} className="text-gray-400" />
                                                    </div>
                                                    <div>
                                                        <h4 className="font-medium text-gray-800">Project-Based Learning Prep</h4>
                                                        <p className="text-sm text-gray-500 mt-1">Uploaded: 5 Feb, 2026</p>
                                                    </div>
                                                </div>
                                                <button className="text-gray-400 hover:text-[#01C3D0] transition-colors">
                                                    <Download size={20} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === "Attendance" && (
                        <div className="space-y-6">
                            <h2 className="text-black font-[Public_Sans] text-2xl font-semibold leading-[34px]">
                                Attendance Overview
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                                <div className="p-6 rounded-2xl bg-blue-50 border border-blue-100">
                                    <p className="text-blue-600 font-medium mb-1">Total Sessions</p>
                                    <h3 className="text-3xl font-bold text-blue-900">24</h3>
                                </div>
                                <div className="p-6 rounded-2xl bg-green-50 border border-green-100">
                                    <p className="text-green-600 font-medium mb-1">Present</p>
                                    <h3 className="text-3xl font-bold text-green-900">22</h3>
                                </div>
                                <div className="p-6 rounded-2xl bg-red-50 border border-red-100">
                                    <p className="text-red-600 font-medium mb-1">Absent</p>
                                    <h3 className="text-3xl font-bold text-red-900">2</h3>
                                </div>
                            </div>

                            <div className="border rounded-2xl overflow-hidden bg-white">
                                <table className="w-full text-left">
                                    <thead className="bg-gray-50 border-b">
                                        <tr>
                                            <th className="px-6 py-4 font-semibold text-gray-700">Date</th>
                                            <th className="px-6 py-4 font-semibold text-gray-700">Topic</th>
                                            <th className="px-6 py-4 font-semibold text-gray-700">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y">
                                        {[1, 2, 3, 4, 5].map((item) => (
                                            <tr key={item} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-4 text-gray-600">0{item} Feb, 2026</td>
                                                <td className="px-6 py-4 text-gray-800 font-medium">Kingdom Stewardship Part {item}</td>
                                                <td className="px-6 py-4">
                                                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${item === 4 ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
                                                        }`}>
                                                        {item === 4 ? "Absent" : "Present"}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === "Announcements" && (
                        <div className="space-y-6">
                            <div className="flex justify-between items-center">
                                <h2 className="text-black font-[Public_Sans] text-2xl font-semibold leading-[34px]">
                                    Announcements
                                </h2>
                                <span className="bg-[#CDF6ED] text-[#01C3D0] px-4 py-1 rounded-full text-sm font-medium">
                                    3 New
                                </span>
                            </div>
                            <div className="space-y-4">
                                {[
                                    {
                                        title: "Welcome to Week 2!",
                                        date: "Just now",
                                        content: "We're moving into the Heart of Stewardship this week. Make sure to check the new resources in the module.",
                                        type: "update"
                                    },
                                    {
                                        title: "Live Class Rescheduled",
                                        date: "2 hours ago",
                                        content: "The live class for Friday has been moved to Thursday at 3:00 PM. Please update your calendars.",
                                        type: "important"
                                    },
                                    {
                                        title: "New Resource: Stewardship Guide",
                                        date: "Yesterday",
                                        content: "A new PDF guide has been uploaded to the Quick Links section. It's essential for this week's task.",
                                        type: "resource"
                                    }
                                ].map((announcement, idx) => (
                                    <div key={idx} className="p-6 border rounded-2xl bg-white hover:shadow-md transition-shadow">
                                        <div className="flex gap-4">
                                           <div className="">
                                             <div className={`p-3 rounded-xl ${announcement.type === 'important' ? 'bg-orange-50 text-orange-600' :
                                                    announcement.type === 'resource' ? 'bg-blue-50 text-blue-600' : 'bg-green-50 text-green-600'
                                                }`}>
                                                <Bell size={24} />
                                            </div>
                                           </div>
                                            <div className="flex-1">
                                                <div className="flex justify-between items-start mb-2">
                                                    <h3 className="text-xl font-bold text-gray-900">{announcement.title}</h3>
                                                    <span className="text-sm text-gray-500">{announcement.date}</span>
                                                </div>
                                                <p className="text-gray-600 leading-relaxed">
                                                    {announcement.content}
                                                </p>
                                                <button className="mt-4 text-[#01C3D0] font-medium flex items-center gap-1 hover:underline">
                                                    Read More <SlArrowRight size={12} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </Container>
        </div>
    );
}
