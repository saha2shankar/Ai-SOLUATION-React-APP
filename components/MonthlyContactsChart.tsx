import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import {
  getMonthlyContacts,
  MonthlyContacts,
} from "../services/dashboardService";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface Props {
  token: string;
}

const MonthlyContactsChart: React.FC<Props> = ({ token }) => {
  const [chartData, setChartData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data: MonthlyContacts[] = await getMonthlyContacts(token);

        // Ensure all 12 months appear
        const monthNames = [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ];
        const values = Array(12).fill(0);

        data.forEach((item) => {
          if (item.month >= 1 && item.month <= 12) {
            values[item.month - 1] = item.totalContacts;
          }
        });

        setChartData({
          labels: monthNames,
          datasets: [
            {
              label: "Contacts per Month",
              data: values,
              borderColor: "blue",
              backgroundColor: "rgba(0,0,255,0.2)",
              fill: true,
              tension: 0.3,
              pointRadius: 5,
            },
          ],
        });
      } catch (err) {
        console.error("Failed to load chart data", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [token]);

  if (loading) return <p>Loading chart...</p>;
  if (!chartData) return <p>No chart data available</p>;

  return (
    <div className="p-4 rounded-lg shadow-sm bg-white max-w-full">
      <h2 className="text-lg font-semibold mb-4">Monthly Contacts</h2>
      <div style={{ height: "300px" }}>
        <Line
          data={chartData}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { position: "top" as const },
              title: {
                display: true,
                text: "Monthly Contact Submissions",
                font: { size: 16 },
              },
            },
            scales: {
              y: { beginAtZero: true, ticks: { stepSize: 1 } },
            },
          }}
        />
      </div>
    </div>
  );
};

export default MonthlyContactsChart;
