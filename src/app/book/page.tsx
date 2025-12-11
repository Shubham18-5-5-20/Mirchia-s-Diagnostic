"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";

const STEPS = ["Service", "Slot", "Details"];
const SERVICES = ["Ultrasound", "HSG Test", "Digital X-Ray", "Pathology"];

export default function BookingPage() {
    const [step, setStep] = useState(0);
    const [formData, setFormData] = useState({
        serviceId: "",
        date: "",
        slot: "",
        patient: { name: "", phone: "", consent: false }
    });
    const [bookingId, setBookingId] = useState<string | null>(null);

    const handleNext = () => setStep(s => Math.min(s + 1, STEPS.length - 1));
    const handleBack = () => setStep(s => Math.max(s - 1, 0));

    const handleSubmit = async () => {
        const res = await fetch("/api/book", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData)
        });
        const data = await res.json();
        if (data.status === "success") {
            setBookingId(data.bookingId);
        } else {
            alert("Booking failed: " + data.error);
        }
    };

    if (bookingId) {
        return (
            <div className="min-h-screen bg-bg-primary flex flex-col items-center justify-center text-center p-8">
                <h1 className="text-4xl font-display font-bold text-accent-teal mb-4">Booking Confirmed!</h1>
                <p className="text-xl text-white mb-8">Your Booking ID is <span className="font-mono bg-white/10 px-2 py-1 rounded">{bookingId}</span></p>
                <MagneticButton onClick={() => window.location.href = "/"}>Return Home</MagneticButton>
            </div>
        )
    }

    return (
        <main className="min-h-screen bg-bg-primary py-24 px-4 overflow-hidden relative">
            <div className="container max-w-2xl mx-auto relative z-10">
                <h1 className="text-3xl md:text-5xl font-display font-bold mb-8 text-center">Book Your Visit</h1>

                {/* Progress Bar */}
                <div className="flex gap-2 mb-12">
                    {STEPS.map((s, i) => (
                        <div key={s} className={`h-1 flex-1 rounded-full transition-colors ${i <= step ? "bg-accent-teal" : "bg-white/10"}`} />
                    ))}
                </div>

                <div className="bg-surface-1 border border-white/10 rounded-3xl p-8 min-h-[400px]">
                    <AnimatePresence mode="wait">
                        {step === 0 && (
                            <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                <h2 className="text-2xl font-bold mb-6">Select Service</h2>
                                <div className="grid grid-cols-1 gap-4">
                                    {SERVICES.map(s => (
                                        <button
                                            key={s}
                                            onClick={() => setFormData({ ...formData, serviceId: s })}
                                            className={`p-4 rounded-xl border text-left transition-colors ${formData.serviceId === s ? "border-accent-teal bg-accent-teal/10 text-accent-teal" : "border-white/10 hover:border-white/30"}`}
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                        {step === 1 && (
                            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                <h2 className="text-2xl font-bold mb-6">Select Date & Time</h2>
                                <div className="space-y-4">
                                    <label className="block">
                                        <span className="text-sm text-text-secondary">Date</span>
                                        <input type="date" className="mt-1 block w-full bg-bg-primary border border-white/20 rounded-lg p-3 text-white"
                                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                        />
                                    </label>
                                    <label className="block">
                                        <span className="text-sm text-text-secondary">Time Slot</span>
                                        <select className="mt-1 block w-full bg-bg-primary border border-white/20 rounded-lg p-3 text-white"
                                            onChange={(e) => setFormData({ ...formData, slot: e.target.value })}
                                        >
                                            <option value="">Select Slot</option>
                                            <option value="09:00">09:00 AM</option>
                                            <option value="11:00">11:00 AM</option>
                                            <option value="14:00">02:00 PM</option>
                                        </select>
                                    </label>
                                </div>
                            </motion.div>
                        )}
                        {step === 2 && (
                            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                <h2 className="text-2xl font-bold mb-6">Your Details</h2>
                                <div className="space-y-4">
                                    <input placeholder="Full Name" className="w-full bg-bg-primary border border-white/20 rounded-lg p-3 text-white"
                                        onChange={(e) => setFormData({ ...formData, patient: { ...formData.patient, name: e.target.value } })}
                                    />
                                    <input placeholder="Phone Number" className="w-full bg-bg-primary border border-white/20 rounded-lg p-3 text-white"
                                        onChange={(e) => setFormData({ ...formData, patient: { ...formData.patient, phone: e.target.value } })}
                                    />
                                    <label className="flex items-center gap-2 mt-4 cursor-pointer">
                                        <input type="checkbox" className="w-4 h-4 accent-accent-teal"
                                            onChange={(e) => setFormData({ ...formData, patient: { ...formData.patient, consent: e.target.checked } })}
                                        />
                                        <span className="text-sm text-text-secondary">I consent to the privacy policy.</span>
                                    </label>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="flex justify-between mt-8">
                        <button onClick={handleBack} disabled={step === 0} className="text-text-secondary hover:text-white disabled:opacity-50">Back</button>
                        {step < STEPS.length - 1 ? (
                            <MagneticButton onClick={handleNext}>Next Step</MagneticButton>
                        ) : (
                            <MagneticButton onClick={handleSubmit} variant="primary">Confirm Booking</MagneticButton>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
