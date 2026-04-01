import React from "react";
import { FileText, TrendingUp, ShieldCheck, MoveRight } from "lucide-react";

const Services = () => {
  const services = [
    {
      id: 1,
      logo: FileText,
      title: "Tax Preparation",
      description:
        "Strategic tax planning and preparation to maximize returns and ensure compliance.",
      buttonText: "Learn More",
      buttonIcon: MoveRight,
    },
    {
      id: 2,
      logo: TrendingUp,
      title: "Financial Analysis",
      description: "In-depth reporting and forecasting to help you make informed business decision.",
      buttonText: "Learn More",
      buttonIcon: MoveRight,
    },
    {
      id: 3,
      logo: ShieldCheck,
      title: "Audit Defense",
      description: "Expert representation and support during IRS audit, audits and financial reviews.",
      buttonText: "Learn More",
      buttonIcon: MoveRight,
    },
  ];

  return (
    <section className="container mx-auto px-4 text-center py-12 max-w-7xl " id="services">
      <p className="text-blue-600 font-bold mb-2">OUR EXPERTISE</p>
      <h2 className="text-3xl md:text-4xl font-bold mb-4">Comprehensive Financial Solutions</h2>
      <p className="text-lg text-gray-600 mb-8">
        From daily bookkeeping to complete tax litigation, we provide a full spectrum of accounting services tailored to your business needs.
      </p>

        <div className="grid md:grid-cols-3 gap-6">
        {services.map((service) => {
            const Logo = service.logo;
            const Icon = service.buttonIcon;

            return (
            <div
                key={service.id}
                className="bg-gray-200 text-left shadow-md rounded-xl p-10 hover:shadow-lg transition"
            >
                {/* Logo */}
                <div className=" bg-gray-200 mb-4">
                {Logo && (
                <div className="inline-flex items-center justify-center w-12 h-12 bg-white rounded-2xl">
                    <Logo size={30} className="text-blue-600" />
                </div>
                )}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>

                {/* Description */}
                <p className="text-gray-600 mb-4">{service.description}</p>

                {/* Button */}
                <button className=" text-blue-700 py-2 rounded flex items-center gap-2 font-medium hover:text-blue-900 transition">
                {service.buttonText} {Icon && <Icon size={16} />}
                </button>
            </div>
            );
        })}
        </div>
    </section>
  );
};

export default Services;