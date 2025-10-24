"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Paperclip } from "lucide-react"
import { PlaceHolderImages } from '@/lib/placeholder-images'
import { useFirestore, addDocumentNonBlocking, useStorage } from "@/firebase"
import { collection } from "firebase/firestore"
import { ref, uploadBytes, getDownloadURL } from "firebase/storage"
import { useState } from "react"

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  message: z.string().min(10, {
    message: "Message must be at least 10 characters.",
  }).max(500, {
    message: "Message must not exceed 500 characters."
  }),
  attachment: z.any().optional(),
})

export default function ContactPage() {
  const { toast } = useToast()
  const firestore = useFirestore();
  const storage = useStorage();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
      attachment: undefined,
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    const { attachment, ...contactData } = values;
    let attachmentUrl = "";

    try {
        if (attachment && attachment instanceof File && storage) {
          const storageRef = ref(storage, `contact-attachments/${new Date().toISOString()}_${attachment.name}`);
          const uploadResult = await uploadBytes(storageRef, attachment);
          attachmentUrl = await getDownloadURL(uploadResult.ref);
        }
    
        const contactsCollection = collection(firestore, 'contacts');
        addDocumentNonBlocking(contactsCollection, {
          ...contactData,
          ...(attachmentUrl && { attachmentUrl }),
          createdAt: new Date(),
        });
    
        toast({
          title: "Message Sent!",
          description: "Thanks for reaching out. We'll get back to you soon.",
        })
        form.reset();
    } catch (error) {
        console.error("Error submitting form: ", error);
        toast({
            title: "Submission Error",
            description: "There was an error submitting your message. Please try again.",
            variant: "destructive"
        })
    } finally {
        setIsSubmitting(false);
    }
  }

  const contactImage = PlaceHolderImages.find(p => p.id === 'contact-us-banner');

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <div className="relative h-64 md:h-80 w-full">
            {contactImage && (
                 <Image
                    src={contactImage.imageUrl}
                    alt={contactImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={contactImage.imageHint}
                    priority
                />
            )}
            <div className="absolute inset-0 bg-primary/70 flex items-center justify-center">
                <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground tracking-tight">Contact Us</h1>
            </div>
        </div>

        <div className="container mx-auto py-12 px-4">
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Send us a message</CardTitle>
                <CardDescription>
                  Have a question or feedback? Fill out the form below.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Your Name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input placeholder="your.email@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Tell us what's on your mind..."
                              className="resize-none"
                              rows={5}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="attachment"
                      render={({ field: { onChange, value, ...rest } }) => (
                        <FormItem>
                          <FormLabel>Attachment (optional)</FormLabel>
                           <FormControl>
                             <div className="relative">
                               <Input type="file" className="pl-10" onChange={(e) => onChange(e.target.files?.[0])} {...rest} />
                               <Paperclip className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                             </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full sm:w-auto" variant="accent" disabled={isSubmitting}>
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
