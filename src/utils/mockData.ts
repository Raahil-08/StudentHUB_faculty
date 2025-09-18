// Mock data for Faculty Dashboard

export interface Student {
  id: string;
  name: string;
  rollNo: string;
  department: string;
  year: number;
  email: string;
}

export interface Submission {
  id: string;
  studentId: string;
  studentName: string;
  rollNo: string;
  department: string;
  year: number;
  title: string;
  description: string;
  category: 'Competition' | 'Sports' | 'Research' | 'Cultural' | 'Technical' | 'Academic' | 'Group Project' | 'Personal Project' | 'Internship';
  level: 'International' | 'National' | 'District' | 'Inter-college' | 'Inter-institution' | null;
  dateSubmitted: string;
  status: 'pending' | 'approved' | 'rejected' | 'suspicious';
  aiVerification: 'verified' | 'suspicious' | 'flagged';
  aiNotes?: string;
  fileUrl: string;
  approvedBy?: 'AI' | 'Faculty';
  approvedDate?: string;
}

export interface Faculty {
  id: string;
  name: string;
  email: string;
  department: string;
  designation: string;
  avatar: string;
}

export interface Message {
  id: string;
  submissionId: string;
  studentId: string;
  facultyId: string;
  message: string;
  sender: 'student' | 'faculty';
  timestamp: string;
  read: boolean;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'submission' | 'message' | 'announcement';
  timestamp: string;
  read: boolean;
}

// Mock Students
export const mockStudents: Student[] = [
  { id: '1', name: 'Aarav Sharma', rollNo: 'CS21001', department: 'Computer Science', year: 3, email: 'aarav@university.edu' },
  { id: '2', name: 'Priya Patel', rollNo: 'EC21002', department: 'Electronics', year: 2, email: 'priya@university.edu' },
  { id: '3', name: 'Rahul Kumar', rollNo: 'ME21003', department: 'Mechanical', year: 4, email: 'rahul@university.edu' },
  { id: '4', name: 'Sneha Singh', rollNo: 'CS21004', department: 'Computer Science', year: 3, email: 'sneha@university.edu' },
  { id: '5', name: 'Arjun Reddy', rollNo: 'EE21005', department: 'Electrical', year: 2, email: 'arjun@university.edu' },
  { id: '6', name: 'Ananya Gupta', rollNo: 'BT21006', department: 'Biotechnology', year: 1, email: 'ananya@university.edu' },
  { id: '7', name: 'Karthik Iyer', rollNo: 'CS21007', department: 'Computer Science', year: 4, email: 'karthik@university.edu' },
  { id: '8', name: 'Meera Joshi', rollNo: 'CH21008', department: 'Chemical', year: 3, email: 'meera@university.edu' },
  { id: '9', name: 'Rohit Verma', rollNo: 'IT21009', department: 'Information Technology', year: 2, email: 'rohit@university.edu' },
  { id: '10', name: 'Kavya Nair', rollNo: 'EC21010', department: 'Electronics', year: 4, email: 'kavya@university.edu' },
];

// Mock Faculty
export const mockFaculty: Faculty[] = [
  { id: '1', name: 'Dr. Rajesh Kumar', email: 'rajesh@university.edu', department: 'Computer Science', designation: 'Professor', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rajesh' },
  { id: '2', name: 'Prof. Sunita Sharma', email: 'sunita@university.edu', department: 'Electronics', designation: 'Associate Professor', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sunita' },
  { id: '3', name: 'Dr. Amit Patel', email: 'amit@university.edu', department: 'Mechanical', designation: 'Assistant Professor', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=amit' },
  { id: '4', name: 'Prof. Kavita Singh', email: 'kavita@university.edu', department: 'Electrical', designation: 'Professor', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=kavita' },
  { id: '5', name: 'Dr. Suresh Reddy', email: 'suresh@university.edu', department: 'Biotechnology', designation: 'Professor', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=suresh' },
];

// Mock Submissions - Mix of auto-approved and suspicious
export const mockSubmissions: Submission[] = [
  // Suspicious submissions (need faculty review)
  {
    id: '1',
    studentId: '1',
    studentName: 'Aarav Sharma',
    rollNo: 'CS21001',
    department: 'Computer Science',
    year: 3,
    title: 'International Coding Championship 2024',
    description: 'Participated in the International Coding Championship held at MIT, USA. Secured 3rd position among 500+ participants from 50 countries. Implemented advanced algorithms in competitive programming.',
    category: 'Competition',
    level: 'International',
    dateSubmitted: '2024-01-15',
    status: 'suspicious',
    aiVerification: 'suspicious',
    aiNotes: 'Certificate format appears inconsistent with standard MIT formats. Requires verification.',
    fileUrl: '/certificates/cert1.pdf'
  },
  {
    id: '2',
    studentId: '2',
    studentName: 'Priya Patel',
    rollNo: 'EC21002',
    department: 'Electronics',
    year: 2,
    title: 'National Science Olympiad Winner',
    description: 'Won Gold Medal in National Science Olympiad conducted by Indian Association of Physics Teachers. Competed against 1000+ students nationwide.',
    category: 'Competition',
    level: 'National',
    dateSubmitted: '2024-01-12',
    status: 'suspicious',
    aiVerification: 'suspicious',
    aiNotes: 'Medal description does not match standard IAPT formats. Date verification needed.',
    fileUrl: '/certificates/cert2.pdf'
  },
  {
    id: '3',
    studentId: '3',
    studentName: 'Rahul Kumar',
    rollNo: 'ME21003',
    department: 'Mechanical',
    year: 4,
    title: 'Research Paper Published - IEEE Conference',
    description: 'Published research paper titled "Advanced Materials in Aerospace Engineering" in IEEE International Conference on Materials Science.',
    category: 'Research',
    level: 'International',
    dateSubmitted: '2024-01-10',
    status: 'suspicious',
    aiVerification: 'flagged',
    aiNotes: 'IEEE paper ID could not be verified in database. Requires manual check.',
    fileUrl: '/certificates/cert3.pdf'
  },
  {
    id: '4',
    studentId: '4',
    studentName: 'Sneha Singh',
    rollNo: 'CS21004',
    department: 'Computer Science',
    year: 3,
    title: 'Hackathon Winner - TechFest 2024',
    description: 'Won first prize in 48-hour hackathon at TechFest Mumbai. Developed AI-powered healthcare solution.',
    category: 'Technical',
    level: 'National',
    dateSubmitted: '2024-01-08',
    status: 'suspicious',
    aiVerification: 'suspicious',
    aiNotes: 'Event dates overlap with semester exams. Timeline verification required.',
    fileUrl: '/certificates/cert4.pdf'
  },
  {
    id: '5',
    studentId: '5',
    studentName: 'Arjun Reddy',
    rollNo: 'EE21005',
    department: 'Electrical',
    year: 2,
    title: 'District Level Sports Championship',
    description: 'Won Bronze medal in District Level Table Tennis Championship. Represented university team.',
    category: 'Sports',
    level: 'District',
    dateSubmitted: '2024-01-05',
    status: 'suspicious',
    aiVerification: 'suspicious',
    aiNotes: 'Certificate lacks official district sports authority seal.',
    fileUrl: '/certificates/cert5.pdf'
  },
  {
    id: '6',
    studentId: '6',
    studentName: 'Ananya Gupta',
    rollNo: 'BT21006',
    department: 'Biotechnology',
    year: 1,
    title: 'Software Development Internship at TechCorp',
    description: 'Completed 3-month internship at TechCorp, worked on React applications and gained hands-on experience in full-stack development.',
    category: 'Internship',
    level: null,
    dateSubmitted: '2024-01-22',
    status: 'suspicious',
    aiVerification: 'verified',
    aiNotes: 'AI verified documents but requires faculty approval for internship completion.',
    fileUrl: '/certificates/cert6.pdf'
  },
  {
    id: '7',
    studentId: '7',
    studentName: 'Karthik Iyer',
    rollNo: 'CS21007',
    department: 'Computer Science',
    year: 4,
    title: 'AI Chatbot Development - Group Project',
    description: 'Developed an AI-powered customer service chatbot as part of final year group project. Collaborated with 4 team members.',
    category: 'Group Project',
    level: 'Inter-college',
    dateSubmitted: '2024-01-20',
    status: 'suspicious',
    aiVerification: 'suspicious',
    aiNotes: 'Group project documentation requires verification of all team member contributions.',
    fileUrl: '/certificates/cert7.pdf'
  },
  {
    id: '8',
    studentId: '8',
    studentName: 'Meera Joshi',
    rollNo: 'CH21008',
    department: 'Chemical',
    year: 3,
    title: 'Portfolio Website - Personal Project',
    description: 'Created a personal portfolio website showcasing my chemical engineering projects and research work using modern web technologies.',
    category: 'Personal Project',
    level: 'Inter-institution',
    dateSubmitted: '2024-01-18',
    status: 'suspicious',
    aiVerification: 'suspicious',
    aiNotes: 'Personal project requires verification of originality and technical complexity.',
    fileUrl: '/certificates/cert8.pdf'
  }
];

// Auto-approved submissions (certificates page)
export const mockApprovedSubmissions: Submission[] = [
  {
    id: '101',
    studentId: '6',
    studentName: 'Ananya Gupta',
    rollNo: 'BT21006',
    department: 'Biotechnology',
    year: 1,
    title: 'NPTEL Course Completion - Biochemistry',
    description: 'Successfully completed 12-week NPTEL course on Advanced Biochemistry with 85% score.',
    category: 'Academic',
    level: 'National',
    dateSubmitted: '2024-01-20',
    status: 'approved',
    aiVerification: 'verified',
    fileUrl: '/certificates/cert101.pdf',
    approvedBy: 'Faculty',
    approvedDate: '2024-01-20'
  },
  {
    id: '102',
    studentId: '7',
    studentName: 'Karthik Iyer',
    rollNo: 'CS21007',
    department: 'Computer Science',
    year: 4,
    title: 'Google Summer of Code 2024',
    description: 'Selected for Google Summer of Code 2024. Worked on open-source machine learning library.',
    category: 'Technical',
    level: 'International',
    dateSubmitted: '2024-01-18',
    status: 'approved',
    aiVerification: 'verified',
    fileUrl: '/certificates/cert102.pdf',
    approvedBy: 'Faculty',
    approvedDate: '2024-01-18'
  },
  {
    id: '103',
    studentId: '8',
    studentName: 'Meera Joshi',
    rollNo: 'CH21008',
    department: 'Chemical',
    year: 3,
    title: 'Cultural Performance - University Fest',
    description: 'Won first prize in classical dance competition at university cultural fest.',
    category: 'Cultural',
    level: 'Inter-college',
    dateSubmitted: '2024-01-16',
    status: 'approved',
    aiVerification: 'verified',
    fileUrl: '/certificates/cert103.pdf',
    approvedBy: 'Faculty',
    approvedDate: '2024-01-17'
  },
  {
    id: '104',
    studentId: '9',
    studentName: 'Rohit Verma',
    rollNo: 'IT21009',
    department: 'Information Technology',
    year: 2,
    title: 'Software Development Internship at Microsoft',
    description: 'Completed 6-month internship at Microsoft India, worked on Azure cloud services and gained expertise in distributed systems.',
    category: 'Internship',
    level: null,
    dateSubmitted: '2024-01-25',
    status: 'approved',
    aiVerification: 'verified',
    fileUrl: '/certificates/cert104.pdf',
    approvedBy: 'Faculty',
    approvedDate: '2024-01-26'
  },
  {
    id: '105',
    studentId: '10',
    studentName: 'Kavya Nair',
    rollNo: 'EC21010',
    department: 'Electronics',
    year: 4,
    title: 'IoT Smart Home System - Group Project',
    description: 'Developed comprehensive IoT-based smart home automation system as final year group project with team of 5 members.',
    category: 'Group Project',
    level: 'Inter-institution',
    dateSubmitted: '2024-01-22',
    status: 'approved',
    aiVerification: 'verified',
    fileUrl: '/certificates/cert105.pdf',
    approvedBy: 'Faculty',
    approvedDate: '2024-01-23'
  },
  {
    id: '106',
    studentId: '1',
    studentName: 'Aarav Sharma',
    rollNo: 'CS21001',
    department: 'Computer Science',
    year: 3,
    title: 'Personal Portfolio Website',
    description: 'Created comprehensive personal portfolio website showcasing programming projects, using React, Node.js, and MongoDB.',
    category: 'Personal Project',
    level: 'Inter-college',
    dateSubmitted: '2024-01-14',
    status: 'approved',
    aiVerification: 'verified',
    fileUrl: '/certificates/cert106.pdf',
    approvedBy: 'Faculty',
    approvedDate: '2024-01-15'
  },
  {
    id: '107',
    studentId: '2',
    studentName: 'Priya Patel',
    rollNo: 'EC21002',
    department: 'Electronics',
    year: 2,
    title: 'National Science Olympiad Gold Medal',
    description: 'Secured Gold Medal in National Science Olympiad conducted by IAPT, competing against 2000+ participants nationwide.',
    category: 'Competition',
    level: 'National',
    dateSubmitted: '2024-01-12',
    status: 'approved',
    aiVerification: 'verified',
    fileUrl: '/certificates/cert107.pdf',
    approvedBy: 'Faculty',
    approvedDate: '2024-01-13'
  },
  {
    id: '108',
    studentId: '3',
    studentName: 'Rahul Kumar',
    rollNo: 'ME21003',
    department: 'Mechanical',
    year: 4,
    title: 'Research Paper - Renewable Energy Systems',
    description: 'Published research paper on "Optimization of Wind Turbine Blade Design" in International Journal of Mechanical Engineering.',
    category: 'Research',
    level: 'International',
    dateSubmitted: '2024-01-10',
    status: 'approved',
    aiVerification: 'verified',
    fileUrl: '/certificates/cert108.pdf',
    approvedBy: 'Faculty',
    approvedDate: '2024-01-11'
  },
  {
    id: '109',
    studentId: '4',
    studentName: 'Sneha Singh',
    rollNo: 'CS21004',
    department: 'Computer Science',
    year: 3,
    title: 'District Level Basketball Championship',
    description: 'Won Silver medal representing university team in District Level Basketball Championship.',
    category: 'Sports',
    level: 'District',
    dateSubmitted: '2024-01-08',
    status: 'approved',
    aiVerification: 'verified',
    fileUrl: '/certificates/cert109.pdf',
    approvedBy: 'Faculty',
    approvedDate: '2024-01-09'
  }
];

// Mock Messages
export const mockMessages: Message[] = [
  {
    id: '1',
    submissionId: '1',
    studentId: '1',
    facultyId: '1',
    message: 'Dear Professor, I have submitted my certificate for the International Coding Championship. Please let me know if you need any additional documents.',
    sender: 'student',
    timestamp: '2024-01-15T10:30:00Z',
    read: true
  },
  {
    id: '2',
    submissionId: '1',
    studentId: '1',
    facultyId: '1',
    message: 'Hello Aarav, I need you to provide the official website link and participant list to verify your certificate.',
    sender: 'faculty',
    timestamp: '2024-01-15T14:20:00Z',
    read: false
  }
];

// Mock Notifications
export const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'New Suspicious Submission',
    message: 'Aarav Sharma has submitted a certificate that requires manual verification.',
    type: 'submission',
    timestamp: '2024-01-15T09:00:00Z',
    read: false
  },
  {
    id: '2',
    title: 'Student Reply',
    message: 'Priya Patel has replied to your rejection feedback.',
    type: 'message',
    timestamp: '2024-01-14T16:30:00Z',
    read: false
  },
  {
    id: '3',
    title: 'System Update',
    message: 'New AI verification model has been deployed for better accuracy.',
    type: 'announcement',
    timestamp: '2024-01-14T08:00:00Z',
    read: true
  }
];

// Current faculty user
export const currentFaculty: Faculty = mockFaculty[0];