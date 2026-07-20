import React, { createContext, useContext, useState } from 'react';
import {
  initialInstituteInfo,
  initialStats,
  initialStudents,
  initialTeachers,
  initialCourses,
  initialBatches,
  initialAdmissions,
  initialFeesHistory,
  initialAnnouncements,
  initialTimetable,
  recentActivities as initialActivities,
} from '../data/mockData';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [currentRole, setCurrentRole] = useState('admin'); // 'admin' | 'teacher' | 'student' | 'parent'
  const [institute, setInstitute] = useState(initialInstituteInfo);
  const [stats, setStats] = useState(initialStats);
  const [students, setStudents] = useState(initialStudents);
  const [teachers, setTeachers] = useState(initialTeachers);
  const [courses, setCourses] = useState(initialCourses);
  const [batches, setBatches] = useState(initialBatches);
  const [admissions, setAdmissions] = useState(initialAdmissions);
  const [feesHistory, setFeesHistory] = useState(initialFeesHistory);
  const [announcements, setAnnouncements] = useState(initialAnnouncements);
  const [timetable, setTimetable] = useState(initialTimetable);
  const [activities, setActivities] = useState(initialActivities);

  // Selected student for modal views
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Helper actions
  const addStudent = (newStudent) => {
    const created = {
      id: `STU-${1000 + students.length + 1}`,
      avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150`,
      attendance: 100,
      feeStatus: 'Paid',
      paidAmount: newStudent.totalFee || 75000,
      pendingAmount: 0,
      status: 'Active',
      joinDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      recentTests: [],
      documents: [],
      ...newStudent,
    };
    setStudents((prev) => [created, ...prev]);
    setStats((prev) => ({ ...prev, totalStudents: prev.totalStudents + 1 }));
    addActivity(`New student ${created.name} registered into ${created.batch}`, 'admission');
  };

  const addTeacher = (newTeacher) => {
    const created = {
      id: `TCH-${200 + teachers.length + 1}`,
      avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150`,
      rating: 5.0,
      activeClassesCount: 12,
      performance: 95,
      ...newTeacher,
    };
    setTeachers((prev) => [created, ...prev]);
    setStats((prev) => ({ ...prev, totalTeachers: prev.totalTeachers + 1 }));
    addActivity(`New faculty member ${created.name} joined for ${created.subject}`, 'academic');
  };

  const addCourse = (newCourse) => {
    const created = {
      id: `CRS-${100 + courses.length + 1}`,
      enrolledStudents: 0,
      progress: 0,
      status: 'Active',
      bgGradient: 'from-blue-600 to-indigo-700',
      ...newCourse,
    };
    setCourses((prev) => [created, ...prev]);
    addActivity(`New course "${created.name}" launched`, 'academic');
  };

  const addBatch = (newBatch) => {
    const created = {
      id: `BAT-0${batches.length + 1}`,
      enrolled: 0,
      progress: 0,
      status: 'Ongoing',
      ...newBatch,
    };
    setBatches((prev) => [created, ...prev]);
    addActivity(`New batch "${created.name}" created under ${created.teacher}`, 'academic');
  };

  const updateAdmissionStatus = (id, newStatus) => {
    setAdmissions((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
    addActivity(`Admission application #${id} status updated to ${newStatus}`, 'admission');
  };

  const addFeePayment = (payment) => {
    const created = {
      receiptNo: `REC-2026-${Math.floor(8000 + Math.random() * 1000)}`,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      status: 'Paid',
      invoiceUrl: '#',
      ...payment,
    };
    setFeesHistory((prev) => [created, ...prev]);
    setStats((prev) => ({
      ...prev,
      totalRevenue: prev.totalRevenue + Number(payment.amount),
      pendingFees: Math.max(0, prev.pendingFees - Number(payment.amount)),
    }));
    addActivity(`Fee receipt generated: ₹${payment.amount} from ${payment.studentName}`, 'fee');
  };

  const addAnnouncement = (newAnnouncement) => {
    const created = {
      id: `ANC-${100 + announcements.length + 1}`,
      date: 'Just now',
      isPinned: false,
      ...newAnnouncement,
    };
    setAnnouncements((prev) => [created, ...prev]);
    addActivity(`New notice published: "${created.title}"`, 'announcement');
  };

  const addActivity = (text, type = 'academic') => {
    setActivities((prev) => [
      { id: Date.now(), text, time: 'Just now', type },
      ...prev.slice(0, 10),
    ]);
  };

  return (
    <DataContext.Provider
      value={{
        currentRole,
        setCurrentRole,
        institute,
        setInstitute,
        stats,
        students,
        teachers,
        courses,
        batches,
        admissions,
        feesHistory,
        announcements,
        timetable,
        activities,
        selectedStudent,
        setSelectedStudent,
        addStudent,
        addTeacher,
        addCourse,
        addBatch,
        updateAdmissionStatus,
        addFeePayment,
        addAnnouncement,
        addActivity,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
