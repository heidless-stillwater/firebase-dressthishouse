'use client';

import { useMemo } from 'react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Header } from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import Link from 'next/link';

interface Contact {
  id: string;
  name: string;
  email: string;
  message: string;
  attachmentUrl?: string;
  createdAt: {
    seconds: number;
    nanoseconds: number;
  };
}

export default function AdminContactsPage() {
  const firestore = useFirestore();

  const contactsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'contacts'), orderBy('createdAt', 'desc'));
  }, [firestore]);

  const { data: contacts, isLoading } = useCollection<Contact>(contactsQuery);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Contact Form Submissions</CardTitle>
              <CardDescription>Here are the messages submitted through the contact form.</CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading && <p>Loading messages...</p>}
              {!isLoading && (!contacts || contacts.length === 0) && <p>No messages yet.</p>}
              {!isLoading && contacts && contacts.length > 0 && (
                <div className="space-y-4">
                  {contacts.map((contact) => (
                    <Card key={contact.id}>
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-lg">{contact.name}</CardTitle>
                            <CardDescription>{contact.email}</CardDescription>
                          </div>
                           <p className="text-sm text-muted-foreground">
                            {format(new Date(contact.createdAt.seconds * 1000), 'PPP p')}
                           </p>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="mb-4">{contact.message}</p>
                        {contact.attachmentUrl && (
                            <Button asChild variant="outline" size="sm">
                                <Link href={contact.attachmentUrl} target="_blank" rel="noopener noreferrer">
                                    <Download className="mr-2 h-4 w-4" />
                                    Download Attachment
                                </Link>
                            </Button>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
