import React, { useMemo } from 'react';
import {useReactTable, getCoreRowModel,flexRender,getFilteredRowModel} from '@tanstack/react-table';
import { Search, ChevronDown } from 'lucide-react';

// assets
import ResourcesImg1 from "../../assets/Img/ResourcesImg1.png";
import ResourcesImg2 from "../../assets/Img/ResourcesImg2.png";
import ResourcesImg3 from "../../assets/Img/ResourcesImg3.png";
import AvatarImg1 from '../../assets/Img/avator1.png';
import AvatarImg2 from '../../assets/Img/avator2.png';
import { Button } from '../ui/button';
import { Link } from 'react-router-dom';

const data = [
  {
    image: ResourcesImg1, 
    name: "Complete Math Worksheets...",
    author: "MS, Sarah Johnson",
    assignedTo: [
      { name: "Sarah", img: AvatarImg1 },
      { name: "Emma", img: AvatarImg2 }
    ],
    type: "PDF, Video",
    purchaseDate: "December 1, 2025",
  },
  {
    image: ResourcesImg2,
    name: "Math with Meaning Workshe...",
    author: "Ralph Edwards",
    assignedTo: [
      { name: "Sarah", img: AvatarImg1 },
      { name: "Emma", img: AvatarImg2 }
    ],
    type: "PDF, Video",
    purchaseDate: "December 1, 2025",
  },
  {
    image: ResourcesImg3,
    name: "Complete Math Worksheets...",
    author: "MS, Sarah Johnson",
    assignedTo: [
      { name: "Emma", img: AvatarImg2 }
    ],
    type: "ZIP, JPG",
    purchaseDate: "December 1, 2025",
  }
];

export default function ResourcesTable() {
  const columns = useMemo(
    () => [
      {
        accessorKey: 'name',
        header: 'Resource Name',
        cell: (info) => (
          <div className="flex items-center gap-3 py-2">
            <img 
              src={info.row.original.image} 
              alt="thumb" 
              className="w-12 h-12 rounded-lg object-cover" 
            />
            <div>
              <div className="font-semibold text-[#1a2b47] text-[14px]">{info.getValue()}</div>
              <div className="text-gray-400 text-[12px]">{info.row.original.author}</div>
            </div>
          </div>
        ),
      },
      {
        accessorKey: 'assignedTo',
        header: 'Assigned To',
        cell: (info) => {
          const assignees = info.getValue();
          return (
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {assignees.map((person, index) => (
                  <img
                    key={index}
                    src={person.img}
                    alt={person.name}
                    className="w-7 h-7 rounded-full border-2 border-white object-cover shadow-sm"
                  />
                ))}
              </div>
              <span className="text-[13px] text-gray-600">
                {assignees.map(p => p.name).join(', ')}
              </span>
            </div>
          );
        },
      },
      {
        accessorKey: 'type',
        header: 'Type',
        cell: (info) => <span className="text-[13px] text-gray-500">{info.getValue()}</span>,
      },
      {
        accessorKey: 'purchaseDate',
        header: 'Purchase Date',
        cell: (info) => <span className="text-[13px] text-gray-500">{info.getValue()}</span>,
      },
      {
        id: 'actions',
        header: 'Actions',
        cell: () => (
           <Link to="/parent/resources-details" >
            <Button className="rounded-full cursor-pointer">
                    View Details
            </Button>
           </Link>
        ),
      },
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  return (
    <div className="w-10/12 mx-auto 2xl:w-8/12 py-10 space-y-4">
      {/* Search and Filters Header */}
      <div className="flex flex-wrap bg-white p-4 border rounded-2xl gap-4 mb-6">
        <div className="relative flex-1 min-w-75">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search resources by name..." 
            className="w-full bg-[#f8fafc] border border-gray-100 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 transition-all"
          />
        </div>
        
        <div className="relative min-w-50">
          <select className="w-full appearance-none bg-[#f8fafc] border border-gray-100 rounded-xl py-3 px-4 text-sm text-gray-500 focus:outline-none pr-10">
            <option>All Children</option>
          </select>
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
        </div>

        <div className="relative min-w-50">
          <select className="w-full appearance-none bg-[#f8fafc] border border-gray-100 rounded-xl py-3 px-4 text-sm text-gray-500 focus:outline-none pr-10">
            <option>All Types</option>
          </select>
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
        </div>
      </div>

      {/* Table container */}
      <div className="bg-white border min-w-xl overflow-x-auto border-gray-200 rounded-2xl ">
        <table className="w-full border-collapse">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} className="border-b border-gray-100 bg-[#fbfcfd]">
                {headerGroup.headers.map((header) => (
                  <th 
                    key={header.id} 
                    className="text-left px-6 py-4 text-[13px] font-bold text-[#4a5568] uppercase tracking-tight"
                  >
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr 
                key={row.id} 
                className="border-b border-gray-100 last:border-0 hover:bg-gray-50/50 transition-colors"
              >
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-6 py-4 align-middle">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}