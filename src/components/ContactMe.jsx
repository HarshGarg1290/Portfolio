"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { MailPlus, X, Loader2 } from "lucide-react";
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
			setTimeout(() => setCopied(false), 1800);
		} catch {
			// Ignore clipboard errors
		}
	};

	const getMailtoHref = () => {
		const subject = encodeURIComponent(
			formData.name
				? `Portfolio Inquiry from ${formData.name}`
				: "Hello Harsh"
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
			setErrorMessage("Email service not configured.");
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
			}, 1800);
		} catch (error) {
			console.error("Email sending failed:", error);
			setStatus("error");
			setErrorMessage(
				error?.status === 412
					? "Email service needs re-authentication."
					: "Failed to send message."
			);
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
					transition={{ duration: 0.15 }}
					className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
					onClick={() => setIsOpen(false)}
					role="dialog"
					aria-modal="true"
					aria-labelledby="contact-modal-title"
				>
					<motion.div
						initial={{ opacity: 0, y: 12 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: 12 }}
						transition={{ duration: 0.18, ease: "easeOut" }}
						className="w-full max-w-md rounded-lg border border-gray-800 bg-black p-6 text-white font-spacegrotesk"
						onClick={(e) => e.stopPropagation()}
					>
						<div className="flex items-start justify-between mb-6">
							<div>
								<h2
									id="contact-modal-title"
									className="text-lg font-semibold text-white"
								>
									Contact
								</h2>
								<button
									type="button"
									onClick={handleCopyEmail}
									className="mt-0.5 text-xs font-mono text-gray-500 hover:text-blue-400 transition-colors"
									title="Click to copy email"
								>
									{copied ? "copied to clipboard" : email}
								</button>
							</div>
							<button
								type="button"
								onClick={() => setIsOpen(false)}
								aria-label="Close contact dialog"
								className="p-1 text-gray-500 hover:text-white transition-colors"
							>
								<X size={18} />
							</button>
						</div>

						<form onSubmit={sendEmail} className="space-y-4">
							<div className="space-y-1.5">
								<label
									htmlFor="contact-name"
									className="block text-xs font-mono text-gray-400"
								>
									name
								</label>
								<input
									type="text"
									id="contact-name"
									name="name"
									placeholder="Harsh Garg"
									value={formData.name}
									onChange={handleChange}
									className="w-full rounded-md border border-gray-800 bg-neutral-950 px-3 py-2 text-sm text-white placeholder-gray-600 focus:border-blue-400 focus:outline-none transition-colors"
									required
								/>
							</div>

							<div className="space-y-1.5">
								<label
									htmlFor="contact-email"
									className="block text-xs font-mono text-gray-400"
								>
									email
								</label>
								<input
									type="email"
									id="contact-email"
									name="email"
									placeholder="you@example.com"
									value={formData.email}
									onChange={handleChange}
									className="w-full rounded-md border border-gray-800 bg-neutral-950 px-3 py-2 text-sm text-white placeholder-gray-600 focus:border-blue-400 focus:outline-none transition-colors"
									required
								/>
							</div>

							<div className="space-y-1.5">
								<label
									htmlFor="contact-message"
									className="block text-xs font-mono text-gray-400"
								>
									message
								</label>
								<textarea
									id="contact-message"
									name="message"
									placeholder="Say hello..."
									value={formData.message}
									onChange={handleChange}
									rows={4}
									className="w-full resize-none rounded-md border border-gray-800 bg-neutral-950 px-3 py-2 text-sm text-white placeholder-gray-600 focus:border-blue-400 focus:outline-none transition-colors"
									required
								/>
							</div>

							<div className="pt-1 flex items-center justify-between gap-4">
								<a
									href={getMailtoHref()}
									className="text-xs font-mono text-gray-500 hover:text-gray-300 transition-colors"
								>
									open mail app ↗
								</a>

								<button
									type="submit"
									disabled={isSending}
									className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-medium text-black hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
								>
									{isSending && <Loader2 size={14} className="animate-spin" />}
									<span>{isSending ? "Sending..." : "Send"}</span>
								</button>
							</div>
						</form>

						{status === "success" && (
							<p className="mt-4 text-xs font-mono text-blue-400">
								▹ Message sent. Thanks for reaching out.
							</p>
						)}

						{status === "error" && (
							<p className="mt-4 text-xs font-mono text-red-400">
								▹ {errorMessage}{" "}
								<a
									href={getMailtoHref()}
									className="underline text-gray-300 hover:text-white"
								>
									Use mail app instead
								</a>
							</p>
						)}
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
				className="mt-4 w-40 relative inline-flex items-center justify-center px-4 py-1 text-lg font-medium text-black transition-all duration-500 rounded-lg bg-white shadow-lg hover:shadow-blue-500/70"
				whileHover={{ x: 20 }}
				whileTap={{ scale: 0.97 }}
				transition={{ type: "tween", duration: 0.01, ease: "easeInOut" }}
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
