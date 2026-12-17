"use client";

import Swal from "sweetalert2";

const theme = {
  background: "#111827",
  color: "#e2e8f0",
  confirmButtonColor: "#22d3ee",
  cancelButtonColor: "#334155",
};

export async function showSuccessAlert(title: string, text?: string) {
  await Swal.fire({
    ...theme,
    toast: true,
    position: "top-end",
    icon: "success",
    title,
    text,
    showConfirmButton: false,
    timer: 1200,
    timerProgressBar: true,
  });
}

export async function showErrorAlert(title: string, text?: string) {
  await Swal.fire({
    ...theme,
    toast: true,
    position: "top-end",
    icon: "error",
    title,
    text,
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
  });
}

export async function showConfirmAlert(
  title: string,
  text?: string,
  confirmText = "Confirm",
): Promise<boolean> {
  const result = await Swal.fire({
    ...theme,
    title,
    text,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: "Cancel",
    reverseButtons: true,
    focusCancel: true,
  });
  return result.isConfirmed;
}
