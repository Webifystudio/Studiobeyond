
'use client';

import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function EcosiaPage() {
  return (
    <div className="container mx-auto px-4 py-12 text-center">
      <h1 className="text-4xl font-extrabold tracking-tighter mb-4">Ecosia</h1>
      <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
        This is a placeholder page for Ecosia. You can learn more about their mission by visiting their official website.
      </p>
      <Link href="https://www.ecosia.org/" target="_blank" rel="noopener noreferrer">
        <Button>Visit Ecosia.org</Button>
      </Link>
    </div>
  );
}
