import React from "react";
import { Link } from "react-router-dom";

const Services: React.FC = () => {
    const services = [
        {
            icon: (
                <svg
                    className="w-12 h-12"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                </svg>
            ),
            title: "AI Consulting",
            description:
                "Strategic AI consulting to help businesses identify opportunities for AI integration and develop implementation roadmaps.",
            features: [
                "AI readiness assessment",
                "Technology stack recommendations",
                "ROI analysis",
                "Implementation planning",
            ],
        },
        {
            icon: (
                <svg
                    className="w-12 h-12"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                    />
                </svg>
            ),
            title: "Custom AI Development",
            description:
                "Bespoke AI solutions tailored to your specific business needs, from machine learning models to intelligent automation.",
            features: [
                "Custom ML models",
                "Natural Language Processing",
                "Computer Vision",
                "Predictive Analytics",
            ],
        },
        {
            icon: (
                <svg
                    className="w-12 h-12"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"
                    />
                </svg>
            ),
            title: "AI Integration Services",
            description:
                "Seamlessly integrate AI capabilities into your existing systems and workflows.",
            features: [
                "API development",
                "Legacy system integration",
                "Cloud AI services",
                "Data pipeline setup",
            ],
        },
        {
            icon: (
                <svg
                    className="w-12 h-12"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                </svg>
            ),
            title: "AI Training & Support",
            description:
                "Comprehensive training programs and ongoing support to ensure your team can effectively utilize AI tools.",
            features: [
                "Workshops & training",
                "Documentation",
                "24/7 support",
                "Performance monitoring",
            ],
        },
        {
            icon: (
                <svg
                    className="w-12 h-12"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                    />
                </svg>
            ),
            title: "Chatbot Development",
            description:
                "Intelligent conversational AI solutions for customer service, sales, and internal operations.",
            features: [
                "Multi-platform bots",
                "NLU integration",
                "Analytics dashboard",
                "Continuous learning",
            ],
        },
        {
            icon: (
                <svg
                    className="w-12 h-12"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                </svg>
            ),
            title: "Data Analytics & BI",
            description:
                "Transform your data into actionable insights with advanced analytics and business intelligence solutions.",
            features: [
                "Data visualization",
                "Automated reporting",
                "Trend analysis",
                "Dashboard creation",
            ],
        },
    ];

    return (
        <div className="pt-16">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-primary-900 to-primary-700 dark:from-dark-400 dark:to-primary-900 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Our Services
                    </h1>
                    <p className="text-xl text-primary-100 max-w-3xl mx-auto">
                        Comprehensive AI solutions designed to transform your
                        business operations and drive meaningful results.
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-20 bg-gray-50 dark:bg-dark-300 transition-colors duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <div
                                key={index}
                                className="bg-white dark:bg-dark-200 rounded-xl shadow-sm hover:shadow-lg dark:shadow-dark-400/10 transition-shadow p-8"
                            >
                                <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center text-primary-600 dark:text-primary-400 mb-6">
                                    {service.icon}
                                </div>
                                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                                    {service.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 mb-6">
                                    {service.description}
                                </p>
                                <ul className="space-y-2">
                                    {service.features.map((feature, fIndex) => (
                                        <li
                                            key={fIndex}
                                            className="flex items-center text-gray-600 dark:text-gray-400"
                                        >
                                            <svg
                                                className="w-5 h-5 text-primary-500 mr-2"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M5 13l4 4L19 7"
                                                />
                                            </svg>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section className="py-20 bg-white dark:bg-dark-200 transition-colors duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                            Our Process
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            A structured approach to delivering successful AI
                            solutions.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-4 gap-8">
                        {[
                            {
                                step: "01",
                                title: "Discovery",
                                desc: "Understanding your business needs and objectives",
                            },
                            {
                                step: "02",
                                title: "Strategy",
                                desc: "Developing a tailored AI implementation plan",
                            },
                            {
                                step: "03",
                                title: "Development",
                                desc: "Building and testing your custom solution",
                            },
                            {
                                step: "04",
                                title: "Deployment",
                                desc: "Launching and optimizing for success",
                            },
                        ].map((item, index) => (
                            <div key={index} className="text-center">
                                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                                    {item.step}
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-primary-600 dark:bg-primary-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Ready to Get Started?
                    </h2>
                    <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
                        Calculate your project cost and schedule a consultation
                        with our AI experts today.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            to="/pricing"
                            className="bg-white text-primary-700 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors inline-block"
                        >
                            Get a Quote & Book Meeting
                        </Link>
                        <Link
                            to="/contact"
                            className="bg-transparent text-white border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors inline-block"
                        >
                            Contact Us
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;
