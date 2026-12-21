import { connectToDatabase } from '@/lib/mongodb';
import event from '@/models/event';
import EventPageClient from '@/pages/event-client';
import { notFound } from 'next/navigation';
import React from 'react';

interface ParamsType {
  slug: string;
}

export const generateMetadata = async ({ params }: { params: ParamsType }) => {
  await connectToDatabase();

  const { slug } = await params;
  const dbEvent = await event.findOne({ slug: slug });
  if (!dbEvent) {
    return {};
  }
  const { name } = dbEvent;

  return {
    title: `${name} | foti-box.com`,
    description: `foti-box.com | Galerie für ${name}`,
  };
};

const EventPage: React.FC<{ params: ParamsType }> = async ({ params }) => {
  await connectToDatabase();

  const { slug } = await params;

  const dbEvent = await event.findOne({ slug: slug });

  if (!dbEvent) {
    notFound();
  }

  const doesNotRequirePassword = dbEvent.password === '';

  return (
    <EventPageClient
      eventName={dbEvent.name}
      eventSlug={slug}
      doesNotRequirePassword={doesNotRequirePassword}
      allowDownload={dbEvent.allow_download}
    />
  );
};

export default EventPage;
