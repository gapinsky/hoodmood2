import Image from "next/image";

import ButtonSecondary from "@/myComponents/buttons/ButtonSecondary";

export default function InstagramUnavailableMedia({
  thumbnailUrl,
  caption,
  permalink,
}: {
  thumbnailUrl?: string;
  caption: string;
  permalink?: string;
}) {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-muted">
      {thumbnailUrl && (
        <Image src={thumbnailUrl} alt={caption} fill unoptimized sizes="(max-width: 767px) 100vw, 440px" className="object-cover" />
      )}
      {(permalink || !thumbnailUrl) && (
        <div className="relative z-10 flex w-full justify-center px-5 text-center">
          {permalink ? (
            <ButtonSecondary
              href={permalink}
              blank
              className="max-w-full whitespace-normal border-white/15 bg-black/55 text-white backdrop-blur-sm hover:border-white/25 hover:bg-black/70"
            >
              Obejrzyj na Instagramie
            </ButtonSecondary>
          ) : (
            <span className="text-sm ui-muted-copy">Podgląd niedostępny</span>
          )}
        </div>
      )}
    </div>
  );
}
