import { useState, useEffect } from "react";
import { Menu, X, Home, HelpCircle, Users, ShieldCheck, LogIn } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Dissertation from "./Disertation";
import Modal from "./Modal";

const navLinks = [
    { id: "home", label: "Home", icon: <Home className="w-4 h-4" /> },
    { id: "how-it-works", label: "How it works", icon: <HelpCircle className="w-4 h-4" /> },
    { id: "testimonials", label: "Testimonials", icon: <Users className="w-4 h-4" /> },
    { id: "advantages", label: "Advantages", icon: <ShieldCheck className="w-4 h-4" /> },
    { id: "login", label: "Log in", icon: <LogIn className="w-4 h-4" /> },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [active, setActive] = useState("home");
    const navigate = useNavigate()
    const [isModalOpen, setIsModalOpen] = useState(false);


    const toggleMenu = () => setIsOpen(!isOpen);

    const handleScroll = () => {
        const sections = navLinks.map(link => document.getElementById(link.id));
        const scrollY = window.scrollY + 100;

        for (const section of sections) {
            if (section && section.offsetTop <= scrollY && section.offsetTop + section.offsetHeight > scrollY) {
                setActive(section.id);
                break;
            }
        }
    };

    useEffect(() => {
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollTo = (id) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
            setIsOpen(false); // Close mobile menu
        }
    };

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-[#f5fbfe] shadow-md px-4 py-3">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo & Phone */}
                <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-1">
                        <span className="text-yellow-400 text-2xl">✏️</span>
                        <span className="text-lg font-semibold text-blue-500">UK Dissertation</span>
                        <span className="text-yellow-500 font-light">Pundits</span>
                    </div>
                    <div className="hidden md:flex items-center space-x-1">
                        <span className="text-blue-400">📞</span>
                        <span className="text-sm font-semibold text-gray-800">+1 (833) 568 4331</span>
                    </div>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-6">
                    {navLinks.map(link => (
                        <button
                            key={link.id}
                            onClick={() => scrollTo(link.id)}
                            className={`flex items-center gap-1 text-sm font-medium transition ${active === link.id ? "text-blue-500" : "text-gray-800 hover:text-blue-500"
                                }`}
                        >
                            {link.icon}
                            {link.label}
                        </button>
                    ))}

                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="border border-green-400 text-green-300 px-6 py-2 rounded-full hover:bg-green-800 transition"
                    >
                        ORDER NOW
                    </button>

                    <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                        <Dissertation />
                    </Modal>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden">
                    <button onClick={toggleMenu}>
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden mt-3 space-y-3 px-4 pb-4">
                    {navLinks.map(link => (
                        <button
                            key={link.id}
                            onClick={() => scrollTo(link.id)}
                            className={`flex items-center gap-2 w-full text-left py-2 px-3 rounded-lg transition ${active === link.id ? "bg-blue-100 text-blue-600" : "text-gray-800 hover:bg-gray-100"
                                }`}
                        >
                            {link.icon}
                            {link.label}
                        </button>
                    ))}
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="w-full border border-blue-400 text-blue-500 px-4 py-2 rounded-full hover:bg-blue-50 transition"
                    >
                        ORDER NOW
                    </button>
                    <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                        <Dissertation />
                    </Modal>

                </div>
            )}
        </nav>
    );
}
