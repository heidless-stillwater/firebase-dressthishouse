export interface FileItem {
  id: string;
  name: string;
  type: 'image' | 'pdf' | 'doc' | 'archive' | 'code' | 'folder';
  size: string;
  modifiedDate: string;
  url?: string;
}
