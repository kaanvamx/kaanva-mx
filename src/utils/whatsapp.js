export function getWhatsAppUrl(message = "") {
    const host = "https://whatsapp.com".replace("https://", "");
    const base = `https://${host}/send`;  
    const params = new URLSearchParams({ phone: "529531285659" });
    if (message) {
      params.set("text", message);
    }
    return `${base}?${params.toString()}`;
  }
  