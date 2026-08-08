import React from "react";

export const RecordPage = ({ title, description, icon }) => (
  <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
    <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">
      {icon} {title}
    </h2>
    <p className="text-sm text-slate-600 dark:text-slate-400">{description}</p>
  </div>
);
