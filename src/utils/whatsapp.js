export function getWhatsAppUrl(message = "") {
    const domain = "https://whatsapp.com".replace("https://", "");
    const base = `https://api.${domain}/send`;
    const params = new URLSearchParams({ phone: "5219531285659" });
    if (message) {
      params.set("text", message);
    }
    return `${base}?${params.toString()}`;
  }
  