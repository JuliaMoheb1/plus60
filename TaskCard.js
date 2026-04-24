import React from "react";

const statusColors = {
  open: "bg-green-100 text-green-800",
  in_progress: "bg-amber-100 text-amber-800",
  completed: "bg-gray-100 text-gray-700",
  cancelled: "bg-red-100 text-red-800",
};

export const TaskCard = ({ task, onApply }) => {
  const status = task.status || "open";
  const skills = task.requiredSkills && task.requiredSkills.length > 0
    ? task.requiredSkills
    : [];
  const employerName = task.employerId?.name || task.employerId?.companyName || "Employer";

  return (
    <article className="card p-6 group">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-semibold text-gray-900 mb-1 group-hover:text-primary transition-colors">
              {task.title}
            </h3>
            <p className="text-base text-gray-600 font-medium">
              {employerName}
            </p>
          </div>
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold capitalize ${statusColors[status] || statusColors.open}`}
          >
            {status.replace("_", " ")}
          </span>
        </div>

        {task.description && (
          <p className="text-base text-gray-700 line-clamp-2">
            {task.description}
          </p>
        )}

        {task.location && (
          <div className="flex items-center gap-2 text-base text-gray-600">
            <svg className="w-5 h-5 flex-shrink-0 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>{task.location}</span>
          </div>
        )}

        {skills.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, i) => (
              <span
                key={i}
                className="inline-flex items-center px-3 py-1 rounded-lg bg-gray-100 text-gray-700 text-base font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        {onApply && (
          <div className="pt-2 border-t border-gray-100">
            <button
              onClick={() => onApply(task)}
              className="btn-primary w-full sm:w-auto min-h-[48px]"
            >
              Apply now
            </button>
          </div>
        )}
      </div>
    </article>
  );
};
