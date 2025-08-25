import React from 'react';
import { Users, Calendar, CheckCircle, XCircle, TrendingUp } from 'lucide-react';
import { mockStudents, mockAttendanceRecords } from '../../data/mockData';

const Dashboard: React.FC = () => {
  const totalStudents = mockStudents.length;
  const totalAttendanceRecords = mockAttendanceRecords.length;
  const presentToday = mockAttendanceRecords.filter(record => {
    const today = new Date();
    const recordDate = new Date(record.date);
    return recordDate.toDateString() === today.toDateString() && record.status === 'present';
  }).length;
  const absentToday = mockAttendanceRecords.filter(record => {
    const today = new Date();
    const recordDate = new Date(record.date);
    return recordDate.toDateString() === today.toDateString() && record.status === 'absent';
  }).length;

  const attendanceRate = totalAttendanceRecords > 0 
    ? Math.round((mockAttendanceRecords.filter(r => r.status === 'present').length / totalAttendanceRecords) * 100)
    : 0;

  const stats = [
    {
      title: 'Total Étudiants',
      value: totalStudents,
      icon: Users,
      color: 'bg-red-500',
      bgColor: 'bg-red-50'
    },
    {
      title: 'Présents Aujourd\'hui',
      value: presentToday,
      icon: CheckCircle,
      color: 'bg-green-500',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Absents Aujourd\'hui',
      value: absentToday,
      icon: XCircle,
      color: 'bg-orange-500',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'Taux de Présence',
      value: `${attendanceRate}%`,
      icon: TrendingUp,
      color: 'bg-gray-500',
      bgColor: 'bg-gray-50'
    }
  ];

  const recentAttendance = mockAttendanceRecords
    .slice()
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Admin</h1>
        <p className="text-gray-600">Vue d'ensemble des pointages et statistiques</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className={`${stat.bgColor} p-6 rounded-lg border border-gray-200`}>
            <div className="flex items-center">
              <div className={`${stat.color} p-3 rounded-md`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Pointages Récents</h3>
          <div className="space-y-3">
            {recentAttendance.map((record) => (
              <div key={record.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    record.status === 'present' ? 'bg-green-500' : 'bg-orange-500'
                  }`} />
                  <div>
                    <p className="font-medium text-gray-900">{record.studentName}</p>
                    <p className="text-sm text-gray-500">
                      {new Date(record.date).toLocaleDateString('fr-FR')} - 
                      {new Date(record.createdAt).toLocaleTimeString('fr-FR', { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                    record.status === 'present' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-orange-100 text-orange-800'
                  }`}>
                    {record.status === 'present' ? 'Présent' : 'Absent'}
                  </span>
                  {record.reason && (
                    <p className="text-xs text-gray-500 mt-1">{record.reason}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Étudiants Enregistrés</h3>
          <div className="space-y-3">
            {mockStudents.slice(0, 5).map((student) => (
              <div key={student.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <div>
                  <p className="font-medium text-gray-900">{student.name}</p>
                  <p className="text-sm text-gray-500">{student.studentId}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">{student.email}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;