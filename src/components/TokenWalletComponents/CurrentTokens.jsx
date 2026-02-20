import React from 'react';
import { Wallet, Calendar, TrendingUp, Plus, BookOpen, Video, GraduationCap } from 'lucide-react';
import { Button } from "@/components/ui/button";
import OneSvg from '../Svg/OneSvg';

export default function CurrentTokens() {
  return (
    <div className="w-10/12 mx-auto 2xl:w-8/12 py-12">
      <div className="bg-white border border-gray-200 rounded-2xl p-8  relative overflow-hidden">
        
        {/* Top Section: Wallet Icon and Token Count */}
        <div className="flex justify-between items-start">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
     <div className="w-10 h-10  bg-green-100 rounded-lg flex items-center justify-center">
                <Wallet className="text-green-600" size={20} />
              </div>
                 <div className="space-y-1">
                 <span className="text-gray-500 font-medium text-sm">Current Tokens</span>
              <h1 className="text-4xl font-medium text-primary">120</h1>
              <p className="text-gray-600 text-sm">Shared across your family account.</p>
            </div>

             
            </div>
            
           
          </div>

          {/* Decorative Token Illustration (Right Side) */}
          <div className="relative mr-4 mt-2 hidden sm:block">
            {/* Main Orange Circle */}
            <div className="w-24 h-24 bg-orange-500 rounded-full flex items-center justify-center shadow-lg shadow-orange-200">
              <div className="relative">
                <OneSvg/>
              </div>
            </div>
            
            {/* Floating Icons */}
            <div className="absolute -top-2 -right-2 w-7 h-7 bg-white rounded-md shadow-sm border border-gray-50 flex items-center justify-center text-blue-500">
              <BookOpen size={14} />
            </div>
            <div className="absolute top-1/2 -right-6 -translate-y-1/2 w-7 h-7 bg-white rounded-md shadow-sm border border-gray-50 flex items-center justify-center text-purple-500">
              <Video size={14} />
            </div>
            <div className="absolute -bottom-2 -left-2 w-7 h-7 bg-white rounded-md shadow-sm border border-gray-50 flex items-center justify-center text-green-500">
              <GraduationCap size={14} />
            </div>
          </div>
        </div>

        {/* Middle Section: Expiry and Last Top-Up */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 mt-4 border-b border-gray-50">
          <div className="flex items-start gap-3">
            <Calendar className="text-gray-400 mt-1" size={18} />
            <div>
              <p className="text-gray-600 text-xs font-medium uppercase tracking-wider mb-1">Expiry Date</p>
              <p className="text-primary font-bold">Your tokens expire on: <span className="font-black">12 June 2025</span></p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <TrendingUp className="text-gray-400 mt-1" size={18} />
            <div>
              <p className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1">Last Top-Up</p>
              <p className="text-primary font-bold">Your tokens expire on: <span className="font-black">+160 tokens added on 05 March 2025</span></p>
            </div>
          </div>
        </div>

        {/* Bottom Section: Action and Footer Note */}
        <div className="flex flex-col items-center pt-8 space-y-4">
          <Button 
            variant="outline" 
            className="rounded-xl px-10 py-6 border-gray-200 text-primary font-bold hover:bg-gray-50 gap-2 transition-all"
          >
            <Plus size={18} /> Buy / Top Up Tokens
          </Button>
          
          <p className="text-[11px] text-gray-400 text-center max-w-md leading-relaxed">
            Tokens roll over for up to 12 months. Expiring tokens are deducted first when you spend.
          </p>
        </div>
      </div>
    </div>
  );
}
