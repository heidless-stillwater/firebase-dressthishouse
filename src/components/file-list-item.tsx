import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreVertical, Edit, Trash2, Eye } from 'lucide-react';
import { FileIcon } from "./file-icon";
import type { FileItem } from "@/lib/types";

interface FileListItemProps {
  file: FileItem;
  onPreview: (file: FileItem) => void;
  onRename: (file: FileItem) => void;
  onDelete: (file: FileItem) => void;
}

export function FileListItem({ file, onPreview, onRename, onDelete }: FileListItemProps) {
  return (
    <div className="flex items-center p-2 rounded-md hover:bg-muted/50 transition-colors w-full cursor-pointer group" onClick={() => onPreview(file)}>
      <div className="flex items-center gap-4 flex-1 truncate">
        <FileIcon type={file.type} className="w-6 h-6 text-primary shrink-0" />
        <span className="font-medium truncate group-hover:underline underline-offset-2">{file.name}</span>
      </div>
      <div className="w-32 text-sm text-muted-foreground hidden md:block">{file.size}</div>
      <div className="w-40 text-sm text-muted-foreground hidden lg:block">{file.modifiedDate}</div>
      <div className="ml-auto pl-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => e.stopPropagation()}>
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
            <DropdownMenuItem onClick={() => onPreview(file)}>
              <Eye className="mr-2 h-4 w-4" />
              <span>Preview</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onRename(file)}>
              <Edit className="mr-2 h-4 w-4" />
              <span>Rename</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onDelete(file)} className="text-destructive focus:text-destructive focus:bg-destructive/10">
              <Trash2 className="mr-2 h-4 w-4" />
              <span>Delete</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}
