import { Photo } from "@/components/Photo";
import { getPublicImage } from "@/lib/images";
import type { Guest } from "@/data/guests";

type GuestCardProps = {
  guest: Guest;
};

export function GuestCard({ guest }: GuestCardProps) {
  const photo = getPublicImage("guests", guest.slug);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-[#223038]/8 bg-white">
      <Photo
        src={photo}
        name={guest.name}
        sizes="(min-width: 1280px) 28vw, (min-width: 768px) 45vw, 90vw"
        className="aspect-[4/4.5] w-full"
      />
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex rounded-full bg-[#F5F5F5] px-3 py-1.5 text-[0.68rem] font-medium uppercase tracking-[0.12em] text-[#223038]">
            {guest.status}
          </span>
          <span className="text-sm text-[#223038]/58">{guest.location}</span>
        </div>

        <h3 className="mt-5 text-2xl leading-tight text-[#223038]">
          {guest.name}
        </h3>
        <p className="mt-2 text-sm leading-6 text-[#223038]/72">
          {guest.role}, {guest.company}
        </p>
        <p className="mt-5 text-sm leading-7 text-[#223038]/74">
          {guest.intro}
        </p>

        <div className="mt-6 border-t border-[#223038]/10 pt-5">
          <p className="text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[#223038]/48">
            Conversation
          </p>
          <p className="mt-2 text-sm leading-7 text-[#223038]/72">
            {guest.date}
          </p>
        </div>

        {(guest.clipUrl || guest.link) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {guest.clipUrl && (
              <a
                href={guest.clipUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#223038] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#31444f]"
              >
                Watch clip
              </a>
            )}
            {guest.link && (
              <a
                href={guest.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#223038]/20 px-5 py-2.5 text-sm font-medium text-[#223038] transition-colors duration-200 hover:border-[#223038]/40 hover:bg-[#F5F5F5]"
              >
                Website / LinkedIn
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
