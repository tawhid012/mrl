"use client";

import { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { useForm } from "react-hook-form";
import { X, Check } from "lucide-react";
import { supabase } from "@/lib/supabase";

type FormData = {
  name: string;
  phone: string;
  email: string;
  country: string;
  experience: string;
  goal: string;
};

const WHATSAPP = "919999999999"; // ← replace with real number

const backdrop: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

const panel: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", damping: 30, stiffness: 300 } },
  exit: { opacity: 0, y: 20, scale: 0.98, transition: { duration: 0.2 } },
};

interface Props { isOpen: boolean; onClose: () => void; }

export function ConsultationModal({ isOpen, onClose }: Props) {
  const [done, setDone] = useState(false);
  const [serverErr, setServerErr] = useState("");
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>();

  const close = () => { onClose(); setTimeout(() => { setDone(false); setServerErr(""); reset(); }, 400); };

  const onSubmit = async (data: FormData) => {
    setServerErr("");
    try {
      const { error } = await supabase.from("leads").insert([data]);
      if (error) throw error;
      setDone(true);
      reset();
      setTimeout(() => {
        const msg = encodeURIComponent("Hello Mr. Mehbubur Rahman, I visited your website and would like to schedule a consultation.");
        window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, "_blank");
        close();
      }, 2000);
    } catch (e: any) {
      setServerErr(e.message ?? "Something went wrong. Please try again.");
    }
  };

  const field = "w-full border-b border-[#ECE8E1] bg-transparent py-3 text-sm text-[#111111] placeholder-[#999] focus:border-[#C8A03B] focus:outline-none transition-colors";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="backdrop"
          variants={backdrop}
          initial="hidden" animate="visible" exit="exit"
          transition={{ duration: 0.25 }}
          onClick={(e) => e.target === e.currentTarget && close()}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/20 backdrop-blur-[6px] p-0 sm:p-6"
        >
          <motion.div
            key="panel"
            variants={panel}
            initial="hidden" animate="visible" exit="exit"
            className="relative w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl shadow-black/10 px-6 sm:px-10 pt-8 sm:pt-10 pb-10 max-h-[90vh] overflow-y-auto"
          >
            {/* Handle bar — mobile */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-10 h-1 rounded-full bg-[#ECE8E1] sm:hidden" />

            {/* Close */}
            <button
              onClick={close}
              aria-label="Close"
              className="absolute top-5 right-5 sm:top-6 sm:right-6 p-2 rounded-full hover:bg-[#FAF9F6] transition-colors text-[#999] hover:text-[#111]"
            >
              <X size={18} />
            </button>

            {done ? (
              <div className="flex flex-col items-center justify-center py-14 text-center">
                <div className="w-14 h-14 rounded-full bg-[#C8A03B]/10 flex items-center justify-center mb-5">
                  <Check size={24} className="text-[#C8A03B]" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#111111] mb-2">Request Received</h3>
                <p className="text-sm text-[#666] mt-1">Redirecting you to WhatsApp…</p>
              </div>
            ) : (
              <>
                <h2 className="font-display text-[clamp(1.6rem,4vw,2rem)] font-semibold text-[#111111] mb-1">
                  Book a Consultation
                </h2>
                <p className="text-sm text-[#666] mb-8 leading-relaxed">
                  A private, educational conversation — no pressure, no sales pitch.
                </p>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div>
                    <input {...register("name", { required: "Required" })} placeholder="Full Name" className={field} />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <input {...register("phone", { required: "Required" })} placeholder="Phone / WhatsApp" className={field} />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                    </div>
                    <div>
                      <input {...register("email", { required: "Required", pattern: { value: /^\S+@\S+$/i, message: "Invalid email" } })} placeholder="Email" className={field} />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <input {...register("country", { required: "Required" })} placeholder="Country" className={field} />
                      {errors.country && <p className="text-red-500 text-xs mt-1">{errors.country.message}</p>}
                    </div>
                    <div>
                      <select {...register("experience", { required: "Required" })} defaultValue="" className={`${field} cursor-pointer`}>
                        <option value="" disabled>Experience Level</option>
                        <option>New to Crypto</option>
                        <option>Some Experience</option>
                        <option>Active Trader</option>
                      </select>
                      {errors.experience && <p className="text-red-500 text-xs mt-1">{errors.experience.message}</p>}
                    </div>
                  </div>

                  <div>
                    <textarea {...register("goal", { required: "Required" })} placeholder="What would you like to discuss?" rows={3} className={`${field} resize-none`} />
                    {errors.goal && <p className="text-red-500 text-xs mt-1">{errors.goal.message}</p>}
                  </div>

                  {serverErr && <p className="text-red-500 text-sm text-center">{serverErr}</p>}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-[#111111] text-white text-sm font-medium rounded-full hover:bg-[#C8A03B] transition-colors duration-300 disabled:opacity-50 mt-2"
                  >
                    {isSubmitting ? "Sending…" : "Schedule Consultation"}
                  </button>

                  <p className="text-center text-xs text-[#999] leading-relaxed">
                    Educational conversations only. Not financial advice.
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
