import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Rocket, Users, Wrench, Globe, Award, Zap } from "lucide-react";

const timelineEvents = [
  {
    year: "1998",
    title: "First Module Launch",
    description: "Zarya, the first ISS module, launches from Kazakhstan marking the beginning of humanity's permanent presence in space.",
    icon: Rocket,
  },
  {
    year: "2000",
    title: "First Crew Arrives",
    description: "Expedition 1 crew arrives, establishing continuous human habitation that continues to this day.",
    icon: Users,
  },
  {
    year: "2011",
    title: "Assembly Complete",
    description: "ISS assembly declared complete after over 160 spacewalks and 13 years of construction.",
    icon: Wrench,
  },
  {
    year: "2015",
    title: "One Year Mission",
    description: "Scott Kelly and Mikhail Kornienko complete historic one-year mission studying long-duration spaceflight effects.",
    icon: Globe,
  },
  {
    year: "2020",
    title: "20th Anniversary",
    description: "ISS celebrates 20 years of continuous human presence and groundbreaking scientific research.",
    icon: Award,
  },
  {
    year: "2023",
    title: "25 Years & Beyond",
    description: "ISS continues operations with plans extended through 2030, inspiring future space exploration.",
    icon: Zap,
  },
];

export const Timeline = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/5 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            MISSION TIMELINE
          </h2>
          <p className="text-muted-foreground">
            Key milestones in ISS history
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent -translate-y-1/2" />
          
          {/* Scrollable container */}
          <div className="overflow-x-auto pb-8 scrollbar-hide">
            <div className="flex gap-6 md:gap-8 min-w-max px-4">
              {timelineEvents.map((event, index) => {
                const Icon = event.icon;
                return (
                  <motion.div
                    key={event.year}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="relative"
                  >
                    {/* Timeline dot */}
                    <div className="hidden md:flex absolute -top-16 left-1/2 -translate-x-1/2 items-center justify-center">
                      <div className="absolute w-6 h-6 bg-primary rounded-full animate-glow-pulse" />
                      <div className="absolute w-12 h-12 bg-primary/20 rounded-full animate-ping" />
                      <Icon className="w-8 h-8 text-primary relative z-10" />
                    </div>

                    <Card className="w-[300px] md:w-[350px] bg-card/80 backdrop-blur border-primary/30 hover:border-primary/60 transition-all duration-300 hover:shadow-glow group">
                      <div className="p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="md:hidden">
                            <Icon className="w-6 h-6 text-primary" />
                          </div>
                          <div className="text-2xl font-bold text-primary font-mono">
                            {event.year}
                          </div>
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                          {event.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {event.description}
                        </p>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};
