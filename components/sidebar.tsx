"use client";
import { Link } from "react-scroll";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Braces } from "lucide-react";
// import { setTimeout } from "timers/promises";

export function AppSidebar() {
  const [activeSection, setActiveSection] = useState("");
  const [profileSwtich, setProfileSwitch] = useState(true);
  // Function to update the active section based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section");
      let currentSection = "";
  
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const offset = 0; // Adjust offset based on header height or UI needs
        if (rect.top <= offset && rect.bottom >= offset) {
          currentSection = section.getAttribute("id") || "";
        }
      });
  
      setActiveSection(currentSection);
    };
  
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  useEffect(() => { 
     setTimeout(() => {
      setProfileSwitch(!profileSwtich);
    }, 4000)
  }, []);

  return (
    <div className="fixed left-0 top-0 z-30 h-full w-20 border-r border-border bg-card/90 backdrop-blur">
      {/* Toggle Button */}
    <Link
      to="home"
      smooth={true}
      duration={1500}
      offset={0} // Adjust offset based on header height
      className=""
    >
      <div className={`cursor-pointer p-4 flex items-center ${activeSection === "home" ? "bg-primary/15" : ""}`}>
        <div className="animate-fade-in">
          <img
            src={profileSwtich ? "/profile.png" : "/profile.gif"}
            alt="Logo"
            className="w-10 h-10 rounded-full"
          />
        </div>
      </div>
    </Link>

      {/* Navigation Items */}
      <nav className="flex flex-col mt-8 pb-10 gap-20 md:gap-10 items-center">
  {[
    { name: "About", id: "about" },
    { name: "Exp .", id: "experiences" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
  ].map((item, index) => (
    <div
      key={item.id}
      className="group flex items-center px-4 py-2 rounded-md cursor-pointer animate-fade-in"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <Link
        to={item.id}
        smooth={true}
        duration={1500} // Adjust the duration for smoothness
        offset={30} // Adjust this based on your layout
        className={`text-xs md:text-sm font-bold transform rotate-90 
          whitespace-nowrap hover:border-t-2 border-t border-border px-6 py-8 transition-colors ${
            activeSection === item.id ? "text-primary border-t-2 border-primary" : "text-muted-foreground hover:text-foreground"
          }`}
      >
        {item.name}
      </Link>
    </div>
  ))}
</nav>
    </div>
  );
}