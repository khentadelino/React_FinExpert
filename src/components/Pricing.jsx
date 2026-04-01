import { CircleCheckBig } from "lucide-react";

const Pricing = () => {
  const pricingPlans = [
    {
      id: 1,
      name: "Starter",
      price: "$99",
      desc: [
        { logo: CircleCheckBig, text: "Monthly Bookkeeping" },
        { logo: CircleCheckBig, text: "Annual Tax Filing" },
        { logo: CircleCheckBig, text: "Email Support" },
        { logo: CircleCheckBig, text: "Basic Reports" },
      ],
    },
    {
      id: 2,
      name: "Business",
      price: "$499",
      popular: true,
      desc: [
        { logo: CircleCheckBig, text: "Weekly Bookkeeping" },
        { logo: CircleCheckBig, text: "Quarterly Tax Strategy" },
        { logo: CircleCheckBig, text: "Priority Phone Support" },
        { logo: CircleCheckBig, text: "CFO Dashboard" },
        { logo: CircleCheckBig, text: "Payroll Management" },
      ],
    },
    {
      id: 3,
      name: "Enterprise",
      price: "Custom",
      desc: [
        { logo: CircleCheckBig, text: "Dedicated Accounting Team" },
        { logo: CircleCheckBig, text: "Daily Reconciliation" },
        { logo: CircleCheckBig, text: "Audit Representation" },
        { logo: CircleCheckBig, text: "Financial Forecasting" },
        { logo: CircleCheckBig, text: "Custom Integrations" },
      ],
    },
  ];

  return (
    <section className="px-4 py-16 bg-gray-200" id="pricing">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Simple, Transparent Pricing
        </h2>
        <p className="text-gray-600 mb-12 text-center max-w-2xl mx-auto">
          No hidden fees. Choose a plan that fits your business size.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-white rounded-2xl shadow-md p-8 flex flex-col justify-between transition hover:shadow-xl ${
                plan.popular ? "border-2 border-blue-600 scale-105" : ""
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs bg-blue-600 text-white px-4 py-1 rounded-full shadow-md">
                  Most Popular
                </span>
              )}

              <div>
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>

                <p className="text-4xl font-bold mb-6">
                  {plan.price !== "Custom" ? (
                    <>
                      {plan.price}
                      <span className="text-sm text-gray-500 font-normal">
                        /month
                      </span>
                    </>
                  ) : (
                    plan.price
                  )}
                </p>

                <ul className="space-y-3 mb-6">
                  {plan.desc.map((item, index) => {
                    const Icon = item.logo;
                    return (
                      <li key={index} className="flex items-center gap-3">
                        <Icon className="text-blue-600" size={20} />
                        <span className="text-gray-700">{item.text}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <button
                className={`font-bold py-2 px-4 rounded transition w-full ${
                  plan.popular
                    ? "bg-blue-700 text-white hover:bg-blue-700/80"
                    : "border border-blue-600 text-blue-700 hover:bg-blue-600/10"
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;