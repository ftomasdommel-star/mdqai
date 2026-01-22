import React from "react";
import { Link } from "react-router-dom";

const About: React.FC = () => {
    const team = [
        {
            name: "Dr. Sarah Chen",
            role: "CEO & Founder",
            image: "SC",
            bio: "Former AI Research Lead at Tech Giants. PhD in Machine Learning from Stanford.",
        },
        {
            name: "Michael Roberts",
            role: "CTO",
            image: "MR",
            bio: "15+ years in software architecture. Expert in scalable AI systems.",
        },
        {
            name: "Emily Watson",
            role: "Head of AI Research",
            image: "EW",
            bio: "Published researcher in NLP and computer vision. Former professor at MIT.",
        },
        {
            name: "David Kim",
            role: "VP of Engineering",
            image: "DK",
            bio: "Led engineering teams at multiple Fortune 500 companies.",
        },
    ];

    const values = [
        {
            icon: (
                <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                </svg>
            ),
            title: "Innovation",
            description:
                "We push the boundaries of what's possible with AI technology.",
        },
        {
            icon: (
                <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                </svg>
            ),
            title: "Collaboration",
            description: "We work closely with our clients to ensure success.",
        },
        {
            icon: (
                <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                </svg>
            ),
            title: "Integrity",
            description:
                "We maintain the highest ethical standards in AI development.",
        },
        {
            icon: (
                <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                    />
                </svg>
            ),
            title: "Excellence",
            description: "We strive for excellence in everything we do.",
        },
    ];

    return (
        <div className="pt-16">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-primary-900 to-primary-700 dark:from-dark-400 dark:to-primary-900 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        About MdqAi
                    </h1>
                    <p className="text-xl text-primary-100 max-w-3xl mx-auto">
                        We're on a mission to make artificial intelligence
                        accessible and valuable for businesses of all sizes.
                    </p>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-20 bg-white dark:bg-dark-200 transition-colors duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                                Our Story
                            </h2>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                Founded in 2019, MdqAi was born from a simple
                                observation: while artificial intelligence held
                                tremendous potential, many businesses struggled
                                to harness its power effectively.
                            </p>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                Our founders, a team of AI researchers and
                                business strategists, came together with a
                                shared vision: to bridge the gap between
                                cutting-edge AI technology and practical
                                business applications.
                            </p>
                            <p className="text-gray-600 dark:text-gray-400">
                                Today, we're proud to have helped dozens of
                                companies across various industries transform
                                their operations through intelligent automation,
                                predictive analytics, and custom AI solutions.
                            </p>
                        </div>
                        <div className="bg-gray-100 dark:bg-dark-300 rounded-2xl p-8">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="text-center">
                                    <div className="text-4xl font-bold text-primary-500 mb-2">
                                        50+
                                    </div>
                                    <div className="text-gray-600 dark:text-gray-400">
                                        Projects Completed
                                    </div>
                                </div>
                                <div className="text-center">
                                    <div className="text-4xl font-bold text-primary-500 mb-2">
                                        30+
                                    </div>
                                    <div className="text-gray-600 dark:text-gray-400">
                                        Team Members
                                    </div>
                                </div>
                                <div className="text-center">
                                    <div className="text-4xl font-bold text-primary-500 mb-2">
                                        12
                                    </div>
                                    <div className="text-gray-600 dark:text-gray-400">
                                        Countries Served
                                    </div>
                                </div>
                                <div className="text-center">
                                    <div className="text-4xl font-bold text-primary-500 mb-2">
                                        5+
                                    </div>
                                    <div className="text-gray-600 dark:text-gray-400">
                                        Years Experience
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-20 bg-gray-50 dark:bg-dark-300 transition-colors duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                            Our Values
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            The principles that guide everything we do.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => (
                            <div
                                key={index}
                                className="bg-white dark:bg-dark-200 p-6 rounded-xl shadow-sm text-center"
                            >
                                <div className="w-14 h-14 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center text-primary-600 dark:text-primary-400 mx-auto mb-4">
                                    {value.icon}
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                    {value.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-20 bg-white dark:bg-dark-200 transition-colors duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                            Meet Our Team
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            World-class experts dedicated to your success.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {team.map((member, index) => (
                            <div key={index} className="text-center">
                                <div className="w-32 h-32 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                                    {member.image}
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                    {member.name}
                                </h3>
                                <p className="text-primary-500 mb-2">
                                    {member.role}
                                </p>
                                <p className="text-gray-600 dark:text-gray-400 text-sm">
                                    {member.bio}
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
                        Want to Join Our Team?
                    </h2>
                    <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
                        We're always looking for talented individuals passionate
                        about AI and innovation.
                    </p>
                    <Link
                        to="/contact"
                        className="bg-white text-primary-700 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors inline-block"
                    >
                        Get in Touch
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default About;
