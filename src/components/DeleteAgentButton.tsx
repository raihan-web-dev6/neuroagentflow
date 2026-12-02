"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash, Loader2 } from "lucide-react";

interface DeleteAgentButtonProps {
  agentId: string;
}

export default function DeleteAgentButton({
  agentId,
}: DeleteAgentButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this agent?"
    );

    if (!confirmed) return;

    try {
      setLoading(true);

      const response = await fetch(`/api/agents/${agentId}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete agent.");
      }

      router.refresh();
    } catch (error) {
      console.error("Delete agent error:", error);
      alert(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="ml-auto flex h-8 w-8 items-center justify-center rounded-lg text-red-400 transition hover:bg-red-500/20 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-50"
      title="Delete agent"
    >
      {loading ? (
        <Loader2 size={16} className="animate-spin" />
      ) : (
        <Trash size={16} />
      )}
    </button>
  );
}