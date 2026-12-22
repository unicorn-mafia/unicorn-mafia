import { cn } from "@/lib/utils";
import { teamDeckUrl } from "./deck-assets";

export interface TeamMember {
  name: string;
  title: string;
  avatar: string;
  description: string;
  faction: "purple" | "blue" | "green" | "red" | "black";
  personalIcon?: string;
  linkedinUrl?: string;
}

const FACTION: Record<TeamMember["faction"], string> = {
  purple: "bg-horn-purple text-white",
  blue: "bg-horn-blue",
  green: "bg-horn-mint",
  red: "bg-horn-red text-white",
  black: "bg-fog",
};

/** Trading card: who they are on top, pixel portrait standing on the edge. */
export default function TeamCard({ member }: { member: TeamMember }) {
  const Tag = member.linkedinUrl ? "a" : "div";
  return (
    <Tag
      {...(member.linkedinUrl && {
        href: member.linkedinUrl,
        target: "_blank",
        rel: "noopener noreferrer",
      })}
      className={cn(
        "group flex flex-col justify-between gap-8 overflow-hidden rounded-tile p-6 pb-0 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-black wide:p-8 wide:pb-0",
        FACTION[member.faction],
      )}
    >
      <div className="grid gap-6">
        <div className="flex items-start justify-between gap-4">
          <h2 className="bit-m">{member.name}</h2>
          {member.personalIcon && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={teamDeckUrl(member.personalIcon)}
              alt=""
              className="-my-2 h-16 w-12 shrink-0 object-contain [image-rendering:pixelated]"
            />
          )}
        </div>
        <p className="text-[17px] leading-6 font-semibold">{member.title}</p>
        <p className="text-[17px] leading-6">{member.description}</p>
        {member.linkedinUrl && (
          <span className="text-[17px] leading-6 font-semibold underline underline-offset-4 group-hover:no-underline">
            LinkedIn
          </span>
        )}
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={teamDeckUrl(member.avatar)}
        alt=""
        width={500}
        height={500}
        className="mx-auto block w-full max-w-[400px] [image-rendering:pixelated]"
      />
    </Tag>
  );
}
