
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. Using a mock response.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateWelcomeMessage = async (name: string, purpose: string): Promise<string> => {
  if (!API_KEY) {
    // Return a mock response if API_KEY is not available
    return new Promise(resolve => setTimeout(() => resolve(`Selamat datang di SMP Negeri 8 Tanjungpinang, ${name}! Terima kasih atas kunjungan Anda terkait ${purpose.toLowerCase()}.`), 1000));
  }
  
  try {
    const prompt = `Buatkan pesan selamat datang yang singkat, ramah, dan profesional dalam Bahasa Indonesia untuk seorang tamu di sekolah SMP Negeri 8 Tanjungpinang.
    
    Detail Tamu:
    - Nama: ${name}
    - Keperluan: ${purpose}
    
    Jaga agar pesan tetap satu atau dua kalimat. Mulai dengan "Selamat datang".`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [{ parts: [{ text: prompt }] }],
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    // Provide a fallback response in case of an API error
    return `Selamat datang, ${name}! Kami sangat menghargai kunjungan Anda.`;
  }
};
