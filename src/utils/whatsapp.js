export function getWhatsAppUrl(message = "") {
    const url = new URL("https://whatsapp.com");
    url.searchParams.set("phone", "529531285659");
    if (message) {
      url.searchParams.set("text", message);
    }
    return url.toString();
  }
  