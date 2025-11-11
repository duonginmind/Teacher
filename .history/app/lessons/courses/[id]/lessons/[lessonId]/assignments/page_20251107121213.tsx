"use client"

import { useState } from "react"
import { useRouter, useParams, useSearchParams } from "next/navigation"
import StatsCards from "@/components/stats-cards"
import AssignmentsTable from "@/components/assignments-table"
import DeleteConfirmationModal from "@/components/delete-confirmation-modal"
import { useAssignments } from "@/app/context/assignments-context"

export default function AssignmentsPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { assignments, deleteAssignment } = useAssignments()
  const { id: courseId, lessonId } = useParams() // ✅ Lấy id course và lesson

  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; assignment: any | null }>({
    isOpen: false,
    assignment: null,
  })

  const searchQuery = searchParams.get("search") || ""

  const filteredAssignments =
    searchQuery.trim() === ""
      ? assignments
      : assignments.filter((assignment) =>
          assignment.name.toLowerCase().includes(searchQuery.toLowerCase()),
        )

  // ✅ Xem chi tiết bài tập
  const handleViewAssignment = (assignment: any) => {
    router.push(`/courses/${courseId}/lessons/${lessonId}/assignments/${assignment.id}`)
  }

  // ✅ Sửa bài tập
  const handleEditAssignment = (assignment: any) => {
    router.push(`/courses/${courseId}/lessons/${lessonId}/assignments/${assignment.id}/edit`)
  }

  // ✅ Xóa bài tập
  const handleDeleteClick = (assignment: any) => {
    setDeleteModal({ isOpen: true, assignment })
  }

  const handleConfirmDelete = () => {
    if (deleteModal.assignment) {
      deleteAssignment(deleteModal.assignment.id)
      setDeleteModal({ isOpen: false, assignment: null })
    }
  }

  const handleCancelDelete = () => {
    setDeleteModal({ isOpen: false, assignment: null })
  }

  return (
    <>
      <StatsCards assignments={filteredAssignments} />
      <AssignmentsTable
        assignments={filteredAssignments}
        onView={handleViewAssignment}
        onEdit={handleEditAssignment}
        onDelete={handleDeleteClick}
      />

      <DeleteConfirmationModal
        isOpen={deleteModal.isOpen}
        assignmentName={deleteModal.assignment?.name || ""}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </>
  )
}
