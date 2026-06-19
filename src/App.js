import React, { useState, useMemo } from 'react';
import { 
  FileText, TrendingUp, Award, GraduationCap, Users, UserCheck, 
  AlertTriangle, Activity, Settings, Edit3, Check, LayoutDashboard,
  Search, Filter, Plus, ChevronRight, Menu, X, BookOpen
} from 'lucide-react';

const INITIAL_GRADES = [
  { id: 1, name: 'English', term1: 88, term2: 90, term3: '' },
  { id: 2, name: 'Filipino', term1: 85, term2: 87, term3: '' },
  { id: 3, name: 'Mathematics', term1: 92, term2: 94, term3: '' },
  { id: 4, name: 'Science', term1: 89, term2: 91, term3: '' },
  { id: 5, name: 'Araling Panlipunan', term1: 90, term2: 92, term3: '' },
  { id: 6, name: 'Edukasyon sa Pagpapakatao (ESP)', term1: 95, term2: 96, term3: '' },
  { id: 7, name: 'MAPEH', term1: 91, term2: 93, term3: '' },
  { id: 8, name: 'TLE', term1: 87, term2: 89, term3: '' },
];

const MOCK_STUDENTS = [
  { lrn: '112233445501', name: 'Dela Cruz, Juan M.', grade: 'Grade 10', section: 'St. Peter', status: 'Enrolled' },
  { lrn: '112233445502', name: 'Reyes, Maria Clara S.', grade: 'Grade 10', section: 'St. Peter', status: 'Enrolled' },
  { lrn: '112233445503', name: 'Santos, Jose P.', grade: 'Grade 10', section: 'St. Paul', status: 'At-Risk' },
  { lrn: '112233445504', name: 'Bautista, Ana K.', grade: 'Grade 9', section: 'St. John', status: 'Enrolled' },
  { lrn: '112233445505', name: 'Garcia, Carlos R.', grade: 'Grade 12', section: 'STEM - Newton', status: 'Enrolled' },
];

const Card = ({ children, className = '' }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-gray-100 ${className}`}>
    {children}
  </div>
);

const Badge = ({ children, type = 'default' }) => {
  const styles = {
    success: 'bg-green-100 text-green-800 border-green-200',
    warning: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    danger: 'bg-red-100 text-red-800 border-red-200',
    info: 'bg-blue-100 text-blue-800 border-blue-200',
    default: 'bg-gray-100 text-gray-800 border-gray-200',
  };
  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${styles[type]}`}>
      {children}
    </span>
  );
};

const DashboardView = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [userRole, setUserRole] = useState('Principal');
  
  const [stats, setStats] = useState({
    totalStudents: 1254,
    totalTeachers: 45,
    totalStaff: 22,
    attendanceRate: 96.5,
    enrollmentTarget: 98,
    honorStudents: 156,
    atRisk: 12,
    graduates: 310,
  });

  const canEdit = ['Super Administrator', 'School Administrator', 'Principal', 'Registrar'].includes(userRole);

  const handleStatChange = (key, value) => {
    setStats(prev => ({ ...prev, [key]: value }));
  };

  const toggleEdit = () => {
    setIsEditing(!isEditing);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">School Overview Dashboard</h2>
          <p className="text-sm text-gray-500 mt-1">Real-time statistics for Notre Dame of Norala</p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-600">Simulate Authority:</span>
            <select 
              className="p-2 border border-gray-300 rounded-lg text-sm bg-gray-50 focus:ring-2 focus:ring-green-500 outline-none cursor-pointer"
              value={userRole}
              onChange={(e) => {
                setUserRole(e.target.value);
                if (!['Super Administrator', 'School Administrator', 'Principal', 'Registrar'].includes(e.target.value)) {
                  setIsEditing(false);
                }
              }}
            >
              <option>Super Administrator</option>
              <option>School Administrator</option>
              <option>Principal</option>
              <option>Registrar</option>
              <option>Teacher</option>
              <option>Student</option>
            </select>
          </div>
          
          <button 
            onClick={toggleEdit}
            disabled={!canEdit}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              !canEdit ? 'bg-gray-100 text-gray-400 cursor-not-allowed' :
              isEditing ? 'bg-green-600 text-white hover:bg-green-700 shadow-md ring-2 ring-green-200 ring-offset-1' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm'
            }`}
          >
            {isEditing ? <Check size={16} /> : <Edit3 size={16} />}
            {isEditing ? 'Save Dashboard' : 'Edit Dashboard'}
          </button>
        </div>
      </div>

      {!canEdit && isEditing === false && (
         <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg text-yellow-800 text-sm flex items-center gap-3">
            <AlertTriangle size={20} className="flex-shrink-0" />
            <span>Notice: Your current simulated role (<strong>{userRole}</strong>) does not have faculty/staff authority to edit the dashboard metrics.</span>
         </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { key: 'totalStudents', label: 'Total Students Enrolled', icon: Users, color: 'text-blue-600', border: 'border-blue-500', focus: 'focus:ring-blue-500 bg-blue-50' },
          { key: 'totalTeachers', label: 'Total Teachers', icon: UserCheck, color: 'text-indigo-600', border: 'border-indigo-500', focus: 'focus:ring-indigo-500 bg-indigo-50' },
          { key: 'totalStaff', label: 'Total Support Staff', icon: Settings, color: 'text-purple-600', border: 'border-purple-500', focus: 'focus:ring-purple-500 bg-purple-50' },
          { key: 'attendanceRate', label: 'Overall Attendance (%)', icon: Activity, color: 'text-green-600', border: 'border-green-500', focus: 'focus:ring-green-500 bg-green-50' },
          { key: 'enrollmentTarget', label: 'Enrollment Target (%)', icon: TrendingUp, color: 'text-emerald-600', border: 'border-emerald-500', focus: 'focus:ring-emerald-500 bg-emerald-50' },
          { key: 'honorStudents', label: 'Honor Students', icon: Award, color: 'text-yellow-600', border: 'border-yellow-500', focus: 'focus:ring-yellow-500 bg-yellow-50' },
          { key: 'atRisk', label: 'At-Risk Students', icon: AlertTriangle, color: 'text-red-600', border: 'border-red-500', focus: 'focus:ring-red-500 bg-red-50' },
          { key: 'graduates', label: 'Graduation Projection', icon: GraduationCap, color: 'text-cyan-600', border: 'border-cyan-500', focus: 'focus:ring-cyan-500 bg-cyan-50' },
        ].map((item) => (
          <Card key={item.key} className={`p-5 border-t-4 ${item.border} hover:shadow-md transition-all bg-white`}>
            <div className="flex justify-between items-start">
              <div className="w-full mr-4">
                <p className="text-sm text-gray-500 font-medium mb-2">{item.label}</p>
                {isEditing ? (
                  <input 
                    type="number" 
                    value={stats[item.key]} 
                    onChange={(e) => handleStatChange(item.key, e.target.value)} 
                    className={`w-full p-2 border border-gray-300 rounded-md text-2xl font-bold text-gray-800 outline-none focus:ring-2 transition-colors ${item.focus}`} 
                  />
                ) : (
                  <h3 className="text-3xl font-bold text-gray-800">{stats[item.key]}</h3>
                )}
              </div>
              <div className={`p-3 rounded-lg bg-gray-50 ${item.color} bg-opacity-10`}>
                <item.icon size={24} className={item.color} />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

const StudentsView = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStudents = MOCK_STUDENTS.filter(student => 
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    student.lrn.includes(searchTerm)
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Student Records Directory</h2>
          <p className="text-sm text-gray-500 mt-1">Manage enrollments, view profiles, and update learner information.</p>
        </div>
        <button className="bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
          <Plus size={16} /> Enroll New Student
        </button>
      </div>

      <Card className="p-4 flex flex-col sm:flex-row gap-4 items-center bg-white">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by Name or LRN..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-500 outline-none"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 w-full sm:w-auto">
          <Filter size={16} /> Filters
        </button>
      </Card>

      <Card className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-sm text-gray-600">
              <th className="p-4 font-semibold">LRN</th>
              <th className="p-4 font-semibold">Student Name</th>
              <th className="p-4 font-semibold">Grade & Section</th>
              <th className="p-4 font-semibold">Status</th>
              <th className="p-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredStudents.map((student, idx) => (
              <tr key={idx} className="hover:bg-green-50/50 transition-colors">
                <td className="p-4 font-mono text-sm text-gray-600">{student.lrn}</td>
                <td className="p-4 font-medium text-gray-900">{student.name}</td>
                <td className="p-4 text-sm text-gray-600">{student.grade} - {student.section}</td>
                <td className="p-4">
                  <Badge type={student.status === 'Enrolled' ? 'success' : 'warning'}>
                    {student.status}
                  </Badge>
                </td>
                <td className="p-4 text-right">
                  <button className="text-green-700 hover:text-green-900 font-medium text-sm flex items-center gap-1 justify-end w-full">
                    View Profile <ChevronRight size={16} />
                  </button>
                </td>
              </tr>
            ))}
            {filteredStudents.length === 0 && (
              <tr>
                <td colSpan="5" className="p-8 text-center text-gray-500">
                  No students found matching "{searchTerm}"
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

const GradingView = () => {
  const [grades, setGrades] = useState(INITIAL_GRADES);
  
  const getRemarks = (grade) => {
    if (!grade) return { text: '-', type: 'default' };
    if (grade >= 90) return { text: 'Outstanding', type: 'success' };
    if (grade >= 85) return { text: 'Very Satisfactory', type: 'success' };
    if (grade >= 80) return { text: 'Satisfactory', type: 'info' };
    if (grade >= 75) return { text: 'Fairly Satisfactory', type: 'warning' };
    return { text: 'Did Not Meet Exp.', type: 'danger' };
  };

  const calculateFinal = (t1, t2, t3) => {
    if (!t1 || !t2 || !t3) return null;
    return Math.round((Number(t1) + Number(t2) + Number(t3)) / 3);
  };

  const handleGradeChange = (id, term, value) => {
    const numValue = value === '' ? '' : Number(value);
    if (numValue !== '' && (numValue < 60 || numValue > 100)) return; 
    
    setGrades(prev => prev.map(g => {
      if (g.id === id) {
        return { ...g, [term]: numValue };
      }
      return g;
    }));
  };

  const getTermStats = (gradesArray, termKey) => {
    const termGrades = gradesArray.map(g => g[termKey]).filter(g => g !== null && g !== '');
    if (termGrades.length === 0) return { average: '-', honors: '-' };
    if (termGrades.length < gradesArray.length) return { average: 'Inc.', honors: 'Pending' };

    const sum = termGrades.reduce((a, b) => a + Number(b), 0);
    const average = (sum / termGrades.length).toFixed(2);

    const hasFailing = termGrades.some(g => Number(g) < 75);
    let honors = '';
    if (hasFailing) honors = 'No Honors';
    else if (average >= 98 && average <= 100) honors = 'With Highest Honors';
    else if (average >= 95 && average <= 97.99) honors = 'With High Honors';
    else if (average >= 90 && average <= 94.99) honors = 'With Honors';
    else honors = 'Passed';

    return { average, honors };
  };

  const term1Stats = useMemo(() => getTermStats(grades, 'term1'), [grades]);
  const term2Stats = useMemo(() => getTermStats(grades, 'term2'), [grades]);
  const term3Stats = useMemo(() => getTermStats(grades, 'term3'), [grades]);

  const generalAverage = useMemo(() => {
    const finalGrades = grades.map(g => calculateFinal(g.term1, g.term2, g.term3)).filter(g => g !== null);
    if (finalGrades.length === 0 || finalGrades.length !== grades.length) return null;
    
    const sum = finalGrades.reduce((acc, curr) => acc + curr, 0);
    return (sum / finalGrades.length).toFixed(2);
  }, [grades]);

  const honors = useMemo(() => {
    if (!generalAverage) return null;
    const hasFailing = grades.some(g => {
      const final = calculateFinal(g.term1, g.term2, g.term3);
      return final && final < 75;
    });
    
    if (hasFailing) return 'None (Has failing grades)';
    if (generalAverage >= 98 && generalAverage <= 100) return 'With Highest Honors';
    if (generalAverage >= 95 && generalAverage <= 97.99) return 'With High Honors';
    if (generalAverage >= 90 && generalAverage <= 94.99) return 'With Honors';
    return 'Passed';
  }, [generalAverage, grades]);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">DepEd 3-Term Grading Module</h2>
          <p className="text-sm text-gray-500 mt-1">Class Record entry for Juan M. Dela Cruz (LRN: 112233445501) - Grade 10 St. Peter</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <button className="flex-1 md:flex-none justify-center bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-gray-50 flex items-center gap-2">
            <FileText size={16} /> Export SF9
          </button>
          <button className="flex-1 md:flex-none justify-center bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
            Save Grades
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card className="p-5 flex items-center justify-between bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <div>
            <p className="text-sm font-semibold text-green-800 mb-1">Final General Average</p>
            <h3 className="text-3xl font-bold text-green-900">{generalAverage || 'Incomplete'}</h3>
          </div>
          <TrendingUp className="text-green-600 opacity-50" size={48} />
        </Card>
        <Card className="p-5 flex items-center justify-between bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
          <div>
            <p className="text-sm font-semibold text-yellow-800 mb-1">Final Academic Status</p>
            <h3 className="text-xl font-bold text-yellow-900">{honors || 'Awaiting Completion'}</h3>
          </div>
          <Award className="text-yellow-600 opacity-50" size={48} />
        </Card>
        <Card className="p-5 flex items-center justify-between bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <div>
            <p className="text-sm font-semibold text-blue-800 mb-1">Promotion Status</p>
            <h3 className="text-xl font-bold text-blue-900">
              {!generalAverage ? 'Pending' : (generalAverage >= 75 && honors !== 'None (Has failing grades)' ? 'Promoted' : 'Retained')}
            </h3>
          </div>
          <GraduationCap className="text-blue-600 opacity-50" size={48} />
        </Card>
      </div>

      <Card className="overflow-x-auto border-t-4 border-t-green-700">
        <table className="w-full text-left border-collapse min-w-[750px]">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-sm">
              <th className="p-4 font-bold text-gray-700">Learning Areas</th>
              <th className="p-4 font-bold text-center text-gray-700">Term 1</th>
              <th className="p-4 font-bold text-center text-gray-700">Term 2</th>
              <th className="p-4 font-bold text-center text-gray-700">Term 3</th>
              <th className="p-4 font-bold text-center bg-green-50 text-green-900 border-x border-green-100">Final Grade</th>
              <th className="p-4 font-bold text-gray-700">Remarks</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {grades.map((subject) => {
              const final = calculateFinal(subject.term1, subject.term2, subject.term3);
              const remarks = getRemarks(final);
              
              return (
                <tr key={subject.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 text-sm font-semibold text-gray-900 border-r border-gray-100">{subject.name}</td>
                  <td className="p-3 border-r border-gray-100">
                    <input 
                      type="number" 
                      value={subject.term1} 
                      onChange={(e) => handleGradeChange(subject.id, 'term1', e.target.value)}
                      placeholder="-"
                      className="w-16 mx-auto block text-center p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 outline-none transition-shadow"
                    />
                  </td>
                  <td className="p-3 border-r border-gray-100">
                    <input 
                      type="number" 
                      value={subject.term2} 
                      onChange={(e) => handleGradeChange(subject.id, 'term2', e.target.value)}
                      placeholder="-"
                      className="w-16 mx-auto block text-center p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 outline-none transition-shadow"
                    />
                  </td>
                  <td className="p-3 border-r border-gray-100 bg-yellow-50/30">
                    <input 
                      type="number" 
                      value={subject.term3} 
                      onChange={(e) => handleGradeChange(subject.id, 'term3', e.target.value)}
                      placeholder="-"
                      className="w-16 mx-auto block text-center p-2 border border-yellow-300 rounded focus:ring-2 focus:ring-yellow-500 outline-none bg-white transition-shadow"
                    />
                  </td>
                  <td className="p-4 text-center font-bold text-lg border-x border-green-100 bg-green-50/50 text-green-900">
                    {final || '-'}
                  </td>
                  <td className="p-4">
                    <Badge type={remarks.type}>{remarks.text}</Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot className="bg-gray-50 border-t-2 border-gray-300">
            <tr>
              <td className="p-4 text-right font-bold text-gray-700">General Average:</td>
              <td className="p-4 text-center font-bold text-gray-900 bg-white border-r border-gray-200">{term1Stats.average}</td>
              <td className="p-4 text-center font-bold text-gray-900 bg-white border-r border-gray-200">{term2Stats.average}</td>
              <td className="p-4 text-center font-bold text-gray-900 bg-yellow-50/30 border-r border-gray-200">{term3Stats.average}</td>
              <td className="p-4 text-center font-bold text-green-900 text-xl bg-green-100 border-x border-green-200">{generalAverage || '-'}</td>
              <td className="p-4 bg-white"></td>
            </tr>
            <tr>
              <td className="p-4 text-right font-bold text-yellow-700 border-t border-gray-200">Term Honors:</td>
              <td className="p-4 text-center text-xs font-bold text-yellow-700 bg-white border-t border-r border-gray-200">{term1Stats.honors}</td>
              <td className="p-4 text-center text-xs font-bold text-yellow-700 bg-white border-t border-r border-gray-200">{term2Stats.honors}</td>
              <td className="p-4 text-center text-xs font-bold text-yellow-700 bg-yellow-50/30 border-t border-r border-gray-200">{term3Stats.honors}</td>
              <td className="p-4 text-center text-sm font-bold text-yellow-900 bg-yellow-100 border-t border-x border-yellow-200">{honors || '-'}</td>
              <td className="p-4 bg-white border-t border-gray-200"></td>
            </tr>
          </tfoot>
        </table>
        <div className="p-4 bg-gray-100 text-xs text-gray-600 flex flex-col sm:flex-row justify-between items-center gap-2">
          <span className="flex items-center gap-1"><BookOpen size={14}/> Formula: Final Grade = (T1 + T2 + T3) ÷ 3</span>
          <span className="font-medium text-green-800">Compliant with DepEd Order No. 009, s. 2026</span>
        </div>
      </Card>
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigateTo = (tab) => {
    setActiveTab(tab);
    setIsMobileMenuOpen(false); // Close menu on mobile after selection
  };

  const NavContent = () => (
    <>
      <button 
        onClick={() => navigateTo('dashboard')} 
        className={`w-full flex items-center gap-3 p-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'dashboard' ? 'bg-green-800 text-white shadow-inner' : 'text-green-100 hover:bg-green-800/50'}`}
      >
        <LayoutDashboard size={18} /> Overview Dashboard
      </button>
      <button 
        onClick={() => navigateTo('students')} 
        className={`w-full flex items-center gap-3 p-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'students' ? 'bg-green-800 text-white shadow-inner' : 'text-green-100 hover:bg-green-800/50'}`}
      >
        <Users size={18} /> Student Records
      </button>
      <button 
        onClick={() => navigateTo('grading')} 
        className={`w-full flex items-center gap-3 p-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'grading' ? 'bg-green-800 text-white shadow-inner' : 'text-green-100 hover:bg-green-800/50'}`}
      >
        <Award size={18} /> 3-Term Grading Module
      </button>
    </>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row font-sans">
      
      {/* Mobile Header */}
      <div className="md:hidden bg-green-900 text-white p-4 flex items-center justify-between shadow-md z-20">
        <div className="flex items-center gap-3">
          <div className="bg-white p-1.5 rounded-full">
            <GraduationCap className="text-green-900" size={20} />
          </div>
          <h1 className="text-lg font-bold">Notre Dame SMS</h1>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 bg-green-800 rounded-md">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed md:sticky top-0 left-0 h-screen w-64 bg-green-900 text-white flex-col shadow-xl z-30 transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-6 hidden md:flex items-center gap-3 border-b border-green-800">
          <div className="bg-white p-2 rounded-full shadow-sm">
            <GraduationCap className="text-green-900" size={24} />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight tracking-tight">Notre Dame</h1>
            <p className="text-xs text-green-300 font-medium">of Norala SMS</p>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto mt-4 md:mt-0">
          <div className="md:hidden mb-6 flex justify-between items-center px-2">
            <span className="text-xs font-bold text-green-400 uppercase tracking-wider">Navigation Menu</span>
          </div>
          <NavContent />
        </nav>
        
        <div className="p-4 border-t border-green-800 text-xs text-green-400 text-center font-medium bg-green-950/30">
          DepEd Order 009, s. 2026 Compliant
        </div>
      </aside>

      {/* Overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto w-full h-screen">
        <div className="max-w-7xl mx-auto">
          {activeTab === 'dashboard' && <DashboardView />}
          {activeTab === 'grading' && <GradingView />}
          {activeTab === 'students' && <StudentsView />}
        </div>
      </main>

    </div>
  );
}