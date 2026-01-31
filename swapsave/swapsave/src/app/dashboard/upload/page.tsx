"use client";

import React, { useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Upload, Tag } from "lucide-react";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function UploadPage() {
    const [isUploading, setIsUploading] = useState(false);

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <Link href="/dashboard/coupons" className="inline-flex items-center text-white/50 hover:text-white transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Coupons
            </Link>

            <div className="text-center">
                <h1 className="text-3xl font-bold">Upload Coupon</h1>
                <p className="text-white/40 mt-2">List your unused coupon on the marketplace</p>
            </div>

            <GlassCard className="p-8">
                <form className="space-y-6">
                    <div className="border-2 border-dashed border-white/10 rounded-2xl p-12 text-center hover:border-primary/50 transition-colors cursor-pointer bg-white/5">
                        <Upload className="w-10 h-10 text-white/30 mx-auto mb-4" />
                        <p className="text-sm font-medium">Click to upload coupon image</p>
                        <p className="text-xs text-white/30 mt-1">PNG, JPG up to 5MB</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs uppercase font-bold text-white/50 ml-1">Brand Name</label>
                            <Input placeholder="e.g. Amazon" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs uppercase font-bold text-white/50 ml-1">Category</label>
                            <Input placeholder="Select category" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs uppercase font-bold text-white/50 ml-1">Discount Details</label>
                        <Input placeholder="e.g. $50 Off or 20% Discount" icon={<Tag className="w-4 h-4" />} />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs uppercase font-bold text-white/50 ml-1">Coupon Code</label>
                            <Input placeholder="HIDDEN-CODE" />
                            <p className="text-[10px] text-white/30 ml-1">Visible only after swap</p>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs uppercase font-bold text-white/50 ml-1">Expiry Date</label>
                            <Input type="date" className="text-white bg-transparent" />
                        </div>
                    </div>

                    <div className="pt-4">
                        <Button className="w-full" size="lg">Verify & List Coupon</Button>
                    </div>
                </form>
            </GlassCard>
        </div>
    );
}
