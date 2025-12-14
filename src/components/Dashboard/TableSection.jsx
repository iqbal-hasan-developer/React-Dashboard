import { MoreHorizontal, TrendingDown, TrendingUp } from "lucide-react";
import React from "react";

const recentOrders = [
  {
    id: "#3847",
    customer: "John Smith",
    product: "MackBook Pro 16",
    amount: "$2,399",
    status: "completed",
    date: "2025-01-15",
  },
  {
    id: "#3848",
    customer: "Jane Doe",
    product: "Dell XPS 15",
    amount: "$1,899",
    status: "pending",
    date: "2025-01-14",
  },
  {
    id: "#3849",
    customer: "Peter Jones",
    product: "Apple Watch Series 9",
    amount: "$399",
    status: "completed",
    date: "2025-01-13",
  },
  {
    id: "#3850",
    customer: "Alice Brown",
    product: "Sony WH-1000XM5",
    amount: "$349",
    status: "cancelled",
    date: "2025-01-12",
  },
  {
    id: "#3851",
    customer: "Robert Green",
    product: "Samsung Galaxy S24",
    amount: "$799",
    status: "completed",
    date: "2025-01-11",
  },
  {
    id: "#3852",
    customer: "Laura White",
    product: "iPad Air",
    amount: "$599",
    status: "pending",
    date: "2025-01-10",
  },
];

const topProducts = [
  {
    name: 'MacBook Pro 16',
    sales: 1247,
    revenue: '$2,987,530',
    trend: "up",
    change: "+12%"
  },
  {
    name: 'Dell XPS 15',
    sales: 980,
    revenue: '$1,861,020',
    trend: "up",
    change: "+8%"
  },
  {
    name: 'Apple Watch Series 9',
    sales: 2500,
    revenue: '$997,500',
    trend: "down",
    change: "-3%"
  },
  {
    name: 'Sony WH-1000XM5',
    sales: 1800,
    revenue: '$628,200',
    trend: "up",
    change: "+15%"
  },
  {
    name: 'Samsung Galaxy S24',
    sales: 1500,
    revenue: '$1,198,500',
    trend: "up",
    change: "+10%"
  },
  {
    name: 'iPad Air',
    sales: 1100,
    revenue: '$658,900',
    trend: "down",
    change: "-5%"
  }
]

const TableSection = () => {
  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-emerald-300 text-slate-700 dark:bg-emerald-900/30 dark:text-emerald-400";
      case "pending":
        return "bg-yellow-300 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400";
      case "cancelled":
        return "bg-red-300 text-slate-700 dark:bg-red-900/30 dark:text-red-400";
      default:
        return "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400";
    }
  };

  return (
    <div className="space-y-6">
      {/*recent orders  */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-b-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
        <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                Recent Orders
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Latest customer orders
              </p>
            </div>
            <button className="text-blue-600 hover:text-blue-800 transition-colors text-sm font-medium">
              View All
            </button>
          </div>
        </div>
        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="text-left p-4 text-sm font-semibold  text-slate-600 dark:text-slate-400">
                  Order ID
                </th>
                <th className="text-left p-4 text-sm font-semibold  text-slate-600 dark:text-slate-400">
                  Customer
                </th>
                <th className="text-left p-4 text-sm font-semibold  text-slate-600 dark:text-slate-400">
                  Product
                </th>
                <th className="text-left p-4 text-sm font-semibold  text-slate-600 dark:text-slate-400">
                  Amount
                </th>
                <th className="text-left p-5 text-sm font-semibold  text-slate-600 dark:text-slate-400">
                  Status
                </th>
                <th className="text-left p-4 text-sm font-semibold  text-slate-600 dark:text-slate-400">
                  Date
                </th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order, index) => {
                return (
                  <tr className="border-b border-slate-200/50 dark:border-slate-700/50 hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="p-4" key={index}>
                      <span className="text-sm font-medium text-blue-600">
                        {order.id}
                      </span>
                    </td>
                    <td className="p-4" key={index}>
                      <span className="text-sm font-medium text-slate-800 dark:text-white">
                        {order.customer}
                      </span>
                    </td>
                    <td className="p-4" key={index}>
                      <span className="text-sm font-medium text-slate-800 dark:text-white">
                        {order.product}
                      </span>
                    </td>
                    <td className="p-4" key={index}>
                      <span className="text-sm font-medium text-slate-800 dark:text-white">
                        {order.amount}
                      </span>
                    </td>
                    <td className="p-4" key={index}>
                      <span
                        className={`text-slate-400 dark:text-white font-medium text-xs px-3 py-1 rounded-full ${getStatusColor(
                          order.status
                        )}`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="p-4" key={index}>
                      <span className="text-sm font-medium text-slate-800 dark:text-white">
                        {order.date}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="text-sm font-medium text-slate-800 dark:text-white">
                        <MoreHorizontal className="w-4 h-4" />
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Top products */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
        <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                Top Products
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
              Best Performing Products
            </p>
            </div>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
          </div>
        </div>

        {/* Dynamic data */}
        <div className="p-6 space-y-4">
          {topProducts.map((product, index) => {
            return (
              <div className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors" key={index}>
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-slate-800 dark:text-white">
                {product.name}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {product.sales}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-slate-800 dark:text-white">
                {product.revenue}
              </p>
              <div className="flex items-center space-x-1">
                {product.trend === "up" ? (
                  <TrendingUp className="w-3 h-3 text-emerald-500" />
                ) : (
                  <TrendingDown className="w-3 h-3 text-red-500" />
                )}
                <span className={`text-xs font-medium ${product.trend === "up" ? "text-emerald-500" : "text-red-500"}`}>{product.change}</span>
              </div>
            </div>
          </div>
            )
          })}    
        </div>
      </div>
    </div>
  );
};

export default TableSection;
