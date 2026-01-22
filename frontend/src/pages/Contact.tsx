import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { contactService } from "../services/api";

const Contact: React.FC = () => {
    const { isAuthenticated, user } = useAuth();
    const [formData, setFormData] = useState({
        subject: "",
        message: "",
        companyName: "",
        phone: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<{
        type: "success" | "error";
        message: string;
    } | null>(null);

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >,
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!isAuthenticated) {
            setSubmitStatus({
                type: "error",
                message: "Please login to submit your query.",
            });
            return;
        }

        setIsSubmitting(true);
        setSubmitStatus(null);

        try {
            await contactService.submitContact(formData);
            setSubmitStatus({
                type: "success",
                message:
                    "Your message has been submitted successfully! We will get back to you soon.",
            });
            setFormData({
                subject: "",
                message: "",
                companyName: "",
                phone: "",
            });
        } catch (error: any) {
            setSubmitStatus({
                type: "error",
                message:
                    error.response?.data?.message ||
                    "Failed to submit. Please try again.",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="pt-16">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-primary-900 to-primary-700 dark:from-dark-400 dark:to-primary-900 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Contact Us
                    </h1>
                    <p className="text-xl text-primary-100 max-w-3xl mx-auto">
                        Have a question or ready to start your AI journey? We'd
                        love to hear from you.
                    </p>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-20 bg-gray-50 dark:bg-dark-300 transition-colors duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-3 gap-12">
                        {/* Contact Info */}
                        <div className="md:col-span-1">
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white dark:text-white mb-6">
                                Get in Touch
                            </h2>

                            <div className="space-y-6">
                                <div className="flex items-start space-x-4">
                                    <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center text-primary-600 dark:text-primary-400 flex-shrink-0">
                                        <svg
                                            className="w-6 h-6"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                            />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 dark:text-white dark:text-white">
                                            Email
                                        </h3>
                                        <p className="text-gray-600 dark:text-gray-400 dark:text-gray-400">
                                            contact@mdqai.com
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center text-primary-600 dark:text-primary-400 flex-shrink-0">
                                        <svg
                                            className="w-6 h-6"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                            />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 dark:text-white dark:text-white">
                                            Phone
                                        </h3>
                                        <p className="text-gray-600 dark:text-gray-400 dark:text-gray-400">
                                            +1 (555) 123-4567
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center text-primary-600 dark:text-primary-400 flex-shrink-0">
                                        <svg
                                            className="w-6 h-6"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                            />
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                            />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 dark:text-white">
                                            Office
                                        </h3>
                                        <p className="text-gray-600 dark:text-gray-400">
                                            123 Innovation Drive
                                            <br />
                                            Tech Valley, CA 94025
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center text-primary-600 dark:text-primary-400 flex-shrink-0">
                                        <svg
                                            className="w-6 h-6"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                            />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 dark:text-white">
                                            Business Hours
                                        </h3>
                                        <p className="text-gray-600 dark:text-gray-400">
                                            Monday - Friday
                                            <br />
                                            9:00 AM - 6:00 PM PST
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="md:col-span-2">
                            <div className="bg-white dark:bg-dark-200 rounded-2xl shadow-sm p-8">
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                                    Send Us a Message
                                </h2>

                                {!isAuthenticated && (
                                    <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                                        <div className="flex items-center space-x-2 text-amber-800">
                                            <svg
                                                className="w-5 h-5"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                                                />
                                            </svg>
                                            <span className="font-medium">
                                                You must be logged in to submit
                                                a query.
                                            </span>
                                        </div>
                                        <p className="mt-2 text-amber-700">
                                            <Link
                                                to="/login"
                                                className="underline hover:text-amber-900"
                                            >
                                                Login
                                            </Link>{" "}
                                            or{" "}
                                            <Link
                                                to="/register"
                                                className="underline hover:text-amber-900"
                                            >
                                                create an account
                                            </Link>{" "}
                                            to continue.
                                        </p>
                                    </div>
                                )}

                                {isAuthenticated && user && (
                                    <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                                        <p className="text-blue-800">
                                            Logged in as{" "}
                                            <span className="font-semibold">
                                                {user.name}
                                            </span>{" "}
                                            ({user.email})
                                        </p>
                                    </div>
                                )}

                                {submitStatus && (
                                    <div
                                        className={`mb-6 p-4 rounded-lg ${
                                            submitStatus.type === "success"
                                                ? "bg-green-50 border border-green-200 text-green-800"
                                                : "bg-red-50 border border-red-200 text-red-800"
                                        }`}
                                    >
                                        {submitStatus.message}
                                    </div>
                                )}

                                <form
                                    onSubmit={handleSubmit}
                                    className="space-y-6"
                                >
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label
                                                htmlFor="companyName"
                                                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                                            >
                                                Company Name (Optional)
                                            </label>
                                            <input
                                                type="text"
                                                id="companyName"
                                                name="companyName"
                                                value={formData.companyName}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 border border-gray-300 dark:border-dark-100 dark:bg-dark-300 dark:text-white rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                                                placeholder="Your company name"
                                                disabled={!isAuthenticated}
                                            />
                                        </div>
                                        <div>
                                            <label
                                                htmlFor="phone"
                                                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                                            >
                                                Phone Number (Optional)
                                            </label>
                                            <input
                                                type="tel"
                                                id="phone"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 border border-gray-300 dark:border-dark-100 dark:bg-dark-300 dark:text-white rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                                                placeholder="Your phone number"
                                                disabled={!isAuthenticated}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="subject"
                                            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                                        >
                                            Subject *
                                        </label>
                                        <select
                                            id="subject"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 dark:border-dark-100 dark:bg-dark-300 dark:text-white rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                                            disabled={!isAuthenticated}
                                        >
                                            <option value="">
                                                Select a subject
                                            </option>
                                            <option value="General Inquiry">
                                                General Inquiry
                                            </option>
                                            <option value="AI Consulting">
                                                AI Consulting
                                            </option>
                                            <option value="Custom Development">
                                                Custom Development
                                            </option>
                                            <option value="Integration Services">
                                                Integration Services
                                            </option>
                                            <option value="Chatbot Development">
                                                Chatbot Development
                                            </option>
                                            <option value="Partnership">
                                                Partnership
                                            </option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="message"
                                            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                                        >
                                            Message *
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows={6}
                                            className="w-full px-4 py-3 border border-gray-300 dark:border-dark-100 dark:bg-dark-300 dark:text-white rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none"
                                            placeholder="Tell us about your project or inquiry..."
                                            disabled={!isAuthenticated}
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={
                                            !isAuthenticated || isSubmitting
                                        }
                                        className="w-full bg-primary-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <svg
                                                    className="animate-spin h-5 w-5"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <circle
                                                        className="opacity-25"
                                                        cx="12"
                                                        cy="12"
                                                        r="10"
                                                        stroke="currentColor"
                                                        strokeWidth="4"
                                                        fill="none"
                                                    />
                                                    <path
                                                        className="opacity-75"
                                                        fill="currentColor"
                                                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                                    />
                                                </svg>
                                                <span>Sending...</span>
                                            </>
                                        ) : (
                                            <span>Send Message</span>
                                        )}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
