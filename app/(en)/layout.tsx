import type {Metadata} from "next";
import Document from "@/components/Document";
import {interfaceText} from "@/data/resume.en";
import React from "react";

export const metadata: Metadata = {title: interfaceText.metadataTitle, description: interfaceText.metadataDescription};

export default function EnLayout({children}: { children: React.ReactNode }) {
    return <Document language={interfaceText.htmlLanguage}>{children}</Document>;
}
