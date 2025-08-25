import React, { useState } from 'react';
import { Calendar, Clock, AlertCircle, TrendingUp, CheckCircle, XCircle } from 'lucide-react';
import { AttendanceRecord, AttendanceStats } from '../../types';
import { mockAttendanceRecords } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';

const StudentHistory: React.FC = () => {
  const { user } = useAuth();
  const [dateFilter, setDateFilter] = useState('');
  
  const studentRecords = mockAttendanceRecords.filter(record => 
    record.studentId === user?.id
  );

  const filteredRecords = studentRecords.filter(record => {
    const matchesDate = !dateFilter || new Date(record.date).toISOString().split('T')[0] === dateFilter;
    return matchesDate;
  });

  const stats: AttendanceStats = {
    totalDays: studentRecords.length,
    presentDays: studentRecords.filter(r => r.status === 'present').length,
    absentDays: studentRecords.filter(r => r.status === 'absent').length,
    attendanceRate: studentRecords.length > 0 
      ? Math.round((studentRecords.filter(r => r.status === 'present').length / studentRecords.length) * 100)
      : 0
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Mon Historique</h1>
        <p className="text-gray-600">Consultez votre historique de présence</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="bg-red-100 p-3 rounded-md">
              <Calendar className="h-6 w-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Jours</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalDays}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="bg-green-100 p-3 rounded-md">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Présent</p>
              <p className="text-2xl font-bold text-gray-900">{stats.presentDays}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="bg-orange-100 p-3 rounded-md">
              <XCircle className="h-6 w-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Absent</p>
              <p className="text-2xl font-bold text-gray-900">{stats.absentDays}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="bg-gray-100 p-3 rounded-md">
              <TrendingUp className="h-6 w-6 text-gray-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Taux Présence</p>
              <p className="text-2xl font-bold text-gray-900">{stats.attendanceRate}%</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900">Historique des pointages</h3>
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 px-3 py-2 border"
            />
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {filteredRecords
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .map((record) => (
              <div key={record.id} className="p-6 hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full ${
                      record.status === 'present' ? 'bg-green-500' : 'bg-orange-500'
                    }`} />
                    <div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        <span className="text-sm font-medium text-gray-900">
                          {new Date(record.date).toLocaleDateString('fr-FR', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 mt-1">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-500">
                          {new Date(record.createdAt).toLocaleTimeString('fr-FR', {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </div>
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
                      <div className="flex items-center mt-2 text-sm text-gray-600">
                        <AlertCircle className="h-4 w-4 mr-1 text-orange-500" />
                        <span>{record.reason}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
        </div>
        
        {filteredRecords.length === 0 && (
          <div className="p-6 text-center text-gray-500">
            {dateFilter 
              ? 'Aucun pointage trouvé pour cette date.'
              : 'Aucun pointage enregistré pour le moment.'
            }
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentHistory;