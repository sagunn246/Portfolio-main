import { RevealOnScroll } from "../RevealOnScroll";
import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";
import Swal from "sweetalert2";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export const Contact = () => {
  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const SERVICE_ID = "service_m82zjvv";
  const TEMPLATE_ID = "template_49wdazc";
  const PUBLIC_KEY = "R3n8OiOJkRqzpqx17";

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        SERVICE_ID,
        TEMPLATE_ID,
        formRef.current,
        PUBLIC_KEY
      )
      .then(() => {
        Swal.fire({
          title: "Message Sent! 🎉",
          text: "Thank you for reaching out. I will get back to you soon!",
          icon: "success",
          background: "#0f172a",
          color: "#ffffff",
          confirmButtonColor: "#3b82f6",
        });

        setFormData({ name: "", email: "", message: "" });
        formRef.current.reset();
      })
      .catch((err) => {
        console.log("EMAILJS ERROR:", err);

        Swal.fire({
          title: "Oops! 😢",
          text: "Message failed. Check EmailJS setup.",
          icon: "error",
          background: "#0f172a",
          color: "#ffffff",
          confirmButtonColor: "#3b82f6",
        });
      });
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center py-12 bg-black px-4"
    >
      <RevealOnScroll>
        <div className="bg-black/70 rounded-lg shadow-lg w-full max-w-lg px-8 py-10 border border-blue-500/30">

          <h2 className="text-3xl font-bold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400">
            Get In Touch
          </h2>

          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">

            <input
              type="text"
              name="name"
              value={formData.name}
              placeholder="Enter your name"
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full bg-white/5 border border-white/10 rounded px-5 py-3 text-white"
              required
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              placeholder="example@gmail.com"
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full bg-white/5 border border-white/10 rounded px-5 py-3 text-white"
              required
            />

            <textarea
              name="message"
              value={formData.message}
              placeholder="Type your message here"
              rows={5}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className="w-full bg-white/5 border border-white/10 rounded px-5 py-3 text-white resize-none"
              required
            />

            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded font-semibold"
            >
              Send Message
            </button>
          </form>

          {/* socials */}
          <div className="flex justify-center gap-6 mt-6 text-gray-300">
            <a href="https://github.com" target="_blank">
              <FaGithub size={22} />
            </a>
            <a href="https://linkedin.com" target="_blank">
              <FaLinkedin size={22} />
            </a>
            <a href="mailto:test@gmail.com">
              <FaEnvelope size={22} />
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};