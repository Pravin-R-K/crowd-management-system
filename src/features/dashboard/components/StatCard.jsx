import React from "react";

const StatCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  iconColor,
  iconBg,
}) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      {/* Card Header */}
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>

        <div className={`rounded-lg p-3 ${iconBg} ${iconColor}`}>
          <Icon size={22} />
        </div>
      </div>

      {/* Card Value */}
      <div className="mt-5">
        <h3 className="text-3xl font-bold text-slate-900">{value}</h3>

        <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
      </div>
    </div>
  );
};

export default StatCard;
