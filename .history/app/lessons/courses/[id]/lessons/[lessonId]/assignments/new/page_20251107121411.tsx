"use client"

import type React from "react"
import { useRouter, useParams } from "next/navigation"
import { useState, useRef, useEffect } from "react"
import { useAssignments } from "@/app/context/assignments-context"
import { ArrowLeft, Upload } from "lucide-react"

export default function NewAssignmentPage() {
  const router = useRouter()
  const { courseId, lessonId } = useParams()   // ✅ Lấy đúng id
  const { addAssignment } = useAssignments()
  const fileInputRef = useRef<HTMLInputElement>(null)
