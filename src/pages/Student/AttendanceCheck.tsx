import React, { useState } from 'react';
import { CheckCircle, XCircle, Clock, AlertCircle } from 'lucide-react';
import { AttendanceRecord } from '../../types';
import { mockAttendanceRecords } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/UI/Button';

const AttendanceCheck: React.FC = () => {
  const { user } = useAuth();
  const [records, setRecords] = useState<AttendanceRecord[]>(mockAttendanceRecords);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<'present' | 'absent' | null>(null);
  const [reason, setReason] = useState('');
  const [hasMarkedToday, setHasMarkedToday] = useState(false);

  const today = new Date().toDateString();
  const todayRecord = records.find(record => 
    record.studentId === user?.id && 
    new Date(record.date).toDateString() === today
  );

  const handleSubmit = async (status: 'present' | 'absent') => {
    if (isSubmitting || !user) return;

    if (status === 'absent' && !reason.trim()) {
      alert('Veuillez indiquer un motif pour votre absence');
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    const newRecord: AttendanceRecord = {
      id: Date.now().toString(),
      studentId: user.id,
      studentName: user.name,
      status,
      reason: status === 'absent' ? reason : undefined,
      date: new Date(),
      createdAt: new Date()
    };

    setRecords([...records, newRecord]);
    setHasMarkedToday(true);
    setSelectedStatus(null);
    setReason('');
    setIsSubmitting(false);
  };

  if (todayRecord || hasMarkedToday) {
    const record = todayRecord || {
      status: selectedStatus,
      reason,
      createdAt: new Date()
    };

    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Pointage du jour</h1>
          <p className="text-gray-600">Votre présence a été enregistrée</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="text-center">
            <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
              record.status === 'present' ? 'bg-green-100' : 'bg-orange-100'
            }`}>
              {record.status === 'present' ? (
                <CheckCircle className="h-8 w-8 text-green-600" />
              ) : (
                <XCircle className="h-8 w-8 text-orange-600" />
              )}
            </div>
            
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              {record.status === 'present' ? 'Présent' : 'Absent'}
            </h2>
            
            <div className="flex items-center justify-center text-sm text-gray-600 mb-4">
              <Clock className="h-4 w-4 mr-1" />
              Enregistré le {new Date(record.createdAt).toLocaleString('fr-FR')}
            </div>
            
            {record.reason && (
              <div className="bg-orange-50 border border-orange-200 rounded-md p-4">
                <div className="flex items-center">
                  <AlertCircle className="h-5 w-5 text-orange-600 mr-2" />
                  <div>
                    <p className="text-sm font-medium text-orange-800">Motif d'absence</p>
                    <p className="text-sm text-orange-700">{record.reason}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="text-center text-sm text-gray-500">
          Vous avez déjà effectué votre pointage pour aujourd'hui. 
          Revenez demain pour pointer à nouveau.
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900">Pointage du jour</h1>
        <p className="text-gray-600">Marquez votre présence pour aujourd'hui</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center mb-8">
          <div className="text-3xl font-bold text-gray-900 mb-2">
            {new Date().toLocaleDateString('fr-FR', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </div>
          <div className="text-lg text-gray-600">
            {new Date().toLocaleTimeString('fr-FR', { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </div>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => setSelectedStatus('present')}
              className={`p-6 rounded-lg border-2 transition-all ${
                selectedStatus === 'present'
                  ? 'border-green-500 bg-green-50'
                  : 'border-gray-200 hover:border-green-300'
              }`}
            >
              <div className="text-center">
                <CheckCircle className={`mx-auto h-12 w-12 mb-3 ${
                  selectedStatus === 'present' ? 'text-green-600' : 'text-gray-400'
                }`} />
                <h3 className="text-lg font-semibold text-gray-900">Présent</h3>
                <p className="text-sm text-gray-600">Je suis présent aujourd'hui</p>
              </div>
            </button>

            <button
              onClick={() => setSelectedStatus('absent')}
              className={`p-6 rounded-lg border-2 transition-all ${
                selectedStatus === 'absent'
                  ? 'border-orange-500 bg-orange-50'
                  : 'border-gray-200 hover:border-orange-300'
              }`}
            >
              <div className="text-center">
                <XCircle className={`mx-auto h-12 w-12 mb-3 ${
                  selectedStatus === 'absent' ? 'text-orange-600' : 'text-gray-400'
                }`} />
                <h3 className="text-lg font-semibold text-gray-900">Absent</h3>
                <p className="text-sm text-gray-600">Je suis absent aujourd'hui</p>
              </div>
            </button>
          </div>

          {selectedStatus === 'absent' && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Motif d'absence <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Veuillez expliquer le motif de votre absence..."
                  rows={3}
                  className="w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 px-3 py-2 border"
                />
              </div>
            </div>
          )}

          {selectedStatus && (
            <div className="flex justify-center">
              <Button
                variant={selectedStatus === 'present' ? 'success' : 'danger'}
                size="lg"
                onClick={() => handleSubmit(selectedStatus)}
                disabled={isSubmitting || (selectedStatus === 'absent' && !reason.trim())}
                className="min-w-[200px]"
              >
                {isSubmitting ? 'Enregistrement...' : 'Confirmer le pointage'}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AttendanceCheck;