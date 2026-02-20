import React, { useState } from "react";
import SectionHeader from "../../../components/SectionHeader/SectionHeader";
import { Button } from "../../../components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "../../../components/ui/tabs";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "../../../components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";
import CalendarSvg from "../../../components/Svg/CalendarSvg";
import Courses1 from "../../../assets/Img/Courses01.png";
import Courses2 from "../../../assets/Img/Courses02.png";
import Courses3 from "../../../assets/Img/Courses03.png";
import KtaLogo from "../../../assets/Img/kta-logo.svg";
import avatar4 from "../../../assets/Img/avator4.png";
import Container from "../../../components/Common/Container";
import { useNavigate } from "react-router-dom";

// Fake data for enrolled programs/courses
const enrolledData = [
    {
        id: 1,
        category: "Premium Program",
        status: "Active",
        title: "Structured homeschool enrolment rooted in faith, wisdom, and learning.",
        provider: {
            name: "Kingdom Thinkers Academy",
            logo: KtaLogo,
        },
        duration: "Aug 1 - Nov 30, 2025",
        image: Courses1,
    },
    {
        id: 2,
        category: "Premium Program",
        status: "Active",
        title: "Advanced homeschooling for modern families.",
        provider: {
            name: "iProject International",
            logo: KtaLogo,
        },
        duration: "Aug 1 - Nov 30, 2025",
        image: Courses2,
    },
    {
        id: 3,
        category: "Course",
        status: "Active",
        title: "Creative writing and literature for young minds.",
        provider: {
            name: "Erika Garcia",
            logo: avatar4,
        },
        duration: "Aug 1 - Nov 30, 2025",
        image: Courses3,
    },
    {
        id: 2,
        category: "Premium Program",
        status: "Active",
        title: "Advanced homeschooling for modern families.",
        provider: {
            name: "Thinkers Academy",
            logo: KtaLogo,
        },
        duration: "Aug 1 - Nov 30, 2025",
        image: Courses2,
    },
    {
        id: 4,
        category: "Premium Program",
        status: "Completed",
        title: "Basic Mathematics and Logic.",
        provider: {
            name: "Thinkers Academy",
            logo: KtaLogo,
        },
        duration: "Jan 1 - Mar 30, 2025",
        image: Courses3,
    },
];

export default function Enrolled() {
    const [selectedChild, setSelectedChild] = useState("Jahidul Islam");
    const [activeTab, setActiveTab] = useState("all");
    const [sortBy, setSortBy] = useState("Active");
    const navigate = useNavigate();

    const filteredData = enrolledData
        .filter((item) => {
            if (activeTab === "all") return true;
            if (activeTab === "premium") return item.category === "Premium Program";
            if (activeTab === "course") return item.category === "Course";
            return true;
        })
        .filter((item) => item.status === sortBy);

    const handleViewDetails = (item) => {
        // console.log(item)
        navigate("/parent/my-child-learning-progress", { state: { item } });
    };

    return (
        <div>
            <div className=" bg-[#F7F7F7] py-8">
                <div className="max-w-[1280px] mx-auto  flex justify-between items-center  ">
                    <div className={`w-full`}>
                        <div>
                            <h2 className="text-4xl font-bold text-primary mb-2">Enrolled Programs & Courses</h2>
                            <p className="text-lg text-gray-600">Manage your child's enrolled programs, courses, and learning progress.</p>
                        </div>
                    </div>

                    <div className="flex items-center justify-end gap-4 w-full">
                        <div className="bg-white border border-gray-200 rounded-xl px-4 py-3 flex items-center gap-4">
                            <span className="text-gray-600 font-medium whitespace-nowrap">Select Child:</span>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <button className="flex items-center gap-6 px-4 py-1 text-gray-700 font-medium cursor-pointer outline-none border-none bg-transparent">
                                        {selectedChild} <ChevronDown className="w-5 h-5 text-gray-400" />
                                    </button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-48">
                                    <DropdownMenuItem onClick={() => setSelectedChild("Jahidul Islam")} className="cursor-pointer">Jahidul Islam</DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => setSelectedChild("Sarah Ahmed")} className="cursor-pointer">Sarah Ahmed</DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>
                </div>
            </div>
            <Container>
                <div className=" pb-20">

                    <div className=" py-10">
                        {/* Child Selector & SubHeader */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-6">
                            <div>
                                <h3 className="text-3xl font-bold text-[#1B2B41] mb-2">
                                    Enrolled for {selectedChild.split(" ")[0]}
                                </h3>
                                <p className="text-gray-500 text-lg max-w-3xl">
                                    Track {selectedChild.split(" ")[0]} active learning programs and courses, review
                                    schedules, and monitor overall progress in each enrolled track.
                                </p>
                            </div>
                        </div>

                        {/* Filters & Sort */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
                            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full md:w-auto">
                                <TabsList className="bg-transparent p-0 gap-4 h-auto">
                                    <TabsTrigger
                                        value="all"
                                        className="px-8 py-3 rounded-xl border border-gray-200 bg-white data-[state=active]:bg-[#1B2B41] data-[state=active]:text-white data-[state=active]:border-[#1B2B41] transition-all cursor-pointer"
                                    >
                                        All
                                    </TabsTrigger>
                                    <TabsTrigger
                                        value="premium"
                                        className="px-8 py-3 rounded-xl border border-gray-200 bg-white data-[state=active]:bg-[#1B2B41] data-[state=active]:text-white data-[state=active]:border-[#1B2B41] transition-all cursor-pointer"
                                    >
                                        Premium Program
                                    </TabsTrigger>
                                    <TabsTrigger
                                        value="course"
                                        className="px-8 py-3 rounded-xl border border-gray-200 bg-white data-[state=active]:bg-[#1B2B41] data-[state=active]:text-white data-[state=active]:border-[#1B2B41] transition-all cursor-pointer"
                                    >
                                        Course
                                    </TabsTrigger>
                                </TabsList>
                            </Tabs>

                            <div className="flex items-center gap-3">
                                <span className="text-gray-500 font-medium">Sort by:</span>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" className="flex items-center gap-6 px-4 py-6 border-gray-200 rounded-xl font-medium min-w-32 cursor-pointer">
                                            {sortBy} <ChevronDown className="w-5 h-5 text-gray-400" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem onClick={() => setSortBy("Active")} className="cursor-pointer">Active</DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => setSortBy("Completed")} className="cursor-pointer">Completed</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </div>

                        {/* Grid of Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredData.length > 0 ? (
                                filteredData?.map((item) => (
                                    <div
                                        key={item.id}
                                        className="bg-white border border-gray-100 rounded-[32px] overflow-hidden flex flex-col hover:shadow-xl transition-shadow duration-300"
                                    >
                                        {/* Card Image */}
                                        <div className="relative h-64">
                                            <img
                                                src={item.image}
                                                alt={item.title}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>

                                        {/* Card Content */}
                                        <div className="p-8 flex flex-col flex-1">
                                            {/* Badges */}
                                            <div className="flex items-center gap-2 mb-4">
                                                <span className={`px-4 py-1.5 rounded-full text-xs font-semibold ${item.category === "Premium Program" ? "bg-purple-50 text-purple-600" : "bg-cyan-50 text-cyan-600"}`}>
                                                    {item.category}
                                                </span>
                                                <span className={`${item.status === "Active" ? "bg-green-50 text-green-500" : "bg-gray-50 text-gray-500"} px-4 py-1.5 rounded-full text-xs font-semibold`}>
                                                    {item.status}
                                                </span>
                                            </div>

                                            {/* Title */}
                                            <h4 className="text-xl font-bold text-[#1B2B41] mb-6 leading-tight line-clamp-2">
                                                {item.title}
                                            </h4>

                                            {/* Provider */}
                                            <div className="flex items-center gap-3 mb-6">
                                                <img
                                                    src={item.provider.logo}
                                                    alt={item.provider.name}
                                                    className="w-10 h-10 rounded-full border border-gray-100 object-cover"
                                                />
                                                <span className="text-gray-600 font-semibold">
                                                    {item.provider.name}
                                                </span>
                                            </div>

                                            {/* Duration */}
                                            <div className="flex items-center gap-2 text-gray-500 font-medium text-sm mb-8">
                                                <CalendarSvg className="w-5 h-5 text-primary" />
                                                <span>Duration: {item.duration}</span>
                                            </div>

                                            {/* Action */}
                                            <Button
                                                onClick={() => handleViewDetails(item)}
                                                className="w-full bg-[#1B2B41] hover:bg-[#2A3B52] text-white py-7 rounded-xl text-lg font-bold border-none transition-colors cursor-pointer"
                                            >
                                                View Details
                                            </Button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="col-span-full py-20 text-center text-gray-500 text-xl font-medium">
                                    No enrolled {activeTab === "all" ? "" : activeTab} programs found for {sortBy} status.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    );
}



