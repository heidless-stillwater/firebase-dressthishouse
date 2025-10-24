import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreVertical, Edit, Trash2, Eye } from 'lucide-react';
import { FileIcon } from "./file-icon";
import type { FileItem } from "@/lib/types";

interface FileCardProps {
  file: FileItem;
  onPreview: (file: FileItem) => void;
  onRename: (file: FileItem) => void;
  onDelete: (file: FileItem) => void;
}

export function FileCard({ file, onPreview, onRename, onDelete }: FileCardProps) {
  return (
    <Card className="w-full flex flex-col justify-between group transition-shadow duration-300 hover:shadow-primary/20 hover:shadow-lg" >
      <div className="cursor-pointer" onClick={() => onPreview(file)}>
        <CardHeader className="relative pb-2">
          <div className="flex items-start gap-4">
            <FileIcon type={file.type} className="w-10 h-10 text-primary flex-shrink-0 mt-1" />
            <div className="flex-1 min-w-0">
              <CardTitle className="text-base font-semibold leading-tight hover:underline underline-offset-2 break-words">{file.name}</CardTitle>
              <div className="text-sm text-muted-foreground pt-1">
                {file.size}
              </div>
            </div>
          </div>
          <div className="absolute top-2 right-2">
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
        </CardHeader>
      </div>
      <CardFooter className="py-3">
        <div className="text-xs text-muted-foreground">
          Modified: {file.modifiedDate}
        </div>
      </CardFooter>
    </Card>
  )
}
