"use client";

import * as React from "react";
import {
  MoreVertical,
  Share2,
  Pencil,
  FolderInput,
  FolderOutput,
  Trash2,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSidebarStore, type ChatHistoryItem as ChatHistoryItemType } from "@/stores/useSidebarStore";

interface ChatHistoryItemProps {
  item: ChatHistoryItemType;
}

export function ChatHistoryItem({ item }: ChatHistoryItemProps) {
  const { activeChatId, setActiveChatId, renameChat, deleteChat, moveToCollection, removeFromCollection } =
    useSidebarStore();

  const isActive = activeChatId === item.id;

  const handleRename = () => {
    const newTitle = window.prompt("Новое название чата:", item.title);
    if (newTitle && newTitle.trim()) {
      renameChat(item.id, newTitle.trim());
    }
  };

  const handleDelete = () => {
    const confirmed = window.confirm(
      `Удалить чат "${item.title}"? Это действие необратимо.`
    );
    if (confirmed) {
      deleteChat(item.id);
    }
  };

  const handleMoveToCollection = () => {
    moveToCollection(item.id);
  };

  const handleRemoveFromCollection = () => {
    removeFromCollection(item.id);
  };

  return (
    <div
      className={`group flex items-center gap-2 px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${
        isActive
          ? "bg-slate-200"
          : "hover:bg-slate-100"
      }`}
      onClick={() => setActiveChatId(item.id)}
    >
      <span className="flex-1 text-sm text-slate-700 truncate min-w-0">
        {item.title}
      </span>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            className="flex-shrink-0 opacity-0 group-hover:opacity-100 focus:opacity-100 p-1 text-slate-400 hover:text-slate-600 rounded transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            <MoreVertical className="w-4 h-4" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="w-56 bg-white border border-slate-200 rounded-lg shadow-lg"
        >
          <DropdownMenuItem
            className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-700 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            <Share2 className="w-4 h-4 text-slate-500" />
            Поделиться
          </DropdownMenuItem>

          <DropdownMenuItem
            className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-700 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              handleRename();
            }}
          >
            <Pencil className="w-4 h-4 text-slate-500" />
            Переименовать
          </DropdownMenuItem>

          <DropdownMenuItem
            className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-700 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              handleMoveToCollection();
            }}
          >
            <FolderInput className="w-4 h-4 text-slate-500" />
            Перенести в коллекцию
          </DropdownMenuItem>

          <DropdownMenuItem
            className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-700 cursor-pointer"
            disabled={!item.collectionId}
            onClick={(e) => {
              e.stopPropagation();
              handleRemoveFromCollection();
            }}
          >
            <FolderOutput className="w-4 h-4 text-slate-400" />
            Убрать из коллекции
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <DropdownMenuItem
            className="flex items-center gap-3 px-3 py-2.5 text-sm text-red-600 cursor-pointer focus:text-red-600 focus:bg-red-50"
            onClick={(e) => {
              e.stopPropagation();
              handleDelete();
            }}
          >
            <Trash2 className="w-4 h-4" />
            Удалить
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
