
import { GoogleGenAI, Type } from "@google/genai";
import { Track, LyricsData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const TRACK_SCHEMA = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      id: { type: Type.STRING },
      title: { type: Type.STRING },
      artist: { type: Type.STRING },
      album: { type: Type.STRING },
      duration: { type: Type.STRING },
      coverUrl: { type: Type.STRING },
      previewUrl: { type: Type.STRING },
      year: { type: Type.STRING }
    },
    required: ["id", "title", "artist", "album", "duration", "coverUrl", "previewUrl"]
  }
};

export const getMusicDiscovery = async (prompt: string): Promise<{ text: string; tracks: Track[] }> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze this music request: "${prompt}". Suggest 6 tracks. For previewUrl, use valid SoundHelix links (https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3 up to Song-16.mp3). Use high-quality unsplash images for covers.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          explanation: { type: Type.STRING },
          tracks: TRACK_SCHEMA
        },
        required: ["explanation", "tracks"]
      }
    }
  });

  try {
    const data = JSON.parse(response.text);
    return { text: data.explanation, tracks: data.tracks };
  } catch (e) {
    return { text: "Error fetching music.", tracks: [] };
  }
};

export const getLyricsAndMeaning = async (track: Track): Promise<LyricsData> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Provide the lyrics and the deep meaning for the song "${track.title}" by "${track.artist}". 
    If you don't have the exact lyrics, provide a beautiful poetic summary as if it were the lyrics. 
    Also provide a 'story' behind the song.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          lines: { type: Type.ARRAY, items: { type: Type.STRING } },
          meaning: { type: Type.STRING },
          story: { type: Type.STRING }
        },
        required: ["lines", "meaning", "story"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    return { 
      lines: ["Lyrics not available for this vibe."], 
      meaning: "A beautiful melody that speaks for itself.",
      story: "Information coming soon."
    };
  }
};
