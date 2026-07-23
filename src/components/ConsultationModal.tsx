"use client";

import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useState } from "react";

type FormData = {
  name: string;
  phone: string;
  email: string;
  country: string;
  experience: string;
  goal: string;
};

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>();
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const onSubmit = async (data: FormData) => {
    setErrorMsg("");
    try {
      const { error } = await supabase.from("leads").insert([
        {
          name: data.name,
          phone: data.phone,
          email: data.email,
          country: data.country,
          experience: data.experience,
          goal: data.goal,
        }
      ]);

      if (error) throw error;

      setSuccess(true);
      reset();

      // Redirect to WhatsApp with prefilled message
      setTimeout(() => {
        const text = encodeURIComponent(`Hello Mr. Mehbubur Rahman, I visited your website and would like to schedule a consultation.`);
        window.open(`https://wa.me/919999999999?text=${text}`, "_blank"); // replace with real number if provided
        setSuccess(false);
        onClose();
      }, 1500);
    } catch (err: any) {
      setErrorMsg(err.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xl p-4"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-lg bg-[#111111] border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full border border-white/5 bg-white/5 text-white/50 hover:text-white hover:border-white/20 transition-all"
            >
              <X className="w-4 h-4" />
            </button>

            {success ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-16 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center mb-6">
                  <Check className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-sora text-2xl font-bold text-white mb-2">Request Received</h3>
                <p className="font-inter text-white/50 text-sm">Redirecting to WhatsApp to coordinate details...</p>
              </motion.div>
            ) : (
              <div>
                <h2 className="font-sora text-2xl font-bold text-white mb-2">Let's Talk</h2>
                <p className="font-inter text-sm text-white/50 mb-8">
                  Schedule a private consultation to discuss your digital finance journey.
                </p>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <input
                      {...register("name", { required: "Name is required" })}
                      placeholder="Full Name"
                      className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-accent transition-all text-sm"
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        {...register("phone", { required: "Phone is required" })}
                        placeholder="WhatsApp / Phone"
                        className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-accent transition-all text-sm"
                      />
                      {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>}
                    </div>
                    <div>
                      <input
                        {...register("email", { required: "Email is required", pattern: { value: /^\S+@\S+$/i, message: "Invalid email" } })}
                        placeholder="Email Address"
                        className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-accent transition-all text-sm"
                      />
                      {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        {...register("country", { required: "Country is required" })}
                        placeholder="Country"
                        className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-accent transition-all text-sm"
                      />
                      {errors.country && <p className="text-red-400 text-xs mt-1">{errors.country.message}</p>}
                    </div>
                    <div>
                      <select
                        {...register("experience", { required: "Experience is required" })}
                        className="w-full bg-[#111111] border border-white/5 rounded-xl px-4 py-3 text-white/50 focus:outline-none focus:border-accent transition-all text-sm"
                      >
                        <option value="">Experience Level...</option>
                        <option value="Beginner">Beginner (New to Crypto)</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced (Active Trader)</option>
                      </select>
                      {errors.experience && <p className="text-red-400 text-xs mt-1">{errors.experience.message}</p>}
                    </div>
                  </div>

                  <div>
                    <textarea
                      {...register("goal", { required: "Goal is required" })}
                      placeholder="What is your primary goal?"
                      className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-accent transition-all min-h-[80px] resize-none text-sm"
                    />
                    {errors.goal && <p className="text-red-400 text-xs mt-1">{errors.goal.message}</p>}
                  </div>

                  {errorMsg && <p className="text-red-400 text-xs text-center">{errorMsg}</p>}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-accent text-black font-semibold text-sm hover:bg-[#c29c2d] active:scale-[0.98] transition-all disabled:opacity-50"
                  >
                    {isSubmitting ? "Submitting..." : "Schedule Consultation"}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
