"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
	MailPlus,
	X,
	Send,
	Loader2,
	CheckCircle2,
	AlertCircle,
	Copy,
	Check,
	User,
	Mail,
	MessageSquare,
	ExternalLink,
} from "lucide-react";
import emailjs from "emailjs-com";

const ContactMe = () => {
	const email = "harshgarg220104@gmail.com";
	const [animatedEmail, setAnimatedEmail] = useState("");
	const [mounted, setMounted] = useState(false);
	const [copied, setCopied] = useState(false);

	const symbols = [
		"Ω",
		"Δ",
		"Ψ",
		"π",
		"Ϟ",
		"Ϡ",
		"♆",
		"☀",
		"Ϟ",
		"⍑",
		"ᚦ",
		"ᚠ",
		"ᛉ",
		"♄",
		"Ϟ",
		"Ϡ",
		"☽",
		"⊕",
	];

	const scrambleEmail = (visibleLength) => {
		return email
			.split("")
			.map((char, idx) =>
				idx < visibleLength
					? char
					: symbols[Math.floor(Math.random() * symbols.length)]
			)
			.join("");
	};

	useEffect(() => {
		setMounted(true);
		let index = 0;
		const totalSteps = email.length;
		const interval = setInterval(() => {
			setAnimatedEmail(scrambleEmail(index));
			index++;
			if (index > totalSteps) clearInterval(interval);
		}, 100);

		return () => clearInterval(interval);
	}, []);

	const [isOpen, setIsOpen] = useState(false);
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		message: "",
	});
	const [isSending, setIsSending] = useState(false);
	const [status, setStatus] = useState(null); // null | "success" | "error"
	const [errorMessage, setErrorMessage] = useState("");

	useEffect(() => {
		if (!isOpen) return;

		const handleKeyDown = (e) => {
			if (e.key === "Escape") setIsOpen(false);
		};

		document.addEventListener("keydown", handleKeyDown);
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";

		return () => {
			document.removeEventListener("keydown", handleKeyDown);
			document.body.style.overflow = prevOverflow;
		};
	}, [isOpen]);

	const handleChange = (e) => {
		setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
		if (status === "error") {
			setStatus(null);
			setErrorMessage("");
		}
	};

	const handleCopyEmail = async () => {
		try {
			await navigator.clipboard.writeText(email);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch {
			// Ignore clipboard errors in unsupported contexts
		}
	};

	const getMailtoHref = () => {
		const subject = encodeURIComponent(
			formData.name
				? `Portfolio Inquiry from ${formData.name}`
				: "Hello Harsh!"
		);
		const body = encodeURIComponent(
			formData.message
				? `${formData.message}\n\n— ${formData.name || "Visitor"}${
						formData.email ? ` (${formData.email})` : ""
				  }`
				: ""
		);
		return `mailto:${email}?subject=${subject}&body=${body}`;
	};

	const sendEmail = async (e) => {
		e.preventDefault();
		setIsSending(true);
		setStatus(null);
		setErrorMessage("");

		const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
		const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
		const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

		if (!serviceId || !templateId || !publicKey) {
			setStatus("error");
			setErrorMessage(
				"Email service is not configured. You can still send your message directly via your email app below."
			);
			setIsSending(false);
			return;
		}

		try {
			await emailjs.send(
				serviceId,
				templateId,
				{
					name: formData.name.trim(),
					email: formData.email.trim(),
					from_name: formData.name.trim(),
					from_email: formData.email.trim(),
					reply_to: formData.email.trim(),
					message: formData.message.trim(),
				},
				publicKey
			);

			setStatus("success");
			setFormData({ name: "", email: "", message: "" });

			setTimeout(() => {
				setIsOpen(false);
				setStatus(null);
			}, 2200);
		} catch (error) {
			console.error("Email sending failed:", error);
			setStatus("error");
			if (error?.status === 412) {
				setErrorMessage(
					"The email service connection needs to be refreshed. You can send your message directly using your email app below."
				);
			} else {
				setErrorMessage(
					error?.text ||
						"Couldn't send your message right now. You can send it directly via your email app below."
				);
			}
		} finally {
			setIsSending(false);
		}
	};

	const modalContent = (
		<AnimatePresence>
			{isOpen && (
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.2 }}
					className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
					onClick={() => setIsOpen(false)}
					role="dialog"
					aria-modal="true"
					aria-labelledby="contact-modal-title"
				>
					<motion.div
						initial={{ opacity: 0, scale: 0.94, y: 16 }}
						animate={{ opacity: 1, scale: 1, y: 0 }}
						exit={{ opacity: 0, scale: 0.94, y: 16 }}
						transition={{ duration: 0.22, ease: "easeOut" }}
						className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#0b1120] text-white shadow-[0_25px_70px_-15px_rgba(37,99,235,0.35)]"
						onClick={(e) => e.stopPropagation()}
					>
						{/* Subtle top accent bar */}
						<div className="h-1 w-full bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600" />

						<div className="p-6 sm:p-8">
							{/* Header */}
							<div className="flex items-start justify-between gap-4 mb-6">
								<div>
									<h2
										id="contact-modal-title"
										className="text-2xl font-bold tracking-tight text-white"
									>
										Get in Touch
									</h2>
									<p className="mt-1 text-sm text-gray-400">
										Have a project, role, or idea in mind? Drop a note below.
									</p>
								</div>
								<button
									type="button"
									onClick={() => setIsOpen(false)}
									aria-label="Close contact dialog"
									className="rounded-lg p-2 text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
								>
									<X size={20} />
								</button>
							</div>

							{/* Direct email pill */}
							<div className="mb-6 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm">
								<div className="flex items-center gap-2 text-gray-300 truncate">
									<Mail size={15} className="text-blue-400 shrink-0" />
									<span className="truncate font-mono text-xs sm:text-sm">
										{email}
									</span>
								</div>
								<button
									type="button"
									onClick={handleCopyEmail}
									className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-blue-300 hover:bg-blue-500/15 transition-colors shrink-0"
								>
									{copied ? (
										<>
											<Check size={13} className="text-emerald-400" />
											<span className="text-emerald-400">Copied</span>
										</>
									) : (
										<>
											<Copy size={13} />
											<span>Copy</span>
										</>
									)}
								</button>
							</div>

							{/* Form */}
							<form onSubmit={sendEmail} className="space-y-4">
								<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
									<div className="space-y-1.5">
										<label
											htmlFor="contact-name"
											className="block text-xs font-medium uppercase tracking-wider text-gray-400"
										>
											Name
										</label>
										<div className="relative">
											<User
												size={16}
												className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500"
											/>
											<input
												type="text"
												id="contact-name"
												name="name"
												placeholder="Your name"
												value={formData.name}
												onChange={handleChange}
												className="w-full rounded-xl border border-white/10 bg-white/[0.04] pl-10 pr-3.5 py-2.5 text-sm text-white placeholder-gray-500 transition-all focus:border-blue-500/70 focus:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-blue-500/25"
												required
											/>
										</div>
									</div>

									<div className="space-y-1.5">
										<label
											htmlFor="contact-email"
											className="block text-xs font-medium uppercase tracking-wider text-gray-400"
										>
											Email
										</label>
										<div className="relative">
											<Mail
												size={16}
												className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500"
											/>
											<input
												type="email"
												id="contact-email"
												name="email"
												placeholder="you@example.com"
												value={formData.email}
												onChange={handleChange}
												className="w-full rounded-xl border border-white/10 bg-white/[0.04] pl-10 pr-3.5 py-2.5 text-sm text-white placeholder-gray-500 transition-all focus:border-blue-500/70 focus:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-blue-500/25"
												required
											/>
										</div>
									</div>
								</div>

								<div className="space-y-1.5">
									<label
										htmlFor="contact-message"
										className="block text-xs font-medium uppercase tracking-wider text-gray-400"
									>
										Message
									</label>
									<div className="relative">
										<MessageSquare
											size={16}
											className="pointer-events-none absolute left-3.5 top-3.5 text-gray-500"
										/>
										<textarea
											id="contact-message"
											name="message"
											placeholder="What would you like to discuss?"
											value={formData.message}
											onChange={handleChange}
											rows={4}
											className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] pl-10 pr-3.5 py-2.5 text-sm text-white placeholder-gray-500 transition-all focus:border-blue-500/70 focus:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-blue-500/25"
											required
										/>
									</div>
								</div>

								<motion.button
									type="submit"
									disabled={isSending}
									whileHover={{ scale: isSending ? 1 : 1.01 }}
									whileTap={{ scale: isSending ? 1 : 0.99 }}
									className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:from-blue-500 hover:to-cyan-500 disabled:cursor-not-allowed disabled:opacity-60 flex items-center justify-center gap-2"
								>
									{isSending ? (
										<>
											<Loader2 size={17} className="animate-spin" />
											<span>Sending...</span>
										</>
									) : (
										<>
											<Send size={16} />
											<span>Send Message</span>
										</>
									)}
								</motion.button>
							</form>

							{/* Status Messages */}
							<AnimatePresence mode="wait">
								{status === "success" && (
									<motion.div
										key="success"
										initial={{ opacity: 0, y: 8 }}
										animate={{ opacity: 1, y: 0 }}
										exit={{ opacity: 0, y: -8 }}
										className="mt-4 flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-300"
									>
										<CheckCircle2 size={18} className="shrink-0" />
										<span>
											Message sent successfully! I'll get back to you soon.
										</span>
									</motion.div>
								)}

								{status === "error" && (
									<motion.div
										key="error"
										initial={{ opacity: 0, y: 8 }}
										animate={{ opacity: 1, y: 0 }}
										exit={{ opacity: 0, y: -8 }}
										className="mt-4 space-y-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-sm text-red-300"
									>
										<div className="flex items-start gap-2.5">
											<AlertCircle size={18} className="mt-0.5 shrink-0" />
											<span>{errorMessage}</span>
										</div>
										<a
											href={getMailtoHref()}
											className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/15 transition-colors"
										>
											<ExternalLink size={13} />
											<span>Open in Email App</span>
										</a>
									</motion.div>
								)}
							</AnimatePresence>
						</div>
					</motion.div>
				</motion.div>
			)}
		</AnimatePresence>
	);

	return (
		<div className="mt-10 flex flex-col text-white">
			<div className="flex flex-row gap-2 text-base sm:text-lg font-mono">
				<MailPlus className="text-blue-400" />
				<p>I'd love to hear from you.</p>
			</div>

			<p className="mt-2 text-blue-400 text-lg font-mono">{animatedEmail}</p>

			<motion.button
				type="button"
				className="mt-4 w-40 relative inline-flex items-center justify-center px-4 py-1.5 text-base font-medium text-black transition-all duration-300 rounded-lg bg-white shadow-lg hover:shadow-blue-500/70"
				whileHover={{ x: 12 }}
				whileTap={{ scale: 0.97 }}
				transition={{ type: "tween", duration: 0.15, ease: "easeInOut" }}
				onClick={() => {
					setStatus(null);
					setErrorMessage("");
					setIsOpen(true);
				}}
			>
				Drop an Email
			</motion.button>

			{mounted && createPortal(modalContent, document.body)}
		</div>
	);
};

export default ContactMe;
