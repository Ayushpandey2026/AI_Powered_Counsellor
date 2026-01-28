import React from 'react';
import { X, Lock, AlertTriangle, CheckCircle } from 'lucide-react';
import { ShortlistedUniversity } from '@/types';

interface LockConfirmModalProps {
  university: ShortlistedUniversity;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isUnlocking?: boolean;
}

const LockConfirmModal: React.FC<LockConfirmModalProps> = ({
  university,
  isOpen,
  onClose,
  onConfirm,
  isUnlocking = false
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md border border-white/10 overflow-hidden">
        {/* Header */}
        <div className={`p-6 ${isUnlocking ? 'bg-gradient-to-r from-orange-600/20 to-red-600/20' : 'bg-gradient-to-r from-green-600/20 to-emerald-600/20'}`}>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
              isUnlocking ? 'bg-orange-500/20' : 'bg-green-500/20'
            }`}>
              {isUnlocking ? (
                <AlertTriangle className="w-6 h-6 text-orange-400" />
              ) : (
                <Lock className="w-6 h-6 text-green-400" />
              )}
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">
                {isUnlocking ? 'Unlock University?' : 'Lock University?'}
              </h2>
              <p className="text-gray-400 text-sm">
                {isUnlocking ? 'This will remove your commitment' : 'Confirm your commitment'}
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700 mb-4">
            <h3 className="font-semibold text-white mb-1">{university.university_name}</h3>
            <p className="text-sm text-gray-400">{university.country} • {university.program}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className={`text-xs px-2 py-0.5 rounded border ${
                university.category === 'dream' ? 'text-purple-400 bg-purple-500/10 border-purple-500/30' :
                university.category === 'target' ? 'text-blue-400 bg-blue-500/10 border-blue-500/30' :
                'text-green-400 bg-green-500/10 border-green-500/30'
              }`}>
                {university.category?.charAt(0).toUpperCase()}{university.category?.slice(1)}
              </span>
              <span className="text-xs text-gray-500">
                ${university.tuition_per_year?.toLocaleString()}/year
              </span>
            </div>
          </div>

          {isUnlocking ? (
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-orange-300 bg-orange-500/10 rounded-lg p-3">
                <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium">Warning: Unlocking this university will:</p>
                  <ul className="mt-1 space-y-1 text-orange-200/80">
                    <li>• Remove it from your locked list</li>
                    <li>• Keep associated tasks (you can delete them manually)</li>
                    <li>• Allow you to lock a different university instead</li>
                  </ul>
                </div>
              </div>
              <p className="text-sm text-gray-400">
                Are you sure you want to unlock this university? You can always lock it again later.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-green-300 bg-green-500/10 rounded-lg p-3">
                <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium">Locking this university will:</p>
                  <ul className="mt-1 space-y-1 text-green-200/80">
                    <li>• Add it to your committed universities</li>
                    <li>• Unlock application guidance features</li>
                    <li>• Generate personalized to-do tasks</li>
                    <li>• Focus your preparation strategy</li>
                  </ul>
                </div>
              </div>
              <p className="text-sm text-gray-400">
                Locking a university shows your commitment to applying. You can unlock it later if needed.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 pt-0 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 bg-slate-800 text-gray-300 rounded-xl hover:bg-slate-700 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className={`flex-1 px-4 py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 ${
              isUnlocking
                ? 'bg-orange-500 text-white hover:bg-orange-600'
                : 'bg-green-500 text-white hover:bg-green-600'
            }`}
          >
            {isUnlocking ? (
              <>
                <AlertTriangle className="w-4 h-4" />
                Unlock
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                Lock University
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LockConfirmModal;
