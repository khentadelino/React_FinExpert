import { CircleCheckBig } from "lucide-react";
const About = () => {
    const skills = [
        {   id: 1, 
            logo:CircleCheckBig,
            name: "Certified Public Accountants" ,

        },
        {   id: 2, 
            logo:CircleCheckBig,
            name: "24/7 Online Portal Access" ,

        },
        {   id: 3, 
            logo:CircleCheckBig,
            name: "Dedicated Account Manager" ,

        },
        {   id: 4, 
            logo:CircleCheckBig,
            name: "Transparent Flat-Fee Pricing" ,

        },  
    ];

    const skillsCards = [
        {   id: 1,
            title: "15+",
            label:  "Years of Experience",
        },
        {   
            id: 2,
            title: "$2M+",
            label:  "Taxed Saved",
        },
        {   id: 3,
            title: "500+",
            label:  "Clients Served",
        },
        {   id: 4,
            title: "100%",
            label:  "Commitment",
        },

    ];
  return (
    <section className="px-4 py-16 bg-gray-900 text-white" id="about">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
    {/* Text Content */}
    <div className="md:pr-8">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        Why Partner With FinExpert?
      </h2>
      <p className="text-lg text-white/80 leading-relaxed">
        We believe in proactive accounting. Instead of just reporting what happened, we help you plan for what's next. 
        Our team of CPAs and financial advisors are dedicated to your success.
      </p>
      {skills.map((skill) => {
        const Logo = skill.logo;

        return (
            <div
            key={skill.id}
            className="flex flex-col gap-4 my-4"
            >
            {/* Logo + Title */}
            <div className="flex items-center gap-4">
                {Logo && (
                <div >
                    <Logo size={30} className="text-green-600"/>
                </div>
                )}
                <h3 className="text-lg font-medium">{skill.name}</h3>
            </div>

            {/* Optional description */}
            {skill.description && (
                <p className="text-gray-600">{skill.description}</p>
            )}
            </div>
        );
        })}
    </div>

    {/* cards*/}
     <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 gap-6">
            {skillsCards.map((card) => {
            const colors = ["text-blue-500", "text-green-500", "text-pink-500", "text-orange-500"];
            const colorClass = colors[(card.id - 1) % colors.length];

            return (
                <div
                key={card.id}
                className="bg-gray-800 rounded-xl shadow-md p-8 flex flex-col items-center justify-center hover:shadow-xl transition"
                >
                {/* Title */}
                <h3 className={`text-3xl md:text-4xl font-bold mb-2 ${colorClass} text-center`}>
                    {card.title}
                </h3>

                {/* Label */}
                <p className="text-gray-400 text-center text-sm md:text-lg">
                    {card.label}
                </p>
                </div>
            );
            })}
        </div>
    </div>

  </div>
</section>
  );
};

export default About;