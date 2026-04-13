import React from 'react';
import FrustrationMeter from './FrustrationMeter';

const CustomerCard = ({ customer }) => {
  if (!customer) return null;

  const initials = customer.name.split(' ').map(n => n[0]).join('').toUpperCase();

  const InfoRow = ({ label, value, last }) => (
    <div className={`flex justify-between py-2 text-[11px] ${!last ? 'border-b border-sandal-light/60' : ''}`}>
      <span className="text-maroon/50 font-medium uppercase tracking-wider">{label}</span>
      <span className="text-maroon font-bold font-display">{value}</span>
    </div>
  );

  return (
    <div className="bg-white border border-sandal-light rounded-2xl p-5 shadow-sm">
      <div className="flex items-center gap-4 mb-5 pb-5 border-b border-sandal-light/60">
        <div className="w-12 h-12 rounded-full bg-maroon-pale border-2 border-maroon-mid flex items-center justify-center font-display font-bold text-maroon text-lg">
          {initials}
        </div>
        <div>
          <h2 className="text-lg font-bold text-maroon font-display leading-tight">{customer.name}</h2>
          <p className="text-[10px] text-maroon/60 font-medium uppercase tracking-widest mt-0.5">{customer.email}</p>
        </div>
      </div>

      <div className="space-y-0.5 mb-6">
        <InfoRow label="Tier Plan" value={customer.plan.toUpperCase()} />
        <InfoRow label="Total Sessions" value={customer.totalSessions} />
        <InfoRow label="Environment" value={customer.environment?.os || 'Unknown'} />
        <InfoRow label="Browser" value={customer.environment?.browser || 'Unknown'} last />
      </div>

      <FrustrationMeter score={customer.frustrationScore} />
    </div>
  );
};

export default CustomerCard;
