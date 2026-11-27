"use client";

import { useState } from "react";
import Image from "next/image";
import { Award, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Certification } from "../data/certifications";

export function Certifications({ certs }: { certs: Certification[] }) {
  const [active, setActive] = useState<Certification | null>(null);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certs.map((cert) => (
          <Card
            key={cert.title}
            role="button"
            tabIndex={0}
            onClick={() => setActive(cert)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setActive(cert);
              }
            }}
            className="h-full cursor-pointer text-left transition-shadow hover:ring-primary/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <div className="bg-muted px-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-background">
                <Image
                  src={cert.image}
                  alt=""
                  fill
                  className="object-contain p-3"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                />
              </div>
            </div>
            <CardHeader>
              <Badge variant="secondary">{cert.issuer}</Badge>
              <CardTitle className="line-clamp-2">{cert.title}</CardTitle>
              {cert.validThrough ? (
                <CardDescription>Valid through {cert.validThrough}</CardDescription>
              ) : (
                <CardDescription>Certificate</CardDescription>
              )}
            </CardHeader>
            <CardFooter className="text-sm font-medium text-foreground">
              <Award className="mr-2 size-4" />
              View certificate
            </CardFooter>
          </Card>
        ))}
      </div>

      <Dialog open={active !== null} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent className="sm:max-w-3xl">
          {active && (
            <>
              <DialogHeader>
                <DialogTitle>{active.title}</DialogTitle>
                <DialogDescription>
                  {active.issuer}
                  {active.validThrough ? ` · Valid through ${active.validThrough}` : ""}
                  {active.credentialId ? ` · ${active.credentialId}` : ""}
                </DialogDescription>
              </DialogHeader>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-muted">
                <Image
                  src={active.image}
                  alt={active.title}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 768px"
                />
              </div>
              <DialogFooter>
                {active.pdf && (
                  <a
                    href={active.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants()}
                  >
                    Open PDF
                    <ExternalLink />
                  </a>
                )}
                {active.link && (
                  <a
                    href={active.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({ variant: active.pdf ? "outline" : "default" })}
                  >
                    {active.pdf ? "Verify" : "View credential"}
                    <ExternalLink />
                  </a>
                )}
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
