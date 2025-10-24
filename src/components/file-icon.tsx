import { File, FileArchive, FileCode, FileImage, FileText, Folder, type LucideProps } from 'lucide-react';
import type { FileItem } from '@/lib/types';

interface FileIconProps extends LucideProps {
  type: FileItem['type'];
}

export function FileIcon({ type, ...props }: FileIconProps) {
  switch (type) {
    case 'image':
      return <FileImage {...props} />;
    case 'pdf':
      return <FileText {...props} />;
    case 'doc':
      return <FileText {...props} />;
    case 'archive':
      return <FileArchive {...props} />;
    case 'code':
      return <FileCode {...props} />;
    case 'folder':
      return <Folder {...props} />;
    default:
      return <File {...props} />;
  }
}
