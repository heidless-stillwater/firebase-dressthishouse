import type { FileItem } from './types';
import { PlaceHolderImages } from './placeholder-images';

const summerSunset = PlaceHolderImages.find(p => p.id === 'summer-sunset');
const mountainTrip = PlaceHolderImages.find(p => p.id === 'mountain-trip');

export const mockFiles: FileItem[] = [
  {
    id: '1',
    name: 'Vacation Photos',
    type: 'folder',
    size: '1.2 GB',
    modifiedDate: '2023-10-26',
  },
  {
    id: '2',
    name: 'Project-Alpha-Proposal.pdf',
    type: 'pdf',
    size: '2.3 MB',
    modifiedDate: '2023-10-25',
  },
  {
    id: '3',
    name: 'summer-sunset.jpg',
    type: 'image',
    size: '4.5 MB',
    modifiedDate: '2023-10-24',
    url: summerSunset?.imageUrl,
  },
  {
    id: '4',
    name: 'quarterly-report.docx',
    type: 'doc',
    size: '850 KB',
    modifiedDate: '2023-10-22',
  },
  {
    id: '5',
    name: 'website-assets.zip',
    type: 'archive',
    size: '25.6 MB',
    modifiedDate: '2023-10-20',
  },
  {
    id: '6',
    name: 'api-server.js',
    type: 'code',
    size: '12 KB',
    modifiedDate: '2023-10-19',
  },
    {
    id: '7',
    name: 'mountain-trip.jpg',
    type: 'image',
    size: '6.1 MB',
    modifiedDate: '2023-10-18',
    url: mountainTrip?.imageUrl,
  },
  {
    id: '8',
    name: 'Work Documents',
    type: 'folder',
    size: '500 MB',
    modifiedDate: '2023-10-17',
  }
];
