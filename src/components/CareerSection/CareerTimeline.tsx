import { ScrollTimeline } from "../lightswind/scroll-timeline";
import { Briefcase, Award, Layers, Users, Globe } from "lucide-react";

export const CareerTimeline = () => {
  const careerEvents = [
    {
      year: "2026 – Present",
      title: "Junior Full-Stack Web Developer",
      subtitle: "TechNova Global Solutions",
      description:
        "Developed and deployed responsive full-stack web applications, ensuring seamless frontend UI and stable backend API integration.",
      icon: <Globe className="h-4 w-4 mr-2 text-primary" />,
    },
    {
      year: "2024 – 2026",
      title: "Junior Web Developer",
      subtitle: "Innova Digital Labs",
      description:
        "Built and maintained responsive web applications, developing dynamic frontend layouts and basic backend API routes. Assisted in database design and user authentication implementations using standard web frameworks. Worked closely with design teams to translate UI/UX wireframes into functional web pages.",
      icon: <Layers className="h-4 w-4 mr-2 text-primary" />,
    },
    {
      year: "2022 – 2024",
      title: "Frontend Developer",
      subtitle: "Skyline Interactive",
      description:
        "Developed interactive and responsive web interfaces using modern JavaScript frameworks, HTML5, and CSS3/Tailwind. Optimized web performance and assets, reducing average page load times across client applications. Collaborated closely with backend developers to integrate RESTful APIs and ensure seamless UI/UX execution.",
      icon: <Briefcase className="h-4 w-4 mr-2 text-primary" />,
    },
    {
      year: "2020 – 2022",
      title: "Senior UI/UX Designer",
      subtitle: "PixelForge Studios",
      description:
        "Designed award-winning digital experiences for global brands, winning multiple Awwwards and Webby Awards. Championed user-centered design by integrating continuous feedback loops into every sprint. Collaborated with cross-functional teams to unify visual and interaction design.",
      icon: <Award className="h-4 w-4 mr-2 text-primary" />,
    },
    {
      year: "2018 – 2020",
      title: " Junior Frontend Developer & Interaction Designer",
      subtitle: "CreativeSpark Agency",
      description:
        "Built responsive and interactive marketing websites during the rise of mobile-first design. Created high-conversion landing pages for major e-commerce campaigns. Developed custom animations that improved user engagement metrics by over 45%.",
      icon: <Users className="h-4 w-4 mr-2 text-primary" />,
    },
  ];

  return (
    <div id="career">
      <ScrollTimeline
        events={careerEvents}
        title="Career Journey"
        subtitle="An evolving path of leadership, innovation, and impact"
        animationOrder="staggered"
        cardAlignment="alternating"
        cardVariant="elevated"
        parallaxIntensity={0.15}
        revealAnimation="fade"
        progressIndicator={true}
        lineColor="bg-primary/20"
        activeColor="bg-primary"
        progressLineWidth={3}
        progressLineCap="round"
      />
    </div>
  );
};
