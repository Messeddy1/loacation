import React from "react";
import { IoLogoModelS } from "react-icons/io";

// props باش تحدد عدد الأعمدة والصفوف
export default function TableLoader({ columns = 5, rows = 5, title = "Loading..." }) {
  return (
    <div className="min-h-screen bg-card">
      <main className="max-w-5xl mx-auto bg-background shadow rounded mt-6 sm:mt-12 py-8 sm:py-10 px-4 sm:px-6">
        <h2 className="sm:text-2xl font-bold mb-4 flex items-center gap-2 text-sm">
          {title} <IoLogoModelS />
        </h2>

        <div className="overflow-x-auto animate-pulse">
          <table className="min-w-full bg-card text-card-foreground rounded-lg">
            <thead className="bg-primary text-primary-foreground">
              <tr>
                {[...Array(columns)].map((_, i) => (
                  <th key={i} className="py-2 px-4">
                    <div className="h-4 bg-gray-300 rounded w-20"></div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...Array(rows)].map((_, i) => (
                <tr key={i} className="border-b border-border">
                  {[...Array(columns)].map((_, j) => (
                    <td key={j} className="py-2 px-4">
                      <div
                        className={`bg-gray-300 rounded ${
                          j === columns - 1
                            ? "h-6 w-16"
                            : j % 2 === 0
                            ? "h-4 w-24"
                            : "h-4 w-16"
                        }`}
                      ></div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
