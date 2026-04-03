import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  CheckCircle,
  ArrowRight,
  Zap,
  Users,
  BarChart3,
  Shield,
  Star,
} from "lucide-react";
import Navbar from "../components/Navbar";

const HomePage = () => {
  const heroBgImage =
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-sUK1RCUJUWM-7GI7nPnYAmNCr8kjrA4LbQ&s";
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Smart Task Management",
      desc: "Create, assign, and track tasks with AI-powered prioritization",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Team Collaboration",
      desc: "Real-time updates, comments, and seamless team coordination",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Visual Analytics",
      desc: "Dashboards, progress tracking, and productivity insights",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Enterprise Security",
      desc: "SSO, MFA, granular roles, and complete audit trails",
      color: "from-orange-500 to-red-500",
    },
  ];

  const benefits = [
    "Save 10+ hours per week on task management",
    "Reduce project delays by 40%",
    "100+ integrations with your favorite tools",
    "Bank-level security with enterprise SLA",
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Product Manager, TechFlow",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
      text: "Taskify transformed how our team delivers projects. We shipped 2 quarters of roadmap in one.",
    },
    {
      name: "Marcus Johnson",
      role: "Engineering Lead, DataCorp",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      text: "The dashboard is incredibly intuitive. Team adoption was immediate.",
    },
    {
      name: "Priya Patel",
      role: "Design Director, Creative Studio",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
      text: "Beautiful UI, powerful features, and exceptional support. Highly recommend!",
    },
  ];

  const stats = [
    { label: "Teams Using Taskify", value: "50K+" },
    { label: "Tasks Completed", value: "500M+" },
    { label: "Countries", value: "120+" },
    { label: "Uptime", value: "99.99%" },
  ];

  return (
    <div className="w-full overflow-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Premium Gradient Background */}
        <div
          className="absolute inset-0 opacity-100"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% -10%, rgba(59, 130, 246, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 100%, rgba(6, 182, 212, 0.1) 0%, transparent 50%), linear-gradient(135deg, #0F172A 0%, #020617 100%)",
          }}
        ></div>

        {/* Hero image background layer */}
        <div
          className="absolute inset-0 bg-center bg-cover opacity-[0.18]"
          style={{ backgroundImage: `url(${heroBgImage})` }}
        ></div>

        {/* Readability overlay above image */}
        <div className="absolute inset-0 bg-slate-950/45"></div>

        {/* Subtle grid texture overlay */}
        <div className="absolute inset-0 opacity-[0.02] bg-grid-pattern"></div>

        {/* Background glows (static) */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-1/4 w-72 h-72 rounded-full bg-blue-600/20 blur-3xl"></div>
          <div className="absolute bottom-32 right-1/3 w-80 h-80 rounded-full bg-cyan-500/15 blur-3xl"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center space-y-8">
            {/* Trust Badge */}
            <div className="inline-flex items-center">
              <div className="flex items-center gap-3 px-3 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
                <div className="flex -space-x-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-xs font-bold text-white">
                    G
                  </div>
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center text-xs font-bold text-white">
                    M
                  </div>
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center text-xs font-bold text-white">
                    N
                  </div>
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center text-xs font-bold text-white">
                    S
                  </div>
                </div>
                <span className="text-xs md:text-sm font-medium text-gray-300">
                  Trusted by leading teams
                </span>
              </div>
            </div>

            {/* Main Heading - Clean & Minimal */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-white leading-[1.1]">
                The smarter way to{" "}
                <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
                  manage work
                </span>
              </h1>
            </div>

            {/* Subheading */}
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Plan, track, and deliver projects faster with a powerful and intuitive workflow platform designed for modern teams.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
              {/* Primary Button */}
              <Link
                to="/sign-up"
                className="group relative px-8 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-blue-500/40 flex items-center gap-2.5 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Start Free Trial
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 opacity-0 group-hover:opacity-20 transition-opacity"></div>
              </Link>

              {/* Secondary Button */}
              <button className="group px-8 py-3.5 rounded-xl font-semibold text-gray-300 border border-white/20 hover:border-white/40 transition-all duration-300 hover:bg-white/5 backdrop-blur-sm">
                View Demo
              </button>
            </div>

            {/* Trust Text */}
            <div className="pt-4 space-y-2">
              <p className="text-xs md:text-sm text-gray-500 flex items-center justify-center gap-2">
                <span className="text-green-400">✓</span>
                No credit card required
                <span className="text-gray-700 mx-1">•</span>
                Free forever plan
                <span className="text-gray-700 mx-1">•</span>
                Instant setup
              </p>
              <p className="text-xs text-gray-600">
                Join <span className="text-gray-400 font-semibold">50K+ teams</span> managing <span className="text-gray-400 font-semibold">500M+ tasks</span>
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Stats Section */}
      <section className="dark:bg-[#1E293B] bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <p className="dark:text-gray-400 text-gray-600">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="dark:bg-[#0B1220] bg-white py-24 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-black dark:text-white text-gray-900 mb-4"
            >
              Powerful Features Built for Teams
            </motion.h2>
            <p className="text-xl dark:text-gray-400 text-gray-600 max-w-2xl mx-auto">
              Everything you need to manage projects, collaborate effectively, and deliver on time.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                onHoverStart={() => setActiveFeature(i)}
                className="dark:bg-[#1E293B]/50 dark:border dark:border-white/10 dark:hover:border-blue-500/30 bg-gray-50 border border-gray-200 hover:border-blue-500 p-8 rounded-xl transition-all duration-300 cursor-pointer group hover:shadow-lg hover:dark:shadow-blue-500/10"
              >
                <div
                  className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} p-3 mb-4 group-hover:scale-110 transition-transform`}
                >
                  <div className="text-white">{feature.icon}</div>
                </div>
                <h3 className="text-xl font-bold dark:text-white text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="dark:text-gray-400 text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="dark:bg-[#1E293B] bg-gray-50 py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-black dark:text-white text-gray-900 mb-4"
            >
              Why Teams Love Taskify
            </motion.h2>
          </div>

          <div className="grid gap-6">
            {benefits.map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="flex items-center gap-4 dark:bg-[#0B1220] bg-white p-6 rounded-xl dark:border dark:border-white/10 border border-gray-200"
              >
                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                <p className="text-lg dark:text-gray-200 text-gray-900 font-medium">
                  {benefit}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="dark:bg-[#0B1220] bg-white py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-black dark:text-white text-gray-900 mb-4"
            >
              Trusted by Industry Leaders
            </motion.h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="dark:bg-[#1E293B] dark:border dark:border-white/10 bg-gray-50 border border-gray-200 p-8 rounded-xl hover:shadow-lg transition-all duration-300"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="dark:text-gray-300 text-gray-700 mb-6 text-lg italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold dark:text-white text-gray-900">
                      {testimonial.name}
                    </p>
                    <p className="text-sm dark:text-gray-400 text-gray-600">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="dark:bg-gradient-to-r dark:from-blue-600 dark:to-purple-600 bg-gradient-to-r from-blue-500 to-blue-600 py-20 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-white/10"
          ></motion.div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-black text-white mb-6"
          >
            Ready to Transform Your Workflow?
          </motion.h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of teams using Taskify to ship better products, faster.
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              to="/sign-up"
              className="px-8 py-4 rounded-lg font-semibold text-blue-600 bg-white hover:bg-gray-50 transition-colors shadow-lg hover:shadow-xl flex items-center gap-2 group"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/log-in"
              className="px-8 py-4 rounded-lg font-semibold text-white border border-white/30 hover:bg-white/10 transition-colors"
            >
              Sign In
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="dark:bg-[#0B1220] bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Enterprise
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Careers
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Terms
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Follow</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Taskify. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm">
              Crafted with ❤️ for global teams
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;