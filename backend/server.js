const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { v4: uuidv4 } = require("uuid");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data stores (in production, use a database)
const users = [];
const contacts = [];
const chatHistory = [];
const sessions = []; // Track active sessions
const bookings = []; // Meeting bookings

// Team members data
const teamMembers = [
    {
        id: "1",
        name: "Sarah Johnson",
        role: "AI Solutions Architect",
        email: "sarah@mdqai.com",
        availableDays: [1, 2, 3, 4, 5],
    },
    {
        id: "2",
        name: "Michael Chen",
        role: "Senior ML Engineer",
        email: "michael@mdqai.com",
        availableDays: [1, 3, 4, 5],
    },
    {
        id: "3",
        name: "Emily Rodriguez",
        role: "Business Development Lead",
        email: "emily@mdqai.com",
        availableDays: [1, 2, 4, 5],
    },
    {
        id: "4",
        name: "David Kim",
        role: "Technical Consultant",
        email: "david@mdqai.com",
        availableDays: [2, 3, 4, 5],
    },
];

// Services data for AI chat
const servicesData = {
    services: [
        {
            name: "AI Consulting",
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
            name: "Custom AI Development",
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
            name: "AI Integration Services",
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
            name: "AI Training & Support",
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
            name: "Chatbot Development",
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
            name: "Data Analytics & BI",
            description:
                "Transform your data into actionable insights with advanced analytics and business intelligence solutions.",
            features: [
                "Data visualization",
                "Automated reporting",
                "Trend analysis",
                "Dashboard creation",
            ],
        },
    ],
    company: {
        name: "MdqAi",
        tagline: "Intelligent Solutions for Tomorrow's Challenges",
        about: "MdqAi is a leading AI software and services company dedicated to helping businesses harness the power of artificial intelligence. We combine cutting-edge technology with deep industry expertise to deliver solutions that drive real business value.",
        contact: {
            email: "contact@mdqai.com",
            phone: "+1 (555) 123-4567",
            address: "123 Innovation Drive, Tech Valley, CA 94025",
        },
    },
};

// AI Chat response generator
function generateAIResponse(message) {
    const lowerMessage = message.toLowerCase();

    // Greeting responses
    if (
        lowerMessage.includes("hello") ||
        lowerMessage.includes("hi") ||
        lowerMessage.includes("hey")
    ) {
        return "Hello! Welcome to MdqAi. I'm here to help you learn about our AI services and solutions. How can I assist you today?";
    }

    // Services inquiry
    if (
        lowerMessage.includes("service") ||
        lowerMessage.includes("offer") ||
        lowerMessage.includes("what do you do")
    ) {
        const servicesList = servicesData.services
            .map((s) => s.name)
            .join(", ");
        return `MdqAi offers a comprehensive range of AI services including: ${servicesList}. Would you like to know more about any specific service?`;
    }

    // Consulting
    if (lowerMessage.includes("consult")) {
        const service = servicesData.services.find(
            (s) => s.name === "AI Consulting",
        );
        return `${service.description}\n\nKey features include:\n• ${service.features.join("\n• ")}\n\nWould you like to schedule a consultation?`;
    }

    // Custom development
    if (
        lowerMessage.includes("custom") ||
        lowerMessage.includes("development") ||
        lowerMessage.includes("build")
    ) {
        const service = servicesData.services.find(
            (s) => s.name === "Custom AI Development",
        );
        return `${service.description}\n\nOur capabilities include:\n• ${service.features.join("\n• ")}\n\nTell me about your project, and I can help you understand how we can assist.`;
    }

    // Integration
    if (lowerMessage.includes("integrat")) {
        const service = servicesData.services.find(
            (s) => s.name === "AI Integration Services",
        );
        return `${service.description}\n\nWe specialize in:\n• ${service.features.join("\n• ")}\n\nWhat systems are you looking to enhance with AI?`;
    }

    // Training
    if (
        lowerMessage.includes("train") ||
        lowerMessage.includes("support") ||
        lowerMessage.includes("learn")
    ) {
        const service = servicesData.services.find(
            (s) => s.name === "AI Training & Support",
        );
        return `${service.description}\n\nOur training programs include:\n• ${service.features.join("\n• ")}\n\nWe ensure your team is fully equipped to leverage AI effectively.`;
    }

    // Chatbot
    if (
        lowerMessage.includes("chatbot") ||
        lowerMessage.includes("bot") ||
        lowerMessage.includes("conversation")
    ) {
        const service = servicesData.services.find(
            (s) => s.name === "Chatbot Development",
        );
        return `${service.description}\n\nOur chatbot solutions feature:\n• ${service.features.join("\n• ")}\n\nWould you like to discuss a chatbot project?`;
    }

    // Analytics
    if (
        lowerMessage.includes("data") ||
        lowerMessage.includes("analytics") ||
        lowerMessage.includes("report")
    ) {
        const service = servicesData.services.find(
            (s) => s.name === "Data Analytics & BI",
        );
        return `${service.description}\n\nOur analytics services include:\n• ${service.features.join("\n• ")}\n\nLet's discuss how we can unlock insights from your data.`;
    }

    // Pricing
    if (
        lowerMessage.includes("price") ||
        lowerMessage.includes("cost") ||
        lowerMessage.includes("pricing") ||
        lowerMessage.includes("quote")
    ) {
        return "Our pricing is customized based on project scope, complexity, and timeline. We offer flexible engagement models including fixed-price projects, time & materials, and retainer agreements. Would you like to schedule a consultation to discuss your specific needs and get a detailed quote?";
    }

    // Contact
    if (
        lowerMessage.includes("contact") ||
        lowerMessage.includes("reach") ||
        lowerMessage.includes("email") ||
        lowerMessage.includes("phone")
    ) {
        const contact = servicesData.company.contact;
        return `You can reach us at:\n📧 Email: ${contact.email}\n📞 Phone: ${contact.phone}\n📍 Address: ${contact.address}\n\nOr you can use our Contact page to send us a message directly!`;
    }

    // About
    if (
        lowerMessage.includes("about") ||
        lowerMessage.includes("company") ||
        lowerMessage.includes("who")
    ) {
        return `${servicesData.company.about}\n\nOur mission is to make AI accessible and valuable for businesses of all sizes.`;
    }

    // Thank you
    if (lowerMessage.includes("thank")) {
        return "You're welcome! If you have any more questions about our AI services, feel free to ask. We're here to help!";
    }

    // Goodbye
    if (lowerMessage.includes("bye") || lowerMessage.includes("goodbye")) {
        return "Thank you for chatting with MdqAi! If you need any assistance in the future, don't hesitate to reach out. Have a great day!";
    }

    // Default response
    return "Thank you for your interest in MdqAi! I can help you with information about our AI services, consulting, custom development, chatbot solutions, and more. Could you please tell me more about what you're looking for, or ask about a specific service?";
}

// JWT Middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({ message: "Authentication required" });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            return res
                .status(403)
                .json({ message: "Invalid or expired token" });
        }
        req.user = user;
        next();
    });
};

// Routes

// Register new user
app.post("/api/auth/register", async (req, res) => {
    try {
        const { email, password, name } = req.body;

        // Validation
        if (!email || !password || !name) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // Check if user exists
        const existingUser = users.find((u) => u.email === email);
        if (existingUser) {
            return res
                .status(400)
                .json({ message: "User already exists with this email" });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const newUser = {
            id: uuidv4(),
            email,
            password: hashedPassword,
            name,
            createdAt: new Date(),
        };

        users.push(newUser);

        // Generate token
        const token = jwt.sign(
            { id: newUser.id, email: newUser.email, name: newUser.name },
            process.env.JWT_SECRET,
            { expiresIn: "24h" },
        );

        res.status(201).json({
            message: "Registration successful",
            token,
            user: { id: newUser.id, email: newUser.email, name: newUser.name },
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

// Login
app.post("/api/auth/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validation
        if (!email || !password) {
            return res
                .status(400)
                .json({ message: "Email and password are required" });
        }

        // Find user
        const user = users.find((u) => u.email === email);
        if (!user) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // Check password
        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // Generate token
        const token = jwt.sign(
            { id: user.id, email: user.email, name: user.name },
            process.env.JWT_SECRET,
            { expiresIn: "24h" },
        );

        res.json({
            message: "Login successful",
            token,
            user: { id: user.id, email: user.email, name: user.name },
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

// Get current user
app.get("/api/auth/me", authenticateToken, (req, res) => {
    res.json({ user: req.user });
});

// AI Chat endpoint
app.post("/api/chat", (req, res) => {
    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({ message: "Message is required" });
        }

        const response = generateAIResponse(message);

        // Store chat history (optional)
        chatHistory.push({
            id: uuidv4(),
            userMessage: message,
            aiResponse: response,
            timestamp: new Date(),
        });

        res.json({ response });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

// Submit contact form (requires authentication)
app.post("/api/contact", authenticateToken, (req, res) => {
    try {
        const { subject, message, companyName, phone } = req.body;

        if (!subject || !message) {
            return res
                .status(400)
                .json({ message: "Subject and message are required" });
        }

        const newContact = {
            id: uuidv4(),
            userId: req.user.id,
            userName: req.user.name,
            userEmail: req.user.email,
            subject,
            message,
            companyName: companyName || "",
            phone: phone || "",
            status: "pending",
            createdAt: new Date(),
        };

        contacts.push(newContact);

        res.status(201).json({
            message:
                "Your message has been submitted successfully. We will get back to you soon!",
            contact: newContact,
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

// Get services
app.get("/api/services", (req, res) => {
    res.json({ services: servicesData.services });
});

// Get company info
app.get("/api/company", (req, res) => {
    res.json({ company: servicesData.company });
});

// Get team members
app.get("/api/team", (req, res) => {
    res.json({
        teamMembers: teamMembers.map((m) => ({
            id: m.id,
            name: m.name,
            role: m.role,
            availableDays: m.availableDays,
        })),
    });
});

// Get available time slots for a specific date
app.get("/api/booking/slots", (req, res) => {
    const { date } = req.query;

    if (!date) {
        return res.status(400).json({ message: "Date is required" });
    }

    const requestedDate = new Date(date);
    const dayOfWeek = requestedDate.getDay();

    // Get available team members for this day
    const availableMembers = teamMembers.filter((m) =>
        m.availableDays.includes(dayOfWeek),
    );

    // Check existing bookings for this date
    const existingBookings = bookings.filter(
        (b) => new Date(b.date).toDateString() === requestedDate.toDateString(),
    );

    // Default time slots
    const timeSlots = [
        { time: "09:00 AM", available: true },
        { time: "10:00 AM", available: true },
        { time: "11:00 AM", available: true },
        { time: "02:00 PM", available: true },
        { time: "03:00 PM", available: true },
        { time: "04:00 PM", available: true },
    ].map((slot) => ({
        ...slot,
        available: !existingBookings.some(
            (b) =>
                b.timeSlot === slot.time &&
                availableMembers.every((m) =>
                    existingBookings.some(
                        (eb) =>
                            eb.teamMemberId === m.id &&
                            eb.timeSlot === slot.time,
                    ),
                ),
        ),
    }));

    res.json({
        date,
        timeSlots,
        availableTeamMembers: availableMembers.map((m) => ({
            id: m.id,
            name: m.name,
            role: m.role,
        })),
    });
});

// Create a booking (requires authentication)
app.post("/api/booking", authenticateToken, (req, res) => {
    try {
        const { date, timeSlot, teamMemberId, service, notes } = req.body;

        if (!date || !timeSlot || !teamMemberId) {
            return res.status(400).json({
                message: "Date, time slot, and team member are required",
            });
        }

        // Find team member
        const teamMember = teamMembers.find((m) => m.id === teamMemberId);
        if (!teamMember) {
            return res.status(400).json({ message: "Invalid team member" });
        }

        // Check if slot is available
        const existingBooking = bookings.find(
            (b) =>
                new Date(b.date).toDateString() ===
                    new Date(date).toDateString() &&
                b.timeSlot === timeSlot &&
                b.teamMemberId === teamMemberId,
        );

        if (existingBooking) {
            return res
                .status(400)
                .json({ message: "This time slot is no longer available" });
        }

        // Create booking
        const meetingId = uuidv4();
        const meetingLink = `https://meet.mdqai.com/session/${meetingId}`;

        const newBooking = {
            id: meetingId,
            userId: req.user.id,
            userName: req.user.name,
            userEmail: req.user.email,
            date,
            timeSlot,
            teamMemberId,
            teamMemberName: teamMember.name,
            teamMemberRole: teamMember.role,
            teamMemberEmail: teamMember.email,
            service: service || null,
            notes: notes || "",
            meetingLink,
            status: "confirmed",
            createdAt: new Date(),
        };

        bookings.push(newBooking);

        // In production, send email here
        console.log(
            `[Email Simulation] Booking confirmation sent to ${req.user.email}`,
        );
        console.log(`  Meeting with: ${teamMember.name}`);
        console.log(`  Date: ${date}`);
        console.log(`  Time: ${timeSlot}`);
        console.log(`  Link: ${meetingLink}`);

        res.status(201).json({
            message:
                "Booking confirmed successfully! A confirmation email has been sent.",
            booking: {
                id: newBooking.id,
                date: newBooking.date,
                timeSlot: newBooking.timeSlot,
                teamMember: {
                    name: teamMember.name,
                    role: teamMember.role,
                },
                meetingLink,
                userEmail: req.user.email,
            },
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

// Get user's bookings (requires authentication)
app.get("/api/booking/my-bookings", authenticateToken, (req, res) => {
    const userBookings = bookings
        .filter((b) => b.userId === req.user.id)
        .sort((a, b) => new Date(b.date) - new Date(a.date));

    res.json({ bookings: userBookings });
});

// Cancel a booking (requires authentication)
app.delete("/api/booking/:id", authenticateToken, (req, res) => {
    const { id } = req.params;

    const bookingIndex = bookings.findIndex(
        (b) => b.id === id && b.userId === req.user.id,
    );

    if (bookingIndex === -1) {
        return res.status(404).json({ message: "Booking not found" });
    }

    bookings[bookingIndex].status = "cancelled";

    res.json({ message: "Booking cancelled successfully" });
});

// Service pricing data
const servicePricing = {
    services: [
        { id: "consulting", name: "AI Consulting", basePrice: 2500 },
        { id: "development", name: "Custom AI Development", basePrice: 5000 },
        { id: "integration", name: "AI Integration", basePrice: 3500 },
        { id: "chatbot", name: "Chatbot Development", basePrice: 4000 },
        { id: "analytics", name: "Data Analytics & BI", basePrice: 3000 },
        { id: "training", name: "AI Training & Support", basePrice: 1500 },
    ],
    complexityLevels: [
        { id: "basic", name: "Basic", multiplier: 1 },
        { id: "intermediate", name: "Intermediate", multiplier: 1.5 },
        { id: "advanced", name: "Advanced", multiplier: 2.2 },
        { id: "enterprise", name: "Enterprise", multiplier: 3 },
    ],
    additionalFeatures: [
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
    ],
};

// Get pricing data
app.get("/api/pricing", (req, res) => {
    res.json(servicePricing);
});

// Health check
app.get("/api/health", (req, res) => {
    res.json({ status: "OK", timestamp: new Date() });
});

app.listen(PORT, () => {
    console.log(`MdqAi Backend Server running on port ${PORT}`);
});
