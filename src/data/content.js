import { Github, Linkedin, Instagram, FileText } from "lucide-react";

export const socialLinks = [
	{
		icon: <Github className="w-6 h-6" />,
		href: "https://github.com/HarshGarg1290",
		label: "GitHub",
	},
	{
		icon: <Linkedin className="w-6 h-6" />,
		href: "https://www.linkedin.com/in/harsh-garg-538125245",
		label: "LinkedIn",
	},
	{
		icon: <Instagram className="w-6 h-6" />,
		href: "https://www.instagram.com/harsheyss.dev",
		label: "Instagram",
	},
	{
		icon: <FileText className="w-5 h-5" />,
		href: "/resume.pdf",
		label: "Resume",
		isResume: true,
	},
];

export const navItems = [
	{ label: "ABOUT", href: "#about" },
	{ label: "EXPERIENCE", href: "#experience" },
	{ label: "PROJECTS", href: "#projects" },
];

export const experiences = [
	{
		company: "Philips · Chennai, India",
		role: "Software Development Engineer (SDE)",
		period: "Jan'26 - Present",
		description: [
			"Engineering Sensei, an end-to-end quoting platform that lets Philips sales teams turn hospital requirements (scanners and medical equipment) into customer-ready quotes and CFDs.",
			"Built a multi-level manager approval workflow and integrated Adobe eSign for customer signatures, cutting quote turnaround time by 20%.",
			"Automated manual business processes by designing and deploying Power Automate flows within the first two months.",
		],
		tech: [
			"React",
			"TypeScript",
			"AWS",
			"Power Apps",
			"Power Automate",
			"Adobe eSign",
			"Git",
		],
		link: "",
	},
	{
		company: "blooMinG · Jaipur, India",
		role: "Full Stack Developer Intern",
		period: "Nov'24 - Feb'25",
		description: [
			"Led the full development lifecycle of an e-commerce platform with a robust admin panel, from planning to deployment, enabling the business to transition to a digital storefront.",
			"Implemented caching and rate-limiting on API endpoints, improving server response time by 40% and cutting security incidents to 0 in production.",
			"Ensured scalability, security, and a smooth user experience across devices using React, Node.js, Express.js, and MongoDB.",
		],
		tech: ["React", "Node.js", "Express.js", "MongoDB", "Next.js", "AWS", "Tailwind"],
		link: "",
	},
	{
		company: "Buildspace",
		role: "Product Developer",
		period: "Jun'24 - Aug'24",
		description: [
			"Built an AI-powered system with YOLOv5 and MoviePy to auto-generate cinematic Valorant montages from gameplay footage.",
			"Invited to the Buildspace San Francisco Expo (Aug ’24) to present as one of the standout projects in the global cohort.",
		],
		tech: ["YOLO", "Python", "Flask", "MoviePy", "CUDA"],
		link: "",
	},
];

export const projects = [
	{
		title: "Homiee",
		description:
			"Developed an AI-driven platform to help users settle in new cities by finding housing, flatmates, and communities. Integrated a Gradient Boosting ML model for real-time compatibility scoring (92.9% R² precision) into a Flask–Next.js architecture with a scalable, mobile-responsive interface deployed on Vercel and Railway.",
		tech: [
			"Next.js",
			"Express.js",
			"Prisma",
			"PostgreSQL",
			"Tailwind CSS",
			"Scikit-learn",
			"Python",
			"Railway",
			"Vercel",
		],
		link: "https://homiee-five.vercel.app/",
		image: "/homiee.png",
	},
	{
		title: "Smart Ride Sharing",
		description:
			"Developed a full-stack carpooling platform connecting drivers with passengers. Implemented user verification, ride management, booking system, and real-time ride matching. Designed complete user flows from registration to ride completion with preferences filtering and payment processing.",
		tech: [
			"Next.js",
			"Express.js",
			"Prisma",
			"PostgreSQL",
			"Tailwind CSS",
			"JWT",
			"AWS S3",
			"Vercel",
		],
		link: "https://github.com/HarshGarg1290/Inhouse",
		image: "/ride-sharing.png",
	},
	{
		title: "EcoBin",
		description:
			"Built an IoT-enabled smart waste management system with auto-sorting bins (ESP32-CAM + YOLOv11), achieving 60% higher segregation efficiency. Designed user, municipal, and driver dashboards with Next.js, Node.js, PostgreSQL, and MapBox for pickup requests, fleet management, and optimized routes.",
		tech: [
			"ESP32-CAM",
			"YOLOv11",
			"Python",
			"Next.js",
			"Node.js",
			"MapBox API",
			"PostgreSQL",
			"TypeScript",
		],
		link: "https://github.com/aakashahpl/vimsicles",
		image: "/ecobin.jpg",
	},
	{
		title: "Mr. Montage - AI-Powered Valorant Montage",
		description:
			"Created an AI pipeline (YOLOv5 + CUDA + Flask) to auto-detect highlights from gameplay recordings and generate cinematic montages, cutting editing time by 70%. Invited to present at Buildspace Expo, San Francisco.",
		tech: ["YOLOv5", "Python", "Scikit-learn", "Flask", "MoviePy", "CUDA"],
		link: "https://github.com/HarshGarg1290/Mr.Montage",
		image: "/mr.montage.png",
	},
	{
		title: "Digital Twin for Powerhouse - Real-Time System Monitoring",
		description:
			"Developed a digital twin web app for real-time monitoring of power-generation systems. Implemented ML-based anomaly detection for efficient system tracking. Qualified for SIH'23 internal hackathon.",
		tech: ["Python", "Machine Learning", "ThreeJs", "Flask"],
		link: "https://github.com/HarshGarg1290/SIH_INTERNAL-2023_DIGITAL_TWIN",
		image: "/sih.png",
	},
	{
		title: "Indian Tourism - AI-Based Personalized Itinerary Planner",
		description:
			"Built a tourism platform that generates personalized travel itineraries based on user preferences. Finalist at Ossome Hacks conducted by SRM University, Chennai.",
		tech: ["React", "Node.js", "Firebase", "Tailwind"],
		link: "https://github.com/HarshGarg1290/indiaTourism",
		image: "/tourism.jpg",
	},
];
