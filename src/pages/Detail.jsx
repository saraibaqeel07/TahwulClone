import React, { useMemo, useState } from "react";
import { Colors } from "../assets/Colors";
import { Images } from "../assets/images";
import { CircularProgress } from "../components/CircularProgess";
import DataTable from "../components/Datatable";
import { useNavigate } from "react-router-dom";


const Detail = () => {
    const comments = [
        {
            id: 1,
            name: 'Sara Ibrahim',
            initial: 'E',
            date: '2025-08-05',
            text: 'Ensure The Plan Includes A Clear Governance Model.',
        },
        {
            id: 2,
            name: 'Mona Hamed',
            initial: 'M',
            date: '2025-08-05',
            text: 'Ensure The Plan Includes A Clear Governance Model.',
        },
    ]
    const activities = [
        {
            text: 'Roadmap__Version1.Docx Uploaded By Rami AlSharif',
            time: '5 Mins Ago',
        },
        {
            text: 'KPI_Framework.Xlsx Uploaded By Mona Hamed',
            time: '20 Mins Ago',
        },
        {
            text: 'Digital_Transformation_Plan.Pdf Approved By Advisory Team',
            time: '1 Hour Ago',
        },
    ]
    const data = useMemo(
        () => [
            {
                documentNumber: "5.4.1.1",
                documentName: "Digital_Transformation_Plan.Pdf",
                documentLead: "Ahmed Khaled",
                documentPreparer: "Ahmed Khaled",
                date: "2025-08-01",
                dueDate: "2025-08-01",
                status: "Approved",
            },
            {
                documentNumber: "5.4.1.2",
                documentName: "KPI_Framework.Xlsx",
                documentLead: "Mona Hamed",
                documentPreparer: "Mona Hamed",
                date: "2025-08-01",
                dueDate: "2025-08-01",
                status: "Pending Review",
            },
            {
                documentNumber: "5.4.1.3",
                documentName: "Roadmap_Version1.Docx",
                documentLead: "Rami AlSharif",
                documentPreparer: "Rami AlSharif",
                date: "2025-08-01",
                dueDate: "2025-08-01",
                status: "Pending Review",
            },
        ],
        []
    );

    const columns = useMemo(
        () => [
            {
                accessorKey: "documentNumber",
                header: "Document Number",
                cell: ({ getValue }) => (
                    <span className="text-slate-600">{getValue()}</span>
                ),
            },
            {
                accessorKey: "documentName",
                header: "Document Name",
                cell: ({ getValue }) => (
                    <span className="text-[#2B5FD9] underline cursor-pointer">
                        {getValue()}
                    </span>
                ),
            },
            {
                accessorKey: "documentLead",
                header: "Document Lead",
                cell: ({ getValue }) => (
                    <span className="text-slate-700">{getValue()}</span>
                ),
            },
            {
                accessorKey: "documentPreparer",
                header: "Document Preparer",
                cell: ({ getValue }) => (
                    <span className="text-slate-700">{getValue()}</span>
                ),
            },
            {
                accessorKey: "date",
                header: "Date",
                cell: ({ getValue }) => (
                    <span className="text-slate-700">{getValue()}</span>
                ),
            },
            {
                accessorKey: "dueDate",
                header: "Due Date",
                cell: ({ getValue }) => (
                    <span className="text-slate-700">{getValue()}</span>
                ),
            },
            {
                accessorKey: "status",
                header: "Status",
                cell: ({ getValue }) => {
                    const value = getValue();
                    const isApproved = value === "Approved";

                    return (
                        <span
                            className={`inline-flex items-center rounded-full px-4 py-1 text-[12px] font-semibold
              ${isApproved
                                    ? "bg-[#EBF9EE] text-[#2E9D4D]"
                                    : "bg-[#FFF8E5] text-[#D89E00]"
                                }`}
                        >
                            {value}
                        </span>
                    );
                },
            },
        ],
        []
    );
    const DATA = [
        {
            id: "objective",
            label: "Objective",
            highlight: false,
            content: (
                <p>
                    Develop a Digital Transformation Strategy aligned with the
                    organization’s strategy and the objectives of Saudi Vision 2030.
                </p>
            ),
        },
        {
            id: "implementation",
            label: "Implementation Requirements",
            highlight: true,
            content: (
                <>
                    <p className="mb-3">
                        Prepare a Digital Transformation Strategy for the transition to
                        electronic government transactions, including the following:
                    </p>

                    <ul className="list-disc pl-5 space-y-2">
                        <li>
                            The organization’s vision, mission, strategic pillars, and
                            strategic objectives aligned with the overall strategy.
                        </li>
                        <li>
                            Strategic initiatives, programs, and performance indicators.
                        </li>
                        <li>
                            A clear methodology for integration and coordination with relevant
                            external entities.
                        </li>
                        <li>
                            Required competencies, capabilities, and skills necessary to
                            achieve the strategy’s objectives.
                        </li>
                    </ul>
                </>
            ),
        },
        {
            id: "evidence",
            label: "Evidence Documents",
            highlight: false,
            content: (
                <p>
                    Submit the approved Digital Transformation Strategy that includes all
                    the requirements of this standard, provided that it has been approved
                    within a period not exceeding 36 months.
                </p>
            ),
        },
        {
            id: "regulations",
            label: "Related Regulations",
            highlight: false,
            content: (
                <p>
                    Council of Ministers Resolution No. (40) dated 27/2/1427H, Clause (16).
                </p>
            ),
        },
        {
            id: "scope",
            label: "Scope",
            highlight: false,
            content: <p>All government entities.</p>,
        },
    ];
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState("overview");
    return (
        <div className="bg-gray-100 min-h-screen p-4">
            {/* Top Title */}
            <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
                <span style={{ cursor: 'pointer' }} onClick={() => navigate(-1)} className="text-lg">←</span>
                <span style={{ fontSize: '16px' }}>Digital Transformation Strategic Planning</span>
            </div>

            {/* Main Card */}
            <div className="bg-white rounded-xl border border-gray-200 p-4">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                    {/* Left Content */}
                    <div className="max-w-full sm:max-w-[75%]">

                        {/* Badge */}
                        <span
                            className="inline-block text-xs font-medium px-4 py-[6px] rounded-full border mb-2"
                            style={{
                                color: Colors.secondary,
                                borderColor: '#E0E8ED',
                            }}
                        >
                            Strategy & Planning
                        </span>

                        {/* Heading */}
                        <h2
                            className="font-bold text-gray-900"
                            style={{
                                color: Colors.primary,
                                fontSize: '16px',
                            }}
                        >
                            Digital Transformation Strategic Planning
                        </h2>

                        {/* Description */}
                        <p
                            className="text-xs mt-1"
                            style={{ color: Colors.secondary }}
                        >
                            Develop Comprehensive Strategic Plans For Digital Transformation
                            Aligned With Organizational Goals
                        </p>
                    </div>

                    {/* Progress */}
                    <div className="self-start sm:self-center">
                        <CircularProgress percentage={100} />
                    </div>
                </div>

                {/* Evidence Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
                    {[
                        { count: 4, label: "Total Evidence", icon: Images.totalEvidence },
                        { count: 3, label: "Under Review Evidence", icon: Images.underreview },
                        { count: 2, label: "In Progress Evidence", icon: Images.evidenceProgress },
                        { count: 1, label: "Completed Evidence", icon: Images.evidenceCompleted },
                    ].map((item, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-3 bg-white border border-[#E0E8ED] rounded-lg p-3"
                        >
                            <img
                                src={item.icon}
                                alt="metric icon"
                                className="w-6 h-6"
                                style={{ objectFit: "contain" }}
                            />

                            <div>
                                <p
                                    className="text-sm font-semibold"
                                    style={{ color: Colors.primary }}
                                >
                                    {item.count}
                                </p>
                                <p
                                    className="text-[11px]"
                                    style={{ color: Colors.secondary }}
                                >
                                    {item.label}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-gray-100 flex  flex-col items-center mt-5  ">

                <div className="w-full ">

                    <div className="relative flex bg-gray-200 w-full sm:w-[70%] md:w-[50%] lg:w-[30%] rounded-xl p-1 overflow-hidden">


                        <div
                            className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] bg-white rounded-xl
    transition-transform duration-300 ease-in-out
    ${activeTab === 'overview'
                                    ? 'translate-x-0'
                                    : 'translate-x-[calc(100%-8px)]'
                                }`}
                        />

                        <button
                            onClick={() => setActiveTab('overview')}
                            className={`relative z-10 flex-1 py-2 text-center rounded-xl transition-colors font-medium ${activeTab === 'overview'
                                ? `bg-white ${Colors.primary}`
                                : 'text-gray-400'
                                }`}
                        >
                            Overview
                        </button>

                        <button
                            onClick={() => setActiveTab('evidence')}
                            className={`relative z-10 flex-1 py-2 text-center rounded-xl transition-colors font-medium ${activeTab === 'evidence'
                                ? `bg-white ${Colors.primary}`
                                : 'text-gray-400'
                                }`}
                        >
                            Evidence
                        </button>
                    </div>

                    {/* Content */}
                    <div className="mt-4 ">
                        {activeTab === 'overview' && (
                            <div>
                                {/* Overview Box */}
                                <div className="w-full mx-auto bg-white rounded-xl border border-gray-200 p-6">
                                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                                        {DATA.map((item) => (
                                            <div key={item.id} className="contents">
                                                {/* Left label */}
                                                <div className="col-span-1 sm:col-span-3 flex">
                                                    <div
                                                        className="bg-[#f4f5f7] text-sm font-medium px-4 py-3 rounded-lg flex-1"
                                                        style={{ color: Colors.primary }}
                                                    >
                                                        {item.label}
                                                    </div>
                                                </div>

                                                {/* Right content */}
                                                <div className="col-span-1 sm:col-span-9 flex mt-2 sm:mt-0">
                                                    <div
                                                        className={`text-sm px-5 py-4 rounded-lg flex-1 ${false
                                                            ? "bg-blue-50 border-2 border-blue-500"
                                                            : "bg-gray-50 border-gray-200"
                                                            }`}
                                                        style={{ color: Colors.primary }}
                                                    >
                                                        {item.content}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Leaders Box */}
                                <div className="w-full bg-white rounded-lg border border-gray-200 p-4 mt-5">
                                    {/* Header */}
                                    <h3
                                        className="text-sm font-semibold mb-3"
                                        style={{ color: Colors.primary }}
                                    >
                                        Leaders
                                    </h3>

                                    {/* Leaders List */}
                                    <div className="flex flex-col sm:flex-row gap-3">
                                        {[1, 2].map((_, i) => (
                                            <div
                                                key={i}
                                                className="flex items-center gap-3 px-3 py-2 rounded-lg bg-[#F5F8FA]"
                                            >
                                                {/* Avatar */}
                                                <img
                                                    src={Images.char1}
                                                    alt="Leader"
                                                    className="w-9 h-9 rounded-full object-cover"
                                                />

                                                {/* Text */}
                                                <div className="leading-tight">
                                                    <p
                                                        className="text-sm font-medium"
                                                        style={{ color: Colors.primary }}
                                                    >
                                                        Ahmed Al-Ali
                                                    </p>
                                                    <p
                                                        className="text-xs"
                                                        style={{ color: Colors.secondary }}
                                                    >
                                                        Strategy Perspective
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'evidence' && (
                            <div>
                                <DataTable
                                    data={data}
                                    columns={columns}
                                    enableCheckbox={false}
                                
                                />
                            </div>
                        )}
                    </div>
                </div>
            </div>
            {activeTab === 'evidence' && <div className="w-full mt-5">
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">

                    {/* COMMENTS */}
                    <div className="rounded-xl border border-slate-200 bg-white shadow-sm xl:col-span-8">
                        <div className="px-5 pt-4 pb-3">
                            <h3 className="text-[16px] font-bold text-slate-800">
                                Comments
                            </h3>
                        </div>

                        {comments.map((comment, index) => (
                            <div key={comment.id} className="m-5 mt-0 border rounded-xl">
                                <div className="flex items-start gap-3 px-5 py-4">
                                    <div
                                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[12px] font-bold"
                                        style={{ backgroundColor: '#E0E8ED', color: '#8597A8' }}
                                    >
                                        {comment.initial}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center justify-between gap-3">
                                            <p className="truncate text-[14px] font-bold text-slate-800">
                                                {comment.name}
                                            </p>
                                            <p
                                                className="shrink-0 text-[11px] text-slate-400"
                                                style={{ color: Colors.secondary }}
                                            >
                                                {comment.date}
                                            </p>
                                        </div>

                                        <p
                                            className="mt-1 text-[12px] leading-confirmation text-slate-600"
                                            style={{ color: Colors.primary }}
                                        >
                                            {comment.text}
                                        </p>
                                    </div>
                                </div>

                                {index !== comments.length - 1 && (
                                    <div className="h-px w-full bg-slate-200" />
                                )}
                            </div>
                        ))}

                        {/* Input */}
                        <div className="px-5 pb-5">
                            <div className="mt-2 rounded-lg border border-slate-200">
                                <textarea className="min-h-[110px] w-full resize-none rounded-lg bg-white px-3 py-3 text-[12px] text-slate-700 outline-none" />
                            </div>

                            <button
                                className="mt-4 inline-flex items-center gap-2 rounded-md px-4 py-2 text-[12px] font-semibold text-white"
                                style={{ backgroundColor: Colors.primary }}
                            >
                                <svg
                                    width="14"
                                    height="14"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M22 2L11 13"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <path
                                        d="M22 2L15 22L11 13L2 9L22 2Z"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                                Post Comment
                            </button>
                        </div>
                    </div>

                    {/* RECENT ACTIVITIES */}
                    <div className="rounded-xl border border-slate-200 bg-white shadow-sm xl:col-span-4">
                        <div className="px-5 pt-4 pb-3">
                            <h3 className="text-[16px] font-bold text-slate-800">
                                Recent Activities
                            </h3>
                        </div>

                        <div className="h-px w-full bg-slate-200" />

                        {activities.map((item, index) => (
                            <div key={index}>
                                <div className="flex items-start gap-3 px-5 py-4">
                                    <span
                                        className="mt-[7px] h-[10px] w-[10px] shrink-0 rounded-full"
                                        style={{ backgroundColor: '#DB1F26' }}
                                    />
                                    <div className="flex w-full justify-between gap-3">
                                        <p className="text-[16px] font-medium text-slate-800 flex-1">
                                            {item.text}
                                        </p>
                                        <p className="mt-1 text-[11px] text-slate-400 whitespace-nowrap">
                                            {item.time}
                                        </p>
                                    </div>
                                </div>

                                {index !== activities.length - 1 && (
                                    <div className="h-px w-full bg-slate-200" />
                                )}
                            </div>
                        ))}
                    </div>

                </div>
            </div>}

        </div>
    );
};

export default Detail;