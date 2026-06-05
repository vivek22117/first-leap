import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import RegistrationModal from "./auth/RegistrationModal";
import { ChevronRight, Users, Briefcase, Award } from "lucide-react";

const Home = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [modalMode, setModalMode] = React.useState<"login" | "signup">("signup");

  const openModal = (mode: "login" | "signup") => {
    setModalMode(mode);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-10 bg-white border-b border-gray-100 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-[#007BFF]">FirstLeap</h1>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <a
              href="#how-it-works"
              className="text-gray-700 hover:text-[#007BFF] transition-colors"
            >
              How It Works
            </a>
            <a
              href="#about-us"
              className="text-gray-700 hover:text-[#007BFF] transition-colors"
            >
              About Us
            </a>
            <Button
              variant="outline"
              className="border-[#007BFF] text-[#007BFF] hover:bg-[#EAF2FF] hover:text-[#007BFF]"
              onClick={() => openModal("login")}
            >
              Login
            </Button>
            <Button
              className="bg-[#007BFF] hover:bg-[#0056b3] text-white"
              onClick={() => openModal("signup")}
            >
              Sign Up
            </Button>
          </nav>
          <Button
            className="md:hidden text-gray-700"
            variant="ghost"
            size="icon"
          >
            <span className="sr-only">Open menu</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="6" y2="6" />
              <line x1="4" x2="20" y1="18" y2="18" />
            </svg>
          </Button>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-[#EAF2FF] to-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center">
              <div className="md:w-1/2 mb-10 md:mb-0">
                <motion.h2
                  className="text-3xl md:text-5xl font-bold text-gray-900 mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  Your First Step into the Tech World Starts Here.
                </motion.h2>
                <motion.p
                  className="text-lg md:text-xl text-gray-600 mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  A platform built exclusively for fresh talent. Showcase your
                  skills, not just your experience.
                </motion.p>
                <motion.div
                  className="flex flex-col sm:flex-row gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <Button
                    className="bg-[#007BFF] hover:bg-[#0056b3] text-white px-8 py-6 rounded-md text-lg"
                    onClick={() => openModal("signup")}
                  >
                    New User Registration
                    <ChevronRight className="ml-2 h-5 w-5" />
                  </Button>
                  <Button
                    variant="outline"
                    className="border-[#007BFF] text-[#007BFF] hover:bg-[#EAF2FF] px-8 py-6 rounded-md text-lg"
                    onClick={() => openModal("login")}
                  >
                    Already Registered? Login
                  </Button>
                </motion.div>
              </div>
              <div className="md:w-1/2">
                <motion.img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                  alt="Young professionals collaborating"
                  className="rounded-lg shadow-xl w-full"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* How We Are Different Section */}
        <section id="how-it-works" className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Stop Competing, Start Connecting.
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Tired of your resume getting lost in a sea of applications from
                experienced professionals? At FirstLeap, we level the playing
                field. This is a community where every member is on the same
                page as you—eager, skilled, and ready to launch their career.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div
                className="bg-white p-8 rounded-lg shadow-md border border-gray-100"
                whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-[#EAF2FF] p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                  <Users className="h-8 w-8 text-[#007BFF]" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Peer Community</h3>
                <p className="text-gray-600">
                  Connect with other freshers who are on the same journey. Share
                  experiences, tips, and support each other.
                </p>
              </motion.div>

              <motion.div
                className="bg-white p-8 rounded-lg shadow-md border border-gray-100"
                whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-[#EAF2FF] p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                  <Briefcase className="h-8 w-8 text-[#007BFF]" />
                </div>
                <h3 className="text-xl font-semibold mb-3">
                  Fresher-Focused Jobs
                </h3>
                <p className="text-gray-600">
                  All job listings are specifically for entry-level positions.
                  No experience required, just your skills and potential.
                </p>
              </motion.div>

              <motion.div
                className="bg-white p-8 rounded-lg shadow-md border border-gray-100"
                whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-[#EAF2FF] p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                  <Award className="h-8 w-8 text-[#007BFF]" />
                </div>
                <h3 className="text-xl font-semibold mb-3">
                  Showcase Your Potential
                </h3>
                <p className="text-gray-600">
                  Our unique profile format helps you highlight your projects,
                  skills, and eagerness to learn—what truly matters.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* About Us Section */}
        <section id="about-us" className="py-16 md:py-24 bg-[#EAF2FF]">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center">
              <div className="md:w-1/2 mb-10 md:mb-0">
                <motion.img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80"
                  alt="Team collaboration"
                  className="rounded-lg shadow-xl w-full"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <div className="md:w-1/2 md:pl-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  About FirstLeap
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  We created FirstLeap with a simple mission: to bridge the gap
                  between education and employment for fresh engineering
                  graduates.
                </p>
                <p className="text-lg text-gray-600 mb-6">
                  Our platform is designed to give you the visibility you
                  deserve, connecting you directly with companies looking
                  specifically for fresh talent with modern skills and
                  enthusiasm.
                </p>
                <Button className="bg-[#007BFF] hover:bg-[#0056b3] text-white">
                  Learn More About Our Mission
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 md:py-20 bg-[#007BFF] text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Take Your First Leap?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Join thousands of fresh graduates who found their first tech job
              through our platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                className="bg-white text-[#007BFF] hover:bg-gray-100 px-8 py-6 rounded-md text-lg"
                onClick={() => openModal("signup")}
              >
                Register Now
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-[#007BFF] px-8 py-6 rounded-md text-lg"
                onClick={() => openModal("login")}
              >
                Login
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">FirstLeap</h3>
              <p className="text-gray-400">
                Your first step into the tech world starts here.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#how-it-works"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    How It Works
                  </a>
                </li>
                <li>
                  <a
                    href="#about-us"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    About Us
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Legal</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Connect With Us</h4>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6"
                  >
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                  </svg>
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6"
                  >
                    <rect
                      x="2"
                      y="2"
                      width="20"
                      height="20"
                      rx="5"
                      ry="5"
                    ></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>
              &copy; {new Date().getFullYear()} FirstLeap. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Registration Modal */}
      <RegistrationModal 
        isOpen={isModalOpen} 
        onOpenChange={setIsModalOpen}
        mode={modalMode}
      />
    </div>
  );
};

export default Home;