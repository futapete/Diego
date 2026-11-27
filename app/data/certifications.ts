export type CertificationCategory = "networking" | "security" | "programming";

export interface Certification {
  title: string;
  issuer: string;
  image: string;
  category: CertificationCategory;
  link?: string;
  pdf?: string;
  credentialId?: string;
  validThrough?: string;
}

export const certificationGroups: { id: CertificationCategory; title: string; summary: string }[] = [
  {
    id: "networking",
    title: "Networking & Infrastructure",
    summary: "Cisco and TP-Link Omada credentials, alongside hands-on VSOL fiber work.",
  },
  {
    id: "security",
    title: "Security & Surveillance",
    summary: "Dahua access control and IP video surveillance certifications.",
  },
  {
    id: "programming",
    title: "Programming & Development",
    summary: "C++ programming credentials and related development training.",
  },
];

export const certifications: Certification[] = [
  {
    title: "Omada Certified Network Administrator (OCNA) Wireless",
    issuer: "TP-Link Omada",
    image: "/certificates/ocna-wireless.jpg",
    pdf: "/certificates/ocna-wireless.pdf",
    link: "https://training.tp-link.com/",
    category: "networking",
    credentialId: "267424E0D5CF475A",
    validThrough: "Sep 03, 2028",
  },
  {
    title: "Omada Certified Network Administrator (OCNA) Routing & Switching",
    issuer: "TP-Link Omada",
    image: "/certificates/ocna-routing.jpg",
    pdf: "/certificates/ocna-routing.pdf",
    link: "https://training.tp-link.com/",
    category: "networking",
    credentialId: "9B75B1E81C054CC7",
    validThrough: "Oct 07, 2029",
  },
  {
    title: "Access Control System Certified Associate",
    issuer: "Dahua Technology",
    image: "/certificates/dhca-acs.jpg",
    pdf: "/certificates/dhca-acs.pdf",
    link: "https://training.dahuatech.com/",
    category: "security",
    credentialId: "DHCA-ACSEN202603199873",
    validThrough: "Mar 20, 2028",
  },
  {
    title: "IP Video Surveillance System Certified Associate",
    issuer: "Dahua Technology",
    image: "/certificates/dhca-ipvss.jpg",
    pdf: "/certificates/dhca-ipvss.pdf",
    link: "https://training.dahuatech.com/",
    category: "security",
    credentialId: "DHCA-IPVSSEN202603195612",
    validThrough: "Mar 20, 2028",
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco",
    image:
      "https://images.credly.com/images/af8c6b4e-fc31-47c4-8dcb-eb7a2065dc5b/linkedin_thumb_I2CS__1_.png",
    category: "networking",
    link: "https://www.credly.com/badges/5baf6c0d-4027-4c21-bd82-ca363a9fdb45",
  },
  {
    title: "CCNA: Switching, Routing, and Wireless Essentials",
    issuer: "Cisco",
    image:
      "https://images.credly.com/images/f4ccdba9-dd65-4349-baad-8f05df116443/linkedin_thumb_CCNASRWE__1_.png",
    category: "networking",
    link: "https://www.credly.com/badges/2e8ee088-eb68-4368-ba57-042bb029f78c",
  },
  {
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco",
    image:
      "https://images.credly.com/images/70d71df5-f3dc-4380-9b9d-f22513a70417/linkedin_thumb_CCNAITN__1_.png",
    category: "networking",
    link: "https://www.credly.com/badges/9a73ba46-1cc3-4e73-b270-e3406104dc5a/public_url",
  },
  {
    title: "CPA: Programming Essentials in C++",
    issuer: "Cisco",
    category: "programming",
    image: "/cpa-cpp.jpg",
  },
  {
    title: "CPP: Advanced Programming in C++",
    issuer: "Cisco",
    category: "programming",
    image: "/cpp-advanced.jpg",
  },
];
