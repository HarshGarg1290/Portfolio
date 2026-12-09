import { motion } from "framer-motion";
import { sectionVariants } from "../shared/AnimationWrapper";
export default function AboutSection({ aboutRef }) {
	return (
		<motion.section
			ref={aboutRef}
			id="about"
			variants={sectionVariants}
			initial="hidden"
			whileInView="visible"
			viewport={{ once: true }}
			className="hidden sm:block space-y-8 text-md text-justify"
		>
			{" "}
			<motion.p
				className="leading-relaxed text-gray-400 max-w-3xl"
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6, ease: "easeOut" }}
				viewport={{ once: true }}
			>
				{" "}
				Hey! I'm a{" "}
				<span className="text-blue-400 font-semibold">
					Software Development Engineer at Philips
				</span>{" "}
				who loves building scalable, impactful products with code.
				<br /> Currently engineering{" "}
				<span className="text-blue-400 font-semibold">Sensei</span>, an
				end-to-end quoting platform for medical equipment, and passionate about{" "}
				<span className="text-blue-400 font-semibold">
					full-stack web apps
				</span>{" "}
				and <span className="text-blue-400 font-semibold">AI-powered tools</span>.{" "}
			</motion.p>{" "}
			<motion.p
				className="leading-relaxed text-gray-400 max-w-3xl"
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
				viewport={{ once: true }}
			>
				{" "}
				I've worked across{" "}
				<span className="text-blue-400 font-semibold">
					React, TypeScript, Next.js, Node.js, AWS, and Flask
				</span>
				, and was invited to showcase my project at the{" "}
				<span className="text-blue-400 font-semibold">Buildspace SF Expo</span>.
				I'm a{" "}
				<span className="text-blue-400 font-semibold">hackathon finalist</span>{" "}
				at SIH'23, Temethon'25, CodeFest'24, OssomeHacks'23, and App-a-thon'24.{" "}
			</motion.p>{" "}
			<motion.div
				className="leading-relaxed text-gray-400 max-w-3xl"
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
				viewport={{ once: true }}
			>
				{" "}
				<p className="mb-2">My technical toolkit includes:</p>{" "}
				<ul className="list-disc list-inside pl-2 space-y-1">
					{" "}
					<li>
						Languages:{" "}
						<span className="text-blue-400 font-semibold">
							C/C++, Python, Java, JavaScript, TypeScript
						</span>
					</li>{" "}
					<li>
						{" "}
						Frameworks & Libraries:{" "}
						<span className="text-blue-400 font-semibold">
							Spring Boot, React.js, Next.js, Node.js, Express.js, Flask,
							Tailwind, Prisma, Three.js, OAuth, JWT, Pandas, MoviePy, CUDA,
							YOLO, Figma, Framer
						</span>
					</li>
					<li>
						Databases:{" "}
						<span className="text-blue-400 font-semibold">
							MongoDB, MySQL, PostgreSQL
						</span>
					</li>
					<li>
						Tools & Cloud:{" "}
						<span className="text-blue-400 font-semibold">
							AWS, Azure, Docker, Kubernetes, Terraform, Firebase, Vercel,
							Render, Power Apps, Power Automate, PowerBI, Adobe eSign
						</span>
					</li>
					<li>
						Human Languages:{" "}
						<span className="text-blue-400 font-semibold">
							Hindi, English, French (Intermediate)
						</span>
					</li>
				</ul>
			</motion.div>
			<motion.p
				className="leading-relaxed text-gray-400 max-w-3xl"
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 1.2, ease: "easeOut", delay: 0.6 }}
				viewport={{ once: true }}
			>
				Outside of coding, I'm passionate about{" "}
				<span className="text-blue-400 font-semibold">
					innovative solutions and digital transformation
				</span>
				, turning ideas into impactful, real-world applications.
			</motion.p>
		</motion.section>
	);
}
