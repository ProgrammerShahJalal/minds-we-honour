import { Photo } from "@/components/Photo";
import { getPublicImage } from "@/lib/images";
import type { Guest } from "@/data/guests";

type GuestCardProps = {
  guest: Guest;
};

export function GuestCard({ guest }: GuestCardProps) {
  const photo = getPublicImage("guests", guest.slug);

  return (
    <article className="guest-card-frame">
      <div className="guest-card">
        <div className="guest-photo-frame">
          <div className="guest-photo-inner">
            <Photo
              src={photo}
              name={guest.name}
              sizes="(min-width: 1280px) 28vw, (min-width: 768px) 45vw, 90vw"
              className="aspect-[4/5] w-full"
            />
            <span className="guest-status-chip">{guest.status}</span>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <h3 className="text-2xl leading-tight text-[#223038]">{guest.name}</h3>
          <p className="mt-2 text-sm leading-6 text-[#223038]/78">
            {guest.role}, {guest.company}
          </p>
          <p className="mt-1 text-sm leading-6 text-[#223038]/70">
            {guest.location}
          </p>
          <p className="mt-2 text-xs leading-5 text-[#223038]/66">
            {guest.date}
          </p>
          <p className="mt-4 line-clamp-2 text-sm leading-7 text-[#223038]/78">
            {guest.intro}
          </p>
          <div className="mt-auto flex flex-wrap gap-3 pt-5">
            {guest.clipUrl && (
              <a
                href={guest.clipUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#223038] px-5 py-2.5 text-sm font-medium text-white"
              >
                Watch clip
              </a>
            )}
            {guest.link && (
              <a
                href={guest.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#223038]/20 px-5 py-2.5 text-sm font-medium text-[#223038]"
              >
                Website / LinkedIn
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
