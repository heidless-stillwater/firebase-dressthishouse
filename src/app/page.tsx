"use client";

import { useState, useMemo, ChangeEvent, useRef } from "react";
import Image from "next/image";
import { Header } from "@/components/header";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Search, UploadCloud, LayoutGrid, List } from "lucide-react";
import { mockFiles } from "@/lib/mock-data";
import type { FileItem } from "@/lib/types";
import { FileCard } from "@/components/file-card";
import { FileListItem } from "@/components/file-list-item";
import { useToast } from "@/hooks/use-toast";
import { useUser } from "@/firebase";
import Link from "next/link";


type ViewMode = "grid" | "list";

export default function Home() {
  const { user, isUserLoading } = useUser();
  const [files, setFiles] = useState<FileItem[]>(mockFiles);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  const [fileToPreview, setFileToPreview] = useState<FileItem | null>(null);
  const [fileToRename, setFileToRename] = useState<FileItem | null>(null);
  const [fileToDelete, setFileToDelete] = useState<FileItem | null>(null);
  const [newName, setNewName] = useState("");

  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredFiles = useMemo(() => {
    return files.filter((file) =>
      file.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [files, searchQuery]);

  const handleUploadClick = () => {
    if (!user) {
        toast({
            title: "Authentication Required",
            description: "You need to be logged in to upload files.",
            variant: "destructive"
        })
        return;
    }
    fileInputRef.current?.click();
  };
  
  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const uploadedFile = event.target.files?.[0];
    if (uploadedFile) {
      const newFile: FileItem = {
        id: new Date().toISOString(),
        name: uploadedFile.name,
        type: uploadedFile.type.startsWith("image/") ? 'image' : 'doc',
        size: `${(uploadedFile.size / 1024 / 1024).toFixed(2)} MB`,
        modifiedDate: new Date().toLocaleDateString(),
        url: URL.createObjectURL(uploadedFile)
      };
      setFiles((prevFiles) => [newFile, ...prevFiles]);
      toast({
        title: "File Uploaded",
        description: `${uploadedFile.name} has been successfully uploaded.`,
      });
    }
     if (event.target) {
        event.target.value = "";
    }
  };

  const handleRename = () => {
    if (fileToRename && newName.trim()) {
      setFiles(files.map(f => f.id === fileToRename.id ? { ...f, name: newName.trim() } : f));
      toast({
        title: "File Renamed",
        description: `"${fileToRename.name}" was renamed to "${newName.trim()}".`,
      });
      setFileToRename(null);
      setNewName("");
    }
  };

  const handleDelete = () => {
    if (fileToDelete) {
      setFiles(files.filter(f => f.id !== fileToDelete.id));
      toast({
        title: "File Deleted",
        description: `"${fileToDelete.name}" was successfully deleted.`,
      });
      setFileToDelete(null);
    }
  };

  if (isUserLoading) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <Header />
        <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
                <p className="text-muted-foreground">Loading...</p>
            </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <Header />
        <main className="flex-1">
            <div className="container mx-auto py-20 px-4 text-center">
                <h1 className="text-4xl font-bold mb-4">Welcome to FileVerse</h1>
                <p className="text-lg text-muted-foreground mb-8">Your personal file universe. Sign in to manage your files.</p>
                <Button asChild variant="accent" size="lg">
                    <Link href="/login">Get Started</Link>
                </Button>
            </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search files..."
              className="pl-10 bg-card"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant={viewMode === 'grid' ? 'secondary' : 'ghost'} size="icon" onClick={() => setViewMode('grid')} aria-label="Grid view">
              <LayoutGrid className="h-5 w-5" />
            </Button>
            <Button variant={viewMode === 'list' ? 'secondary' : 'ghost'} size="icon" onClick={() => setViewMode('list')} aria-label="List view">
              <List className="h-5 w-5" />
            </Button>
            <Button onClick={handleUploadClick} variant="accent">
              <UploadCloud className="mr-2 h-5 w-5" />
              Upload
            </Button>
            <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
          </div>
        </div>

        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {filteredFiles.map(file => (
              <FileCard 
                key={file.id} 
                file={file} 
                onPreview={() => setFileToPreview(file)}
                onRename={(f) => { setFileToRename(f); setNewName(f.name); }}
                onDelete={setFileToDelete}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-2 bg-card rounded-lg p-2">
             <div className="flex items-center p-2 text-sm font-medium text-muted-foreground border-b">
                <div className="flex-1 pl-10">Name</div>
                <div className="w-32 hidden md:block">Size</div>
                <div className="w-40 hidden lg:block">Last Modified</div>
                <div className="w-[48px] text-right"></div>
              </div>
            {filteredFiles.map(file => (
              <FileListItem 
                key={file.id} 
                file={file} 
                onPreview={() => setFileToPreview(file)}
                onRename={(f) => { setFileToRename(f); setNewName(f.name); }}
                onDelete={setFileToDelete}
              />
            ))}
          </div>
        )}
        {filteredFiles.length === 0 && (
          <div className="text-center py-20 text-muted-foreground rounded-lg bg-card mt-4">
            <h3 className="text-lg font-semibold">No files found</h3>
            <p>Try a different search or upload new files.</p>
          </div>
        )}
      </main>

      <Dialog open={!!fileToRename} onOpenChange={() => setFileToRename(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rename File</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <Input value={newName} onChange={(e) => setNewName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleRename()} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setFileToRename(null)}>Cancel</Button>
            <Button onClick={handleRename} variant="accent">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      <AlertDialog open={!!fileToDelete} onOpenChange={() => setFileToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete "{fileToDelete?.name}".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Dialog open={!!fileToPreview} onOpenChange={() => setFileToPreview(null)}>
        <DialogContent className="max-w-4xl w-full h-[85vh] flex flex-col p-4">
          <DialogHeader>
            <DialogTitle className="truncate pr-8">{fileToPreview?.name}</DialogTitle>
          </DialogHeader>
          <div className="flex-1 overflow-auto mt-4">
            {fileToPreview?.type === 'image' && fileToPreview.url ? (
                <div className="relative w-full h-full">
                  <Image src={fileToPreview.url} alt={`Preview of ${fileToPreview.name}`} fill className="object-contain" />
                </div>
            ) : (
              <div className="flex items-center justify-center h-full text-muted-foreground bg-muted rounded-md p-8">
                Preview not available for this file type.
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

    </div>
  );
}
