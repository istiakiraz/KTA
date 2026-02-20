import React from "react";
import { ArrowLeft, MessageCircle, Info, Download, Eye, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// Demo Image 
import ResourceHeroImg from "../../../assets/Img/ResourcesImg4.png";
import GuidelineSvg from "../../../components/Svg/GuidelineSvg";
import CakeSvg from "../../../components/Svg/CakeSvg";
import FileSvg from "../../../components/Svg/FileSvg";
import { Link } from "react-router-dom";

export default function ResourceLibraryDetailsPage() {
  const files = [
    { name: "Lesson_Guide.pdf", type: "PDF", size: "2.1 MB" },
    { name: "Student_Worksheets.pdf", type: "PDF", size: "4.3 MB" },
    { name: "Science_Quiz.zip", type: "ZIP", size: "10.2 MB" },
    { name: "Parent_Guide.pdf", type: "PDF", size: "1.5 MB" },
    { name: "Activity_Templates.zip", type: "ZIP", size: "5.2 MB" },
    { name: "Introduction_Video.mp4", type: "Video", size: "47.7 MB" },
  ];

  return (
    <div className="w-10/12 mx-auto 2xl:w-8/12  py-20 space-y-8 bg-white min-h-screen">
      {/* Back Button */}
      <Link to="/parent/resources" className="flex items-center text-gray-500 hover:text-gray-800 text-sm font-medium transition-colors">
        <div className="border rounded-md p-1 mr-2">
          <ArrowLeft size={14} />
        </div>
        Back
      </Link>

      {/* Hero Section */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <div className="flex-1 space-y-4">
          <h1 className="text-3xl font-bold text-[#1a2b47]">Faith & Curiosity Worksheets</h1>
          <p className="text-gray-500 leading-relaxed text-[15px]">
            Printable guided reflections designed to help families and students explore faith, curiosity, 
            and meaningful conversations together in a thoughtful and engaging way.
          </p>
          
          <div className="flex items-center gap-4 text-[13px] text-gray-500">
            <span className="flex items-center gap-1.5"><CakeSvg/> Ages: 6-18</span>
            <span className="flex items-center gap-1.5"><FileSvg/> Worksheet (PDF)</span>
          </div>

          {/* Teacher Info */}
          <div className="flex items-center justify-between py-4 border-y border-gray-50">
            <div className="flex items-center gap-3">
              <img 
                src="https://i.pravatar.cc/150?u=annette" 
                alt="Teacher" 
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h4 className="font-bold text-[#1a2b47]">Annette Black</h4>
                <p className="text-xs text-gray-400">Teacher</p>
              </div>
            </div>
            <Button variant="outline" className="rounded-full gap-2 text-xs font-bold border-gray-200">
              <MessageCircle size={16} /> Message
            </Button>
          </div>

          <div className="flex items-center gap-3">
            <span className="bg-[#eefad1] text-[#2e7d32] px-3 py-1.5 rounded-2xl text-xs">Resource</span>
            <span className="text-gray-400 border rounded-2xl py-1 px-2 text-xs">Purchase Date: 13 July, 2025</span>
          </div>
        </div>

        {/* Hero Image */}
        <div className="w-full lg:w-112.5">
          <img 
            src={ResourceHeroImg} 
            alt="Faith and Curiosity" 
            className="w-full aspect-4/3 object-cover rounded-3xl shadow-sm"
          />
        </div>
      </div>

      {/* Details Accordion */}
      <Accordion type="multiple" defaultValue={["item-1", "item-2"]} className="space-y-4 border-none">
        
        {/* Resource Summary Section */}
        <AccordionItem value="item-1" className="border border-gray-200 rounded-2xl px-6 overflow-hidden">
          <AccordionTrigger className="hover:no-underline font-bold cursor-pointer text-[#1a2b47]">Resource Summary</AccordionTrigger>
          <AccordionContent className="pt-4 pb-8 space-y-6 text-[#4a5568]">
            <div className="space-y-3">
              <h5 className="font-bold text-[#1a2b47]">Overview</h5>
              <p className="text-sm leading-relaxed">
                The 10-Week Science Exploration Pack is designed to ignite curiosity and foster scientific thinking in elementary learners. 
                Through hands-on experiments, guided investigations, and interactive worksheets, students will explore fundamental 
                scientific concepts while developing critical observation and reasoning skills.
              </p>
              <p className="text-sm leading-relaxed">
                Aligned with Christian values and family-friendly principles, every lesson encourages students to discover God's 
                design in creation while developing a solid foundation in scientific methodology.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <h5 className="col-span-full font-bold text-[#1a2b47]">What's Inside</h5>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-5 h-5 rounded-full bg-green-50 flex items-center justify-center">
                  <span className="text-green-600 text-[10px]">✓</span>
                </div>
                Teacher Guide & Lesson Plans
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-5 h-5 rounded-full bg-green-50 flex items-center justify-center">
                  <span className="text-green-600 text-[10px]">✓</span>
                </div>
                Student Worksheets (Printable PDF)
              </div>
              {/* ... Add other inside items following same pattern */}
            </div>

            <div className="space-y-2">
               <h5 className="font-bold text-[#1a2b47]">Learning Goals & Outcomes</h5>
               <ul className="list-disc pl-5 text-sm space-y-2">
                  <li>Develop creative problem-solving skills through hands-on activities</li>
                  <li>Enhance collaboration and communication abilities</li>
                  <li>Build critical thinking and analytical reasoning</li>
               </ul>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Resource Included Section */}
        <AccordionItem value="item-2" className="border border-gray-200 rounded-2xl px-6  overflow-hidden">
          <AccordionTrigger className="hover:no-underline cursor-pointer font-bold text-primary">
            <div className=" flex flex-col space-y-2 w-full ">
              <span>Resource Included</span>
              <span className="text-[11px] font-normal text-gray-400">6 files • Total size: 57 MB</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="pt-2 pb-8">
            <Table>
              <TableHeader className="">
                <TableRow className="hover:bg-transparent border-b-gray-100">
                  <TableHead className="text-[11px] font-bold text-[#4a5568] uppercase">File Name</TableHead>
                  <TableHead className="text-[11px] font-bold text-[#4a5568] uppercase text-center">Type</TableHead>
                  <TableHead className="text-[11px] font-bold text-[#4a5568] uppercase text-center">Size</TableHead>
                  <TableHead className="text-[11px] font-bold text-[#4a5568] uppercase text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {files.map((file, idx) => (
                  <TableRow key={idx} className="border-b-gray-50 hover:bg-gray-50/30 transition-colors">
                    <TableCell className="text-sm font-medium text-gray-600 flex items-center gap-3 py-4">
                       <div className="w-8 h-8 bg-gray-100 rounded-md flex items-center justify-center">
                      <GuidelineSvg/>
                       </div>
                       {file.name}
                    </TableCell>
                    <TableCell className="text-center">
                       <span className="bg-gray-100 text-gray-600 text-sm px-2 py-0.5 rounded ">{file.type}</span>
                    </TableCell>
                    <TableCell className="text-center text-sm text-gray-600">{file.size}</TableCell>
                    <TableCell className="text-right">
                       <div className="flex justify-end gap-2 ">
                          <button className="p-1.5 hover:bg-gray-100 rounded-full cursor-pointer transition-colors"><Eye size={16} /></button>
                          <button className="p-1.5 hover:bg-gray-100 rounded-full cursor-pointer transition-colors"><Download size={16} /></button>
                       </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <div className="mt-8 flex justify-end">
               <Button className=" cursor-pointer rounded-lg px-8 py-6 gap-2 font-bold">
                 <Download size={18} /> Download All Files
               </Button>
            </div>
          </AccordionContent>
        </AccordionItem>

      </Accordion>
    </div>
  );
}