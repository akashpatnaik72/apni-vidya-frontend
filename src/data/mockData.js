export const initialInstituteInfo = {
  name: "Allen & Vidya Academy 2.0",
  code: "AV-2026-DEL",
  tagline: "Empowering Next-Gen Rankers in IIT-JEE, NEET & Olympiads",
  logo: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=200",
  phone: "+91 98765 43210",
  email: "contact@apnividya2.org",
  address: "Knowledge Hub Building, 4th Floor, South Extension Part II, New Delhi - 110049",
  gst: "07AAAAA0000A1Z5",
  academicYear: "2026-2027",
};

export const initialStats = {
  totalStudents: 1485,
  studentsGrowth: "+14.2% from last month",
  totalTeachers: 42,
  teachersActive: "38 Currently in Class",
  totalCourses: 18,
  activeCourses: "12 Ongoing Batches",
  totalRevenue: 8450000,
  monthlyRevenue: 1250000,
  pendingFees: 640000,
  overdueFees: 180000,
  todayAttendance: 94.6,
  attendanceBreakdown: { present: 1405, absent: 55, late: 25 },
};

export const initialStudents = [
  {
    id: "STU-1001",
    name: "Aarav Sharma",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150",
    batch: "JEE Super 30 (Batch A)",
    phone: "+91 98123 45678",
    email: "aarav.sharma@example.com",
    attendance: 96,
    feeStatus: "Paid",
    totalFee: 125000,
    paidAmount: 125000,
    pendingAmount: 0,
    status: "Active",
    parentName: "Rajesh Sharma",
    parentPhone: "+91 98123 00001",
    joinDate: "15 Apr 2025",
    rollNo: "2026-JEE-01",
    rank: 1,
    performanceScore: 94,
    recentTests: [
      { testName: "JEE Main Full Mock #4", score: "282/300", rank: 1, date: "12 Jul 2026" },
      { testName: "Physics Mechanics Advanced", score: "92/100", rank: 2, date: "05 Jul 2026" },
      { testName: "Chemistry Organic Mastery", score: "95/100", rank: 1, date: "28 Jun 2026" }
    ],
    documents: [
      { name: "Aadhaar Card.pdf", size: "1.2 MB", date: "15 Apr 2025" },
      { name: "10th Marksheet.pdf", size: "2.4 MB", date: "15 Apr 2025" }
    ]
  },
  {
    id: "STU-1002",
    name: "Ananya Gupta",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    batch: "NEET Achievers 2026",
    phone: "+91 98234 56789",
    email: "ananya.g@example.com",
    attendance: 92,
    feeStatus: "Partial",
    totalFee: 110000,
    paidAmount: 70000,
    pendingAmount: 40000,
    status: "Active",
    parentName: "Sanjay Gupta",
    parentPhone: "+91 98234 00002",
    joinDate: "02 May 2025",
    rollNo: "2026-NEET-04",
    rank: 3,
    performanceScore: 89,
    recentTests: [
      { testName: "NEET Biology Grand Test", score: "348/360", rank: 2, date: "14 Jul 2026" },
      { testName: "Organic Chemistry Mock", score: "165/180", rank: 4, date: "08 Jul 2026" }
    ],
    documents: [
      { name: "Aadhaar Card.pdf", size: "1.1 MB", date: "02 May 2025" }
    ]
  },
  {
    id: "STU-1003",
    name: "Rohan Verma",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    batch: "JEE Super 30 (Batch A)",
    phone: "+91 98345 67890",
    email: "rohan.v@example.com",
    attendance: 88,
    feeStatus: "Overdue",
    totalFee: 125000,
    paidAmount: 50000,
    pendingAmount: 75000,
    status: "Active",
    parentName: "Vikram Verma",
    parentPhone: "+91 98345 00003",
    joinDate: "10 May 2025",
    rollNo: "2026-JEE-09",
    rank: 7,
    performanceScore: 82,
    recentTests: [
      { testName: "JEE Main Full Mock #4", score: "235/300", rank: 8, date: "12 Jul 2026" }
    ],
    documents: [
      { name: "10th Marksheet.pdf", size: "1.8 MB", date: "10 May 2025" }
    ]
  },
  {
    id: "STU-1004",
    name: "Priya Patel",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
    batch: "Foundation Class 10th",
    phone: "+91 98456 78901",
    email: "priya.patel@example.com",
    attendance: 98,
    feeStatus: "Paid",
    totalFee: 75000,
    paidAmount: 75000,
    pendingAmount: 0,
    status: "Active",
    parentName: "Amit Patel",
    parentPhone: "+91 98456 00004",
    joinDate: "01 Jun 2025",
    rollNo: "2026-FND-02",
    rank: 2,
    performanceScore: 95,
    recentTests: [
      { testName: "Olympiad Math Practice", score: "98/100", rank: 1, date: "10 Jul 2026" }
    ],
    documents: [
      { name: "Student_ID.pdf", size: "890 KB", date: "01 Jun 2025" }
    ]
  },
  {
    id: "STU-1005",
    name: "Kabir Mehta",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    batch: "NEET Achievers 2026",
    phone: "+91 98567 89012",
    email: "kabir.mehta@example.com",
    attendance: 94,
    feeStatus: "Paid",
    totalFee: 110000,
    paidAmount: 110000,
    pendingAmount: 0,
    status: "Active",
    parentName: "Sunil Mehta",
    parentPhone: "+91 98567 00005",
    joinDate: "18 May 2025",
    rollNo: "2026-NEET-12",
    rank: 5,
    performanceScore: 91,
    recentTests: [
      { testName: "NEET Physics Mechanics", score: "160/180", rank: 4, date: "15 Jul 2026" }
    ],
    documents: []
  },
  {
    id: "STU-1006",
    name: "Diya Roy",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150",
    batch: "JEE Crash Course 2026",
    phone: "+91 98678 90123",
    email: "diya.roy@example.com",
    attendance: 84,
    feeStatus: "Partial",
    totalFee: 60000,
    paidAmount: 30000,
    pendingAmount: 30000,
    status: "Active",
    parentName: "Debashish Roy",
    parentPhone: "+91 98678 00006",
    joinDate: "10 Jun 2025",
    rollNo: "2026-CRS-05",
    rank: 12,
    performanceScore: 78,
    recentTests: [],
    documents: []
  }
];

export const initialTeachers = [
  {
    id: "TCH-201",
    name: "Dr. R. K. Handa",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150",
    subject: "Physics (Advanced)",
    experience: "14+ Years (Ex-FIITJEE HOD)",
    phone: "+91 98111 22334",
    email: "rk.handa@apnividya2.org",
    rating: 4.9,
    assignedBatches: ["JEE Super 30 (Batch A)", "JEE Pinnacle 2026"],
    activeClassesCount: 18,
    performance: 98,
    bio: "IIT Delhi Alumnus with over a decade of experience producing top 100 AIR rankers."
  },
  {
    id: "TCH-202",
    name: "Prof. Sunita Deshmukh",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150",
    subject: "Organic & Inorganic Chemistry",
    experience: "11 Years",
    phone: "+91 98222 33445",
    email: "sunita.d@apnividya2.org",
    rating: 4.8,
    assignedBatches: ["NEET Achievers 2026", "JEE Super 30 (Batch A)"],
    activeClassesCount: 16,
    performance: 96,
    bio: "Ph.D. in Organic Chemistry, author of 3 best-selling NEET prep books."
  },
  {
    id: "TCH-203",
    name: "Er. Vineet Agarwal",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150",
    subject: "Mathematics & Calculus",
    experience: "9 Years (Ex-Allen Senior Faculty)",
    phone: "+91 98333 44556",
    email: "vineet.a@apnividya2.org",
    rating: 4.9,
    assignedBatches: ["JEE Super 30 (Batch A)", "Foundation Class 10th"],
    activeClassesCount: 20,
    performance: 97,
    bio: "Specialist in Higher Algebra, Calculus problem shortcuts & Vedic speed math."
  },
  {
    id: "TCH-204",
    name: "Dr. Meenakshi Sundaram",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150",
    subject: "Botany & Zoology",
    experience: "15 Years",
    phone: "+91 98444 55667",
    email: "meenakshi.s@apnividya2.org",
    rating: 4.9,
    assignedBatches: ["NEET Achievers 2026", "NEET Repeater Special"],
    activeClassesCount: 22,
    performance: 99,
    bio: "Former AIIMS researcher specializing in NCERT line-by-line breakdown for NEET."
  }
];

export const initialCourses = [
  {
    id: "CRS-101",
    name: "IIT-JEE 2-Year Pinnacle Program",
    category: "Engineering",
    targetExam: "JEE Main & Advanced 2027",
    duration: "24 Months",
    totalFee: 145000,
    enrolledStudents: 340,
    progress: 45,
    modulesCount: 28,
    status: "Active",
    description: "Comprehensive 2-year classroom course covering XI & XII syllabus with 500+ hours of problem solving.",
    bgGradient: "from-blue-600 to-indigo-700"
  },
  {
    id: "CRS-102",
    name: "NEET Ultimate Medical Batch",
    category: "Medical",
    targetExam: "NEET UG 2026",
    duration: "12 Months",
    totalFee: 120000,
    enrolledStudents: 410,
    progress: 70,
    modulesCount: 24,
    status: "Active",
    description: "Rigorous 1-year course for NEET aspirants focused on NCERT mastery, daily DPPS and weekly OMR tests.",
    bgGradient: "from-emerald-600 to-teal-700"
  },
  {
    id: "CRS-103",
    name: "Class 10th Olympiad & NTSE Foundation",
    category: "Foundation",
    targetExam: "CBSE + NTSE + Olympiad",
    duration: "10 Months",
    totalFee: 75000,
    enrolledStudents: 220,
    progress: 60,
    modulesCount: 18,
    status: "Active",
    description: "Build rock-solid Science & Math fundamentals for class 10th board exams and early competitive prep.",
    bgGradient: "from-purple-600 to-pink-600"
  },
  {
    id: "CRS-104",
    name: "JEE Main 90-Day Crash Course",
    category: "Crash Course",
    targetExam: "JEE Main Jan Session",
    duration: "3 Months",
    totalFee: 45000,
    enrolledStudents: 185,
    progress: 85,
    modulesCount: 12,
    status: "Active",
    description: "Fast-track revision batch with high-weightage topic tricks, past 10-year PYQ solve & grand mock tests.",
    bgGradient: "from-amber-500 to-orange-600"
  }
];

export const initialBatches = [
  {
    id: "BAT-01",
    name: "JEE Super 30 (Batch A)",
    course: "IIT-JEE 2-Year Pinnacle Program",
    teacher: "Dr. R. K. Handa",
    capacity: 30,
    enrolled: 28,
    room: "Lab Hall 101",
    schedule: "Mon, Wed, Fri | 08:30 AM - 12:30 PM",
    progress: 68,
    status: "Ongoing"
  },
  {
    id: "BAT-02",
    name: "NEET Achievers 2026",
    course: "NEET Ultimate Medical Batch",
    teacher: "Dr. Meenakshi Sundaram",
    capacity: 45,
    enrolled: 42,
    room: "Auditorium B",
    schedule: "Tue, Thu, Sat | 09:00 AM - 01:00 PM",
    progress: 74,
    status: "Ongoing"
  },
  {
    id: "BAT-03",
    name: "Foundation 10th Elite",
    course: "Class 10th Olympiad & NTSE Foundation",
    teacher: "Er. Vineet Agarwal",
    capacity: 40,
    enrolled: 35,
    room: "Classroom 204",
    schedule: "Daily Evening | 04:30 PM - 07:00 PM",
    progress: 52,
    status: "Ongoing"
  },
  {
    id: "BAT-04",
    name: "JEE Crash Velocity",
    course: "JEE Main 90-Day Crash Course",
    teacher: "Prof. Sunita Deshmukh",
    capacity: 50,
    enrolled: 48,
    room: "Classroom 302",
    schedule: "Mon to Sat | 02:00 PM - 05:00 PM",
    progress: 88,
    status: "Ongoing"
  }
];

export const initialAdmissions = [
  {
    id: "ADM-501",
    studentName: "Devansh Nanda",
    phone: "+91 99887 76655",
    email: "devansh@example.com",
    courseApplied: "IIT-JEE 2-Year Pinnacle Program",
    admissionTestScore: "88/100",
    status: "Pending",
    appliedDate: "18 Jul 2026",
    notes: "Scholarship eligible (25% off based on screening test)."
  },
  {
    id: "ADM-502",
    studentName: "Tanya Kashyap",
    phone: "+91 99776 65544",
    email: "tanya.k@example.com",
    courseApplied: "NEET Ultimate Medical Batch",
    admissionTestScore: "94/100",
    status: "Approved",
    appliedDate: "16 Jul 2026",
    notes: "Fee paid via UPI. Assigned to NEET Achievers 2026."
  },
  {
    id: "ADM-503",
    studentName: "Harshvardhan Singh",
    phone: "+91 99665 54433",
    email: "harsh@example.com",
    courseApplied: "JEE Main 90-Day Crash Course",
    admissionTestScore: "42/100",
    status: "Rejected",
    appliedDate: "14 Jul 2026",
    notes: "Did not meet prerequisite cutoff."
  },
  {
    id: "ADM-504",
    studentName: "Isha Malhotra",
    phone: "+91 99554 43322",
    email: "isha.m@example.com",
    courseApplied: "Class 10th Olympiad & NTSE Foundation",
    admissionTestScore: "90/100",
    status: "Pending",
    appliedDate: "19 Jul 2026",
    notes: "Parent requested demo class before final fee clearance."
  }
];

export const initialFeesHistory = [
  {
    receiptNo: "REC-2026-8901",
    studentName: "Aarav Sharma",
    studentId: "STU-1001",
    batch: "JEE Super 30 (Batch A)",
    amount: 35000,
    paymentMode: "UPI / Razorpay",
    date: "15 Jul 2026",
    status: "Paid",
    invoiceUrl: "#"
  },
  {
    receiptNo: "REC-2026-8902",
    studentName: "Ananya Gupta",
    studentId: "STU-1002",
    batch: "NEET Achievers 2026",
    amount: 30000,
    paymentMode: "Bank HDFC Transfer",
    date: "14 Jul 2026",
    status: "Paid",
    invoiceUrl: "#"
  },
  {
    receiptNo: "REC-2026-8899",
    studentName: "Kabir Mehta",
    studentId: "STU-1005",
    batch: "NEET Achievers 2026",
    amount: 55000,
    paymentMode: "Credit Card",
    date: "11 Jul 2026",
    status: "Paid",
    invoiceUrl: "#"
  },
  {
    receiptNo: "REC-2026-8895",
    studentName: "Priya Patel",
    studentId: "STU-1004",
    batch: "Foundation Class 10th",
    amount: 25000,
    paymentMode: "Cheque #402911",
    date: "08 Jul 2026",
    status: "Paid",
    invoiceUrl: "#"
  }
];

export const initialAnnouncements = [
  {
    id: "ANC-101",
    title: "🚀 All India Grand Mock Test #5 Scheduled for Sunday",
    message: "Mandatory for all JEE Advanced & NEET 2026 aspirants. Test timing: 09:00 AM - 12:00 PM. OMR sheets will be evaluated with instant AI breakdown.",
    author: "Director - Dr. S. K. Bansal",
    date: "Today, 10:30 AM",
    target: "All",
    category: "Exam Notice",
    priority: "High",
    isPinned: true
  },
  {
    id: "ANC-102",
    title: "📢 Parent-Teacher Meeting (PTM) & Quarterly Performance Review",
    message: "Physical PTM scheduled for July 26th (Saturday) from 10 AM to 2 PM. Detailed progress reports and test analytics will be handed over.",
    author: "Academic Coordinator",
    date: "Yesterday, 04:15 PM",
    target: "Parents",
    category: "PTM",
    priority: "Medium",
    isPinned: false
  },
  {
    id: "ANC-103",
    title: "📚 New Advanced Organic Chemistry & Mechanics Worksheets Uploaded",
    message: "Students can now download Level-3 subjective problem sets from their student portal study material section.",
    author: "Prof. Sunita Deshmukh",
    date: "18 Jul 2026",
    target: "Students",
    category: "Study Material",
    priority: "Normal",
    isPinned: false
  }
];

export const initialTimetable = [
  {
    day: "Monday",
    slots: [
      { time: "08:30 AM - 10:30 AM", subject: "Physics Mechanics", teacher: "Dr. R. K. Handa", batch: "JEE Super 30", room: "Lab 101" },
      { time: "10:45 AM - 12:45 PM", subject: "Organic Chemistry", teacher: "Prof. Sunita Deshmukh", batch: "NEET Achievers", room: "Hall B" },
      { time: "02:00 PM - 04:00 PM", subject: "Calculus & Functions", teacher: "Er. Vineet Agarwal", batch: "JEE Super 30", room: "Lab 101" },
      { time: "04:30 PM - 06:30 PM", subject: "Foundation Science", teacher: "Dr. Meenakshi S.", batch: "Foundation 10th", room: "Class 204" }
    ]
  },
  {
    day: "Tuesday",
    slots: [
      { time: "08:30 AM - 10:30 AM", subject: "Botany & Cell Bio", teacher: "Dr. Meenakshi S.", batch: "NEET Achievers", room: "Hall B" },
      { time: "10:45 AM - 12:45 PM", subject: "Electrostatics", teacher: "Dr. R. K. Handa", batch: "JEE Velocity", room: "Class 302" },
      { time: "02:00 PM - 04:00 PM", subject: "Inorganic Chemistry", teacher: "Prof. Sunita Deshmukh", batch: "JEE Super 30", room: "Lab 101" },
      { time: "04:30 PM - 06:30 PM", subject: "Vedic Math & Logic", teacher: "Er. Vineet Agarwal", batch: "Foundation 10th", room: "Class 204" }
    ]
  },
  {
    day: "Wednesday",
    slots: [
      { time: "08:30 AM - 10:30 AM", subject: "Rotation Mechanics", teacher: "Dr. R. K. Handa", batch: "JEE Super 30", room: "Lab 101" },
      { time: "10:45 AM - 12:45 PM", subject: "Human Physiology", teacher: "Dr. Meenakshi S.", batch: "NEET Achievers", room: "Hall B" },
      { time: "02:00 PM - 04:00 PM", subject: "Coordinate Geometry", teacher: "Er. Vineet Agarwal", batch: "JEE Velocity", room: "Class 302" }
    ]
  },
  {
    day: "Thursday",
    slots: [
      { time: "08:30 AM - 10:30 AM", subject: "Physical Chemistry", teacher: "Prof. Sunita Deshmukh", batch: "NEET Achievers", room: "Hall B" },
      { time: "10:45 AM - 12:45 PM", subject: "Differential Equations", teacher: "Er. Vineet Agarwal", batch: "JEE Super 30", room: "Lab 101" },
      { time: "02:00 PM - 04:00 PM", subject: "Optics & Waves", teacher: "Dr. R. K. Handa", batch: "JEE Velocity", room: "Class 302" }
    ]
  },
  {
    day: "Friday",
    slots: [
      { time: "08:30 AM - 10:30 AM", subject: "Algebra & Vectors", teacher: "Er. Vineet Agarwal", batch: "JEE Super 30", room: "Lab 101" },
      { time: "10:45 AM - 12:45 PM", subject: "Zoology Genetics", teacher: "Dr. Meenakshi S.", batch: "NEET Achievers", room: "Hall B" },
      { time: "02:00 PM - 04:00 PM", subject: "Thermodynamics", teacher: "Dr. R. K. Handa", batch: "JEE Velocity", room: "Class 302" }
    ]
  },
  {
    day: "Saturday",
    slots: [
      { time: "09:00 AM - 12:00 PM", subject: "Full Length Mock Exam", teacher: "All Faculty Panel", batch: "All Batches", room: "Grand Auditorium" },
      { time: "02:00 PM - 04:00 PM", subject: "Doubt Resolution Session", teacher: "Senior Mentors", batch: "All Batches", room: "Doubt Counter 1-4" }
    ]
  }
];

export const revenueData = [
  { month: "Jan", revenue: 620000, expenses: 280000, target: 600000 },
  { month: "Feb", revenue: 690000, expenses: 310000, target: 650000 },
  { month: "Mar", revenue: 840000, expenses: 350000, target: 700000 },
  { month: "Apr", revenue: 1120000, expenses: 420000, target: 900000 },
  { month: "May", revenue: 1350000, expenses: 490000, target: 1100000 },
  { month: "Jun", revenue: 1180000, expenses: 460000, target: 1100000 },
  { month: "Jul", revenue: 1250000, expenses: 480000, target: 1200000 },
];

export const studentGrowthData = [
  { month: "Jan", total: 920, newAdmissions: 85 },
  { month: "Feb", total: 1010, newAdmissions: 95 },
  { month: "Mar", total: 1140, newAdmissions: 130 },
  { month: "Apr", total: 1290, newAdmissions: 160 },
  { month: "May", total: 1380, newAdmissions: 110 },
  { month: "Jun", total: 1420, newAdmissions: 65 },
  { month: "Jul", total: 1485, newAdmissions: 80 },
];

export const attendanceTrendData = [
  { week: "Week 1", present: 95.2, absent: 3.5, late: 1.3 },
  { week: "Week 2", present: 93.8, absent: 4.2, late: 2.0 },
  { week: "Week 3", present: 96.1, absent: 2.8, late: 1.1 },
  { week: "Week 4", present: 94.6, absent: 3.7, late: 1.7 },
];

export const subjectPerformanceTrend = [
  { month: "Jan", Physics: 78, Chemistry: 82, Maths: 74, Biology: 88 },
  { month: "Feb", Physics: 81, Chemistry: 85, Maths: 79, Biology: 90 },
  { month: "Mar", Physics: 84, Chemistry: 88, Maths: 82, Biology: 92 },
  { month: "Apr", Physics: 88, Chemistry: 91, Maths: 86, Biology: 94 },
  { month: "May", Physics: 91, Chemistry: 93, Maths: 89, Biology: 95 },
  { month: "Jun", Physics: 93, Chemistry: 95, Maths: 92, Biology: 97 },
  { month: "Jul", Physics: 96, Chemistry: 97, Maths: 94, Biology: 98 },
];

export const batchComparisonData = [
  { batch: "JEE Super 30", avgScore: 88, attendance: 96 },
  { batch: "NEET Achievers", avgScore: 92, attendance: 94 },
  { batch: "Foundation 10th", avgScore: 85, attendance: 98 },
  { batch: "JEE Velocity", avgScore: 79, attendance: 89 },
];

export const childRankHistoryData = [
  { test: "Mock #1", rank: 5, percentile: 98.2 },
  { test: "Mock #2", rank: 3, percentile: 99.1 },
  { test: "Mock #3", rank: 2, percentile: 99.5 },
  { test: "Mock #4", rank: 1, percentile: 99.84 },
];

export const homeworkCompletionTrend = [
  { week: "Week 1", rate: 82 },
  { week: "Week 2", rate: 88 },
  { week: "Week 3", rate: 91 },
  { week: "Week 4", rate: 95 },
];

export const dailyAttendanceTrend = [
  { day: "Mon", presentPct: 96.5 },
  { day: "Tue", presentPct: 95.8 },
  { day: "Wed", presentPct: 97.2 },
  { day: "Thu", presentPct: 94.1 },
  { day: "Fri", presentPct: 96.8 },
  { day: "Sat", presentPct: 98.0 },
];

export const recentActivities = [
  { id: 1, text: "New student Aarav Sharma enrolled in JEE Super 30", time: "10 mins ago", type: "admission" },
  { id: 2, text: "Fee payment of ₹35,000 received from Receipt #8901", time: "25 mins ago", type: "fee" },
  { id: 3, text: "Dr. R. K. Handa updated Physics DPP #14 solutions", time: "1 hour ago", type: "academic" },
  { id: 4, text: "Grand Mock Test #5 announcement dispatched to 1,485 students", time: "2 hours ago", type: "announcement" },
  { id: 5, text: "Attendance marked for NEET Achievers (42/45 Present)", time: "3 hours ago", type: "attendance" },
];
