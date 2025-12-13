import { CalendarIcon } from '@heroicons/react/24/outline';


type Revenue = { month: string; revenue: number };

export default function RevenueChart({ revenue }: { revenue: Revenue[] }) {
  const chartHeight = 300;
  const maxRevenue = Math.max(...revenue.map(r => r.revenue));

  return (
    <div>
      {/* Heading */}
      <h2 className="text-xl font-semibold mb-6">Recent Revenue</h2>

      {/* Chart container using grid */}
      <div
        className="grid grid-cols-12 items-end gap-2"
        style={{ height: chartHeight }}
      >
        {revenue.map(({ month, revenue: value }, index) => {
          const colSpan = Math.floor(12 / revenue.length); // revenue.length here is the outer array
          return (
            <div
              key={month}
              className={`flex flex-col items-center justify-end col-span-${colSpan}`}
            >
              <div
                className="bg-blue-400 rounded-t w-full"
                style={{ height: (value / maxRevenue) * chartHeight }}
              />
              <span className="mt-2 text-sm text-gray-600">{month}</span>
            </div>
          );
        })}

      </div>

      {/* Footer */}
      <div className="mt-10 flex justify-between text-gray-500 text-sm items-center">
        <div className="flex items-center space-x-1">
          <CalendarIcon className="w-4 h-4 text-gray-400" />
          <span>Last 12 months</span>
        </div>
      </div>
      </div>
      );
    }
