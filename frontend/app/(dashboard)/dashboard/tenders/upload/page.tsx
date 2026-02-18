"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Upload, File, CheckCircle2, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

export default function UploadPage() {
    const [isDragging, setIsDragging] = React.useState(false)
    const [file, setFile] = React.useState<File | null>(null)
    const [uploading, setUploading] = React.useState(false)

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(true)
    }

    const handleDragLeave = () => {
        setIsDragging(false)
    }

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(false)
        const droppedFile = e.dataTransfer.files[0]
        if (droppedFile && droppedFile.type === "application/pdf") {
            setFile(droppedFile)
        } else {
            toast.error("Please upload a PDF file.")
        }
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0]
        if (selectedFile) {
            setFile(selectedFile)
        }
    }

    const handleUpload = async () => {
        if (!file) return
        setUploading(true)
        // Simulate upload
        await new Promise(resolve => setTimeout(resolve, 2000))
        setUploading(false)
        toast.success("Tender uploaded successfully! Analysis started.")
        setFile(null)
    }

    return (
        <div className="p-8 max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-4">
                <h1 className="text-4xl font-black tracking-tight text-foreground">Enterprise Tender Analysis</h1>
                <p className="text-lg text-muted-foreground font-medium max-w-2xl mx-auto">
                    Upload your RFP document for structured requirement extraction and matching.
                </p>
            </div>

            <Card className="border-none shadow-[0_20px_50px_rgba(0,0,0,0.05)] bg-card rounded-[2rem] overflow-hidden">
                <CardContent className="p-12">
                    <div
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        className={cn(
                            "relative border-2 border-dashed rounded-[1.5rem] p-20 flex flex-col items-center justify-center transition-all duration-300",
                            isDragging
                                ? "border-primary bg-primary/5 scale-[0.99]"
                                : "border-border bg-muted/30 hover:bg-muted/50 hover:border-primary/50"
                        )}
                    >
                        <div className="h-20 w-20 rounded-[1.5rem] bg-card shadow-xl flex items-center justify-center mb-6 group">
                            <Upload className={cn("h-10 w-10 text-primary transition-transform duration-500", isDragging ? "scale-110" : "")} />
                        </div>

                        {file ? (
                            <div className="text-center space-y-4">
                                <div className="flex items-center gap-3 bg-card px-6 py-4 rounded-2xl shadow-sm border border-border">
                                    <File className="h-6 w-6 text-primary" />
                                    <span className="font-bold text-foreground">{file.name}</span>
                                    <span className="text-xs text-muted-foreground font-medium">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                                </div>
                                <div className="flex gap-4 justify-center">
                                    <Button
                                        onClick={handleUpload}
                                        disabled={uploading}
                                        className="h-12 px-8 rounded-xl font-bold bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20"
                                    >
                                        {uploading ? "Analyzing..." : "Confirm Upload"}
                                    </Button>
                                    <Button
                                        variant="outline"
                                        onClick={() => setFile(null)}
                                        className="h-12 px-8 rounded-xl font-bold"
                                    >
                                        Cancel
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <h3 className="text-2xl font-black text-foreground mb-2">Upload Tender RFP</h3>
                                <p className="text-muted-foreground font-medium mb-8 text-center max-w-sm">
                                    Select a PDF document to begin the automated analysis and compliance matching.
                                </p>

                                <label className="cursor-pointer">
                                    <input type="file" className="hidden" accept=".pdf" onChange={handleFileChange} />
                                    <div className="h-12 px-8 rounded-xl font-bold bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 flex items-center justify-center transition-all">
                                        Select File
                                    </div>
                                </label>

                                <div className="mt-8 flex items-center gap-12 text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                                    <div className="flex items-center gap-2">
                                        <File className="h-3 w-3" />
                                        PDF ONLY
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <AlertCircle className="h-3 w-3" />
                                        MAX 50MB
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
