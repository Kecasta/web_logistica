import { useEffect } from "react";

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
}

const SEO = ({ title, description, keywords, ogImage }: SEOProps) => {
  useEffect(() => {
    // Actualizar título
    document.title = `${title} | Logística Delfín SAS`;

    // Actualizar meta descripción
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", description);
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content = description;
      document.head.appendChild(meta);
    }

    // Actualizar keywords
    if (keywords) {
      const metaKeywords = document.querySelector('meta[name="keywords"]');
      if (metaKeywords) {
        metaKeywords.setAttribute("content", keywords);
      } else {
        const meta = document.createElement("meta");
        meta.name = "keywords";
        meta.content = keywords;
        document.head.appendChild(meta);
      }
    }

    // Open Graph (WhatsApp/Social)
    const setOgTag = (property: string, content: string) => {
      let tag = document.querySelector(`meta[property="${property}"]`);
      if (tag) {
        tag.setAttribute("content", content);
      } else {
        tag = document.createElement("meta");
        tag.setAttribute("property", property);
        tag.setAttribute("content", content);
        document.head.appendChild(tag);
      }
    };

    setOgTag("og:title", title);
    setOgTag("og:description", description);
    if (ogImage) setOgTag("og:image", ogImage);
    setOgTag("og:type", "website");

  }, [title, description, keywords, ogImage]);

  return null; // Este componente no renderiza nada visualmente
};

export default SEO;
