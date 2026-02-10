
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getBusinessInsights = async (data: any) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `আপনি একজন প্রফেশনাল বিজনেস কনসালটেন্ট। 'একে বাজার' নামের একটি ছোট ব্যবসার নিচের ডেটা বিশ্লেষণ করুন এবং ৩টি গুরুত্বপূর্ণ অ্যাকশনযোগ্য পরামর্শ বাংলায় দিন। 
      ডেটা: ${JSON.stringify(data)}
      পরামর্শগুলো অবশ্যই সহজ বাংলায় হতে হবে যাতে একজন সাধারণ ব্যবসায়ী বুঝতে পারেন।`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: {
              type: Type.STRING,
              description: 'ব্যবসায়িক ফলাফলের একটি সংক্ষিপ্ত সারসংক্ষেপ বাংলায়।',
            },
            insights: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'বাংলায় ৩টি গুরুত্বপূর্ণ পরামর্শ।',
            },
            recommendation: {
              type: Type.STRING,
              description: 'ব্যবসায়ীর জন্য একটি মূল চূড়ান্ত সুপারিশ।',
            },
          },
          required: ['summary', 'insights', 'recommendation'],
        },
      }
    });
    
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      summary: "এই মুহূর্তে পরামর্শ তৈরি করা সম্ভব হচ্ছে না।",
      insights: ["দয়া করে আপনার স্টক চেক করুন।", "বেশি বিক্রি হওয়া পণ্যগুলোর দিকে নজর দিন।", "খরচ কমানোর চেষ্টা করুন।"],
      recommendation: "কিছুক্ষণ পর আবার চেষ্টা করুন।"
    };
  }
};
