import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Types
interface Service {
    id: string;
    name: string;
    basePrice: number;
    description: string;
    icon: React.ReactNode;
}

interface ComplexityLevel {
    id: string;
    name: string;
    multiplier: number;
    description: string;
}

interface TeamMember {
    id: string;
    name: string;
    role: string;
    avatar: string;
    availableDays: number[]; // 0 = Sunday, 1 = Monday, etc.
}

interface TimeSlot {
    time: string;
    available: boolean;
}

interface BookingData {
    date: Date;
    timeSlot: string;
    teamMember: TeamMember;
    service: Service | null;
    userEmail: string;
}

const PricingBooking: React.FC = () => {
    const { isAuthenticated, user } = useAuth();
    const navigate = useNavigate();

    // Calculator State
    const [selectedService, setSelectedService] = useState<Service | null>(
        null,
    );
    const [selectedComplexity, setSelectedComplexity] =
        useState<ComplexityLevel | null>(null);
    const [projectDuration, setProjectDuration] = useState<number>(1);
    const [additionalFeatures, setAdditionalFeatures] = useState<string[]>([]);

    // Calendar State
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(
        null,
    );
    const [bookingConfirmed, setBookingConfirmed] = useState(false);
    const [bookingData, setBookingData] = useState<BookingData | null>(null);

    // Services Data
    const services: Service[] = [
        {
            id: "consulting",
            name: "AI Consulting",
            basePrice: 2500,
            description: "Strategic AI consulting and roadmap development",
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
                        strokeWidth={1.5}
                        d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                </svg>
            ),
        },
        {
            id: "development",
            name: "Custom AI Development",
            basePrice: 5000,
            description: "Bespoke AI solutions tailored to your needs",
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
                        strokeWidth={1.5}
                        d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                    />
                </svg>
            ),
        },
        {
            id: "integration",
            name: "AI Integration",
            basePrice: 3500,
            description: "Seamless AI integration into existing systems",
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
                        strokeWidth={1.5}
                        d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"
                    />
                </svg>
            ),
        },
        {
            id: "chatbot",
            name: "Chatbot Development",
            basePrice: 4000,
            description: "Intelligent conversational AI solutions",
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
                        strokeWidth={1.5}
                        d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                    />
                </svg>
            ),
        },
        {
            id: "analytics",
            name: "Data Analytics & BI",
            basePrice: 3000,
            description: "Transform data into actionable insights",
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
                        strokeWidth={1.5}
                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                </svg>
            ),
        },
        {
            id: "training",
            name: "AI Training & Support",
            basePrice: 1500,
            description: "Comprehensive training and ongoing support",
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
                        strokeWidth={1.5}
                        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                </svg>
            ),
        },
    ];

    // Complexity Levels
    const complexityLevels: ComplexityLevel[] = [
        {
            id: "basic",
            name: "Basic",
            multiplier: 1,
            description: "Standard implementation with core features",
        },
        {
            id: "intermediate",
            name: "Intermediate",
            multiplier: 1.5,
            description: "Enhanced features with customizations",
        },
        {
            id: "advanced",
            name: "Advanced",
            multiplier: 2.2,
            description: "Complex implementation with full customization",
        },
        {
            id: "enterprise",
            name: "Enterprise",
            multiplier: 3,
            description: "Large-scale deployment with premium support",
        },
    ];

    // Additional Features
    const availableFeatures = [
        { id: "priority", name: "Priority Support", price: 500 },
        { id: "documentation", name: "Extended Documentation", price: 300 },
        {
            id: "training_sessions",
            name: "Additional Training Sessions",
            price: 800,
        },
        { id: "maintenance", name: "6-Month Maintenance Package", price: 1200 },
        {
            id: "analytics_dashboard",
            name: "Custom Analytics Dashboard",
            price: 1500,
        },
        {
            id: "api_integration",
            name: "Third-Party API Integration",
            price: 700,
        },
    ];

    // Team Members
    const teamMembers: TeamMember[] = [
        {
            id: "1",
            name: "Sarah Johnson",
            role: "AI Solutions Architect",
            avatar: "SJ",
            availableDays: [1, 2, 3, 4, 5],
        },
        {
            id: "2",
            name: "Michael Chen",
            role: "Senior ML Engineer",
            avatar: "MC",
            availableDays: [1, 3, 4, 5],
        },
        {
            id: "3",
            name: "Emily Rodriguez",
            role: "Business Development Lead",
            avatar: "ER",
            availableDays: [1, 2, 4, 5],
        },
        {
            id: "4",
            name: "David Kim",
            role: "Technical Consultant",
            avatar: "DK",
            availableDays: [2, 3, 4, 5],
        },
    ];

    // Time Slots
    const timeSlots: TimeSlot[] = [
        { time: "09:00 AM", available: true },
        { time: "10:00 AM", available: true },
        { time: "11:00 AM", available: true },
        { time: "02:00 PM", available: true },
        { time: "03:00 PM", available: true },
        { time: "04:00 PM", available: true },
    ];

    // Calculate Total Price
    const totalPrice = useMemo(() => {
        if (!selectedService || !selectedComplexity) return 0;

        let price =
            selectedService.basePrice *
            selectedComplexity.multiplier *
            projectDuration;

        // Add additional features
        additionalFeatures.forEach((featureId) => {
            const feature = availableFeatures.find((f) => f.id === featureId);
            if (feature) price += feature.price;
        });

        return Math.round(price);
    }, [
        selectedService,
        selectedComplexity,
        projectDuration,
        additionalFeatures,
    ]);

    // Calendar Functions
    const getDaysInMonth = (date: Date) => {
        return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    };

    const getFirstDayOfMonth = (date: Date) => {
        return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    };

    const isDateAvailable = (date: Date) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const dayOfWeek = date.getDay();

        // Check if date is in the future and is a weekday
        return date > today && dayOfWeek !== 0 && dayOfWeek !== 6;
    };

    const getAvailableTeamMember = (date: Date): TeamMember | null => {
        const dayOfWeek = date.getDay();
        const availableMembers = teamMembers.filter((member) =>
            member.availableDays.includes(dayOfWeek),
        );

        if (availableMembers.length === 0) return null;

        // Deterministic selection based on date
        const dateIndex = date.getDate() % availableMembers.length;
        return availableMembers[dateIndex];
    };

    const handleDateSelect = (day: number) => {
        const date = new Date(
            currentMonth.getFullYear(),
            currentMonth.getMonth(),
            day,
        );
        if (isDateAvailable(date)) {
            setSelectedDate(date);
            setSelectedTimeSlot(null);
        }
    };

    const handleBooking = () => {
        if (!isAuthenticated) {
            navigate("/login");
            return;
        }

        if (!selectedDate || !selectedTimeSlot) return;

        const teamMember = getAvailableTeamMember(selectedDate);
        if (!teamMember) return;

        const booking: BookingData = {
            date: selectedDate,
            timeSlot: selectedTimeSlot,
            teamMember,
            service: selectedService,
            userEmail: user?.email || "",
        };

        setBookingData(booking);
        setBookingConfirmed(true);
    };

    const renderCalendar = () => {
        const daysInMonth = getDaysInMonth(currentMonth);
        const firstDay = getFirstDayOfMonth(currentMonth);
        const days = [];
        const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

        // Day headers
        const headers = dayNames.map((day) => (
            <div
                key={day}
                className="text-center text-sm font-medium text-gray-500 dark:text-gray-400 py-2"
            >
                {day}
            </div>
        ));

        // Empty cells for days before the first day of the month
        for (let i = 0; i < firstDay; i++) {
            days.push(<div key={`empty-${i}`} className="p-2"></div>);
        }

        // Days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(
                currentMonth.getFullYear(),
                currentMonth.getMonth(),
                day,
            );
            const isAvailable = isDateAvailable(date);
            const isSelected =
                selectedDate?.getDate() === day &&
                selectedDate?.getMonth() === currentMonth.getMonth() &&
                selectedDate?.getFullYear() === currentMonth.getFullYear();

            days.push(
                <button
                    key={day}
                    onClick={() => handleDateSelect(day)}
                    disabled={!isAvailable}
                    className={`p-2 text-center rounded-lg transition-all ${
                        isSelected
                            ? "bg-primary-600 text-white"
                            : isAvailable
                              ? "hover:bg-primary-100 dark:hover:bg-primary-900/30 text-gray-700 dark:text-gray-300"
                              : "text-gray-300 dark:text-gray-600 cursor-not-allowed"
                    }`}
                >
                    {day}
                </button>,
            );
        }

        return (
            <div>
                <div className="grid grid-cols-7">{headers}</div>
                <div className="grid grid-cols-7 gap-1">{days}</div>
            </div>
        );
    };

    const selectedTeamMember = selectedDate
        ? getAvailableTeamMember(selectedDate)
        : null;

    return (
        <div className="pt-16">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-primary-900 to-primary-700 dark:from-dark-400 dark:to-primary-900 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Pricing & Booking
                    </h1>
                    <p className="text-xl text-primary-100 max-w-3xl mx-auto">
                        Calculate your project cost and schedule a consultation
                        with our experts.
                    </p>
                </div>
            </section>

            <div className="py-16 bg-gray-50 dark:bg-dark-300 transition-colors duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Cost Calculator Section */}
                    <div className="mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                            💰 Service Cost Calculator
                        </h2>

                        <div className="grid lg:grid-cols-3 gap-8">
                            {/* Service Selection */}
                            <div className="bg-white dark:bg-dark-200 rounded-xl shadow-sm p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                                    1. Select Service
                                </h3>
                                <div className="space-y-3">
                                    {services.map((service) => (
                                        <button
                                            key={service.id}
                                            onClick={() =>
                                                setSelectedService(service)
                                            }
                                            className={`w-full p-4 rounded-lg border-2 transition-all text-left flex items-center gap-4 ${
                                                selectedService?.id ===
                                                service.id
                                                    ? "border-primary-500 bg-primary-50 dark:bg-primary-900/20"
                                                    : "border-gray-200 dark:border-dark-100 hover:border-primary-300 dark:hover:border-primary-700"
                                            }`}
                                        >
                                            <div
                                                className={`text-primary-600 dark:text-primary-400`}
                                            >
                                                {service.icon}
                                            </div>
                                            <div>
                                                <p className="font-medium text-gray-900 dark:text-white">
                                                    {service.name}
                                                </p>
                                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                                    Starting at $
                                                    {service.basePrice.toLocaleString()}
                                                </p>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Complexity & Duration */}
                            <div className="bg-white dark:bg-dark-200 rounded-xl shadow-sm p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                                    2. Complexity & Duration
                                </h3>

                                <div className="mb-6">
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                                        Project Complexity
                                    </label>
                                    <div className="space-y-2">
                                        {complexityLevels.map((level) => (
                                            <button
                                                key={level.id}
                                                onClick={() =>
                                                    setSelectedComplexity(level)
                                                }
                                                className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                                                    selectedComplexity?.id ===
                                                    level.id
                                                        ? "border-primary-500 bg-primary-50 dark:bg-primary-900/20"
                                                        : "border-gray-200 dark:border-dark-100 hover:border-primary-300 dark:hover:border-primary-700"
                                                }`}
                                            >
                                                <div className="flex justify-between items-center">
                                                    <span className="font-medium text-gray-900 dark:text-white">
                                                        {level.name}
                                                    </span>
                                                    <span className="text-sm text-primary-600 dark:text-primary-400">
                                                        ×{level.multiplier}
                                                    </span>
                                                </div>
                                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                                    {level.description}
                                                </p>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                                        Project Duration (Months):{" "}
                                        {projectDuration}
                                    </label>
                                    <input
                                        type="range"
                                        min="1"
                                        max="12"
                                        value={projectDuration}
                                        onChange={(e) =>
                                            setProjectDuration(
                                                parseInt(e.target.value),
                                            )
                                        }
                                        className="w-full h-2 bg-gray-200 dark:bg-dark-100 rounded-lg appearance-none cursor-pointer accent-primary-600"
                                    />
                                    <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                                        <span>1 month</span>
                                        <span>12 months</span>
                                    </div>
                                </div>
                            </div>

                            {/* Additional Features & Total */}
                            <div className="bg-white dark:bg-dark-200 rounded-xl shadow-sm p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                                    3. Additional Features
                                </h3>

                                <div className="space-y-2 mb-6">
                                    {availableFeatures.map((feature) => (
                                        <label
                                            key={feature.id}
                                            className="flex items-center justify-between p-3 rounded-lg border border-gray-200 dark:border-dark-100 hover:bg-gray-50 dark:hover:bg-dark-100 cursor-pointer transition-colors"
                                        >
                                            <div className="flex items-center gap-3">
                                                <input
                                                    type="checkbox"
                                                    checked={additionalFeatures.includes(
                                                        feature.id,
                                                    )}
                                                    onChange={(e) => {
                                                        if (e.target.checked) {
                                                            setAdditionalFeatures(
                                                                [
                                                                    ...additionalFeatures,
                                                                    feature.id,
                                                                ],
                                                            );
                                                        } else {
                                                            setAdditionalFeatures(
                                                                additionalFeatures.filter(
                                                                    (f) =>
                                                                        f !==
                                                                        feature.id,
                                                                ),
                                                            );
                                                        }
                                                    }}
                                                    className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                                                />
                                                <span className="text-sm text-gray-700 dark:text-gray-300">
                                                    {feature.name}
                                                </span>
                                            </div>
                                            <span className="text-sm font-medium text-gray-900 dark:text-white">
                                                +${feature.price}
                                            </span>
                                        </label>
                                    ))}
                                </div>

                                {/* Total Price Display */}
                                <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-6 text-white">
                                    <p className="text-sm opacity-80 mb-1">
                                        Estimated Total
                                    </p>
                                    <p className="text-4xl font-bold">
                                        ${totalPrice.toLocaleString()}
                                    </p>
                                    {selectedService && selectedComplexity && (
                                        <div className="mt-4 text-sm opacity-80 space-y-1">
                                            <p>• {selectedService.name}</p>
                                            <p>
                                                • {selectedComplexity.name}{" "}
                                                complexity
                                            </p>
                                            <p>• {projectDuration} month(s)</p>
                                            {additionalFeatures.length > 0 && (
                                                <p>
                                                    •{" "}
                                                    {additionalFeatures.length}{" "}
                                                    add-on(s)
                                                </p>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Calendar & Booking Section */}
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                            📅 Schedule a Meeting
                        </h2>

                        {!isAuthenticated && (
                            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-4 mb-8 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <svg
                                        className="w-6 h-6 text-yellow-600 dark:text-yellow-400"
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
                                    <p className="text-yellow-800 dark:text-yellow-200">
                                        Please log in or register to book a
                                        meeting. We'll send the meeting link to
                                        your email.
                                    </p>
                                </div>
                                <button
                                    onClick={() => navigate("/login")}
                                    className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                                >
                                    Login
                                </button>
                            </div>
                        )}

                        {bookingConfirmed && bookingData ? (
                            <div className="bg-white dark:bg-dark-200 rounded-xl shadow-sm p-8 max-w-2xl mx-auto text-center">
                                <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <svg
                                        className="w-10 h-10 text-green-600 dark:text-green-400"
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
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                                    Booking Confirmed! 🎉
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 mb-6">
                                    Your meeting has been scheduled. A
                                    confirmation email with the meeting link has
                                    been sent to:
                                </p>
                                <p className="text-lg font-semibold text-primary-600 dark:text-primary-400 mb-8">
                                    {bookingData.userEmail}
                                </p>

                                <div className="bg-gray-50 dark:bg-dark-100 rounded-xl p-6 text-left">
                                    <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                                        Meeting Details
                                    </h4>
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-3">
                                            <svg
                                                className="w-5 h-5 text-gray-400"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                                />
                                            </svg>
                                            <span className="text-gray-700 dark:text-gray-300">
                                                {bookingData.date.toLocaleDateString(
                                                    "en-US",
                                                    {
                                                        weekday: "long",
                                                        year: "numeric",
                                                        month: "long",
                                                        day: "numeric",
                                                    },
                                                )}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <svg
                                                className="w-5 h-5 text-gray-400"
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
                                            <span className="text-gray-700 dark:text-gray-300">
                                                {bookingData.timeSlot}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <svg
                                                className="w-5 h-5 text-gray-400"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                                />
                                            </svg>
                                            <div>
                                                <span className="text-gray-700 dark:text-gray-300">
                                                    {
                                                        bookingData.teamMember
                                                            .name
                                                    }
                                                </span>
                                                <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">
                                                    (
                                                    {
                                                        bookingData.teamMember
                                                            .role
                                                    }
                                                    )
                                                </span>
                                            </div>
                                        </div>
                                        {bookingData.service && (
                                            <div className="flex items-center gap-3">
                                                <svg
                                                    className="w-5 h-5 text-gray-400"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                                    />
                                                </svg>
                                                <span className="text-gray-700 dark:text-gray-300">
                                                    Topic:{" "}
                                                    {bookingData.service.name}
                                                </span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="mt-6 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                                            Meeting Link:
                                        </p>
                                        <a
                                            href="#"
                                            className="text-primary-600 dark:text-primary-400 font-medium hover:underline break-all"
                                        >
                                            https://meet.mdqai.com/session/
                                            {bookingData.teamMember.id}-
                                            {Date.now()}
                                        </a>
                                    </div>
                                </div>

                                <button
                                    onClick={() => {
                                        setBookingConfirmed(false);
                                        setBookingData(null);
                                        setSelectedDate(null);
                                        setSelectedTimeSlot(null);
                                    }}
                                    className="mt-8 text-primary-600 dark:text-primary-400 hover:underline font-medium"
                                >
                                    Schedule Another Meeting
                                </button>
                            </div>
                        ) : (
                            <div className="grid lg:grid-cols-2 gap-8">
                                {/* Calendar */}
                                <div className="bg-white dark:bg-dark-200 rounded-xl shadow-sm p-6">
                                    <div className="flex items-center justify-between mb-6">
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                            {currentMonth.toLocaleDateString(
                                                "en-US",
                                                {
                                                    month: "long",
                                                    year: "numeric",
                                                },
                                            )}
                                        </h3>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() =>
                                                    setCurrentMonth(
                                                        new Date(
                                                            currentMonth.getFullYear(),
                                                            currentMonth.getMonth() -
                                                                1,
                                                        ),
                                                    )
                                                }
                                                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-100 transition-colors"
                                            >
                                                <svg
                                                    className="w-5 h-5 text-gray-600 dark:text-gray-400"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M15 19l-7-7 7-7"
                                                    />
                                                </svg>
                                            </button>
                                            <button
                                                onClick={() =>
                                                    setCurrentMonth(
                                                        new Date(
                                                            currentMonth.getFullYear(),
                                                            currentMonth.getMonth() +
                                                                1,
                                                        ),
                                                    )
                                                }
                                                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-100 transition-colors"
                                            >
                                                <svg
                                                    className="w-5 h-5 text-gray-600 dark:text-gray-400"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M9 5l7 7-7 7"
                                                    />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>

                                    {renderCalendar()}

                                    <div className="mt-6 flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                                        <div className="flex items-center gap-2">
                                            <div className="w-4 h-4 bg-primary-600 rounded"></div>
                                            <span>Selected</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="w-4 h-4 bg-gray-200 dark:bg-dark-100 rounded"></div>
                                            <span>Unavailable</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Time Slots & Team Member */}
                                <div className="bg-white dark:bg-dark-200 rounded-xl shadow-sm p-6">
                                    {selectedDate ? (
                                        <>
                                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                                                Available Times for{" "}
                                                {selectedDate.toLocaleDateString(
                                                    "en-US",
                                                    {
                                                        weekday: "long",
                                                        month: "short",
                                                        day: "numeric",
                                                    },
                                                )}
                                            </h3>

                                            {/* Team Member Display */}
                                            {selectedTeamMember && (
                                                <div className="bg-gray-50 dark:bg-dark-100 rounded-xl p-4 mb-6">
                                                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                                                        You'll be meeting with:
                                                    </p>
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-14 h-14 bg-primary-600 rounded-full flex items-center justify-center text-white text-lg font-bold">
                                                            {
                                                                selectedTeamMember.avatar
                                                            }
                                                        </div>
                                                        <div>
                                                            <p className="font-semibold text-gray-900 dark:text-white">
                                                                {
                                                                    selectedTeamMember.name
                                                                }
                                                            </p>
                                                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                                                {
                                                                    selectedTeamMember.role
                                                                }
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Time Slots */}
                                            <div className="grid grid-cols-2 gap-3 mb-6">
                                                {timeSlots.map((slot) => (
                                                    <button
                                                        key={slot.time}
                                                        onClick={() =>
                                                            setSelectedTimeSlot(
                                                                slot.time,
                                                            )
                                                        }
                                                        disabled={
                                                            !slot.available
                                                        }
                                                        className={`p-3 rounded-lg border-2 transition-all ${
                                                            selectedTimeSlot ===
                                                            slot.time
                                                                ? "border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300"
                                                                : slot.available
                                                                  ? "border-gray-200 dark:border-dark-100 hover:border-primary-300 dark:hover:border-primary-700 text-gray-700 dark:text-gray-300"
                                                                  : "border-gray-100 dark:border-dark-50 text-gray-300 dark:text-gray-600 cursor-not-allowed"
                                                        }`}
                                                    >
                                                        {slot.time}
                                                    </button>
                                                ))}
                                            </div>

                                            {/* Book Button */}
                                            <button
                                                onClick={handleBooking}
                                                disabled={
                                                    !selectedTimeSlot ||
                                                    !isAuthenticated
                                                }
                                                className={`w-full py-3 rounded-lg font-semibold transition-all ${
                                                    selectedTimeSlot &&
                                                    isAuthenticated
                                                        ? "bg-primary-600 hover:bg-primary-700 text-white"
                                                        : "bg-gray-200 dark:bg-dark-100 text-gray-400 dark:text-gray-600 cursor-not-allowed"
                                                }`}
                                            >
                                                {!isAuthenticated
                                                    ? "Login Required to Book"
                                                    : selectedTimeSlot
                                                      ? "Confirm Booking"
                                                      : "Select a Time Slot"}
                                            </button>

                                            {isAuthenticated && (
                                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-3 text-center">
                                                    📧 Confirmation will be sent
                                                    to: {user?.email}
                                                </p>
                                            )}
                                        </>
                                    ) : (
                                        <div className="h-full flex items-center justify-center text-center">
                                            <div>
                                                <svg
                                                    className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={1.5}
                                                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                                    />
                                                </svg>
                                                <p className="text-gray-500 dark:text-gray-400">
                                                    Select a date from the
                                                    calendar to see available
                                                    time slots
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PricingBooking;
