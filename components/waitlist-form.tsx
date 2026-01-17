"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react"

export function WaitlistForm() {
  const [formData, setFormData] = useState({
    name_of_participant: "",
    company: "",
    position: "",
    email: "",
    contact_number: "",
    t_shirt_size: "",
  })

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [message, setMessage] = useState("")

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, t_shirt_size: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setStatus("success")
        setMessage("Thanks for joining! We'll be in touch soon.")
        setFormData({
          name_of_participant: "",
          company: "",
          position: "",
          email: "",
          contact_number: "",
          t_shirt_size: "",
        })
      } else {
        setStatus("error")
        setMessage(data.error || "Something went wrong")
      }
    } catch (error) {
      setStatus("error")
      setMessage("Network error. Please try again.")
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto backdrop-blur-lg bg-slate-900/30 border-white/30 shadow-2xl">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold text-white drop-shadow-lg">Register For Workshop</CardTitle>
        <CardDescription className="text-white/90 font-normal italic drop-shadow-md">
          Secure Your Place Now.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              className="border-white/40 bg-white/10 text-slate-100 placeholder:text-slate-300 backdrop-blur-sm focus:ring-2 focus:ring-purple-400 focus:ring-opacity-50"
              type="text"
              name="name_of_participant"
              placeholder="Name of Participant"
              value={formData.name_of_participant}
              onChange={handleInputChange}
              disabled={status === "loading"}
              required
            />
            <Input
              className="border-white/40 bg-white/10 text-slate-100 placeholder:text-slate-300 backdrop-blur-sm focus:ring-2 focus:ring-purple-400 focus:ring-opacity-50"
              type="text"
              name="company"
              placeholder="Company"
              value={formData.company}
              onChange={handleInputChange}
              disabled={status === "loading"}
            />
            <Input
              className="border-white/40 bg-white/10 text-slate-100 placeholder:text-slate-300 backdrop-blur-sm focus:ring-2 focus:ring-purple-400 focus:ring-opacity-50"
              type="text"
              name="position"
              placeholder="Position"
              value={formData.position}
              onChange={handleInputChange}
              disabled={status === "loading"}
            />
            <Input
              className="border-white/40 bg-white/10 text-slate-100 placeholder:text-slate-300 backdrop-blur-sm focus:ring-2 focus:ring-purple-400 focus:ring-opacity-50"
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleInputChange}
              disabled={status === "loading"}
              required
            />
            <Input
              className="border-white/40 bg-white/10 text-slate-100 placeholder:text-slate-300 backdrop-blur-sm focus:ring-2 focus:ring-purple-400 focus:ring-opacity-50"
              type="text"
              name="contact_number"
              placeholder="Contact Number"
              value={formData.contact_number}
              onChange={handleInputChange}
              disabled={status === "loading"}
            />
            <Select onValueChange={handleSelectChange} value={formData.t_shirt_size} disabled={status === "loading"}>
              <SelectTrigger className="border-white/40 bg-white/10 text-slate-100 placeholder:text-slate-300 backdrop-blur-sm focus:ring-2 focus:ring-purple-400 focus:ring-opacity-50">
                <SelectValue placeholder="T-Shirt Size" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="small">Small</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="large">Large</SelectItem>
                <SelectItem value="xlarge">X-Large</SelectItem>
                <SelectItem value="xxlarge">XX-Large</SelectItem>
                <SelectItem value="xxxlarge">XXX-Large</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 via-purple-700 to-purple-800 hover:from-purple-700 hover:via-purple-800 hover:to-purple-900 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            disabled={status === "loading"}
          >
            {status === "loading" ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Joining...
              </>
            ) : (
              "Register"
            )}
          </Button>
        </form>

        {status === "success" && (
          <Alert className="mt-4 border-teal-400/50 bg-teal-900/30 backdrop-blur-sm">
            <CheckCircle className="h-4 w-4 text-teal-400" />
            <AlertDescription className="text-teal-100">{message}</AlertDescription>
          </Alert>
        )}

        {status === "error" && (
          <Alert className="mt-4 border-blue-400/50 bg-blue-900/30 backdrop-blur-sm">
            <AlertCircle className="h-4 w-4 text-blue-400" />
            <AlertDescription className="text-blue-100">{message}</AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  )
}
