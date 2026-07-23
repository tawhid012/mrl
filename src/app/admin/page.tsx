"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { LogIn, RefreshCw, Mail, Phone, Globe, Award, Target } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { MagneticButton } from "@/components/ui/MagneticButton";
import Link from "next/link";

export default function AdminDashboard() {
  const [auth, setAuth] = useState(false);
  const [pass, setPass] = useState("");
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    if (pass === "Admin123!") setAuth(true); // Basic password for demo purposes
    else setErr("Incorrect password");
  };

  const fetchLeads = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false });
    
    if (error) console.error("Error fetching leads:", error);
    else setLeads(data || []);
    setLoading(false);
  };

  useEffect(() => {
    if (auth) fetchLeads();
  }, [auth]);

  if (!auth) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex flex-col items-center justify-center p-6">
        <Link href="/" className="absolute top-10 left-10 text-sm font-medium text-[#666] hover:text-[#111]">
          ← Back to Site
        </Link>
        <FadeIn className="w-full max-w-sm bg-white p-10 rounded-[32px] shadow-2xl shadow-black/5 border border-[#ECE8E1]">
          <div className="w-12 h-12 rounded-full bg-[#C8A03B]/10 flex items-center justify-center mb-6">
            <LogIn className="text-[#C8A03B]" size={20} />
          </div>
          <h1 className="font-display text-2xl font-semibold text-[#111111] mb-2">Admin Access</h1>
          <p className="text-sm text-[#666] mb-8">Enter password to view consultation leads.</p>
          <form onSubmit={login} className="space-y-4">
            <div>
              <input
                type="password"
                placeholder="Password"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                className="w-full border-b border-[#ECE8E1] bg-transparent py-3 text-sm text-[#111111] focus:border-[#C8A03B] focus:outline-none transition-colors"
              />
              {err && <p className="text-red-500 text-xs mt-2">{err}</p>}
            </div>
            <MagneticButton type="submit" className="w-full py-4 bg-[#111111] text-white text-sm font-medium rounded-full hover:bg-[#C8A03B] transition-colors mt-4">
              Access Dashboard
            </MagneticButton>
          </form>
        </FadeIn>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] p-6 lg:p-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="label mb-4">Dashboard</p>
            <h1 className="font-display text-4xl font-semibold text-[#111111]">Consultation Requests</h1>
            <p className="text-sm text-[#666] mt-2">Manage incoming leads from the website.</p>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm font-medium text-[#666] hover:text-[#111] px-4">
              View Site
            </Link>
            <button
              onClick={fetchLeads}
              className="flex items-center gap-2 px-6 py-3 bg-white border border-[#ECE8E1] rounded-full text-sm font-medium hover:border-[#C8A03B] transition-colors shadow-sm"
            >
              <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
              Refresh
            </button>
          </div>
        </div>

        {/* List */}
        <div className="grid gap-6">
          {leads.length === 0 && !loading ? (
            <div className="bg-white rounded-[32px] border border-[#ECE8E1] p-16 text-center">
              <p className="text-[#666]">No leads found.</p>
            </div>
          ) : (
            leads.map((lead, i) => (
              <FadeIn key={lead.id} delay={i * 0.05} y={12}>
                <div className="bg-white rounded-[24px] border border-[#ECE8E1] p-8 hover:shadow-xl hover:shadow-black/5 transition-all">
                  <div className="flex flex-col md:flex-row justify-between gap-8">
                    
                    {/* Primary Info */}
                    <div className="flex-1 space-y-6">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-display text-2xl font-semibold text-[#111111]">{lead.name}</h3>
                          <p className="text-xs text-[#999] mt-1">{new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeStyle: 'short' }).format(new Date(lead.created_at))}</p>
                        </div>
                        <span className="px-3 py-1 bg-[#C8A03B]/10 text-[#C8A03B] text-xs font-semibold uppercase tracking-widest rounded-full">
                          New
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                        <div className="flex items-center gap-3">
                          <Phone size={16} className="text-[#C8A03B]" />
                          <span className="text-sm text-[#111] font-medium">{lead.phone}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Mail size={16} className="text-[#C8A03B]" />
                          <span className="text-sm text-[#111] font-medium">{lead.email}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Globe size={16} className="text-[#C8A03B]" />
                          <span className="text-sm text-[#111] font-medium">{lead.country}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Award size={16} className="text-[#C8A03B]" />
                          <span className="text-sm text-[#111] font-medium">{lead.experience}</span>
                        </div>
                      </div>
                    </div>

                    {/* Goal */}
                    <div className="md:w-1/3 bg-[#FAF9F6] p-6 rounded-2xl">
                      <div className="flex items-center gap-2 mb-3 text-[#111]">
                        <Target size={16} className="text-[#C8A03B]" />
                        <span className="text-sm font-semibold uppercase tracking-widest text-[#999]">Goal</span>
                      </div>
                      <p className="text-sm text-[#666] leading-relaxed italic font-light">"{lead.goal}"</p>
                    </div>

                  </div>
                </div>
              </FadeIn>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
