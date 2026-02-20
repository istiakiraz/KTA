import React from "react";
import { ArrowLeft, Paperclip, Send } from "lucide-react"; 
import { Link } from "react-router-dom";
import ktaLogo from '../../../assets/Img/kta-logo.svg'

export default function SupportMessageDetails() {
  const messages = [
    {
      id: 1,
      sender: "user",
      name: "Your Message",
      avatar: "https://i.pravatar.cc/150?u=parent", 
      text: "My child is unable to access lesson 5 in their Math course. When they click on it, they get an error message saying \"Content not available yet.\" We need to access this lesson for today's assignment.",
      time: "Oct 26, 9:00 AM",
    },
    {
      id: 2,
      sender: "support",
      name: "KTA Support Team",
      avatar: ktaLogo,
      text: "Thank you for reaching out! I've reviewed your child's account and the lesson schedule. Lesson 5 is set to unlock tomorrow (Dec 13) based on the teacher's progression plan. However, I can see your child has completed all previous lessons early. Let me contact the teacher to discuss early access.",
      time: "Oct 26, 9:00 AM",
    },
    {
      id: 3,
      sender: "support",
      name: "KTA Support Team",
      avatar: ktaLogo,
      text: "Good news! I've spoken with the teacher, and they've unlocked Lesson 5 for your child. Your child should now be able to access it. Please try logging in again and let me know if you have any issues.",
      time: "Oct 26, 9:00 AM",
    }
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 border rounded-2xl my-10 bg-white min-h-screen ">
      {/* Header */}
      <div className="mb-8">
        <Link to="/parent/help-and-support" className="flex items-center text-gray-600 hover:underline mb-4">
          <ArrowLeft size={18} className="mr-2" />
          <span className="text-sm font-medium">Back to Help Page</span>
        </Link>
        <h1 className="text-2xl mb-2 font-medium">Support Message Details</h1>
        <p className="text-gray-500 ">Here's the update on the help request you shared with the Team.</p>
      </div>

      <hr className="mb-8" />

      {/* Ticket Info Card */}
      <div className="border border-gray-200 rounded-2xl p-6 mb-8 ">
        <div className="flex gap-2 font-medium text-blue-500 mb-4">
          <span>CONTACT SUPPORT</span>
          <span>•</span>
          <span>TECHNICAL ISSUE</span>
        </div>
        <h2 className="text-lg font-semibold mb-1 text-gray-800">Billing & Payments</h2>
        <div className="text-sm text-gray-400">
          Date Submitted: January 14, 2026  •  Message ID: #HELP-2026-4412
        </div>
      </div>

      {/* Chat Area */}
      <div className="space-y-8 max-h-96 overflow-y-scroll chat pr-5 mb-10">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
  
            
           <div className={`flex gap-2  ${msg.sender === 'user' ? 'items-start' : ' flex-row-reverse items-start'}`}>

             <div className={`flex flex-col  ${msg.sender === 'user' ? 'items-end' : ' items-start'}`}>
              <span className="text-sm mb-1 text-gray-400 ">{msg.name}</span>   
             <div className={`max-w-[85%] p-4 rounded-2xl  leading-relaxed ${
              msg.sender === 'user' 
                ? 'bg-secondary  rounded-tr-none' 
                : 'bg-[#F8F9FA]  rounded-tl-none'
            }`}>
              {msg.text}
            </div>
             <span className="text-[10px] text-gray-400 mt-2">{msg.time}</span>
             </div>
             {msg.sender === 'user' ? (
                <img src={msg.avatar} alt="User" className="w-10 h-10 rounded-full object-cover" />
              ) : (
                <img src={msg.avatar} alt="User" className="w-10 h-10 rounded-full border" />
              )}
           </div>
           
          </div>
        ))}
      </div>

      {/* Sticky Bottom Input */}
      <div className="  bg-white p-4 border-t border-gray-300">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 bg-gray-100 rounded-full px-4 py-2 mb-2">
            <button className="text-gray-400 hover:text-gray-600">
              <Paperclip size={20} />
            </button>
            <input 
              type="text" 
              placeholder="Type message here..." 
              className="bg-transparent flex-1 outline-none text-sm py-2"
            />
            <button className="bg-primary text-white p-2 rounded-full hover:bg-opacity-90 transition-all">
              <Send size={18} fill="white" />
            </button>
          </div>
          <p className="text-center text-sm rounded-lg mt-5 border border-gray-100 py-3 text-gray-400">
            Your help requests are private. Only the KTA Team can see these messages.
          </p>
        </div>
      </div>
    </div>
  );
}